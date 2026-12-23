import {
  AppstoreOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  InfoCircleOutlined,
  SearchOutlined,
  TeamOutlined,
  ToolOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Col,
  Descriptions,
  Drawer,
  Input,
  Row,
  Segmented,
  Space,
  Statistic,
  Steps,
  Switch,
  Table,
  Tag,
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

const { Title, Text, Paragraph } = Typography;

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
  const themeMode = useAppSelector((s) => s.ui.theme);
  const services = useAppSelector((s) => s.sahabad.services);
  const bookings = useAppSelector((s) => s.sahabad.bookings);

  const copy = UI_COPY[locale];
  const isDark = themeMode === 'dark';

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
      title: STATUS_DISPLAY.Booked[locale],
      description: copy.overview.flowStageDescriptions[0],
    },
    {
      title: STATUS_DISPLAY.Assigned[locale],
      description: copy.overview.flowStageDescriptions[1],
    },
    {
      title: STATUS_DISPLAY['In Progress'][locale],
      description: copy.overview.flowStageDescriptions[2],
    },
    {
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
          <div className="font-semibold text-text">{record.name[locale]}</div>
          <div className="text-xs text-text-muted">{record.code}</div>
        </div>
      ),
    },
    {
      title: copy.overview.tableColumns.category,
      dataIndex: 'category',
      key: 'category',
      render: (cat: ServiceType) => (
        <ServiceCategoryTag category={cat} locale={locale} />
      ),
    },
    {
      title: copy.overview.tableColumns.duration,
      dataIndex: 'estimatedDuration',
      key: 'duration',
      render: (val: string) => (
        <span className="inline-flex items-center gap-1 text-xs text-text-muted">
          <ClockCircleOutlined /> {val}
        </span>
      ),
    },
    {
      title: copy.overview.tableColumns.crew,
      dataIndex: 'crewSize',
      key: 'crew',
      render: (val: number) => (
        <span className="inline-flex items-center gap-1 text-xs text-text-muted">
          <TeamOutlined /> {val}
        </span>
      ),
    },
    {
      title: copy.overview.tableColumns.status,
      dataIndex: 'active',
      key: 'active',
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
      align: 'right',
      render: (_, record) => (
        <Space size="small">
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
    <div className="space-y-6">
      {/* Compact Navy Hero & Quick-Try Bar */}
      <section
        className="overflow-hidden rounded-xl border p-5 sm:p-6"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #081526 0%, #122641 100%)'
            : 'linear-gradient(135deg, #0F2942 0%, #1E3A5F 100%)',
          borderColor: isDark ? '#243858' : '#1E3A5F',
        }}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-300">
                {copy.overview.heroEyebrow}
              </span>
              <Tag
                bordered={false}
                style={{
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  fontWeight: 600,
                }}
              >
                {copy.header.statusInProgress}
              </Tag>
            </div>
            <Title
              level={1}
              style={{
                color: '#FFFFFF',
                marginTop: 0,
                marginBottom: 8,
                fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
                lineHeight: 1.2,
              }}
            >
              {copy.overview.heroTitle}
            </Title>
            <Paragraph
              style={{ color: '#CBD5E1', marginBottom: 0, maxWidth: '65ch' }}
            >
              {copy.overview.heroSubtitle}
            </Paragraph>
          </div>
          <Space wrap className="shrink-0">
            <Button
              type="primary"
              size="middle"
              icon={<ArrowRightOutlined />}
              onClick={() => navigate('/bookings')}
            >
              {copy.overview.goToOrders}
            </Button>
            <Button
              size="middle"
              onClick={() => navigate('/roadmap')}
              style={{
                backgroundColor: 'rgba(255,255,255,0.12)',
                borderColor: 'rgba(255,255,255,0.25)',
                color: '#FFFFFF',
              }}
            >
              {copy.nav.roadmap}
            </Button>
          </Space>
        </div>

        {/* Guided 3-Step Quick-Try Bar */}
        <div className="mt-5 border-t border-white/15 pt-4">
          <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
            {copy.overview.quickTryTitle}
          </div>
          <Row gutter={[12, 12]}>
            {copy.overview.quickTrySteps.map((item, idx) => (
              <Col xs={24} md={8} key={item.step}>
                <button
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
                  className="flex h-full w-full items-start gap-3 rounded-lg border border-white/15 bg-white/5 p-3 text-left transition hover:bg-white/10"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: '#EA580C' }}
                  >
                    {item.step}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-white">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs leading-snug text-slate-300">
                      {item.desc}
                    </div>
                    <div className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-orange-300">
                      {item.cta} <ArrowRightOutlined style={{ fontSize: 10 }} />
                    </div>
                  </div>
                </button>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      <Alert
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        message={copy.disclaimer}
      />

      {/* Live KPI Cards */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} xl={6}>
          <Card size="small" className="h-full">
            <Statistic
              title={copy.overview.kpi.activeServices}
              value={activeServicesCount}
              suffix={`/ ${services.length}`}
              prefix={<ToolOutlined style={{ color: '#EA580C' }} />}
            />
            <Text type="secondary" className="text-xs">
              {copy.overview.kpi.activeServicesHint}
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card size="small" className="h-full">
            <Statistic
              title={copy.overview.kpi.bookingsInFlow}
              value={bookingsInFlowCount}
              prefix={<ClockCircleOutlined style={{ color: '#1E3A5F' }} />}
            />
            <Text type="secondary" className="text-xs">
              {copy.overview.kpi.bookingsInFlowHint}
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card size="small" className="h-full">
            <Statistic
              title={copy.overview.kpi.completedDemoJobs}
              value={completedCount}
              prefix={<CheckCircleOutlined style={{ color: '#16A34A' }} />}
            />
            <Text type="secondary" className="text-xs">
              {copy.overview.kpi.completedDemoJobsHint}
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <Card size="small" className="h-full">
            <div className="mb-1 text-sm text-text-muted">
              {copy.overview.kpi.reportedProgress}
            </div>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xl font-semibold text-accent">
                {copy.overview.kpi.reportedWeb}
              </span>
              <span className="text-xs text-text-muted">
                · {copy.overview.kpi.reportedOverall}
              </span>
            </div>
            <Text type="secondary" className="mt-1 block text-xs">
              ({copy.reportedQualifier})
            </Text>
          </Card>
        </Col>
      </Row>

      {/* Simplified Concept Flow Preview Stepper */}
      <Card
        title={
          <div className="flex flex-wrap items-center gap-2">
            <span>{copy.overview.flowSectionTitle}</span>
            <Tag color="orange" bordered={false}>
              {copy.conceptFlowLabel}
            </Tag>
          </div>
        }
        extra={
          <Button
            type="link"
            size="small"
            onClick={() => navigate('/bookings')}
            icon={<ArrowRightOutlined />}
          >
            {copy.overview.goToOrders}
          </Button>
        }
      >
        <p className="mb-4 mt-0 text-sm text-text-muted">
          {copy.overview.flowPreviewHint}
        </p>
        <Steps
          current={previewStep}
          onChange={setPreviewStep}
          items={flowSteps.map((s) => ({ title: s.title }))}
          responsive
        />
        <div
          className="mt-4 rounded-lg border px-4 py-3 text-sm"
          style={{
            backgroundColor: isDark ? '#182740' : '#FFF7ED',
            borderColor: isDark ? '#243858' : '#FED7AA',
          }}
        >
          <div className="font-semibold text-accent">
            {flowSteps[previewStep]?.title}
          </div>
          <div className="mt-0.5 text-text-muted">
            {flowSteps[previewStep]?.description}
          </div>
        </div>
      </Card>

      {/* Furniture Service Catalog */}
      <section id="service-catalog" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Title level={3} style={{ marginBottom: 4 }}>
              {copy.overview.catalogTitle}
            </Title>
            <Text type="secondary">{copy.overview.catalogSubtitle}</Text>
          </div>
          <Segmented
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

        <Card size="small">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <Space wrap size={[6, 6]}>
              {SERVICE_CATEGORIES.map((cat) => {
                const isActive = categoryFilter === cat;
                return (
                  <Button
                    key={cat}
                    size="small"
                    type={isActive ? 'primary' : 'default'}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat === 'ALL'
                      ? copy.overview.catalogAllCategories
                      : SERVICE_TYPE_LABEL[cat][locale]}
                  </Button>
                );
              })}
            </Space>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder={copy.overview.catalogSearchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="md:w-64"
            />
          </div>
        </Card>

        {viewMode === 'table' ? (
          <Card styles={{ body: { padding: 0 } }}>
            <Table
              rowKey="id"
              columns={columns}
              dataSource={filteredServices}
              pagination={false}
              scroll={{ x: 680 }}
            />
          </Card>
        ) : (
          <Row gutter={[16, 16]}>
            {filteredServices.map((service) => (
              <Col xs={24} md={12} xl={8} key={service.id}>
                <Card
                  size="small"
                  className="flex h-full flex-col justify-between"
                  styles={{
                    body: {
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      justifyContent: 'space-between',
                      gap: 12,
                    },
                  }}
                >
                  <div>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <ServiceCategoryTag
                        category={service.category}
                        locale={locale}
                      />
                      <Space size="small">
                        <Tag
                          color={service.active ? 'green' : 'default'}
                          bordered={false}
                          style={{ marginInlineEnd: 0 }}
                        >
                          {service.active
                            ? copy.overview.activeTag
                            : copy.overview.pausedTag}
                        </Tag>
                        <Switch
                          size="small"
                          checked={service.active}
                          onChange={() =>
                            dispatch(toggleServiceActive(service.id))
                          }
                          aria-label={`Toggle ${service.name[locale]}`}
                        />
                      </Space>
                    </div>
                    <div className="font-mono text-xs text-text-muted">
                      {service.code}
                    </div>
                    <div className="mt-0.5 text-base font-semibold text-text">
                      {service.name[locale]}
                    </div>
                    <p className="mb-0 mt-1.5 text-xs leading-relaxed text-text-muted">
                      {service.shortDesc[locale]}
                    </p>
                  </div>

                  <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3 border-t border-border pt-2.5 text-xs text-text-muted">
                      <span className="inline-flex items-center gap-1">
                        <ClockCircleOutlined /> {service.estimatedDuration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <TeamOutlined /> {service.crewSize}
                      </span>
                      <span>{service.baseRateLabel}</span>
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
                </Card>
              </Col>
            ))}
          </Row>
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ServiceCategoryTag
                category={selectedService.category}
                locale={locale}
              />
              <Space>
                <Text type="secondary" className="text-xs">
                  {copy.overview.drawerStatus}
                </Text>
                <Switch
                  checked={selectedService.active}
                  onChange={() =>
                    dispatch(toggleServiceActive(selectedService.id))
                  }
                />
              </Space>
            </div>
            <Paragraph>{selectedService.details[locale]}</Paragraph>
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label={copy.overview.drawerDuration}>
                {selectedService.estimatedDuration}
              </Descriptions.Item>
              <Descriptions.Item label={copy.overview.drawerCrew}>
                {selectedService.crewSize}
              </Descriptions.Item>
              <Descriptions.Item label={copy.overview.drawerRate}>
                {selectedService.baseRateLabel}
              </Descriptions.Item>
            </Descriptions>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
                {copy.overview.drawerTools}
              </div>
              <Space wrap size={[6, 6]}>
                {selectedService.toolsIncluded[locale].map((tool) => (
                  <Tag key={tool}>{tool}</Tag>
                ))}
              </Space>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
