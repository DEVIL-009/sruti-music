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
  return (
    <article className={`feature-visual-card ${className}`} data-reveal="scale">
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
    </article>
  );
}
