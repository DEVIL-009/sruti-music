import { ads } from '../config/ads';

export type ConsentChoice = 'accepted' | 'rejected';

export const CONSENT_KEY = 'sruti-ad-consent';
export const CONSENT_EVENT = 'sruti-consent-changed';

export function getLightweightConsent(): ConsentChoice | null {
  try {
    const choice = window.localStorage.getItem(CONSENT_KEY);
    return choice === 'accepted' || choice === 'rejected' ? choice : null;
  } catch {
    return null;
  }
}

export async function hasAdConsent(): Promise<boolean> {
  if (!ads.consentRequired) return true;
  if (!ads.cmpScriptUrl.trim()) {
    return getLightweightConsent() === 'accepted';
  }

  return new Promise((resolve) => {
    const tcfWindow = window as Window & {
      __tcfapi?: (
        command: 'getTCData',
        version: number,
        callback: (
          tcData: { purpose?: { consents?: Record<string, boolean> } },
          success: boolean,
        ) => void,
      ) => void;
    };
    if (!tcfWindow.__tcfapi) {
      resolve(false);
      return;
    }
    tcfWindow.__tcfapi('getTCData', 2, (tcData, success) => {
      const consent = tcData.purpose?.consents ?? {};
      resolve(success && consent['1'] === true && consent['7'] === true);
    });
  });
}
