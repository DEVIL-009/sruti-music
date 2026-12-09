import { site } from './site';

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  headingText: string;
  noindex?: boolean;
  canonical?: boolean;
};

export const pageSeo = {
  home: {
    title: 'Your music. Your rules.',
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
    title: 'About Sruti',
    description: 'Learn about Sruti, an Android music player for your personal listening experience.',
    path: '/about',
    headingText: 'Your music. Your way.',
  },
  contact: {
    title: 'Contact & Support',
    description: 'Get help with Sruti or send a support inquiry.',
    path: '/contact',
    headingText: 'Let’s talk music.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'Read the Sruti website privacy policy and review current data-practice notes.',
    path: '/privacy',
    headingText: 'Privacy, with clarity.',
  },
  terms: {
    title: 'Terms of Use',
    description: 'Read the Sruti website terms of use.',
    path: '/terms',
    headingText: 'Straightforward terms.',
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

export const prerenderRoutes = [
  { path: '/', output: 'index.html', seo: 'home', sitemap: true },
  { path: '/features', output: 'features/index.html', seo: 'features', sitemap: true },
  { path: '/download', output: 'download/index.html', seo: 'download', sitemap: true },
  { path: '/changelog', output: 'changelog/index.html', seo: 'changelog', sitemap: true },
  { path: '/faq', output: 'faq/index.html', seo: 'faq', sitemap: true },
  { path: '/about', output: 'about/index.html', seo: 'about', sitemap: true },
  { path: '/contact', output: 'contact/index.html', seo: 'contact', sitemap: true },
  { path: '/privacy', output: 'privacy/index.html', seo: 'privacy', sitemap: true },
  { path: '/terms', output: 'terms/index.html', seo: 'terms', sitemap: true },
  { path: '/download/start', output: 'download/start/index.html', seo: 'downloadStart', sitemap: false },
] as const;
