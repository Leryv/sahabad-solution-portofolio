import type { ProgressNoteData } from '../../types/domain';

interface ProgressNoteCardProps {
  progress: ProgressNoteData;
}

export function ProgressNoteCard({ progress }: ProgressNoteCardProps) {
  if (progress.evidence === 'unknown') {
    return null;
  }

  return (
    <section
      aria-labelledby="progress-note-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="progress-note-heading" className="text-base font-semibold text-text">
          Development Progress Note
        </h3>
        {progress.evidence === 'reported' && (
          <span className="rounded-full badge-warning px-2.5 py-0.5 text-xs font-medium">
            {progress.qualifier}
          </span>
        )}
      </div>

      <p className="mt-2.5 max-w-prose text-sm text-text-muted">{progress.statement}</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {progress.components.map((item) => (
          <div key={item.name} className="rounded-md border border-border bg-surface-muted p-3.5">
            <p className="text-xs font-semibold text-text">{item.name}</p>
            <p className="mt-1 font-mono text-sm font-semibold text-text">{item.progress}</p>
            <p className="mt-1 text-xs text-text-muted">{item.note}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-text-muted">
        Overall estimate: <span className="font-mono font-semibold text-text">{progress.overall}</span>{' '}
        ({progress.qualifier}). {progress.separationNote}
      </p>
    </section>
  );
}
