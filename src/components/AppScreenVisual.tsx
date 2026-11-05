import type { ImgHTMLAttributes } from 'react';

type AppScreenVisualProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>['loading'];
};

export function AppScreenVisual({
  src,
  alt,
  caption,
  className = '',
  loading = 'lazy',
}: AppScreenVisualProps) {
  return (
    <figure className={`app-screen-visual ${className}`}>
      <div className="app-screen-visual__frame" data-motion-float>
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
