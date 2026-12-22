import { getVisibleContribution, getVisibleStatus } from '../../lib/visibility';
import type { CaseStudyP04Data } from '../../types/domain';

interface AtAGlanceProps {
  project: CaseStudyP04Data;
}

export function AtAGlance({ project }: AtAGlanceProps) {
  const visibleStatus = getVisibleStatus(project);
  const visibleContribution = getVisibleContribution(project);

  return (
    <section
      aria-labelledby="at-a-glance-heading"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <h2
        id="at-a-glance-heading"
        className="text-sm font-semibold uppercase tracking-wide text-text-muted"
      >
        At a Glance
      </h2>
      <dl className="mt-4 space-y-3.5 text-sm">
        {visibleStatus && (
          <div>
            <dt className="text-xs font-medium text-text-muted">Status</dt>
            <dd className="mt-0.5 font-medium text-text">{visibleStatus}</dd>
          </div>
        )}
        {visibleContribution && (
          <div>
            <dt className="text-xs font-medium text-text-muted">Contribution</dt>
            <dd className="mt-0.5 font-medium text-text">{visibleContribution}</dd>
          </div>
        )}
        <div>
          <dt className="text-xs font-medium text-text-muted">Progress ({project.progress.qualifier})</dt>
          <dd className="mt-0.5 text-text">
            Overall {project.progress.overall} · Admin web ~70%
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-text-muted">Categories</dt>
          <dd className="mt-1 flex flex-wrap gap-1.5">
            {project.categories.map((category) => (
              <span
                key={category}
                className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs text-text"
              >
                {category}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-text-muted">Simulation Stack</dt>
          <dd className="mt-0.5 text-text">{project.simulationStack.join(', ')}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-text-muted">Availability</dt>
          <dd className="mt-0.5 text-text-muted">{project.availabilityNote}</dd>
        </div>
      </dl>
    </section>
  );
}
