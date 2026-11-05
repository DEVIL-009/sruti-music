import type { ReactNode } from 'react';

type PageIntroProps = { eyebrow: string; title: ReactNode; description: string };

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="page-intro container" data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
