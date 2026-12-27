import type { ReactNode } from 'react';

import { useReveal } from '../hooks/usePortfolio';

interface SectionHeadingProps {
  index: string;
  label: string;
  id: string;
  title: ReactNode;
  intro?: ReactNode;
}

export function SectionHeading({ index, label, id, title, intro }: SectionHeadingProps) {
  const ref = useReveal<HTMLElement>();

  return (
    <header className="section-head reveal" ref={ref}>
      <p className="eyebrow">
        <span className="eyebrow__index">{index}</span>
        <span className="eyebrow__rule" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <div className="section-head__row">
        <h2 id={id} className="section-head__title">
          {title}
        </h2>
        {intro && <p className="section-head__intro">{intro}</p>}
      </div>
    </header>
  );
}
