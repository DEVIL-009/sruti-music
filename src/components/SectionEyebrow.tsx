import { useEffect, useRef } from 'react';
import { useAmbientActivity } from '../hooks/useAmbientActivity';

type SectionEyebrowProps = {
  children: string;
  index: number;
  total: number;
};

export function SectionEyebrow({ children, index, total }: SectionEyebrowProps) {
  const { ref, isActive } = useAmbientActivity<HTMLSpanElement>();
  const progressRef = useRef<HTMLSpanElement>(null);
  const progress = Math.max(0, Math.min(1, index / total));

  useEffect(() => {
    if (!isActive || !progressRef.current) return;

    let cancelled = false;
    let animation: { play: () => void; revert: () => void } | undefined;

    void import('animejs').then(({ animate }) => {
      if (cancelled || !progressRef.current) return;
      animation = animate(progressRef.current, {
        scaleX: [0, 1],
        duration: 720,
        ease: 'out(3)',
        autoplay: false,
      });
      animation.play();
    }).catch((error: unknown) => {
      if (!cancelled) console.error('Unable to initialize section progress detail.', error);
    });

    return () => {
      cancelled = true;
      animation?.revert();
    };
  }, [isActive]);

  return (
    <span ref={ref} className="section-eyebrow">
      <span className="eyebrow">{children}</span>
      <span className="section-eyebrow__meta" aria-hidden="true">
        <span className="section-eyebrow__count">
          {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <span className="section-eyebrow__track">
          <span
            ref={progressRef}
            className="section-eyebrow__fill"
            style={{ width: `${progress * 100}%` }}
          />
        </span>
      </span>
    </span>
  );
}
