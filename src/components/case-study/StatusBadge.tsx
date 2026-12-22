import { getVisibleStatus } from '../../lib/visibility';
import type { CaseStudyP04Data } from '../../types/domain';

interface StatusBadgeProps {
  project: CaseStudyP04Data;
}

export function StatusBadge({ project }: StatusBadgeProps) {
  const label = getVisibleStatus(project);
  if (!label) {
    return null;
  }

  return (
    <span className="inline-flex items-center rounded-full badge-in-progress px-3 py-0.5 text-xs font-semibold">
      {label}
    </span>
  );
}
