import { useEffect } from 'react';
import { ads } from '../config/ads';

type AdSlotProps = { placement: keyof typeof ads.slots };

export function AdSlot({ placement }: AdSlotProps) {
  const slot = ads.slots[placement];
  const configured =
    ads.enabled &&
    ads.approved &&
    /^ca-pub-\d+$/.test(ads.publisherId) &&
    /^\d+$/.test(slot);

  useEffect(() => {
    if (!configured) return;
    let script = document.querySelector<HTMLScriptElement>('script[data-sruti-adsense]');
    if (!script) {
      script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.srutiAdsense = 'true';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ads.publisherId)}`;
      script.onerror = () => console.error('Unable to load the configured AdSense script.');
      document.head.append(script);
    }

    type AdsWindow = Window & { adsbygoogle?: Record<string, unknown>[] };
    const adsWindow = window as AdsWindow;
    adsWindow.adsbygoogle ??= [];
    adsWindow.adsbygoogle.push({});
  }, [configured, slot]);

  if (!configured) return null;

  return (
    <aside className="ad-slot" aria-label="Advertisement">
      <span>Advertisement</span>
      <ins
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
