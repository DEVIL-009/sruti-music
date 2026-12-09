import { useEffect } from 'react';
import { AppScreenVisual } from './AppScreenVisual';
import { AmbientBackground } from './AmbientBackground';
import { appScreens } from '../data/appScreens';
import { useAmbientActivity } from '../hooks/useAmbientActivity';

export function HeroComposition() {
  const { ref, isActive } = useAmbientActivity<HTMLDivElement>();

  useEffect(() => {
    if (!isActive) return;
    const root = ref.current;
    if (!root) return;

    let cancelled = false;
    let animations: Array<{ play: () => void; revert: () => void }> = [];

    void import('animejs').then(({ animate }) => {
      if (cancelled) return;

      const glows = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-glow]'));
      const shadow = root.querySelector<HTMLElement>('[data-hero-shadow]');
      animations = [...glows, ...(shadow ? [shadow] : [])].map((element, index) => animate(element, {
        opacity: index < glows.length ? [0.12, 0.54] : [0.26, 0.48],
        duration: (index < glows.length ? 7600 : 5200) + index * 850,
        delay: index * 1100,
        ease: 'inOut(2)',
        alternate: true,
        loop: true,
        autoplay: false,
      }));
      animations.forEach((animation) => animation.play());
    }).catch((error: unknown) => {
      if (!cancelled) console.error('Unable to initialize hero atmosphere.', error);
    });

    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.revert());
    };
  }, [isActive, ref]);

  useEffect(() => {
    const root = ref.current;
    const tiltTarget = root?.querySelector<HTMLElement>('.hero-composition__tilt');
    if (!root || !tiltTarget) return;

    const desktopPointer = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const resetTilt = () => {
      cancelAnimationFrame(frame);
      tiltTarget.style.setProperty('--hero-tilt-x', '0deg');
      tiltTarget.style.setProperty('--hero-tilt-y', '0deg');
      tiltTarget.style.setProperty('--hero-glare-opacity', '0');
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !desktopPointer.matches || reducedMotion.matches) return;
      const bounds = tiltTarget.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      const tiltX = Math.max(-5, Math.min(5, -vertical * 10));
      const tiltY = Math.max(-6, Math.min(6, horizontal * 12));

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        tiltTarget.style.setProperty('--hero-tilt-x', `${tiltX}deg`);
        tiltTarget.style.setProperty('--hero-tilt-y', `${tiltY}deg`);
        tiltTarget.style.setProperty('--hero-glare-opacity', '0.5');
        tiltTarget.style.setProperty('--hero-glare-x', `${(horizontal + 0.5) * 100}%`);
        tiltTarget.style.setProperty('--hero-glare-y', `${(vertical + 0.5) * 100}%`);
      });
    };

    const updateTiltAvailability = () => {
      if (!desktopPointer.matches || reducedMotion.matches) resetTilt();
    };

    tiltTarget.addEventListener('pointermove', handlePointerMove);
    tiltTarget.addEventListener('pointerleave', resetTilt);
    desktopPointer.addEventListener('change', updateTiltAvailability);
    reducedMotion.addEventListener('change', updateTiltAvailability);

    return () => {
      tiltTarget.removeEventListener('pointermove', handlePointerMove);
      tiltTarget.removeEventListener('pointerleave', resetTilt);
      desktopPointer.removeEventListener('change', updateTiltAvailability);
      reducedMotion.removeEventListener('change', updateTiltAvailability);
      resetTilt();
    };
  }, [ref]);

  return (
    <div
      ref={ref}
      className={`hero-composition${isActive ? ' is-active' : ''}`}
    >
      <AmbientBackground className="hc-atmosphere" />
      <div className="hero-composition__glows" aria-hidden="true">
        <span className="hero-composition__glow hero-composition__glow--blue" data-hero-glow />
        <span className="hero-composition__glow hero-composition__glow--violet" data-hero-glow />
        <span className="hero-composition__glow hero-composition__glow--cyan" data-hero-glow />
        <span className="hero-composition__glow hero-composition__glow--magenta" data-hero-glow />
        <span className="hero-composition__glow hero-composition__glow--indigo" data-hero-glow />
      </div>
      <span className="hero-composition__shadow" data-hero-shadow aria-hidden="true" />
      <div className="hc-atmosphere__orbs" aria-hidden="true">
        <span className="hc-orb hc-orb--1" />
        <span className="hc-orb hc-orb--2" />
        <span className="hc-orb hc-orb--3" />
      </div>

      <div className="hero-composition__tilt">
        <AppScreenVisual
          {...appScreens.nowPlaying}
          className="hc-core app-screen-visual--hero"
          caption="Now Playing · Sruti for Android"
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
