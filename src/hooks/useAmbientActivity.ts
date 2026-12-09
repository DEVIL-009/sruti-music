import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export function useAmbientActivity<T extends HTMLElement>(): {
  ref: RefObject<T>;
  isActive: boolean;
} {
  const ref = useRef<T>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window === 'undefined' || typeof document === 'undefined') return;

    const reducedMotion = typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : undefined;
    let isIntersecting = typeof IntersectionObserver === 'undefined';

    const updateActivity = () => {
      setIsActive(isIntersecting && !document.hidden && !reducedMotion?.matches);
    };

    const observer = typeof IntersectionObserver === 'undefined'
      ? undefined
      : new IntersectionObserver(([entry]) => {
        isIntersecting = entry.isIntersecting;
        updateActivity();
      }, { rootMargin: '120px 0px' });

    observer?.observe(element);
    document.addEventListener('visibilitychange', updateActivity);
    reducedMotion?.addEventListener('change', updateActivity);
    updateActivity();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateActivity);
      reducedMotion?.removeEventListener('change', updateActivity);
    };
  }, []);

  return { ref, isActive };
}
