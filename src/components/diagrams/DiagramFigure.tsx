import type { ReactNode } from 'react';
import type { DiagramMeta } from '../../types/domain';

interface DiagramFigureProps {
  meta: DiagramMeta;
  children: ReactNode;
}

export function DiagramFigure({ meta, children }: DiagramFigureProps) {
  return (
    <figure className="m-0 overflow-hidden rounded-[6px] border border-border bg-surface">
      <div className="border-b border-border bg-bg px-4 py-3 sm:px-5">
        <h3 className="m-0 text-sm font-semibold text-text">{meta.title}</h3>
      </div>
      <div className="overflow-x-auto p-4 sm:p-5">{children}</div>
      <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-text-muted sm:px-5">
        {meta.caption}
      </figcaption>
      <ol className="sr-only">
        {meta.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </figure>
  );
}
