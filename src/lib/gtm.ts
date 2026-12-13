import { analytics } from '../config/analytics';
import { ads } from '../config/ads';
import { getLightweightConsent, hasAdConsent } from './consent';

type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

let loadAttempted = false;
let gtmAvailable = false;
let consentCheck = 0;
let trackingAllowed = false;

function isConfigured(): boolean {
  return analytics.enabled && Boolean(analytics.gtmId.trim());
}

function loadGtm(): boolean {
  if (loadAttempted) return gtmAvailable;
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;

  loadAttempted = true;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

    if (!document.querySelector('script[data-sruti-gtm]')) {
      const script = document.createElement('script');
      script.async = true;
      script.dataset.srutiGtm = 'true';
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(analytics.gtmId)}`;
      script.onerror = () => {
        gtmAvailable = false;
        trackingAllowed = false;
      };
      document.head.append(script);
    }

    gtmAvailable = true;
    trackingAllowed = true;
  } catch {
    gtmAvailable = false;
    trackingAllowed = false;
  }
  return gtmAvailable;
}

export function syncGtmConsent(): void {
  if (!isConfigured() || typeof window === 'undefined' || typeof document === 'undefined') return;

  if (!ads.cmpScriptUrl.trim()) {
    if (getLightweightConsent() !== 'accepted') {
      trackingAllowed = false;
      consentCheck += 1;
      return;
    }
    if (loadAttempted && gtmAvailable) {
      trackingAllowed = true;
      return;
    }
  }

  trackingAllowed = false;
  const checkId = ++consentCheck;
  void hasAdConsent()
    .then((granted) => {
      if (checkId !== consentCheck || !granted || !isConfigured()) return;
      trackingAllowed = loadGtm();
    })
    .catch(() => {
      if (checkId === consentCheck) trackingAllowed = false;
    });
}

export function pushSpaPageView(path: string, title: string): void {
  if (!trackingAllowed || typeof window === 'undefined') return;
  try {
    window.dataLayer?.push({
      event: 'spa_page_view',
      page_path: path,
      page_title: title,
    });
  } catch {
    trackingAllowed = false;
  }
}
