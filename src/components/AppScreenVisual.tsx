import type { ImgHTMLAttributes } from 'react';

type AppScreenVisualProps = {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  loading?: ImgHTMLAttributes<HTMLImageElement>['loading'];
  fetchPriority?: ImgHTMLAttributes<HTMLImageElement>['fetchPriority'];
  width?: number;
  height?: number;
};

export function AppScreenVisual({
  src,
  alt,
  caption,
  className = '',
  loading = 'lazy',
  fetchPriority,
  width = 1280,
  height = 2856,
}: AppScreenVisualProps) {
  const fetchPriorityAttributes = fetchPriority ? { fetchpriority: fetchPriority } : {};

  return (
    <figure className={`app-screen-visual ${className}`}>
      <div className="app-screen-visual__frame" data-motion-float>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          {...fetchPriorityAttributes}
          decoding="async"
        />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
