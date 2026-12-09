import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = resolve(root, 'dist');
const vite = await createServer({
  root,
  configFile: resolve(root, 'vite.config.ts'),
  appType: 'custom',
  server: { middlewareMode: true },
  ssr: {
    noExternal: ['react-router', 'react-router-dom'],
    resolve: { conditions: ['module'] },
  },
  logLevel: 'error',
});

function normalizeText(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHeading(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  if (!match) return '';
  return normalizeText(
    match[1]
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/>\s*</g, ' ')
      .replace(/<[^>]*>/g, ' '),
  );
}

try {
  const [
    { pageSeo, prerenderRoutes },
    { default: App },
    { MemoryRouter },
    { site },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/config/seo.ts'),
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/scripts/router-ssr.ts'),
    vite.ssrLoadModule('/src/config/site.ts'),
  ]);
  const files = [
    ...prerenderRoutes.map((route) => ({
      route: route.path,
      file: route.output,
      path: route.path,
      heading: pageSeo[route.seo].headingText,
    })),
    {
      route: '404',
      file: '404.html',
      path: '/__prerender_not_found__',
      heading: pageSeo.notFound.headingText,
    },
  ];

  const scriptPattern = /<script\b[^>]*(?:adsbygoogle|googlesyndication|securepubads|gpt\.js)[^>]*>/i;

  for (const entry of files) {
    const file = resolve(outputDirectory, entry.file);
    const html = await readFile(file, 'utf8');
    const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
    const description = html.match(/<meta\b(?=[^>]*\bname=["']description["'])(?=[^>]*\bcontent=["']([^"']+)["'])[^>]*>/i);
    const actualHeading = extractHeading(html);
    const expectedHeading = normalizeText(entry.heading);
    const failures = [];
    const rootContent = html.match(/<div id="root">([\s\S]*)<\/div>\s*<\/body>/i)?.[1];
    const rendererWarnings = [];
    const originalConsoleError = console.error;
    let initialClientMarkup;
    console.error = (...args) => rendererWarnings.push(args.map(String).join(' '));
    try {
      initialClientMarkup = renderToString(
        React.createElement(
          MemoryRouter,
          { initialEntries: [entry.path] },
          React.createElement(App),
        ),
      );
    } finally {
      console.error = originalConsoleError;
    }

    if (!actualHeading.includes(expectedHeading)) {
      failures.push(`heading missing or incorrect (expected "${expectedHeading}", got "${actualHeading}")`);
    }
    if (!title) failures.push('title tag missing');
    if (!description?.[1]) failures.push('meta description missing');
    if (scriptPattern.test(html)) failures.push('AdSense or GPT script tag found');
    if (rootContent !== initialClientMarkup) failures.push('initial client markup differs from prerendered HTML');
    if (entry.route === '/download/start' && !/name=["']robots["'] content=["']noindex,follow["']/.test(html)) {
      failures.push('download-start page is missing noindex');
    }
    if (rendererWarnings.some((warning) => !warning.startsWith(
      'Warning: useLayoutEffect does nothing on the server',
    ))) {
      failures.push('unexpected warning while rendering initial client markup');
    }

    if (failures.length) {
      console.error(`FAIL ${entry.route}: ${failures.join('; ')}`);
      process.exitCode = 1;
    } else {
      console.info(`PASS ${entry.route}: heading, title, description, initial markup parity; no AdSense/GPT script`);
    }
  }

  const expectedSitemapUrls = prerenderRoutes
    .filter((route) => route.sitemap)
    .map((route) => new URL(route.path, site.url).toString())
    .sort();
  const sitemap = await readFile(resolve(outputDirectory, 'sitemap.xml'), 'utf8');
  const robots = await readFile(resolve(outputDirectory, 'robots.txt'), 'utf8');
  const actualSitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => match[1])
    .sort();
  const expectedSitemapDirective = `Sitemap: ${new URL('/sitemap.xml', site.url).toString()}`;
  const sitemapExcludedPaths = ['/download/start', '/404'];
  const metadataFailures = [];

  if (JSON.stringify(actualSitemapUrls) !== JSON.stringify(expectedSitemapUrls)) {
    metadataFailures.push('sitemap URLs do not match the public route list');
  }
  if (!robots.split(/\r?\n/).includes(expectedSitemapDirective)) {
    metadataFailures.push('robots.txt is missing the configured sitemap URL');
  }
  if (sitemapExcludedPaths.some((path) => sitemap.includes(new URL(path, site.url).toString()))) {
    metadataFailures.push('sitemap contains /download/start or /404');
  }

  for (const route of prerenderRoutes) {
    const html = await readFile(resolve(outputDirectory, route.output), 'utf8');
    const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1];
    const expectedCanonical = new URL(route.path, site.url).toString();
    const expectedTitle = normalizeText(`${pageSeo[route.seo].title} — ${site.name}`);
    const expectedDescription = normalizeText(pageSeo[route.seo].description);
    const metaContent = (pattern) => {
      const content = html.match(pattern)?.[1];
      return content ? normalizeText(content) : null;
    };
    if (canonical !== expectedCanonical) {
      metadataFailures.push(`${route.path} canonical mismatch (expected ${expectedCanonical})`);
    }
    if (metaContent(/<meta property="og:title" content="([^"]+)"\s*\/?>/i) !== expectedTitle) {
      metadataFailures.push(`${route.path} is missing its Open Graph title`);
    }
    if (metaContent(/<meta name="twitter:title" content="([^"]+)"\s*\/?>/i) !== expectedTitle) {
      metadataFailures.push(`${route.path} is missing its Twitter title`);
    }
    if (metaContent(/<meta property="og:description" content="([^"]+)"\s*\/?>/i) !== expectedDescription) {
      metadataFailures.push(`${route.path} is missing its Open Graph description`);
    }
    if (metaContent(/<meta name="twitter:description" content="([^"]+)"\s*\/?>/i) !== expectedDescription) {
      metadataFailures.push(`${route.path} is missing its Twitter description`);
    }
  }

  const notFoundHtml = await readFile(resolve(outputDirectory, '404.html'), 'utf8');
  if (/rel=["']canonical["']/.test(notFoundHtml)) {
    metadataFailures.push('404.html unexpectedly contains a canonical URL');
  }
  if (!/name=["']robots["'] content=["']noindex,follow["']/.test(notFoundHtml)) {
    metadataFailures.push('404.html is missing noindex');
  }

  if (metadataFailures.length) {
    console.error(`FAIL sitemap/canonical/robots: ${metadataFailures.join('; ')}`);
    process.exitCode = 1;
  } else {
    console.info('PASS sitemap, canonical URLs, robots directive; /download/start and 404 excluded from sitemap');
  }
} finally {
  await vite.close();
}
