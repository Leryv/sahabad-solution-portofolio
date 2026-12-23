import {
  AppstoreOutlined,
  ArrowRightOutlined,
  ClockCircleOutlined,
  SearchOutlined,
  TeamOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import {
  Button,
  Descriptions,
  Drawer,
  Input,
  Segmented,
  Space,
  Switch,
  Table,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ServiceCategoryTag } from '../components/common/CategoryTag';
import { SERVICE_TYPE_LABEL, STATUS_DISPLAY, UI_COPY } from '../data/translations';
import { useAppDispatch, useAppSelector } from '../store';
import { toggleServiceActive } from '../store/sahabadSlice';
import type { FurnitureServiceItem, ServiceType } from '../types/domain';

const { Text, Paragraph } = Typography;

const SERVICE_CATEGORIES: Array<'ALL' | ServiceType> = [
  'ALL',
  'Installation',
  'Repair',
  'Maintenance',
  'Delivery',
];

export function OverviewPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const locale = useAppSelector((s) => s.ui.locale);
  const services = useAppSelector((s) => s.sahabad.services);
  const bookings = useAppSelector((s) => s.sahabad.bookings);

  const copy = UI_COPY[locale];

  const [previewStep, setPreviewStep] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ServiceType>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const activeServicesCount = services.filter((s) => s.active).length;
  const bookingsInFlowCount = bookings.filter((b) => b.status !== 'Completed').length;
  const completedCount = bookings.filter((b) => b.status === 'Completed').length;

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.id.toLowerCase().includes(q) ||
        item.shortDesc[locale].toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
      );
    });
  }, [services, categoryFilter, searchQuery, locale]);

  const selectedService =
    services.find((s) => s.id === selectedServiceId) ?? null;

  const handleQuickBook = (serviceId: string) => {
    navigate(`/bookings?service=${encodeURIComponent(serviceId)}`);
  };

  const flowSteps = [
    {
      index: '01',
      title: STATUS_DISPLAY.Booked[locale],
      description: copy.overview.flowStageDescriptions[0],
    },
    {
      index: '02',
      title: STATUS_DISPLAY.Assigned[locale],
      description: copy.overview.flowStageDescriptions[1],
    },
    {
      index: '03',
      title: STATUS_DISPLAY['In Progress'][locale],
      description: copy.overview.flowStageDescriptions[2],
    },
    {
      index: '04',
      title: STATUS_DISPLAY.Completed[locale],
      description: copy.overview.flowStageDescriptions[3],
    },
  ];

  const columns: ColumnsType<FurnitureServiceItem> = [
    {
      title: copy.overview.tableColumns.service,
      dataIndex: 'name',
      key: 'name',
      render: (_, record) => (
        <div>
          <div className="text-[13px] font-semibold text-text">
            {record.name[locale]}
          </div>
          <div className="tabular-nums font-mono text-[11px] text-text-muted">
            {record.code}
          </div>
        </div>
      ),
    },
    {
      title: copy.overview.tableColumns.category,
      dataIndex: 'category',
      key: 'category',
      width: 140,
      render: (cat: ServiceType) => (
        <ServiceCategoryTag category={cat} locale={locale} />
      ),
    },
    {
      title: copy.overview.tableColumns.duration,
      dataIndex: 'estimatedDuration',
      key: 'duration',
      width: 120,
      render: (val: string) => (
        <span className="tabular-nums inline-flex items-center gap-1.5 font-mono text-[12px] text-text-muted">
          <ClockCircleOutlined style={{ fontSize: 11 }} /> {val}
        </span>
      ),
    },
    {
      title: copy.overview.tableColumns.crew,
      dataIndex: 'crewSize',
      key: 'crew',
      width: 80,
      render: (val: number) => (
        <span className="tabular-nums inline-flex items-center gap-1.5 font-mono text-[12px] text-text-muted">
          <TeamOutlined style={{ fontSize: 11 }} /> {val}
        </span>
      ),
    },
    {
      title: copy.overview.tableColumns.status,
      dataIndex: 'active',
      key: 'active',
      width: 80,
      render: (active: boolean, record) => (
        <Switch
          size="small"
          checked={active}
          onChange={() => dispatch(toggleServiceActive(record.id))}
          aria-label={`Toggle ${record.name[locale]}`}
        />
      ),
    },
    {
      title: copy.overview.tableColumns.actions,
      key: 'actions',
      width: 210,
      align: 'right',
      render: (_, record) => (
        <Space size={6}>
          <Button size="small" onClick={() => setSelectedServiceId(record.id)}>
            {copy.overview.viewDetails}
          </Button>
          <Button
            size="small"
            type="primary"
            onClick={() => handleQuickBook(record.id)}
          >
            {copy.overview.quickBook}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Flat Editorial Workspace Header */}
      <header className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-text-muted">
              {copy.overview.heroEyebrow}
            </span>
            <span className="studio-pill studio-pill-accent">
              <span
                className="studio-dot"
                style={{ backgroundColor: 'var(--accent)' }}
                aria-hidden="true"
              />
              <span>{copy.header.statusInProgress}</span>
            </span>
          </div>
          <h1 className="m-0 text-[26px] font-bold leading-tight tracking-[-0.02em] text-text sm:text-[28px]">
            Sahabad Solution
          </h1>
          <p className="mb-0 mt-1.5 text-[13px] leading-relaxed text-text-muted">
            {copy.overview.heroSubtitle}
          </p>
        </div>

        <Space size={8} wrap className="shrink-0">
          <Button onClick={() => navigate('/roadmap')}>
            {copy.nav.roadmap}
          </Button>
          <Button
            type="primary"
            icon={<ArrowRightOutlined />}
            onClick={() => navigate('/bookings')}
          >
            {copy.overview.goToOrders}
          </Button>
        </Space>
      </header>

      {/* Quiet inline simulation disclaimer strip */}
      <div className="studio-disclaimer" role="note">
        {copy.disclaimer}
      </div>

      {/* Slim Horizontal 3-Step Recruiter Quick-Try Bar */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border bg-bg px-4 py-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.05em] text-text-muted">
            {copy.overview.quickTryTitle}
          </span>
          <span className="font-mono text-[10px] text-text-muted">
            01 — 03
          </span>
        </div>
        <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {copy.overview.quickTrySteps.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              onClick={() => {
                if (idx === 0) {
                  document
                    .getElementById('service-catalog')
                    ?.scrollIntoView({ behavior: 'smooth' });
                } else if (idx === 1) {
                  navigate('/bookings');
                } else {
                  navigate('/roadmap');
                }
              }}
              className="group flex w-full items-start gap-3 px-4 py-3.5 text-left transition hover:bg-surface-muted"
            >
              <span className="tabular-nums mt-0.5 font-mono text-[12px] font-semibold text-accent">
                0{item.step}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold text-text">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[12px] leading-snug text-text-muted">
                  {item.desc}
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-accent group-hover:underline">
                  {item.cta} <ArrowRightOutlined style={{ fontSize: 9 }} />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Unified 4-Cell Hairline Studio Metric & Progress Bar */}
      <section
        aria-label="Workspace metrics"
        className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-[6px] border border-border bg-surface sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4 xl:divide-x"
      >
        <div className="px-4 py-4 sm:border-b sm:border-r sm:border-border xl:border-b-0 xl:border-r-0">
          <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted">
            {copy.overview.kpi.activeServices}
          </div>
          <div className="tabular-nums mt-1.5 flex items-baseline gap-1.5">
            <span className="text-[26px] font-bold leading-none text-text">
              {activeServicesCount}
            </span>
            <span className="font-mono text-[13px] text-text-muted">
              / {services.length}
            </span>
          </div>
          <div className="mt-1.5 text-[11px] text-text-muted">
            {copy.overview.kpi.activeServicesHint}
          </div>
        </div>

        <div className="px-4 py-4 sm:border-b sm:border-border xl:border-b-0">
          <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted">
            {copy.overview.kpi.bookingsInFlow}
          </div>
          <div className="tabular-nums mt-1.5 text-[26px] font-bold leading-none text-text">
            {bookingsInFlowCount}
          </div>
          <div className="mt-1.5 text-[11px] text-text-muted">
            {copy.overview.kpi.bookingsInFlowHint}
          </div>
        </div>

        <div className="px-4 py-4 sm:border-r sm:border-border xl:border-r-0">
          <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted">
            {copy.overview.kpi.completedDemoJobs}
          </div>
          <div className="tabular-nums mt-1.5 text-[26px] font-bold leading-none text-text">
            {completedCount}
          </div>
          <div className="mt-1.5 text-[11px] text-text-muted">
            {copy.overview.kpi.completedDemoJobsHint}
          </div>
        </div>

        <div className="px-4 py-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted">
            {copy.overview.kpi.reportedProgress}
          </div>
          <div className="tabular-nums mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-[17px] font-bold leading-tight text-accent">
              {copy.overview.kpi.reportedWeb}
            </span>
            <span className="font-mono text-[12px] text-text-muted">
              · {copy.overview.kpi.reportedOverall}
            </span>
          </div>
          <div className="mt-1.5 text-[11px] text-text-muted">
            ({copy.reportedQualifier})
          </div>
        </div>
      </section>

      {/* Clean Horizontal Order Lifecycle Strip */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 text-[14px] font-semibold text-text">
              {copy.overview.flowSectionTitle}
            </h2>
            <span className="studio-pill studio-pill-muted">
              {copy.conceptFlowLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/bookings')}
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-accent hover:underline"
          >
            {copy.overview.goToOrders} <ArrowRightOutlined style={{ fontSize: 10 }} />
          </button>
        </div>

        <div className="grid grid-cols-2 divide-x divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          {flowSteps.map((step, idx) => {
            const isActive = previewStep === idx;
            const isPast = idx < previewStep;
            return (
              <button
                key={step.index}
                type="button"
                onClick={() => setPreviewStep(idx)}
                aria-pressed={isActive}
                className="relative px-4 py-3 text-left transition hover:bg-surface-muted"
                style={{
                  backgroundColor: isActive ? 'var(--accent-soft)' : undefined,
                }}
              >
                {isActive && (
                  <span
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center gap-2">
                  <span
                    className="tabular-nums font-mono text-[11px] font-semibold"
                    style={{
                      color: isActive || isPast ? 'var(--accent)' : 'var(--text-muted)',
                    }}
                  >
                    {step.index}
                  </span>
                  <span
                    className={`truncate text-[13px] ${
                      isActive ? 'font-semibold text-text' : 'font-medium text-text-muted'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-1 border-t border-border bg-bg px-4 py-3 sm:flex-row sm:items-baseline sm:gap-3">
          <span className="shrink-0 font-mono text-[11px] font-semibold text-accent">
            {flowSteps[previewStep]?.index} · {flowSteps[previewStep]?.title}
          </span>
          <span className="text-[12px] leading-relaxed text-text-muted">
            {flowSteps[previewStep]?.description}
          </span>
        </div>
      </section>

      {/* Integrated Furniture Service Directory */}
      <section
        id="service-catalog"
        className="overflow-hidden rounded-[6px] border border-border bg-surface"
      >
        <div className="flex flex-col gap-3 border-b border-border px-4 py-3.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="m-0 text-[15px] font-semibold text-text">
              {copy.overview.catalogTitle}
            </h2>
            <p className="mb-0 mt-0.5 text-[12px] text-text-muted">
              {copy.overview.catalogSubtitle}
            </p>
          </div>
          <span className="tabular-nums shrink-0 font-mono text-[11px] text-text-muted">
            {filteredServices.length} / {services.length}{' '}
            {locale === 'id' ? 'layanan' : 'services'}
          </span>
        </div>

        {/* Fused Filter + Search + View Toggle Toolbar */}
        <div className="flex flex-col gap-3 border-b border-border bg-bg px-4 py-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Service category filter">
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className="rounded-[4px] border px-2.5 py-1 text-[12px] font-medium transition"
                  style={{
                    borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--surface)',
                    color: isActive ? 'var(--in-progress-text)' : 'var(--text-muted)',
                    fontWeight: isActive ? 600 : 500,
                  }}
                >
                  {cat === 'ALL'
                    ? copy.overview.catalogAllCategories
                    : SERVICE_TYPE_LABEL[cat][locale]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Input
              allowClear
              size="small"
              prefix={<SearchOutlined className="text-text-muted" />}
              placeholder={copy.overview.catalogSearchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-56"
            />
            <Segmented
              size="small"
              className="studio-segmented shrink-0"
              value={viewMode}
              onChange={(v) => setViewMode(v as 'grid' | 'table')}
              options={[
                {
                  label: copy.overview.viewModeGrid,
                  value: 'grid',
                  icon: <AppstoreOutlined />,
                },
                {
                  label: copy.overview.viewModeTable,
                  value: 'table',
                  icon: <UnorderedListOutlined />,
                },
              ]}
            />
          </div>
        </div>

        {viewMode === 'table' ? (
          <div className="studio-table">
            <Table
              rowKey="id"
              columns={columns}
              dataSource={filteredServices}
              pagination={false}
              scroll={{ x: 680 }}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2 xl:grid-cols-3">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="flex h-full flex-col justify-between gap-4 bg-surface p-4"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <ServiceCategoryTag
                      category={service.category}
                      locale={locale}
                    />
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[11px] font-medium"
                        style={{
                          color: service.active ? 'var(--dot-success)' : 'var(--text-muted)',
                        }}
                      >
                        {service.active
                          ? copy.overview.activeTag
                          : copy.overview.pausedTag}
                      </span>
                      <Switch
                        size="small"
                        checked={service.active}
                        onChange={() =>
                          dispatch(toggleServiceActive(service.id))
                        }
                        aria-label={`Toggle ${service.name[locale]}`}
                      />
                    </div>
                  </div>
                  <div className="tabular-nums font-mono text-[11px] text-text-muted">
                    {service.code}
                  </div>
                  <h3 className="m-0 mt-0.5 text-[15px] font-semibold leading-snug text-text">
                    {service.name[locale]}
                  </h3>
                  <p className="mb-0 mt-1.5 text-[12px] leading-relaxed text-text-muted">
                    {service.shortDesc[locale]}
                  </p>
                </div>

                <div>
                  <div className="tabular-nums mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-2.5 font-mono text-[11px] text-text-muted">
                    <span className="inline-flex items-center gap-1">
                      <ClockCircleOutlined style={{ fontSize: 10 }} />{' '}
                      {service.estimatedDuration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <TeamOutlined style={{ fontSize: 10 }} /> {service.crewSize}
                    </span>
                    <span className="ml-auto font-medium text-text">
                      {service.baseRateLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="small"
                      onClick={() => setSelectedServiceId(service.id)}
                    >
                      {copy.overview.viewDetails}
                    </Button>
                    <Button
                      size="small"
                      type="primary"
                      onClick={() => handleQuickBook(service.id)}
                    >
                      {copy.overview.quickBook}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Service Details Drawer */}
      <Drawer
        title={selectedService?.name[locale] ?? copy.overview.openDrawerTitle}
        open={Boolean(selectedService)}
        onClose={() => setSelectedServiceId(null)}
        width={420}
        extra={
          selectedService ? (
            <Button
              type="primary"
              size="small"
              onClick={() => {
                const id = selectedService.id;
                setSelectedServiceId(null);
                handleQuickBook(id);
              }}
            >
              {copy.overview.drawerBookCta}
            </Button>
          ) : null
        }
      >
        {selectedService && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <ServiceCategoryTag
                category={selectedService.category}
                locale={locale}
              />
              <Space size={8}>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {copy.overview.drawerStatus}
                </Text>
                <Switch
                  size="small"
                  checked={selectedService.active}
                  onChange={() =>
                    dispatch(toggleServiceActive(selectedService.id))
                  }
                />
              </Space>
            </div>
            <Paragraph style={{ fontSize: 13, marginBottom: 0 }}>
              {selectedService.details[locale]}
            </Paragraph>
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label={copy.overview.drawerDuration}>
                <span className="tabular-nums font-mono text-[12px]">
                  {selectedService.estimatedDuration}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={copy.overview.drawerCrew}>
                <span className="tabular-nums font-mono text-[12px]">
                  {selectedService.crewSize}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label={copy.overview.drawerRate}>
                <span className="tabular-nums font-mono text-[12px]">
                  {selectedService.baseRateLabel}
                </span>
              </Descriptions.Item>
            </Descriptions>
            <div>
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.04em] text-text-muted">
                {copy.overview.drawerTools}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedService.toolsIncluded[locale].map((tool) => (
                  <span key={tool} className="studio-pill studio-pill-muted">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
