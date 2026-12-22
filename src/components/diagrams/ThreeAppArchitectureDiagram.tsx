import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface ThreeAppArchitectureDiagramProps {
  meta: DiagramMeta;
}

export function ThreeAppArchitectureDiagram({ meta }: ThreeAppArchitectureDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 260"
        role="img"
        aria-labelledby="sahabad-arch-title"
        className="w-full min-w-[620px] max-w-full"
      >
        <title id="sahabad-arch-title">{meta.title}</title>
        <defs>
          <marker
            id="sh-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {/* Three Apps Row */}
        <rect x="20" y="18" width="230" height="78" rx="8" fill="var(--surface-muted)" stroke="var(--border)" strokeDasharray="5 3" />
        <text x="135" y="45" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">Customer App (Mobile)</text>
        <text x="135" y="64" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Booking · Location · Tracking</text>
        <text x="135" y="81" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Still to be built</text>

        <rect x="295" y="18" width="230" height="78" rx="8" fill="var(--surface-muted)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="410" y="45" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">Admin Web App</text>
        <text x="410" y="64" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Monitor · Recommend · Assign</text>
        <text x="410" y="81" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600">~70% (reported by developer)</text>

        <rect x="570" y="18" width="230" height="78" rx="8" fill="var(--surface-muted)" stroke="var(--border)" strokeDasharray="5 3" />
        <text x="685" y="45" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">Technician App (Mobile)</text>
        <text x="685" y="64" textAnchor="middle" fill="var(--text-muted)" fontSize="11">Jobs · Status · Schedule</text>
        <text x="685" y="81" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Still to be built</text>

        {/* Arrows down to Shared REST API */}
        <line x1="135" y1="96" x2="290" y2="140" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sh-arrow)" />
        <line x1="410" y1="96" x2="410" y2="136" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sh-arrow)" />
        <line x1="685" y1="96" x2="530" y2="140" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sh-arrow)" />

        {/* Shared REST API */}
        <rect x="190" y="138" width="440" height="46" rx="8" fill="var(--surface)" stroke="var(--accent)" />
        <text x="410" y="160" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Proposed Shared REST API</text>
        <text x="410" y="175" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Role-scoped endpoints (Customer / Technician / Admin)</text>

        <line x1="410" y1="184" x2="410" y2="206" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#sh-arrow)" />

        {/* Shared Database */}
        <rect x="260" y="208" width="300" height="40" rx="8" fill="var(--surface-muted)" stroke="var(--border)" />
        <text x="410" y="232" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">Shared Database (Proposed)</text>
      </svg>
    </DiagramFigure>
  );
}
