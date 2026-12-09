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
  ] = await Promise.all([
    vite.ssrLoadModule('/src/config/seo.ts'),
    vite.ssrLoadModule('/src/App.tsx'),
    vite.ssrLoadModule('/scripts/router-ssr.ts'),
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
} finally {
  await vite.close();
}
