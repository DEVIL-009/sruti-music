import { useEffect, useRef } from 'react';
import { AppScreenVisual } from './AppScreenVisual';

type FeatureVisualCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  className: string;
  image: string;
  imageAlt: string;
};

export function FeatureVisualCard({
  eyebrow,
  title,
  description,
  className,
  image,
  imageAlt,
}: FeatureVisualCardProps) {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tiltTarget = tiltRef.current;
    if (!tiltTarget) return;

    const desktopPointer = window.matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let enabled = desktopPointer.matches && !reducedMotion.matches;
    let frame = 0;

    const resetTilt = () => {
      cancelAnimationFrame(frame);
      tiltTarget.style.setProperty('--card-tilt-x', '0deg');
      tiltTarget.style.setProperty('--card-tilt-y', '0deg');
      tiltTarget.style.setProperty('--card-glare-opacity', '0');
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType !== 'mouse') return;
      const bounds = tiltTarget.getBoundingClientRect();
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      const tiltX = Math.max(-4, Math.min(4, -vertical * 8));
      const tiltY = Math.max(-5, Math.min(5, horizontal * 10));

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        tiltTarget.style.setProperty('--card-tilt-x', `${tiltX}deg`);
        tiltTarget.style.setProperty('--card-tilt-y', `${tiltY}deg`);
        tiltTarget.style.setProperty('--card-glare-opacity', '0.42');
        tiltTarget.style.setProperty('--card-glare-x', `${(horizontal + 0.5) * 100}%`);
        tiltTarget.style.setProperty('--card-glare-y', `${(vertical + 0.5) * 100}%`);
      });
    };

    const updateAvailability = () => {
      enabled = desktopPointer.matches && !reducedMotion.matches;
      if (!enabled) resetTilt();
    };

    tiltTarget.addEventListener('pointermove', handlePointerMove);
    tiltTarget.addEventListener('pointerleave', resetTilt);
    desktopPointer.addEventListener('change', updateAvailability);
    reducedMotion.addEventListener('change', updateAvailability);

    return () => {
      tiltTarget.removeEventListener('pointermove', handlePointerMove);
      tiltTarget.removeEventListener('pointerleave', resetTilt);
      desktopPointer.removeEventListener('change', updateAvailability);
      reducedMotion.removeEventListener('change', updateAvailability);
      resetTilt();
    };
  }, []);

  return (
    <article className={`feature-visual-card ${className}`} data-reveal="scale">
      <div className="feature-visual-card__tilt" ref={tiltRef}>
        <div className="feature-visual-card__background" aria-hidden="true">
          <span className="feature-visual-card__orbit feature-visual-card__orbit--one" data-motion-orbit />
          <span className="feature-visual-card__orbit feature-visual-card__orbit--two" data-motion-orbit />
        </div>
        <AppScreenVisual
          src={image}
          alt={imageAlt}
          className="feature-visual-card__device"
        />
        <div className="feature-visual-card__copy">
          <span className="feature-visual-card__eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span className="feature-visual-card__glare" aria-hidden="true" />
      </div>
    </article>
  );
}
