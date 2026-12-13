import { useEffect, useState } from 'react';
import { ads } from '../config/ads';
import { analytics } from '../config/analytics';
import {
  CONSENT_EVENT,
  CONSENT_KEY,
  getLightweightConsent,
  type ConsentChoice,
} from '../lib/consent';

function setChoice(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Ads remain gated if storage is unavailable.
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function ConsentManager() {
  const cmpConfigured = Boolean(ads.cmpScriptUrl.trim());
  const consentFlowEnabled = ads.enabled || ads.rewardedAds.enabled
    || (analytics.enabled && Boolean(analytics.gtmId.trim()));
  const [cmpUnavailable, setCmpUnavailable] = useState(false);
  const [choice, setChoiceState] = useState<ConsentChoice | null>(() =>
    typeof window === 'undefined' ? null : getLightweightConsent(),
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!consentFlowEnabled || !ads.consentRequired) return;
    if (cmpConfigured) {
      if (document.querySelector<HTMLScriptElement>('script[data-sruti-cmp]')) return;
      const script = document.createElement('script');
      script.async = true;
      script.dataset.srutiCmp = 'true';
      script.src = ads.cmpScriptUrl;
      script.onload = () => {
        const interval = window.setInterval(() => {
          window.dispatchEvent(new Event(CONSENT_EVENT));
        }, 500);
        window.setTimeout(() => window.clearInterval(interval), 10000);
      };
      script.onerror = () => {
        setCmpUnavailable(true);
        setOpen(true);
      };
      document.head.append(script);
      return;
    }

    if (!choice) setOpen(true);
  }, [choice, cmpConfigured, consentFlowEnabled]);

  useEffect(() => {
    function openConsent() {
      const tcfWindow = window as Window & {
        __tcfapi?: (
          command: 'displayConsentUi',
          version: number,
          callback: (result: unknown, success: boolean) => void,
        ) => void;
      };
      if (cmpConfigured && !cmpUnavailable && tcfWindow.__tcfapi) {
        tcfWindow.__tcfapi('displayConsentUi', 2, () => {
          window.dispatchEvent(new Event(CONSENT_EVENT));
        });
      } else {
        setOpen(true);
      }
    }
    window.addEventListener('sruti-open-consent', openConsent);
    return () => window.removeEventListener('sruti-open-consent', openConsent);
  }, [cmpConfigured, cmpUnavailable]);

  function updateChoice(nextChoice: ConsentChoice) {
    setChoice(nextChoice);
    setChoiceState(nextChoice);
    setOpen(false);
  }

  if (!consentFlowEnabled || !ads.consentRequired || (cmpConfigured && !cmpUnavailable) || !open) return null;

  return (
    <aside className="consent-banner" role="dialog" aria-label="Privacy and advertising choices" aria-modal="false">
      <div className="consent-banner__copy">
        <strong>Privacy choices</strong>
        <p>Accepting permits consent-gated Google advertising services and Google Tag Manager or analytics tags. Rejecting keeps consent-gated ads and analytics off. You can change this choice later.</p>
      </div>
      <div className="consent-banner__actions">
        <button type="button" className="button button--secondary" onClick={() => updateChoice('rejected')}>
          Reject
        </button>
        <button type="button" className="button button--primary" onClick={() => updateChoice('accepted')}>
          Accept
        </button>
      </div>
    </aside>
  );
}
