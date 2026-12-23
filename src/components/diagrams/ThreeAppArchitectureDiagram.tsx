import type { DiagramMeta, Locale } from '../../types/domain';
import { DiagramFigure } from './DiagramFigure';

interface ThreeAppArchitectureDiagramProps {
  meta: DiagramMeta;
  locale?: Locale;
}

export function ThreeAppArchitectureDiagram({
  meta,
  locale = 'en',
}: ThreeAppArchitectureDiagramProps) {
  const isId = locale === 'id';

  return (
    <DiagramFigure meta={meta}>
      <svg
        viewBox="0 0 820 265"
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

        <rect
          x="20"
          y="18"
          width="230"
          height="80"
          rx="8"
          fill="var(--surface-muted)"
          stroke="var(--border)"
          strokeDasharray="5 3"
        />
        <text x="135" y="45" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">
          {isId ? 'Aplikasi Pelanggan (Mobile)' : 'Customer App (Mobile)'}
        </text>
        <text x="135" y="65" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
          {isId ? 'Pemesanan · Lokasi · Pelacakan' : 'Booking · Location · Tracking'}
        </text>
        <text x="135" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
          {isId ? 'Masih perlu dibangun' : 'Still to be built'}
        </text>

        <rect
          x="295"
          y="18"
          width="230"
          height="80"
          rx="8"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="2"
        />
        <text x="410" y="45" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">
          Admin Web App
        </text>
        <text x="410" y="65" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
          {isId ? 'Pantau · Rekomendasi · Tugaskan' : 'Monitor · Recommend · Assign'}
        </text>
        <text x="410" y="83" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="600">
          {isId ? '~70% (dilaporkan oleh pengembang)' : '~70% (reported by the developer)'}
        </text>

        <rect
          x="570"
          y="18"
          width="230"
          height="80"
          rx="8"
          fill="var(--surface-muted)"
          stroke="var(--border)"
          strokeDasharray="5 3"
        />
        <text x="685" y="45" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="600">
          {isId ? 'Aplikasi Teknisi (Mobile)' : 'Technician App (Mobile)'}
        </text>
        <text x="685" y="65" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
          {isId ? 'Pekerjaan · Status · Jadwal' : 'Jobs · Status · Schedule'}
        </text>
        <text x="685" y="83" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
          {isId ? 'Masih perlu dibangun' : 'Still to be built'}
        </text>

        <line
          x1="135"
          y1="98"
          x2="290"
          y2="140"
          stroke="var(--accent)"
          strokeWidth="1.8"
          markerEnd="url(#sh-arrow)"
        />
        <line
          x1="410"
          y1="98"
          x2="410"
          y2="136"
          stroke="var(--accent)"
          strokeWidth="1.8"
          markerEnd="url(#sh-arrow)"
        />
        <line
          x1="685"
          y1="98"
          x2="530"
          y2="140"
          stroke="var(--accent)"
          strokeWidth="1.8"
          markerEnd="url(#sh-arrow)"
        />

        <rect
          x="190"
          y="138"
          width="440"
          height="48"
          rx="8"
          fill="var(--navy)"
          stroke="var(--navy-secondary)"
        />
        <text x="410" y="160" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">
          {isId ? 'Usulan REST API Bersama' : 'Proposed Shared REST API'}
        </text>
        <text x="410" y="176" textAnchor="middle" fill="#CBD5E1" fontSize="10">
          {isId
            ? 'Endpoint berbasis peran (Pelanggan / Teknisi / Admin)'
            : 'Role-scoped endpoints (Customer / Technician / Admin)'}
        </text>

        <line
          x1="410"
          y1="186"
          x2="410"
          y2="208"
          stroke="var(--accent)"
          strokeWidth="1.8"
          markerEnd="url(#sh-arrow)"
        />

        <rect
          x="260"
          y="210"
          width="300"
          height="40"
          rx="8"
          fill="var(--surface-muted)"
          stroke="var(--border)"
        />
        <text x="410" y="234" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="600">
          {isId ? 'Database Bersama (Usulan)' : 'Shared Database (Proposed)'}
        </text>
      </svg>
    </DiagramFigure>
  );
}
