import { useEffect } from 'react';
import { site } from '../config/site';
import { getPageJsonLd, getPageTitle, type PageSeo } from '../config/seo';

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(value: Record<string, unknown>): string {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => ({
    '<': '\\u003c',
    '>': '\\u003e',
    '&': '\\u0026',
    '\u2028': '\\u2028',
    '\u2029': '\\u2029',
  })[character] ?? character);
}

export function getCanonicalUrl(path: string, enabled = true): string | null {
  if (!enabled || !site.url.trim()) return null;
  try {
    const base = new URL(site.url);
    if (base.protocol !== 'https:' && base.protocol !== 'http:') return null;
    return new URL(path, base).toString();
  } catch {
    return null;
  }
}

export function renderPageHead(page: PageSeo): string {
  const title = getPageTitle(page);
  const canonical = getCanonicalUrl(page.path, page.canonical !== false);
  const tags = [
    `<title>${escapeAttribute(title)}</title>`,
    `<meta name="description" content="${escapeAttribute(page.description)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${escapeAttribute(title)}" />`,
    `<meta property="og:description" content="${escapeAttribute(page.description)}" />`,
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${escapeAttribute(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttribute(page.description)}" />`,
  ];

  if (canonical) {
    tags.push(`<link rel="canonical" href="${escapeAttribute(canonical)}" />`);
    tags.push(`<meta property="og:url" content="${escapeAttribute(canonical)}" />`);
    tags.push(`<meta name="twitter:url" content="${escapeAttribute(canonical)}" />`);
  }
  if (page.noindex) tags.push('<meta name="robots" content="noindex,follow" />');
  for (const jsonLd of getPageJsonLd(page)) {
    const serialized = serializeJsonLd(jsonLd);
    tags.push(`<script type="application/ld+json" data-page-jsonld>${serialized}</script>`);
  }

  return tags.join('\n    ');
}

export function PageMeta({ page }: { page: PageSeo }) {
  useEffect(() => {
    const title = getPageTitle(page);
    document.title = title;

    function setMeta(selector: string, key: 'name' | 'property', value: string, content: string) {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(key, value);
        document.head.append(tag);
      }
      tag.content = content;
    }

    function removeMeta(selector: string) {
      document.querySelector(selector)?.remove();
    }

    setMeta('meta[name="description"]', 'name', 'description', page.description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', page.description);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', page.description);

    if (page.noindex) setMeta('meta[name="robots"]', 'name', 'robots', 'noindex,follow');
    else removeMeta('meta[name="robots"]');

    document.querySelectorAll('script[data-page-jsonld]').forEach((script) => script.remove());
    for (const jsonLd of getPageJsonLd(page)) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.pageJsonld = 'true';
      script.textContent = serializeJsonLd(jsonLd);
      document.head.append(script);
    }

    const canonicalUrl = getCanonicalUrl(page.path, page.canonical !== false);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalUrl) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.append(canonical);
      }
      canonical.href = canonicalUrl;
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);
    } else {
      canonical?.remove();
      removeMeta('meta[property="og:url"]');
      removeMeta('meta[name="twitter:url"]');
    }
  }, [page]);

  return null;
}
