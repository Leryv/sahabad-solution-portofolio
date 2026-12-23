import {
  CheckSquareOutlined,
  ClockCircleOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Card,
  Col,
  Collapse,
  Progress,
  Row,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo, useState } from 'react';
import { project04 } from '../data/project04';
import { FEATURE_TRANSLATIONS, UI_COPY } from '../data/translations';
import { useAppSelector } from '../store';
import type { AppArchitectureRow } from '../types/domain';

const { Title, Text, Paragraph } = Typography;

export function RoadmapPage() {
  const locale = useAppSelector((s) => s.ui.locale);
  const copy = UI_COPY[locale];
  const [appFilter, setAppFilter] = useState<string>('ALL');

  const appCategories = useMemo(() => {
    const unique = Array.from(new Set(project04.features.map((f) => f.app)));
    return ['ALL', ...unique];
  }, []);

  const filteredFeatures = useMemo(() => {
    if (appFilter === 'ALL') {
      return project04.features;
    }
    return project04.features.filter((f) => f.app === appFilter);
  }, [appFilter]);

  const appColumns: ColumnsType<AppArchitectureRow> = [
    {
      title: copy.roadmap.colApp,
      dataIndex: 'app',
      key: 'app',
      render: (val: string) => <span className="font-semibold text-text">{val}</span>,
    },
    {
      title: copy.roadmap.colUsers,
      dataIndex: 'primaryUsers',
      key: 'primaryUsers',
    },
    {
      title: copy.roadmap.colScope,
      dataIndex: 'responsibilities',
      key: 'responsibilities',
    },
    {
      title: copy.roadmap.colState,
      dataIndex: 'stateNote',
      key: 'stateNote',
      render: (val: string) => (
        <Tag bordered={false} color={val.includes('70%') ? 'orange' : 'default'}>
          {val}
        </Tag>
      ),
    },
  ];

  const collapseItems = filteredFeatures.map((feature) => {
    const translated = FEATURE_TRANSLATIONS[feature.id];
    const title = translated ? translated.name[locale] : feature.name;
    const detail = translated ? translated.note[locale] : '';

    return {
      key: feature.id,
      label: (
        <div className="flex flex-wrap items-center justify-between gap-2 pr-2">
          <span className="font-medium text-text">{title}</span>
          <Space size="small">
            <Tag bordered={false}>{feature.app}</Tag>
            <Tag
              color="blue"
              icon={<ClockCircleOutlined />}
              style={{ fontWeight: 600, marginInlineEnd: 0 }}
            >
              {copy.plannedLabel}
            </Tag>
          </Space>
        </div>
      ),
      children: (
        <div className="space-y-2 text-sm text-text-muted">
          <div className="text-xs font-semibold uppercase tracking-wide text-text-muted">
            {copy.roadmap.expandHint}
          </div>
          <p className="m-0">{detail}</p>
        </div>
      ),
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title level={1} style={{ margin: 0, fontSize: '1.65rem' }}>
            {copy.roadmap.pageTitle}
          </Title>
          <Tag
            bordered={false}
            style={{ backgroundColor: '#EA580C', color: '#FFFFFF', fontWeight: 600 }}
          >
            {copy.header.statusInProgress}
          </Tag>
        </div>
        <Paragraph type="secondary" style={{ marginBottom: 0, maxWidth: '72ch' }}>
          {copy.roadmap.pageSubtitle}
        </Paragraph>
      </div>

      {/* Reported Progress Card */}
      <Card
        title={
          <div className="flex flex-wrap items-center gap-2">
            <span>{copy.roadmap.progressCardTitle}</span>
            <Tag color="orange" bordered={false}>
              {copy.reportedQualifier}
            </Tag>
          </div>
        }
      >
        <Row gutter={[20, 20]}>
          <Col xs={24} md={12}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-semibold text-text">{copy.roadmap.webLabel}</span>
              <span className="font-mono font-semibold text-accent">
                ~70% ({copy.reportedQualifier})
              </span>
            </div>
            <Progress percent={70} strokeColor="#EA580C" showInfo={false} />
            <Text type="secondary" className="text-xs">
              {locale === 'id'
                ? 'Komponen paling maju saat ini (dilaporkan oleh pengembang).'
                : 'Most advanced component (reported by the developer).'}
            </Text>
          </Col>
          <Col xs={24} md={12}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-semibold text-text">
                {copy.roadmap.overallLabel}
              </span>
              <span className="font-mono font-semibold text-accent">
                ~30% ({copy.reportedQualifier})
              </span>
            </div>
            <Progress percent={30} strokeColor="#1E3A5F" showInfo={false} />
            <Text type="secondary" className="text-xs">
              {copy.roadmap.separationNote}
            </Text>
          </Col>
          <Col xs={24} sm={12}>
            <div className="rounded-lg border border-border bg-surface-muted p-3">
              <div className="text-sm font-semibold text-text">
                {copy.roadmap.mobileCustomerLabel}
              </div>
              <Tag className="mt-1.5" bordered={false}>
                {copy.roadmap.notStartedLabel}
              </Tag>
            </div>
          </Col>
          <Col xs={24} sm={12}>
            <div className="rounded-lg border border-border bg-surface-muted p-3">
              <div className="text-sm font-semibold text-text">
                {copy.roadmap.mobileTechnicianLabel}
              </div>
              <Tag className="mt-1.5" bordered={false}>
                {copy.roadmap.notStartedLabel}
              </Tag>
            </div>
          </Col>
        </Row>
      </Card>

      {/* Filter Cards by App */}
      <div>
        <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-text-muted">
          {copy.roadmap.filterTitle}
        </div>
        <Row gutter={[12, 12]}>
          {appCategories.map((cat) => {
            const count =
              cat === 'ALL'
                ? project04.features.length
                : project04.features.filter((f) => f.app === cat).length;
            const selected = appFilter === cat;
            return (
              <Col xs={12} sm={8} md={4} lg={4} key={cat} className="min-w-[140px]">
                <button
                  type="button"
                  onClick={() => setAppFilter(cat)}
                  className="w-full rounded-lg border p-3 text-left transition"
                  style={{
                    borderColor: selected ? '#EA580C' : 'var(--border)',
                    backgroundColor: selected
                      ? 'var(--accent-soft)'
                      : 'var(--surface)',
                  }}
                >
                  <div className="text-xs font-semibold text-text-muted">
                    {cat === 'ALL' ? copy.roadmap.allApps : cat}
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="text-xl font-bold text-text">{count}</span>
                    <span className="text-xs text-accent">{copy.plannedLabel}</span>
                  </div>
                </button>
              </Col>
            );
          })}
        </Row>
      </div>

      {/* All 8 Planned Features */}
      <Card
        title={
          <div className="flex flex-wrap items-center gap-2">
            <CheckSquareOutlined style={{ color: '#EA580C' }} />
            <span>{copy.roadmap.moduleStatusHeading}</span>
          </div>
        }
        extra={
          <Text type="secondary" className="text-xs">
            {filteredFeatures.length} {copy.roadmap.plannedCountSuffix}
          </Text>
        }
      >
        <Collapse items={collapseItems} defaultActiveKey={['f-booking', 'f-recommendation']} />
      </Card>

      <Alert
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        message={copy.disclaimer}
      />

      {/* Three-App Table */}
      <Card
        title={copy.roadmap.threeAppHeading}
        styles={{ body: { padding: 0 } }}
        extra={
          <Text type="secondary" className="hidden text-xs md:inline">
            {copy.roadmap.apiNote}
          </Text>
        }
      >
        <Table
          rowKey="app"
          columns={appColumns}
          dataSource={project04.apps}
          pagination={false}
          scroll={{ x: 640 }}
        />
      </Card>
    </div>
  );
}
