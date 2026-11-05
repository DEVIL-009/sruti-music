import { ArrowUpRight } from 'lucide-react';
import type { Feature } from '../data/features';

export function FeatureCard({ feature }: { feature: Feature }) {
  const Icon = feature.icon;
  return (
    <article className="feature-card" data-reveal>
      <span className="feature-icon"><Icon size={20} strokeWidth={1.7} /></span>
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
      <span className="feature-card-mark" aria-hidden="true"><ArrowUpRight size={16} /></span>
    </article>
  );
}
