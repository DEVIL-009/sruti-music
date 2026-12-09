import { useEffect, useRef } from 'react';
import { useAmbientActivity } from '../hooks/useAmbientActivity';

const barHeights = [8, 14, 10, 19, 12, 16, 9];

export function MusicDivider() {
  const { ref, isActive } = useAmbientActivity<HTMLDivElement>();
  const vinylRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isActive) return;
    const vinyl = vinylRef.current;
    const root = ref.current;
    if (!vinyl || !root) return;

    let cancelled = false;
    let animations: Array<{ play: () => void; revert: () => void }> = [];

    void import('animejs').then(({ animate, stagger }) => {
      if (cancelled) return;
      const bars = Array.from(root.querySelectorAll<HTMLElement>('.music-divider__bar'));
      animations = [
        animate(bars, {
          scaleY: [0.32, 1],
          delay: stagger(100),
          duration: 900,
          ease: 'inOut(2)',
          alternate: true,
          loop: true,
          autoplay: false,
        }),
        animate(vinyl, {
          rotate: 360,
          duration: 26000,
          ease: 'linear',
          loop: true,
          autoplay: false,
        }),
      ];
      animations.forEach((animation) => animation.play());
    }).catch((error: unknown) => {
      if (!cancelled) console.error('Unable to initialize the music divider animation.', error);
    });

    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.revert());
    };
  }, [isActive, ref]);

  return (
    <div ref={ref} className="music-divider container" aria-hidden="true">
      <span className="music-divider__bars">
        {barHeights.map((height, index) => (
          <span
            className="music-divider__bar"
            key={index}
            style={{ height: `${height}px` }}
          />
        ))}
      </span>
      <span className="music-divider__vinyl" ref={vinylRef}>
        <span />
      </span>
      <span className="music-divider__bars">
        {barHeights.slice().reverse().map((height, index) => (
          <span
            className="music-divider__bar"
            key={index}
            style={{ height: `${height}px` }}
          />
        ))}
      </span>
    </div>
  );
}
