import { mkdir, readFile, writeFile } from 'node:fs/promises';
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

try {
  const [
    { default: App },
    { pageSeo },
    { prerenderRoutes },
    { preloadBlogPages },
    { renderPageHead },
    { site },
    { ads },
    { StaticRouter },
  ] = await Promise.all([
      vite.ssrLoadModule('/src/App.tsx'),
      vite.ssrLoadModule('/src/config/seo.ts'),
      vite.ssrLoadModule('/src/config/prerenderRoutes.ts'),
      vite.ssrLoadModule('/src/components/BlogRouteLoader.tsx'),
      vite.ssrLoadModule('/src/components/PageMeta.tsx'),
      vite.ssrLoadModule('/src/config/site.ts'),
      vite.ssrLoadModule('/src/config/ads.ts'),
      vite.ssrLoadModule('/scripts/router-ssr.ts'),
    ]);

  const template = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Production template is missing the empty root element.');
  }

  async function renderRoute(path, metadata) {
    if (/^\/blog(?:\/|$)/.test(path)) await preloadBlogPages();
    const app = React.createElement(
      StaticRouter,
      { location: path },
      React.createElement(App),
    );
    const content = renderToString(app);
    const html = template.replace(
      '<div id="root"></div>',
      `<div id="root">${content}</div>`,
    );
    const publisherIdIsValid = /^ca-pub-\d+$/.test(ads.publisherId);
    const verificationScript = ads.enabled && publisherIdIsValid
      ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ads.publisherId)}" crossorigin="anonymous" data-sruti-adsense="true" data-sruti-verification="true"></script>`
      : '';
    return html.replace(
      '</head>',
      `    ${renderPageHead(metadata)}\n    ${verificationScript}\n  </head>`,
    );
  }

  for (const route of prerenderRoutes) {
    const file = resolve(outputDirectory, route.output);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, await renderRoute(route.path, route.seo));
    console.info(`[prerender] ${route.path} -> dist/${route.output}`);
  }

  const notFoundFile = resolve(outputDirectory, '404.html');
  await writeFile(notFoundFile, await renderRoute('/__prerender_not_found__', pageSeo.notFound));
  console.info('[prerender] 404 page -> dist/404.html');

  let siteBase = null;
  if (site.url.trim()) {
    try {
      const parsedUrl = new URL(site.url);
      if (parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:') {
        siteBase = parsedUrl;
      }
    } catch {
      siteBase = null;
    }
  }

  if (!siteBase) {
    console.warn(
      '[prerender] src/config/site.ts has no valid site URL; canonical URLs and sitemap entries are omitted.',
    );
  }

  const xmlEscape = (value) => value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
  const sitemapRoutes = prerenderRoutes.filter((route) => route.sitemap);
  for (const route of sitemapRoutes) {
    if (typeof route.path !== 'string' || !route.path.startsWith('/')
      || route.path !== route.seo.path) {
      throw new Error(
        `[prerender] Invalid sitemap route path "${route.path}" (SEO path: "${route.seo.path}").`,
      );
    }
  }
  const urls = siteBase
    ? sitemapRoutes
      .map((route) => {
        const location = new URL(route.path, siteBase).toString();
        if (!location.trim()) {
          throw new Error(`[prerender] Empty sitemap location for route "${route.path}".`);
        }
        return `  <url><loc>${xmlEscape(location)}</loc></url>`;
      })
      .join('\n')
    : '';
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].filter(Boolean).join('\n');
  await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);

  const robotsFile = resolve(outputDirectory, 'robots.txt');
  const robotsTemplate = await readFile(robotsFile, 'utf8');
  const robotsContent = robotsTemplate
    .replace(/^\s*Sitemap:.*(?:\r?\n)?/gim, '')
    .trimEnd();
  const sitemapDirective = siteBase
    ? `\nSitemap: ${new URL('/sitemap.xml', siteBase).toString()}`
    : '';
  await writeFile(robotsFile, `${robotsContent}${sitemapDirective}\n`);
} finally {
  await vite.close();
}
