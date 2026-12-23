import { SERVICE_TYPE_LABEL, STATUS_DISPLAY } from '../../data/translations';
import type { BookingStatus, Locale, ServiceType } from '../../types/domain';

export function ServiceCategoryTag({
  category,
  locale,
}: {
  category: ServiceType;
  locale: Locale;
}) {
  const dotColorMap: Record<ServiceType, string> = {
    Installation: 'var(--dot-install)',
    Repair: 'var(--dot-repair)',
    Maintenance: 'var(--dot-maint)',
    Delivery: 'var(--dot-delivery)',
  };

  return (
    <span className="studio-pill">
      <span
        className="studio-dot"
        style={{ backgroundColor: dotColorMap[category] }}
        aria-hidden="true"
      />
      <span>{SERVICE_TYPE_LABEL[category][locale]}</span>
    </span>
  );
}

export function BookingStageTag({
  status,
  locale,
}: {
  status: BookingStatus;
  locale: Locale;
}) {
  const configMap: Record<BookingStatus, { dot: string; className: string }> = {
    Booked: { dot: 'var(--dot-maint)', className: 'studio-pill studio-pill-muted' },
    Assigned: { dot: 'var(--dot-scheduled)', className: 'studio-pill' },
    'In Progress': { dot: 'var(--dot-install)', className: 'studio-pill studio-pill-accent' },
    Completed: { dot: 'var(--dot-success)', className: 'studio-pill' },
  };

  const cfg = configMap[status];

  return (
    <span className={cfg.className}>
      <span
        className="studio-dot"
        style={{ backgroundColor: cfg.dot }}
        aria-hidden="true"
      />
      <span>{STATUS_DISPLAY[status][locale]}</span>
    </span>
  );
}
