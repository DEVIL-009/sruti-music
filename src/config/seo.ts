import { site } from './site';
import { blogArticles, type BlogArticle } from '../data/blog';
import { currentRelease, downloadUrl } from './release';

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  headingText: string;
  noindex?: boolean;
  canonical?: boolean;
  jsonLd?: Record<string, unknown>[];
};

type PrerenderRoute = {
  path: string;
  output: string;
  seo: PageSeo;
  sitemap: boolean;
};

export const pageSeo = {
  home: {
    title: 'Sruti: Free Android Music Player | Your Music. Your Rules.',
    description: site.defaultDescription,
    path: '/',
    headingText: 'Your music. Your rules.',
  },
  features: {
    title: 'Features',
    description: 'Explore the music player features described for Sruti.',
    path: '/features',
    headingText: 'Music that feels like yours.',
  },
  download: {
    title: 'Download',
    description: 'Get the latest available official Sruti Android APK.',
    path: '/download',
    headingText: 'Your next listen starts here.',
  },
  changelog: {
    title: "What's new",
    description: 'Release notes and updates for Sruti.',
    path: '/changelog',
    headingText: 'A listening experience, always evolving.',
  },
  faq: {
    title: 'FAQ & Help',
    description: 'Answers about Sruti, music playback, installation and privacy.',
    path: '/faq',
    headingText: 'A little help for the way you listen.',
  },
  about: {
    title: 'About',
    description: 'Learn about Sruti, an Android music player for your personal listening experience.',
    path: '/about',
    headingText: 'Your music. Your way.',
  },
  contact: {
    title: 'Contact & Support',
    description: 'Contact Sruti support using the website contact form, which sends messages through EmailJS.',
    path: '/contact',
    headingText: 'Let’s talk music.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How the Sruti website handles hosting logs, EmailJS contact submissions, consent storage, optional advertising, and third-party links.',
    path: '/privacy',
    headingText: 'Privacy, with clarity.',
  },
  terms: {
    title: 'Terms of Use',
    description: 'Terms for using this independent Sruti website, downloading the app from official releases, and following third-party links.',
    path: '/terms',
    headingText: 'Straightforward terms.',
  },
  blog: {
    title: 'Guides and articles',
    description: 'Practical guides for Android music playback, Sruti, playlists and personal music libraries.',
    path: '/blog',
    headingText: 'Guides for your music and Android.',
  },
  downloadStart: {
    title: 'Your download is starting',
    description: 'Prepare and download the official Sruti Android APK.',
    path: '/download/start',
    headingText: 'Your download is starting.',
    noindex: true,
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you’re looking for could not be found.',
    path: '/404',
    headingText: 'This page isn’t here.',
    noindex: true,
    canonical: false,
  },
} satisfies Record<string, PageSeo>;

function getSiteBaseUrl(): URL | null {
  try {
    const url = new URL(site.url);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
  } catch {
    return null;
  }
}

export function getPageJsonLd(page: PageSeo): Record<string, unknown>[] {
  const schemas: Record<string, unknown>[] = [];
  const baseUrl = getSiteBaseUrl();

  if (site.name.trim() && baseUrl) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: site.name,
      url: site.url.trim(),
    });
  }

  if (site.ownerName.trim()) {
    const sameAs = site.socialLinks
      .map(({ url }) => {
        try {
          const parsed = new URL(url);
          return parsed.protocol === 'https:' ? parsed.toString() : null;
        } catch {
          return null;
        }
      })
      .filter((url): url is string => url !== null);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: site.ownerName.trim(),
      ...(baseUrl ? { url: baseUrl.toString() } : {}),
      ...(sameAs.length ? { sameAs } : {}),
    });
  }

  if ((page.path === '/' || page.path === '/download')
    && site.name.trim() && baseUrl && currentRelease.version.trim() && downloadUrl) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: site.name,
      applicationCategory: 'MusicApplication',
      operatingSystem: 'Android 8.0 and up',
      offers: {
        price: '0',
        priceCurrency: 'USD',
      },
      softwareVersion: currentRelease.version,
      downloadUrl,
      image: new URL('/assets/sruti-logo.png', baseUrl).toString(),
    });
  }

  return [...schemas, ...(page.jsonLd ?? [])];
}

export function getPageTitle(page: PageSeo): string {
  const suffix = `— ${site.name}`;
  if (page.path === '/') return page.title;
  return page.title.endsWith(suffix) ? page.title : `${page.title} ${suffix}`;
}

export function getBlogArticleSeo(article: BlogArticle): PageSeo {
  const path = `/blog/${article.slug}`;
  let baseUrl: URL | null = null;
  try {
    const parsedUrl = new URL(site.url);
    if (parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:') baseUrl = parsedUrl;
  } catch {
    baseUrl = null;
  }
  const canonical = baseUrl ? new URL(path, baseUrl).toString() : undefined;
  const breadcrumbItems = [
    { name: 'Home', item: baseUrl ? new URL('/', baseUrl).toString() : '/' },
    { name: 'Blog', item: baseUrl ? new URL('/blog', baseUrl).toString() : '/blog' },
    { name: article.title, item: canonical ?? path },
  ];

  return {
    title: article.title,
    description: article.description,
    path,
    headingText: article.title,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        datePublished: article.published,
        dateModified: article.updated,
        author: {
          '@type': 'Organization',
          name: site.authorName || 'Sruti team',
        },
        mainEntityOfPage: canonical,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: item.item,
        })),
      },
    ],
  };
}

export const prerenderRoutes = [
  { path: '/', output: 'index.html', seo: pageSeo.home, sitemap: true },
  { path: '/features', output: 'features/index.html', seo: pageSeo.features, sitemap: true },
  { path: '/download', output: 'download/index.html', seo: pageSeo.download, sitemap: true },
  { path: '/changelog', output: 'changelog/index.html', seo: pageSeo.changelog, sitemap: true },
  { path: '/faq', output: 'faq/index.html', seo: pageSeo.faq, sitemap: true },
  { path: '/about', output: 'about/index.html', seo: pageSeo.about, sitemap: true },
  { path: '/contact', output: 'contact/index.html', seo: pageSeo.contact, sitemap: true },
  { path: '/privacy', output: 'privacy/index.html', seo: pageSeo.privacy, sitemap: true },
  { path: '/terms', output: 'terms/index.html', seo: pageSeo.terms, sitemap: true },
  { path: '/download/start', output: 'download/start/index.html', seo: pageSeo.downloadStart, sitemap: false },
  { path: '/blog', output: 'blog/index.html', seo: pageSeo.blog, sitemap: true },
  ...blogArticles.map((article) => ({
    path: `/blog/${article.slug}`,
    output: `blog/${article.slug}/index.html`,
    seo: getBlogArticleSeo(article),
    sitemap: true,
  })),
] as const satisfies readonly PrerenderRoute[];
