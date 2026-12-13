import { blogArticles } from '../data/blog';
import { getBlogArticleSeo, pageSeo, type PageSeo } from './seo';

type PrerenderRoute = {
  path: string;
  output: string;
  seo: PageSeo;
  sitemap: boolean;
};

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
  {
    path: '/download/start',
    output: 'download/start/index.html',
    seo: pageSeo.downloadStart,
    sitemap: false,
  },
  { path: '/blog', output: 'blog/index.html', seo: pageSeo.blog, sitemap: true },
  ...blogArticles.map((article) => ({
    path: `/blog/${article.slug}`,
    output: `blog/${article.slug}/index.html`,
    seo: getBlogArticleSeo(article),
    sitemap: true,
  })),
] satisfies readonly PrerenderRoute[];
