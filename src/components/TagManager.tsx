import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { analytics } from '../config/analytics';
import { CONSENT_EVENT } from '../lib/consent';
import { pushSpaPageView, syncGtmConsent } from '../lib/gtm';

export function TagManager() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (!analytics.enabled || !analytics.gtmId.trim()) return;

    const handleConsentChange = () => syncGtmConsent();
    window.addEventListener(CONSENT_EVENT, handleConsentChange);
    syncGtmConsent();
    return () => window.removeEventListener(CONSENT_EVENT, handleConsentChange);
  }, []);

  useEffect(() => {
    if (!analytics.enabled || !analytics.gtmId.trim()) return;
    if (previousPath.current === pathname) return;

    previousPath.current = pathname;
    const timer = window.setTimeout(() => {
      pushSpaPageView(pathname, document.title);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
