import { Tag } from 'antd';
import { SERVICE_TYPE_LABEL, STATUS_DISPLAY } from '../../data/translations';
import type { BookingStatus, Locale, ServiceType } from '../../types/domain';

export function ServiceCategoryTag({
  category,
  locale,
}: {
  category: ServiceType;
  locale: Locale;
}) {
  const colorMap: Record<ServiceType, string> = {
    Installation: 'orange',
    Repair: 'volcano',
    Maintenance: 'blue',
    Delivery: 'geekblue',
  };

  return (
    <Tag color={colorMap[category]} bordered={false} style={{ fontWeight: 600 }}>
      {SERVICE_TYPE_LABEL[category][locale]}
    </Tag>
  );
}

export function BookingStageTag({
  status,
  locale,
}: {
  status: BookingStatus;
  locale: Locale;
}) {
  const styleMap: Record<BookingStatus, { color: string }> = {
    Booked: { color: 'default' },
    Assigned: { color: 'blue' },
    'In Progress': { color: 'orange' },
    Completed: { color: 'green' },
  };

  return (
    <Tag color={styleMap[status].color} style={{ fontWeight: 600, marginInlineEnd: 0 }}>
      {STATUS_DISPLAY[status][locale]}
    </Tag>
  );
}
