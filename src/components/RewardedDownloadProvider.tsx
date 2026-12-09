import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ads } from '../config/ads';
import { downloadUrl, getOfficialReleaseDownloadUrl } from '../config/release';
import { useRewardedAd } from '../hooks/useRewardedAd';

type DownloadContextValue = {
  requestDownload: (url?: string, trigger?: HTMLElement | null) => void;
};

const DownloadContext = createContext<DownloadContextValue | null>(null);

export function useRewardedDownload() {
  const context = useContext(DownloadContext);
  if (context) return context;
  return {
    requestDownload: (url?: string) => {
      const officialUrl = getOfficialReleaseDownloadUrl(url ?? downloadUrl ?? '');
      if (officialUrl) window.location.assign(officialUrl);
    },
  };
}

export function RewardedDownloadProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { state, showAd } = useRewardedAd(pathname);
  const [modalOpen, setModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const pendingUrlRef = useRef<string | null>(null);

  const goToCountdown = useCallback(() => {
    const url = pendingUrlRef.current ?? downloadUrl;
    const trigger = triggerRef.current;
    setModalOpen(false);
    navigate('/download/start', { state: { downloadUrl: url } });
    window.requestAnimationFrame(() => {
      if (trigger?.isConnected && trigger.getClientRects().length > 0) trigger.focus();
      else document.querySelector<HTMLElement>('[data-download-start-heading]')?.focus();
    });
  }, [navigate]);

  useEffect(() => {
    if (state === 'rewarded') {
      setModalOpen(false);
      const url = pendingUrlRef.current;
      if (url) window.location.assign(url);
    } else if (modalOpen && (state === 'closed' || state === 'unavailable')) {
      goToCountdown();
    }
  }, [goToCountdown, modalOpen, state]);

  useEffect(() => {
    if (!modalOpen) return;
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setModalOpen(false);
        window.requestAnimationFrame(() => {
          if (triggerRef.current?.isConnected) triggerRef.current.focus();
        });
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const elements = dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [goToCountdown, modalOpen]);

  const requestDownload = useCallback((url?: string, trigger?: HTMLElement | null) => {
    const officialUrl = getOfficialReleaseDownloadUrl(url ?? downloadUrl ?? '');
    if (!officialUrl) {
      navigate('/download/start');
      return;
    }
    pendingUrlRef.current = officialUrl;
    triggerRef.current = trigger ?? null;

    if (!ads.rewardedAds.enabled || state !== 'ready') {
      goToCountdown();
      return;
    }
    setModalOpen(true);
  }, [goToCountdown, navigate, state]);

  function watchAd() {
    if (!showAd()) goToCountdown();
  }

  return (
    <DownloadContext.Provider value={{ requestDownload }}>
      {children}
      {modalOpen && (
        <div className="rewarded-modal-backdrop" role="presentation">
          <div
            ref={dialogRef}
            className="rewarded-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rewarded-modal-title"
            aria-describedby="rewarded-modal-description"
          >
            <h2 id="rewarded-modal-title">Skip the wait</h2>
            <p id="rewarded-modal-description">
              Skip the wait: watch a short ad to start your download now.
            </p>
            <div className="rewarded-modal__actions">
              <button type="button" className="button button--primary" onClick={watchAd}>
                Watch ad
              </button>
              <button type="button" className="button button--secondary" onClick={goToCountdown}>
                No thanks, continue
              </button>
            </div>
          </div>
        </div>
      )}
    </DownloadContext.Provider>
  );
}
