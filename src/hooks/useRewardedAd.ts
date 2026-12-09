import { useCallback, useEffect, useRef, useState } from 'react';
import { ads } from '../config/ads';
import { CONSENT_EVENT, hasAdConsent } from '../lib/consent';

export type RewardedAdState =
  | 'idle'
  | 'loading'
  | 'ready'
  | 'unavailable'
  | 'playing'
  | 'rewarded'
  | 'closed';

type GPTSlot = {
  addService: (service: GPTPubAds) => GPTSlot;
};

type GPTRewardedEvent = {
  slot: GPTSlot;
  makeRewardedVisible?: () => void;
};

type GPTPubAds = {
  addEventListener: (
    name: 'rewardedSlotReady' | 'rewardedSlotGranted' | 'rewardedSlotClosed',
    listener: (event: GPTRewardedEvent) => void,
  ) => void;
  removeEventListener: (
    name: 'rewardedSlotReady' | 'rewardedSlotGranted' | 'rewardedSlotClosed',
    listener: (event: GPTRewardedEvent) => void,
  ) => void;
};

type GPT = {
  apiReady?: boolean;
  cmd: Array<() => void>;
  pubads?: () => GPTPubAds;
  enableServices?: () => void;
  defineOutOfPageSlot?: (path: string, format: string) => GPTSlot | null;
  destroySlots?: (slots?: GPTSlot[]) => boolean;
  display?: (slot: GPTSlot) => void;
  enums?: { OutOfPageFormat?: { REWARDED?: string } };
};

declare global {
  interface Window {
    googletag?: GPT;
  }
}

let gptLoadPromise: Promise<GPT> | null = null;
let servicesEnabled = false;

function loadGPT(): Promise<GPT> {
  if (window.googletag?.apiReady) return Promise.resolve(window.googletag);
  if (gptLoadPromise) return gptLoadPromise;

  gptLoadPromise = new Promise((resolve, reject) => {
    const tag = window.googletag ?? { cmd: [] };
    window.googletag = tag;

    let script = document.querySelector<HTMLScriptElement>('script[data-sruti-gpt]');
    const scriptCreated = !script;
    if (!script) {
      script = document.createElement('script');
      script.async = true;
      script.dataset.srutiGpt = 'true';
      script.src = 'https://securepubads.g.doubleclick.net/tag/js/gpt.js';
    }

    const onLoad = () => {
      try {
        const loadedTag = window.googletag;
        if (!loadedTag) throw new Error('GPT did not initialize.');
        loadedTag.cmd.push(() => resolve(loadedTag));
      } catch (error) {
        reject(error);
      }
    };
    const onError = () => {
      if (scriptCreated) script?.remove();
      reject(new Error('Unable to load Google Publisher Tag.'));
    };

    script.addEventListener('load', onLoad, { once: true });
    script.addEventListener('error', onError, { once: true });
    if (scriptCreated) document.head.append(script);
  });

  gptLoadPromise.catch(() => {
    gptLoadPromise = null;
  });
  return gptLoadPromise;
}

export function useRewardedAd(pathname: string) {
  const [state, setState] = useState<RewardedAdState>('idle');
  const readyEventRef = useRef<GPTRewardedEvent | null>(null);

  useEffect(() => {
    let disposed = false;
    let generation = 0;
    let timeout: number | undefined;
    let activeTag: GPT | null = null;
    let activeSlot: GPTSlot | null = null;
    let activePubAds: GPTPubAds | null = null;
    let rewarded = false;
    let timedOut = false;
    const listeners: Array<{
      name: 'rewardedSlotReady' | 'rewardedSlotGranted' | 'rewardedSlotClosed';
      listener: (event: GPTRewardedEvent) => void;
    }> = [];

    function clearTimeoutHandle() {
      if (timeout !== undefined) {
        window.clearTimeout(timeout);
        timeout = undefined;
      }
    }

    function destroySlot() {
      readyEventRef.current = null;
      if (!activeTag || !activeSlot) return;
      const tag = activeTag;
      const slot = activeSlot;
      const pubads = activePubAds;
      const activeListeners = [...listeners];
      activeTag = null;
      activeSlot = null;
      activePubAds = null;
      try {
        tag.cmd.push(() => {
          try {
            if (pubads) {
              activeListeners.forEach(({ name, listener }) => {
                try {
                  pubads.removeEventListener(name, listener);
                } catch {
                  // Cleanup should not prevent slot destruction.
                }
              });
            }
            tag.destroySlots?.([slot]);
          } catch {
            // GPT teardown is best-effort; the download flow is independent.
          }
        });
      } catch {
        // GPT teardown is best-effort; the download flow is independent.
      }
      listeners.length = 0;
    }

    async function initialize() {
      const currentGeneration = ++generation;
      clearTimeoutHandle();
      timedOut = false;
      destroySlot();
      rewarded = false;
      setState('idle');

      if (!ads.rewardedAds.enabled || !ads.rewardedAds.adUnitPath.trim()) {
        setState('unavailable');
        return;
      }

      setState('loading');
      timeout = window.setTimeout(() => {
        if (!disposed && currentGeneration === generation) {
          timedOut = true;
          setState((current) => current === 'loading' ? 'unavailable' : current);
          destroySlot();
        }
      }, ads.rewardedAds.loadTimeoutMs);

      try {
        const consentGranted = await hasAdConsent();
        if (disposed || currentGeneration !== generation || timedOut) return;
        if (!consentGranted) {
          clearTimeoutHandle();
          setState('unavailable');
          return;
        }

        const googletag = await loadGPT();
        if (disposed || currentGeneration !== generation || timedOut) return;

        try {
          googletag.cmd.push(() => {
        try {
          if (disposed || currentGeneration !== generation || timedOut) return;
          const format = googletag.enums?.OutOfPageFormat?.REWARDED;
          if (!format || !googletag.pubads || !googletag.defineOutOfPageSlot
            || !googletag.enableServices || !googletag.display) {
            clearTimeoutHandle();
            setState('unavailable');
            return;
          }

          const pubads = googletag.pubads();
          const slot = googletag.defineOutOfPageSlot(ads.rewardedAds.adUnitPath, format);
          if (!slot) {
            clearTimeoutHandle();
            setState('unavailable');
            return;
          }

          activeTag = googletag;
          activeSlot = slot;
          activePubAds = pubads;
          slot.addService(pubads);

          const readyListener = (event: GPTRewardedEvent) => {
            try {
              if (event.slot !== slot || disposed || currentGeneration !== generation) return;
              readyEventRef.current = event;
              clearTimeoutHandle();
              setState('ready');
            } catch {
              clearTimeoutHandle();
              setState('unavailable');
            }
          };
          const grantedListener = (event: GPTRewardedEvent) => {
            try {
              if (event.slot !== slot || disposed || currentGeneration !== generation) return;
              rewarded = true;
              setState('rewarded');
            } catch {
              setState('unavailable');
            }
          };
          const closedListener = (event: GPTRewardedEvent) => {
            try {
              if (event.slot !== slot || disposed || currentGeneration !== generation) return;
              if (!rewarded) setState('closed');
            } catch {
              setState('unavailable');
            }
          };
          listeners.push(
            { name: 'rewardedSlotReady', listener: readyListener },
            { name: 'rewardedSlotGranted', listener: grantedListener },
            { name: 'rewardedSlotClosed', listener: closedListener },
          );
          listeners.forEach(({ name, listener }) => pubads.addEventListener(name, listener));

          if (!servicesEnabled) {
            googletag.enableServices();
            servicesEnabled = true;
          }
          googletag.display(slot);
        } catch {
          clearTimeoutHandle();
          setState('unavailable');
        }
          });
        } catch {
          clearTimeoutHandle();
          setState('unavailable');
        }
      } catch {
        if (!disposed && currentGeneration === generation) {
          clearTimeoutHandle();
          setState('unavailable');
        }
      }
    }

    void initialize();
    window.addEventListener(CONSENT_EVENT, initialize);

    return () => {
      disposed = true;
      generation += 1;
      clearTimeoutHandle();
      window.removeEventListener(CONSENT_EVENT, initialize);
      destroySlot();
    };
  }, [pathname]);

  const showAd = useCallback(() => {
    const readyEvent = readyEventRef.current;
    if (state !== 'ready' || !readyEvent?.makeRewardedVisible) return false;
    try {
      readyEvent.makeRewardedVisible();
      setState('playing');
      return true;
    } catch {
      setState('unavailable');
      return false;
    }
  }, [state]);

  return { state, showAd };
}
