export type AdPlacement = 'sidebar' | 'inContent' | 'footerTop';

export const ads = {
  enabled: true,
  publisherId: 'ca-pub-5300849047423670',
  consentRequired: true,
  cmpScriptUrl: '',
  slots: {
    sidebar: '',
    inContent: '',
    footerTop: '',
  },
  rewardedAds: {
    enabled: false,
    adUnitPath: '',
    loadTimeoutMs: 3000,
  },
};

export const maxAdSlotsPerPage = 3;

export const adPlacementAllowList: Record<string, readonly AdPlacement[]> = {
  '/features': ['sidebar', 'inContent'],
  '/faq': ['sidebar', 'inContent'],
  '/changelog': ['sidebar', 'footerTop'],
  '/blog': ['sidebar', 'inContent'],
  '/blog/:slug': ['sidebar', 'inContent'],
  '/download': [],
  '/download/start': [],
};

export function isAdPlacementAllowed(pathname: string, placement: AdPlacement): boolean {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const allowedPlacements = normalizedPath.startsWith('/blog/')
    ? adPlacementAllowList['/blog/:slug']
    : adPlacementAllowList[normalizedPath] ?? [];
  return allowedPlacements.includes(placement) && allowedPlacements.length <= maxAdSlotsPerPage;
}
