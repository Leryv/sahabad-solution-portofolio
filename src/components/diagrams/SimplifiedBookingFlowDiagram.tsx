import type { DiagramMeta } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface SimplifiedBookingFlowDiagramProps {
  meta: DiagramMeta;
}

const STEPS = [
  { title: '1. Booking', sub: 'Customer request', accent: false },
  { title: '2. Admin Review', sub: 'Zone & slot check', accent: true },
  { title: '3. Assigned', sub: 'Technician linked', accent: true },
  { title: '4. In Progress', sub: 'Service performed', accent: false },
  { title: '5. Completed', sub: 'Slot released', accent: true },
];

export function SimplifiedBookingFlowDiagram({ meta }: SimplifiedBookingFlowDiagramProps) {
  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 130"
        role="img"
        aria-labelledby="sahabad-flow-title"
        className="w-full min-w-[620px] max-w-full"
      >
        <title id="sahabad-flow-title">{meta.title}</title>
        <defs>
          <marker
            id="flow-arrow"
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

        <text x="14" y="18" fill="var(--text-muted)" fontSize="11" fontWeight="600">
          Simplified concept flow
        </text>

        {STEPS.map((step, idx) => {
          const x = 14 + idx * 162;
          return (
            <g key={step.title}>
              <rect
                x={x}
                y={34}
                width={138}
                height={70}
                rx={8}
                fill="var(--surface-muted)"
                stroke={step.accent ? 'var(--accent)' : 'var(--border)'}
                strokeWidth={step.accent ? 1.5 : 1}
              />
              <text x={x + 69} y={64} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">
                {step.title}
              </text>
              <text x={x + 69} y={83} textAnchor="middle" fill="var(--text-muted)" fontSize="11">
                {step.sub}
              </text>
              {idx < STEPS.length - 1 && (
                <line
                  x1={x + 138}
                  y1={69}
                  x2={x + 160}
                  y2={69}
                  stroke="var(--accent)"
                  strokeWidth="2"
                  markerEnd="url(#flow-arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
    </DiagramFigure>
  );
}
