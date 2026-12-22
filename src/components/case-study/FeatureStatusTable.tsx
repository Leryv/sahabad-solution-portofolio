import type { FeatureRow, FeatureState } from '../../types/domain';

interface FeatureStatusTableProps {
  features: FeatureRow[];
}

function featureLabel(state: FeatureState): string {
  switch (state) {
    case 'implemented':
      return 'Implemented';
    case 'partial':
      return 'Partial';
    case 'planned':
      return 'Planned';
  }
}

function featureTone(state: FeatureState): string {
  switch (state) {
    case 'implemented':
      return 'badge-success';
    case 'partial':
      return 'badge-warning';
    case 'planned':
      return 'badge-neutral';
  }
}

export function FeatureStatusTable({ features }: FeatureStatusTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
        <caption className="border-b border-border bg-surface-muted px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
          Core Feature Status (defaulted to Planned until individual features are confirmed)
        </caption>
        <thead className="bg-surface-muted/60 text-xs uppercase tracking-wide text-text-muted">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-semibold">Feature</th>
            <th scope="col" className="px-4 py-2.5 font-semibold">App</th>
            <th scope="col" className="px-4 py-2.5 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {features.map((feature) => (
            <tr key={feature.id}>
              <td className="px-4 py-2.5 font-medium text-text">{feature.name}</td>
              <td className="px-4 py-2.5 text-text-muted">{feature.app}</td>
              <td className="px-4 py-2.5">
                <span
                  className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${featureTone(feature.state)}`}
                >
                  {featureLabel(feature.state)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
