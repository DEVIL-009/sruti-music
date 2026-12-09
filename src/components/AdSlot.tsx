import { useEffect, useRef, useState } from 'react';
import { ads } from '../config/ads';
import { CONSENT_EVENT, hasAdConsent } from '../lib/consent';

type AdSlotProps = { placement: keyof typeof ads.slots };

let adScriptPromise: Promise<void> | null = null;

function loadAdScript(publisherId: string): Promise<void> {
  if (adScriptPromise) return adScriptPromise;

  adScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-sruti-adsense]');
    if (existing) {
      if (existing.dataset.loaded === 'true') resolve();
      else {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Unable to load AdSense.')), { once: true });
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
    script.onerror = () => reject(new Error('Unable to load AdSense.'));
    document.head.append(script);
  });

  adScriptPromise.catch(() => {
    adScriptPromise = null;
  });
  return adScriptPromise;
}

export function AdSlot({ placement }: AdSlotProps) {
  const slot = ads.slots[placement];
  const insRef = useRef<HTMLModElement>(null);
  const [allowed, setAllowed] = useState(false);
  const configured =
    ads.enabled &&
    /^ca-pub-\d+$/.test(ads.publisherId) &&
    /^\d+$/.test(slot.trim());

  useEffect(() => {
    let cancelled = false;
    const checkConsent = async () => {
      const consent = configured ? await hasAdConsent() : false;
      if (!cancelled) setAllowed(consent);
    };
    checkConsent();
    window.addEventListener(CONSENT_EVENT, checkConsent);
    return () => {
      cancelled = true;
      window.removeEventListener(CONSENT_EVENT, checkConsent);
    };
  }, [configured, placement, slot]);

  useEffect(() => {
    if (!allowed || !insRef.current) return;

    let cancelled = false;
    loadAdScript(ads.publisherId)
      .then(() => {
        if (cancelled || !insRef.current) return;
        const ins = insRef.current;
        if (ins.dataset.srutiPushed === 'true') return;
        ins.dataset.srutiPushed = 'true';
        type AdsWindow = Window & { adsbygoogle?: Record<string, unknown>[] };
        const adsWindow = window as AdsWindow;
        adsWindow.adsbygoogle ??= [];
        adsWindow.adsbygoogle.push({});
      })
      .catch(() => {
        if (insRef.current) insRef.current.dataset.srutiAdError = 'true';
      });

    return () => {
      cancelled = true;
    };
  }, [allowed]);

  if (!configured || !allowed) return null;

  return (
    <aside className="ad-slot" aria-label="Advertisement">
      <span>Advertisement</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ads.publisherId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
