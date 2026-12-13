import { readdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outputDirectory = resolve(root, 'dist');

async function findHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(entries.map((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return findHtmlFiles(path);
    return entry.isFile() && entry.name.endsWith('.html') ? [path] : [];
  }));
  return nestedFiles.flat();
}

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
    { pageSeo, getPageTitle },
    { prerenderRoutes },
    { default: App },
    { preloadBlogPages },
    { MemoryRouter },
    { site },
    { ads },
    { blogArticles },
    { currentRelease, downloadUrl },
  ] = await Promise.all([
    vite.ssrLoadModule('/src/config/seo.ts'),
    vite.ssrLoadModule('/src/config/prerenderRoutes.ts'),
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/src/components/BlogRouteLoader.tsx'),
    vite.ssrLoadModule('/scripts/router-ssr.ts'),
    vite.ssrLoadModule('/src/config/site.ts'),
    vite.ssrLoadModule('/src/config/ads.ts'),
    vite.ssrLoadModule('/src/data/blog.ts'),
    vite.ssrLoadModule('/src/config/release.ts'),
  ]);
  const files = [
    ...prerenderRoutes.map((route) => ({
      route: route.path,
      file: route.output,
      path: route.path,
      heading: route.seo.headingText,
      seo: route.seo,
    })),
    {
      route: '404',
      file: '404.html',
      path: '/__prerender_not_found__',
      heading: pageSeo.notFound.headingText,
      seo: pageSeo.notFound,
    },
  ];

  console.info(`[prerender] Found ${blogArticles.length} blog article(s).`);
  if (blogArticles.length < 8) {
    console.warn(`[prerender] Expected at least 8 blog articles; found ${blogArticles.length}.`);
  }

  const adScriptPattern = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
  const apkHrefPattern = /<a\b[^>]*\bhref=["']([^"']+\.apk(?:[?#][^"']*)?)["'][^>]*>/gi;
  const legalTrustRoutes = new Set(['/privacy', '/terms', '/about', '/contact']);
  const placeholderPattern = /\b(?:TODO|undefined|being configured)\b|\{\{/i;
  const builtRoutes = new Set(prerenderRoutes.map((route) => route.path));
  const knownStaticPaths = new Set(['/ads.txt']);
  const observedTitles = new Set();
  const observedDescriptions = new Set();

  for (const entry of files) {
    const file = resolve(outputDirectory, entry.file);
    const html = await readFile(file, 'utf8');
    if (/^\/blog(?:\/|$)/.test(entry.path)) await preloadBlogPages();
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
    if (title && entry.path !== '/'
      && !normalizeText(title).endsWith(`— ${site.name}`)) {
      failures.push(`title must end with "— ${site.name}"`);
    }
    if (!description?.[1]) failures.push('meta description missing');
    const canonicalCount = [...html.matchAll(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi)].length;
    if (canonicalCount !== (entry.route === '404' ? 0 : 1)) {
      failures.push(`expected ${entry.route === '404' ? 0 : 1} canonical tag, found ${canonicalCount}`);
    }
    const h1Count = [...html.matchAll(/<h1\b/gi)].length;
    if (h1Count !== 1) failures.push(`expected exactly one H1, found ${h1Count}`);
    if (title && observedTitles.has(normalizeText(title))) failures.push(`duplicate title "${title}"`);
    if (description?.[1] && observedDescriptions.has(normalizeText(description[1]))) {
      failures.push('duplicate meta description');
    }
    if (title) observedTitles.add(normalizeText(title));
    if (entry.route === '/' && title && normalizeText(title).length > 65) {
      console.warn(`WARN /: home title is ${normalizeText(title).length} characters (recommended maximum: 65).`);
    }
    if (description?.[1]) observedDescriptions.add(normalizeText(description[1]));
    const imageTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
    for (const image of imageTags) {
      if (!/\balt=["'][^"']*["']/i.test(image)) {
        failures.push(`image is missing an alt attribute: ${image.match(/\bsrc=["']([^"']+)/i)?.[1] ?? image}`);
      }
      if (!/\bwidth=["']\d+["']/i.test(image) || !/\bheight=["']\d+["']/i.test(image)) {
        failures.push(`image is missing explicit dimensions: ${image.match(/\bsrc=["']([^"']+)/i)?.[1] ?? image}`);
      }
      const imageSource = image.match(/\bsrc=["']([^"']+)/i)?.[1] ?? '';
      if (imageSource.startsWith('/assets/screens/') && !imageSource.endsWith('/now-playing.webp')
        && !/\bloading=["']lazy["']/i.test(image)) {
        failures.push(`below-fold screenshot is not lazy-loaded: ${imageSource}`);
      }
    }
    const internalHrefs = [...html.matchAll(/\bhref=["']([^"']+)["']/gi)].map((match) => match[1]);
    for (const href of internalHrefs) {
      let linkedUrl;
      try {
        linkedUrl = new URL(href, site.url);
      } catch {
        continue;
      }
      if (linkedUrl.origin !== new URL(site.url).origin) continue;
      const linkedPath = linkedUrl.pathname.length > 1
        ? linkedUrl.pathname.replace(/\/+$/, '')
        : linkedUrl.pathname;
      if (linkedPath.startsWith('/assets/') || linkedPath.startsWith('/favicon') || knownStaticPaths.has(linkedPath)) continue;
      if (!builtRoutes.has(linkedPath)) failures.push(`internal link targets an unknown route: ${href}`);
    }
    if (entry.route === '/') {
      const heroImage = imageTags.find((image) => image.includes('/assets/screens/now-playing.webp'));
      if (heroImage && !/\bfetchpriority=["']high["']/i.test(heroImage)) {
        failures.push('hero image is missing high fetch priority');
      }
      if (heroImage && !/\bloading=["']eager["']/i.test(heroImage)) {
        failures.push('hero image is not eagerly loaded');
      }
    }
    const adScripts = [...html.matchAll(adScriptPattern)]
      .map((match) => match[1])
      .filter((src) => /adsbygoogle|googlesyndication|securepubads|gpt\.js/i.test(src));
    const adsenseScripts = adScripts.filter((src) => /adsbygoogle\.js/i.test(src));
    const gptScripts = adScripts.filter((src) => /securepubads|gpt\.js/i.test(src));
    const expectedAdsenseUrl =
      `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ads.publisherId)}`;
    if (ads.enabled && /^ca-pub-\d+$/.test(ads.publisherId)) {
      if (adsenseScripts.length !== 1 || adsenseScripts[0] !== expectedAdsenseUrl) {
        failures.push('expected exactly one configured AdSense verification script');
      }
    } else if (adsenseScripts.length) {
      failures.push('AdSense script found while verification is disabled or misconfigured');
    }
    if (gptScripts.length) failures.push('GPT script tag found');
    const jsonLdScripts = [...html.matchAll(/<script\b(?=[^>]*\btype=["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script>/gi)];
    const jsonLdTypes = [];
    const jsonLdValues = [];
    for (const [index, match] of jsonLdScripts.entries()) {
      try {
        const parsed = JSON.parse(match[1]);
        jsonLdValues.push(parsed);
        jsonLdTypes.push(parsed['@type']);
        const containsAggregateRating = (value) => {
          if (!value || typeof value !== 'object') return false;
          if (Object.hasOwn(value, 'aggregateRating')) return true;
          return Object.values(value).some(containsAggregateRating);
        };
        if (containsAggregateRating(parsed)) {
          failures.push('JSON-LD must not contain aggregateRating');
        }
      } catch {
        failures.push(`JSON-LD script ${index + 1} contains invalid JSON`);
      }
    }
    if (new Set(jsonLdTypes).size !== jsonLdTypes.length) {
      failures.push('duplicate JSON-LD script type found on page');
    }
    if (entry.route === '/' || entry.route === '/download') {
      if (!jsonLdTypes.includes('WebSite') || !jsonLdTypes.includes('SoftwareApplication')) {
        failures.push('home/download JSON-LD is missing WebSite or SoftwareApplication');
      }
      const software = jsonLdValues.find((schema) => schema['@type'] === 'SoftwareApplication');
      if (software && (
        software.name !== site.name
        || software.applicationCategory !== 'MusicApplication'
        || software.operatingSystem !== 'Android 8.0 and up'
        || software.softwareVersion !== currentRelease.version
        || software.downloadUrl !== downloadUrl
        || software.image !== new URL('/assets/sruti-logo.png', site.url).toString()
        || software.offers?.price !== '0'
        || software.offers?.priceCurrency !== 'USD'
      )) {
        failures.push('SoftwareApplication JSON-LD does not match configured release/site values');
      }
    }
    if (jsonLdTypes.includes('WebSite')) {
      const website = jsonLdValues.find((schema) => schema['@type'] === 'WebSite');
      if (website?.name !== site.name || website?.url !== site.url) {
        failures.push('WebSite JSON-LD does not match configured name and URL');
      }
    }
    if (!site.ownerName.trim() && jsonLdTypes.includes('Organization')) {
      failures.push('Organization JSON-LD must be omitted when ownerName is empty');
    }
    if (site.ownerName.trim() && !jsonLdTypes.includes('Organization')) {
      failures.push('Organization JSON-LD is missing while ownerName is configured');
    }
    if ((entry.route === '/contact' || entry.route === '/privacy')
      && /email draft|message draft/i.test(html)) {
      failures.push('outdated email-draft notice found');
    }
    if ((entry.route === '/contact' || entry.route === '/privacy')
      && !/your name, email(?: address)?, category, subject and message/i.test(html)) {
      failures.push('EmailJS disclosure is missing the submitted form fields');
    }
    if (legalTrustRoutes.has(entry.route) && placeholderPattern.test(html)) {
      failures.push('raw placeholder token found');
    }
    const apkLinks = [...html.matchAll(apkHrefPattern)].map((match) => match[1]);
    if (entry.route === '/download/start') {
      if (downloadUrl && !apkLinks.includes(downloadUrl)) {
        failures.push('download-start manual APK link is missing');
      }
    } else if (apkLinks.length) {
      failures.push(`direct APK href appears outside /download/start: ${apkLinks.join(', ')}`);
    }
    if (rootContent !== initialClientMarkup) failures.push('initial client markup differs from prerendered HTML');
    if (entry.route === '/download/start' && !/name=["']robots["'] content=["']noindex,follow["']/.test(html)) {
      failures.push('download-start page is missing noindex');
    }
    if (entry.route.startsWith('/blog/') && entry.route !== '/blog') {
      const jsonLdScripts = [...html.matchAll(/<script type="application\/ld\+json" data-page-jsonld>([\s\S]*?)<\/script>/g)];
      const jsonLdTypes = jsonLdScripts.map((match) => {
        try {
          return JSON.parse(match[1])['@type'];
        } catch {
          return null;
        }
      });
      if (!jsonLdTypes.includes('Article') || !jsonLdTypes.includes('BreadcrumbList')) {
        failures.push('article or breadcrumb JSON-LD is missing or invalid');
      }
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
      console.info(`PASS ${entry.route}: heading, title, description${entry.route.startsWith('/blog/') && entry.route !== '/blog' ? ', Article/BreadcrumbList JSON-LD' : ''}, initial markup parity; one configured AdSense verification script, no GPT script`);
    }
  }

  const prerenderedHtmlFiles = await findHtmlFiles(outputDirectory);
  for (const file of prerenderedHtmlFiles) {
    const html = await readFile(file, 'utf8');
    if (/googletagmanager\.com|GTM-/i.test(html)) {
      console.error(`FAIL ${file}: Google Tag Manager code found in prerendered HTML`);
      process.exitCode = 1;
    }
  }

  const expectedSitemapUrls = prerenderRoutes
    .filter((route) => route.sitemap)
    .map((route) => new URL(route.path, site.url).toString())
    .sort();
  const sitemap = await readFile(resolve(outputDirectory, 'sitemap.xml'), 'utf8');
  const robots = await readFile(resolve(outputDirectory, 'robots.txt'), 'utf8');
  const sitemapUrlBlocks = [...sitemap.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)]
    .map((match) => match[1]);
  const actualSitemapUrls = [];
  const expectedSitemapDirective = `Sitemap: ${new URL('/sitemap.xml', site.url).toString()}`;
  const sitemapExcludedPaths = ['/download/start', '/404', '/ads.txt'];
  const metadataFailures = [];
  const requiredMainSitemapPaths = [
    '/',
    '/features',
    '/download',
    '/changelog',
    '/faq',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];
  const sitemapRoutePaths = new Set(
    prerenderRoutes.filter((route) => route.sitemap).map((route) => route.path),
  );
  const configuredSiteUrl = new URL(site.url);
  const requiredSitemapCount = requiredMainSitemapPaths.length + 1 + blogArticles.length;
  const adsTxtPath = resolve(outputDirectory, 'ads.txt');
  let adsTxtContent = null;
  try {
    adsTxtContent = await readFile(adsTxtPath, 'utf8');
  } catch (error) {
    if (error?.code === 'ENOENT') {
      metadataFailures.push('dist/ads.txt is missing');
    } else {
      throw error;
    }
  }
  const publisherId = ads.publisherId.trim();
  if (publisherId) {
    const adsTxtPublisherId = publisherId.replace(/^ca-/, '');
    if (!/^pub-\d+$/.test(adsTxtPublisherId)) {
      metadataFailures.push('configured AdSense publisher ID is invalid');
    } else {
      const expectedAdsTxt = `google.com, ${adsTxtPublisherId}, DIRECT, f08c47fec0942fa0\n`;
      const hasPublisherLine = adsTxtContent?.split(/\r?\n/)
        .some((line) => line.startsWith(`google.com, ${adsTxtPublisherId},`)) ?? false;
      if (!hasPublisherLine) {
        metadataFailures.push('dist/ads.txt is missing the configured publisher line');
      }
      if (adsTxtContent !== expectedAdsTxt) {
        metadataFailures.push('dist/ads.txt must contain exactly the configured Google seller line');
      }
    }
  }
  if (prerenderRoutes.some((route) =>
    route.path === '/ads.txt' || route.output === 'ads.txt' || route.output.startsWith('ads.txt/'))) {
    metadataFailures.push('ads.txt must be copied as a static file, not included in the prerender route list');
  }

  for (const path of requiredMainSitemapPaths) {
    if (!sitemapRoutePaths.has(path)) {
      metadataFailures.push(`indexable route ${path} is missing from the prerender route list`);
    }
  }
  if (blogArticles.length < 8) {
    metadataFailures.push(`expected at least 8 blog articles for the sitemap, found ${blogArticles.length}`);
  }
  if (expectedSitemapUrls.length !== requiredSitemapCount) {
    metadataFailures.push(
      `expected ${requiredSitemapCount} indexable routes, found ${expectedSitemapUrls.length}`,
    );
  }
  if (sitemapUrlBlocks.length !== requiredSitemapCount) {
    metadataFailures.push(
      `expected ${requiredSitemapCount} <url> entries, found ${sitemapUrlBlocks.length}`,
    );
  }

  for (const [index, block] of sitemapUrlBlocks.entries()) {
    const locMatches = [...block.matchAll(/<loc\b[^>]*>([\s\S]*?)<\/loc>/gi)];
    if (locMatches.length !== 1) {
      metadataFailures.push(
        `<url> entry ${index + 1} must contain exactly one <loc>, found ${locMatches.length}`,
      );
      continue;
    }

    const location = locMatches[0][1];
    if (!location || location !== location.trim() || /\s/.test(location)) {
      metadataFailures.push(`<loc> in <url> entry ${index + 1} is empty or contains whitespace`);
      continue;
    }

    let parsedLocation;
    try {
      parsedLocation = new URL(location);
    } catch {
      metadataFailures.push(`<loc> in <url> entry ${index + 1} is not a valid absolute URL`);
      continue;
    }
    if (parsedLocation.protocol !== 'https:' || parsedLocation.origin !== configuredSiteUrl.origin) {
      metadataFailures.push(
        `<loc> in <url> entry ${index + 1} must use https://${configuredSiteUrl.host}`,
      );
      continue;
    }
    actualSitemapUrls.push(location);
  }

  if (new Set(actualSitemapUrls).size !== actualSitemapUrls.length) {
    metadataFailures.push('sitemap contains duplicate <loc> values');
  }
  actualSitemapUrls.sort();

  if (JSON.stringify(actualSitemapUrls) !== JSON.stringify(expectedSitemapUrls)) {
    metadataFailures.push('sitemap URLs do not match the public route list');
  }
  if (!robots.split(/\r?\n/).includes(expectedSitemapDirective)) {
    metadataFailures.push('robots.txt is missing the configured sitemap URL');
  }
  if (sitemapExcludedPaths.some((path) => sitemap.includes(new URL(path, site.url).toString()))) {
    metadataFailures.push('sitemap contains an excluded route (/download/start, /404, or /ads.txt)');
  }

  for (const route of prerenderRoutes) {
    const html = await readFile(resolve(outputDirectory, route.output), 'utf8');
    const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])(?=[^>]*\bhref=["']([^"']+)["'])[^>]*>/i)?.[1];
    const expectedCanonical = new URL(route.path, site.url).toString();
    const expectedTitle = normalizeText(getPageTitle(route.seo));
    const expectedDescription = normalizeText(route.seo.description);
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
    console.info(
      `PASS sitemap (${sitemapUrlBlocks.length} valid URLs), canonical URLs, robots directive, static ads.txt; /download/start, 404, and /ads.txt excluded from sitemap`,
    );
  }
} finally {
  await vite.close();
}
