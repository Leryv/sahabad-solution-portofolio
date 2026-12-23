import {
  CheckOutlined,
  CopyOutlined,
  InfoCircleOutlined,
  MailOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Card,
  Col,
  Collapse,
  Descriptions,
  Row,
  Space,
  Table,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { SimplifiedBookingFlowDiagram } from '../components/diagrams/SimplifiedBookingFlowDiagram';
import { ThreeAppArchitectureDiagram } from '../components/diagrams/ThreeAppArchitectureDiagram';
import { profile } from '../data/profile';
import { project04 } from '../data/project04';
import { UI_COPY } from '../data/translations';
import { getVisibleChannels, getVisibleContribution, getVisibleStatus } from '../lib/visibility';
import { useAppSelector } from '../store';
import type { RolePermissionRow } from '../types/domain';

const { Title, Text, Paragraph } = Typography;

export function CaseStudyPage() {
  const locale = useAppSelector((s) => s.ui.locale);
  const copy = UI_COPY[locale];
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleChannels = getVisibleChannels(profile);
  const visibleStatus = getVisibleStatus(project04);
  const visibleContribution = getVisibleContribution(project04);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('andikaibnumubarok1@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  };

  const permissionColumns: ColumnsType<RolePermissionRow> = [
    {
      title: locale === 'id' ? 'Kemampuan' : 'Capability',
      dataIndex: 'capability',
      key: 'capability',
      render: (val: string) => <span className="font-medium text-text">{val}</span>,
    },
    {
      title: locale === 'id' ? 'Pelanggan' : 'Customer',
      dataIndex: 'customer',
      key: 'customer',
    },
    {
      title: locale === 'id' ? 'Teknisi' : 'Technician',
      dataIndex: 'technician',
      key: 'technician',
    },
    {
      title: 'Admin',
      dataIndex: 'admin',
      key: 'admin',
    },
  ];

  const decisionItems = project04.decisions.map((item) => ({
    key: item.id,
    label: <span className="font-semibold text-text">{item.decision}</span>,
    children: (
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label={copy.caseStudy.contextLabel}>
          {item.context}
        </Descriptions.Item>
        <Descriptions.Item label={copy.caseStudy.alternativesLabel}>
          <ul className="m-0 list-disc pl-4">
            {item.alternatives.map((alt) => (
              <li key={alt}>{alt}</li>
            ))}
          </ul>
        </Descriptions.Item>
        <Descriptions.Item label={copy.caseStudy.whyLabel}>
          {item.why}
        </Descriptions.Item>
        <Descriptions.Item label={copy.caseStudy.tradeOffLabel}>
          {item.tradeOff}
        </Descriptions.Item>
      </Descriptions>
    ),
  }));

  const tabItems = [
    {
      key: 'overview',
      label: copy.caseStudy.tabs.overview,
      children: (
        <div className="space-y-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={16}>
              <Card>
                <div className="space-y-3">
                  {copy.caseStudy.overviewParagraphs.map((p) => (
                    <Paragraph key={p} style={{ marginBottom: 0 }}>
                      {p}
                    </Paragraph>
                  ))}
                </div>
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card size="small" title={copy.caseStudy.statusHeading}>
                <Space direction="vertical" size="small" className="w-full">
                  {visibleStatus && (
                    <Tag
                      bordered={false}
                      style={{
                        backgroundColor: '#EA580C',
                        color: '#FFFFFF',
                        fontWeight: 600,
                      }}
                    >
                      {locale === 'id'
                        ? copy.header.statusInProgress
                        : visibleStatus}
                    </Tag>
                  )}
                  <Text type="secondary" className="text-xs">
                    {locale === 'id'
                      ? '~70% admin web · ~30% keseluruhan (dilaporkan oleh pengembang).'
                      : '~70% admin web · ~30% overall (reported by the developer).'}
                  </Text>
                  {!visibleContribution && (
                    <Text type="secondary" className="text-xs italic">
                      {copy.caseStudy.contributionNote}
                    </Text>
                  )}
                  <div className="pt-2">
                    <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
                      {copy.caseStudy.stackHeading}
                    </div>
                    <Space wrap size={[4, 4]}>
                      {project04.simulationStack.map((tech) => (
                        <Tag key={tech} bordered={false}>
                          {tech}
                        </Tag>
                      ))}
                    </Space>
                  </div>
                </Space>
              </Card>
            </Col>
          </Row>

          <ThreeAppArchitectureDiagram
            meta={project04.diagrams.architecture}
            locale={locale}
          />
          <SimplifiedBookingFlowDiagram
            meta={project04.diagrams.flow}
            locale={locale}
          />
        </div>
      ),
    },
    {
      key: 'personas',
      label: copy.caseStudy.tabs.personas,
      children: (
        <div className="space-y-6">
          <Title level={4} style={{ marginBottom: 0 }}>
            {copy.caseStudy.personasHeading}
          </Title>
          <Row gutter={[16, 16]}>
            {project04.personas.map((persona) => (
              <Col xs={24} md={8} key={persona.role}>
                <Card size="small" title={persona.role} className="h-full">
                  <div className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    {copy.caseStudy.goalsLabel}
                  </div>
                  <ul className="mb-3 mt-1 list-disc space-y-1 pl-4 text-sm text-text-muted">
                    {persona.goals.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                  <div className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                    {copy.caseStudy.painPointsLabel}
                  </div>
                  <ul className="mb-0 mt-1 list-disc space-y-1 pl-4 text-sm text-text-muted">
                    {persona.painPoints.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Card>
              </Col>
            ))}
          </Row>

          <Card
            title={copy.caseStudy.permissionsHeading}
            styles={{ body: { padding: 0 } }}
          >
            <div className="border-b border-border px-4 py-2.5 text-xs text-text-muted">
              {copy.caseStudy.permissionsNote}
            </div>
            <Table
              rowKey="capability"
              columns={permissionColumns}
              dataSource={project04.permissions}
              pagination={false}
              scroll={{ x: 560 }}
            />
          </Card>
        </div>
      ),
    },
    {
      key: 'decisions',
      label: copy.caseStudy.tabs.decisions,
      children: (
        <Card title={copy.caseStudy.decisionsHeading}>
          <Collapse
            items={decisionItems}
            defaultActiveKey={project04.decisions.map((d) => d.id)}
          />
        </Card>
      ),
    },
    {
      key: 'notes',
      label: copy.caseStudy.tabs.notes,
      children: (
        <div className="space-y-6">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudy.privacyTitle} className="h-full">
                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                  {project04.locationAndPrivacy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudy.scalabilityTitle} className="h-full">
                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                  {project04.futureScalability.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudy.limitationsTitle} className="h-full">
                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                  {project04.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card size="small" title={copy.caseStudy.learnedTitle} className="h-full">
                <ul className="m-0 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                  {project04.whatILearned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Card>
            </Col>
          </Row>

          <Card size="small" title={copy.caseStudy.contactHeading}>
            <div className="mb-3 text-sm text-text-muted">
              <strong className="text-text">{profile.name}</strong> ·{' '}
              {profile.targetRole} · {profile.education}
            </div>
            <Space wrap>
              {visibleChannels.map((ch) => (
                <Button
                  key={ch.id}
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  icon={ch.id === 'email' ? <MailOutlined /> : undefined}
                >
                  {ch.label}
                </Button>
              ))}
              <Button
                icon={copiedEmail ? <CheckOutlined /> : <CopyOutlined />}
                onClick={handleCopyEmail}
              >
                {copiedEmail ? copy.caseStudy.copied : copy.caseStudy.copyEmail}
              </Button>
            </Space>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Title level={1} style={{ margin: 0, fontSize: '1.65rem' }}>
            {copy.caseStudy.pageTitle}
          </Title>
          <Tag
            bordered={false}
            style={{ backgroundColor: '#EA580C', color: '#FFFFFF', fontWeight: 600 }}
          >
            {copy.header.statusInProgress}
          </Tag>
        </div>
        <Paragraph type="secondary" style={{ marginBottom: 0, marginTop: 4, maxWidth: '72ch' }}>
          {copy.caseStudy.pageSubtitle}
        </Paragraph>
      </div>

      <Alert
        type="info"
        showIcon
        icon={<InfoCircleOutlined />}
        message={copy.disclaimer}
      />

      <Tabs items={tabItems} defaultActiveKey="overview" />
    </div>
  );
}
