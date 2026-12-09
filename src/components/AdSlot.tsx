import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  ads,
  isAdPlacementAllowed,
  maxAdSlotsPerPage,
  type AdPlacement,
} from '../config/ads';
import { CONSENT_EVENT, hasAdConsent } from '../lib/consent';

type AdSlotProps = { placement: AdPlacement };

const activePlacements = new Map<string, Set<AdPlacement>>();

function reservePlacement(pathname: string, placement: AdPlacement): (() => void) | null {
  const placements = activePlacements.get(pathname) ?? new Set<AdPlacement>();
  if (placements.has(placement) || placements.size >= maxAdSlotsPerPage) return null;

  placements.add(placement);
  activePlacements.set(pathname, placements);
  return () => {
    placements.delete(placement);
    if (placements.size === 0) activePlacements.delete(pathname);
  };
}

let adScriptPromise: Promise<void> | null = null;

function loadAdScript(publisherId: string): Promise<void> {
  if (adScriptPromise) return adScriptPromise;

  adScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-sruti-adsense]');
    if (existing) {
      if (existing.dataset.loaded === 'true' || existing.dataset.srutiVerification === 'true') resolve();
      else {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => {
          existing.remove();
          reject(new Error('Unable to load AdSense.'));
        }, { once: true });
      }
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.srutiAdsense = 'true';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('Unable to load AdSense.'));
    };
    document.head.append(script);
  });

  adScriptPromise.catch(() => {
    adScriptPromise = null;
  });
  return adScriptPromise;
}

export function AdSlot({ placement }: AdSlotProps) {
  const { pathname } = useLocation();
  const slot = ads.slots[placement];
  const insRef = useRef<HTMLModElement>(null);
  const [consentGranted, setConsentGranted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(placement !== 'sidebar');
  const [reservedKey, setReservedKey] = useState('');
  const [unfilled, setUnfilled] = useState(false);
  const validConfiguration =
    ads.enabled &&
    /^ca-pub-\d+$/.test(ads.publisherId) &&
    /^\d+$/.test(slot.trim()) &&
    isAdPlacementAllowed(pathname, placement);
  const isVisibleAtViewport = placement !== 'sidebar' || isDesktop;
  const claimKey = `${pathname}:${placement}`;
  const readyToRender =
    validConfiguration &&
    consentGranted &&
    isVisibleAtViewport &&
    reservedKey === claimKey &&
    !unfilled;

  useEffect(() => {
    if (placement !== 'sidebar') {
      setIsDesktop(true);
      return;
    }

    const mediaQuery = window.matchMedia('(min-width: 1100px)');
    const updateViewport = () => setIsDesktop(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, [placement]);

  useEffect(() => {
    let cancelled = false;
    const checkConsent = async () => {
      const consent = validConfiguration && isVisibleAtViewport
        ? await hasAdConsent()
        : false;
      if (!cancelled) setConsentGranted(consent);
    };
    checkConsent();
    window.addEventListener(CONSENT_EVENT, checkConsent);
    return () => {
      cancelled = true;
      window.removeEventListener(CONSENT_EVENT, checkConsent);
    };
  }, [isVisibleAtViewport, placement, slot, validConfiguration]);

  useEffect(() => {
    setReservedKey('');
    setUnfilled(false);
    if (!validConfiguration || !consentGranted || !isVisibleAtViewport) return;

    const release = reservePlacement(pathname, placement);
    if (!release) return;
    setReservedKey(claimKey);
    return () => {
      release();
      setReservedKey((current) => current === claimKey ? '' : current);
    };
  }, [claimKey, consentGranted, isVisibleAtViewport, pathname, placement, validConfiguration]);

  useEffect(() => {
    const ins = insRef.current;
    if (!readyToRender || !ins) return;

    const observer = new MutationObserver(() => {
      if (ins.dataset.adStatus === 'unfilled') setUnfilled(true);
    });
    observer.observe(ins, { attributes: true, attributeFilter: ['data-ad-status'] });

    let cancelled = false;
    loadAdScript(ads.publisherId)
      .then(() => {
        if (cancelled || ins.dataset.srutiPushed === 'true') return;
        try {
          ins.dataset.srutiPushed = 'true';
          type AdsWindow = Window & { adsbygoogle?: Record<string, unknown>[] };
          const adsWindow = window as AdsWindow;
          adsWindow.adsbygoogle ??= [];
          adsWindow.adsbygoogle.push({});
        } catch {
          setUnfilled(true);
        }
      })
      .catch(() => {
        if (!cancelled) setUnfilled(true);
      });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [readyToRender]);

  if (!readyToRender) return null;

  const sizeClass = `ad-slot--${placement}`;
  return (
    <aside className={`ad-slot ${sizeClass}`} aria-label="Advertisement">
      <span className="ad-slot__label">Advertisement</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ads.publisherId}
        data-ad-slot={slot}
        data-ad-format={placement === 'sidebar' ? 'vertical' : 'auto'}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
