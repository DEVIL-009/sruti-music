import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const motionQueries = {
  desktop: '(min-width: 901px)',
  tablet: '(min-width: 701px) and (max-width: 900px)',
  mobile: '(max-width: 700px)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};

export function MotionEngine() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    let cancelled = false;
    let revert = () => {};

    async function initializeMotion() {
      try {
        const [
          { createScope },
          { playHeroTimeline },
          {
            animateAmbientMotion,
            animateClickFeedback,
            animateScrollParallax,
            animateScrollReveals,
          },
        ] = await Promise.all([
          import('animejs'),
          import('../animations/heroTimeline'),
          import('../animations/scrollAnimations'),
        ]);
        if (cancelled) return;

        const root = document.querySelector<HTMLElement>('.route-transition');
        if (!root) return;

        const scope = createScope({
          root,
          defaults: { ease: 'out(4)' },
          mediaQueries: motionQueries,
        });
        revert = () => scope.revert();

        scope.add((context) => {
          if (!context) return;
          if (context.matches.reducedMotion) {
            root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
              element.classList.add('is-visible');
            });
            root.querySelectorAll<HTMLElement>('[data-motion-active]').forEach((element) => {
              element.classList.remove('is-active');
            });
            return;
          }

          const isMobile = context.matches.mobile;
          const heroTimeline = playHeroTimeline({ root, isMobile });
          const ambientMotion = animateAmbientMotion(root, isMobile, scope);
          const stopClickFeedback = animateClickFeedback(root, scope);
          const stopParallax = animateScrollParallax(root, isMobile, scope);
          const stopReveals = animateScrollReveals(root, isMobile, scope);
          const activityObserver = typeof IntersectionObserver === 'undefined'
            ? undefined
            : new IntersectionObserver((entries) => {
              for (const entry of entries) {
                entry.target.classList.toggle('is-active', entry.isIntersecting);
              }
            }, { rootMargin: '80px 0px' });

          root.querySelectorAll<HTMLElement>('[data-motion-active]').forEach((element) => {
            if (activityObserver) activityObserver.observe(element);
            else element.classList.add('is-active');
          });

          function handleVisibilityChange() {
            document.documentElement.classList.toggle('document-hidden', document.hidden);
            if (document.hidden) {
              heroTimeline?.pause();
              ambientMotion.pause();
            } else {
              heroTimeline?.resume();
              ambientMotion.resume();
            }
          }

          handleVisibilityChange();
          document.addEventListener('visibilitychange', handleVisibilityChange);

          return () => {
            stopReveals();
            stopParallax();
            stopClickFeedback();
            ambientMotion.revert();
            activityObserver?.disconnect();
            document.removeEventListener('visibilitychange', handleVisibilityChange);
          };
        });
      } catch (error) {
        if (!cancelled) console.error('Unable to initialize page animations.', error);
      }
    }

    void initializeMotion();
    return () => {
      cancelled = true;
      revert();
    };
  }, [pathname]);

  return null;
}
