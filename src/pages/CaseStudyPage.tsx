import { CheckOutlined, CopyOutlined, MailOutlined } from '@ant-design/icons';
import {
  Button,
  Col,
  Collapse,
  Descriptions,
  Row,
  Space,
  Table,
  Tabs,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { SimplifiedBookingFlowDiagram } from '../components/diagrams/SimplifiedBookingFlowDiagram';
import { ThreeAppArchitectureDiagram } from '../components/diagrams/ThreeAppArchitectureDiagram';
import { profile } from '../data/profile';
import { project04 } from '../data/project04';
import { UI_COPY } from '../data/translations';
import {
  getVisibleChannels,
  getVisibleContribution,
  getVisibleStatus,
} from '../lib/visibility';
import { useAppSelector } from '../store';
import type { RolePermissionRow } from '../types/domain';

const { Paragraph } = Typography;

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
      render: (val: string) => (
        <span className="text-[13px] font-medium text-text">{val}</span>
      ),
    },
    {
      title: locale === 'id' ? 'Pelanggan' : 'Customer',
      dataIndex: 'customer',
      key: 'customer',
      render: (val: string) => (
        <span className="text-[12px] text-text-muted">{val}</span>
      ),
    },
    {
      title: locale === 'id' ? 'Teknisi' : 'Technician',
      dataIndex: 'technician',
      key: 'technician',
      render: (val: string) => (
        <span className="text-[12px] text-text-muted">{val}</span>
      ),
    },
    {
      title: 'Admin',
      dataIndex: 'admin',
      key: 'admin',
      render: (val: string) => (
        <span className="text-[12px] text-text-muted">{val}</span>
      ),
    },
  ];

  const decisionItems = project04.decisions.map((item) => ({
    key: item.id,
    label: (
      <span className="text-[13px] font-semibold text-text">
        {item.decision}
      </span>
    ),
    children: (
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label={copy.caseStudy.contextLabel}>
          <span className="text-[12px]">{item.context}</span>
        </Descriptions.Item>
        <Descriptions.Item label={copy.caseStudy.alternativesLabel}>
          <ul className="m-0 list-disc pl-4 text-[12px]">
            {item.alternatives.map((alt) => (
              <li key={alt}>{alt}</li>
            ))}
          </ul>
        </Descriptions.Item>
        <Descriptions.Item label={copy.caseStudy.whyLabel}>
          <span className="text-[12px]">{item.why}</span>
        </Descriptions.Item>
        <Descriptions.Item label={copy.caseStudy.tradeOffLabel}>
          <span className="text-[12px]">{item.tradeOff}</span>
        </Descriptions.Item>
      </Descriptions>
    ),
  }));

  const tabItems = [
    {
      key: 'overview',
      label: copy.caseStudy.tabs.overview,
      children: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 divide-y divide-border overflow-hidden rounded-[6px] border border-border bg-surface lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            <div className="space-y-3 p-5 lg:col-span-2">
              {copy.caseStudy.overviewParagraphs.map((p) => (
                <Paragraph
                  key={p}
                  style={{
                    marginBottom: 0,
                    fontSize: 13.5,
                    lineHeight: 1.65,
                  }}
                >
                  {p}
                </Paragraph>
              ))}
            </div>

            <aside className="bg-bg p-5">
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.05em] text-text-muted">
                {copy.caseStudy.statusHeading}
              </div>
              <div className="space-y-3">
                {visibleStatus && (
                  <span className="studio-pill studio-pill-accent">
                    <span
                      className="studio-dot"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                    <span>
                      {locale === 'id'
                        ? copy.header.statusInProgress
                        : visibleStatus}
                    </span>
                  </span>
                )}
                <div className="tabular-nums font-mono text-[11px] leading-relaxed text-text-muted">
                  {locale === 'id'
                    ? '~70% admin web · ~30% keseluruhan (dilaporkan oleh pengembang).'
                    : '~70% admin web · ~30% overall (reported by the developer).'}
                </div>
                {!visibleContribution && (
                  <div className="text-[11px] italic text-text-muted">
                    {copy.caseStudy.contributionNote}
                  </div>
                )}
                <div className="border-t border-border pt-3">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.05em] text-text-muted">
                    {copy.caseStudy.stackHeading}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project04.simulationStack.map((tech) => (
                      <span
                        key={tech}
                        className="studio-pill studio-pill-muted font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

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
        <div className="space-y-5">
          <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
            <div className="border-b border-border px-4 py-3">
              <h2 className="m-0 text-[14px] font-semibold text-text">
                {copy.caseStudy.personasHeading}
              </h2>
            </div>
            <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
              {project04.personas.map((persona) => (
                <div key={persona.role} className="p-4">
                  <h3 className="m-0 mb-3 text-[14px] font-semibold text-text">
                    {persona.role}
                  </h3>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.05em] text-text-muted">
                    {copy.caseStudy.goalsLabel}
                  </div>
                  <ul className="mb-3 mt-1 list-disc space-y-1 pl-4 text-[12px] text-text-muted">
                    {persona.goals.map((g) => (
                      <li key={g}>{g}</li>
                    ))}
                  </ul>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.05em] text-text-muted">
                    {copy.caseStudy.painPointsLabel}
                  </div>
                  <ul className="mb-0 mt-1 list-disc space-y-1 pl-4 text-[12px] text-text-muted">
                    {persona.painPoints.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
            <div className="border-b border-border px-4 py-3">
              <h2 className="m-0 text-[14px] font-semibold text-text">
                {copy.caseStudy.permissionsHeading}
              </h2>
              <div className="mt-0.5 text-[11px] text-text-muted">
                {copy.caseStudy.permissionsNote}
              </div>
            </div>
            <div className="studio-table">
              <Table
                rowKey="capability"
                columns={permissionColumns}
                dataSource={project04.permissions}
                pagination={false}
                scroll={{ x: 560 }}
              />
            </div>
          </section>
        </div>
      ),
    },
    {
      key: 'decisions',
      label: copy.caseStudy.tabs.decisions,
      children: (
        <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
          <div className="border-b border-border px-4 py-3">
            <h2 className="m-0 text-[14px] font-semibold text-text">
              {copy.caseStudy.decisionsHeading}
            </h2>
          </div>
          <Collapse
            className="studio-collapse"
            items={decisionItems}
            defaultActiveKey={project04.decisions.map((d) => d.id)}
          />
        </section>
      ),
    },
    {
      key: 'notes',
      label: copy.caseStudy.tabs.notes,
      children: (
        <div className="space-y-5">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <section className="h-full overflow-hidden rounded-[6px] border border-border bg-surface">
                <div className="border-b border-border bg-bg px-4 py-2.5 text-[12px] font-semibold text-text">
                  {copy.caseStudy.privacyTitle}
                </div>
                <ul className="m-0 list-disc space-y-1.5 px-8 py-4 text-[12px] leading-relaxed text-text-muted">
                  {project04.locationAndPrivacy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </Col>
            <Col xs={24} md={12}>
              <section className="h-full overflow-hidden rounded-[6px] border border-border bg-surface">
                <div className="border-b border-border bg-bg px-4 py-2.5 text-[12px] font-semibold text-text">
                  {copy.caseStudy.scalabilityTitle}
                </div>
                <ul className="m-0 list-disc space-y-1.5 px-8 py-4 text-[12px] leading-relaxed text-text-muted">
                  {project04.futureScalability.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </Col>
            <Col xs={24} md={12}>
              <section className="h-full overflow-hidden rounded-[6px] border border-border bg-surface">
                <div className="border-b border-border bg-bg px-4 py-2.5 text-[12px] font-semibold text-text">
                  {copy.caseStudy.limitationsTitle}
                </div>
                <ul className="m-0 list-disc space-y-1.5 px-8 py-4 text-[12px] leading-relaxed text-text-muted">
                  {project04.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </Col>
            <Col xs={24} md={12}>
              <section className="h-full overflow-hidden rounded-[6px] border border-border bg-surface">
                <div className="border-b border-border bg-bg px-4 py-2.5 text-[12px] font-semibold text-text">
                  {copy.caseStudy.learnedTitle}
                </div>
                <ul className="m-0 list-disc space-y-1.5 px-8 py-4 text-[12px] leading-relaxed text-text-muted">
                  {project04.whatILearned.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </Col>
          </Row>

          <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
            <div className="border-b border-border px-4 py-2.5 text-[12px] font-semibold text-text">
              {copy.caseStudy.contactHeading}
            </div>
            <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-[13px] text-text-muted">
                <strong className="text-text">{profile.name}</strong> ·{' '}
                {profile.targetRole} · {profile.education}
              </div>
              <Space wrap size={8}>
                {visibleChannels.map((ch) => (
                  <Button
                    key={ch.id}
                    size="small"
                    href={ch.href}
                    target={ch.external ? '_blank' : undefined}
                    rel={ch.external ? 'noopener noreferrer' : undefined}
                    icon={ch.id === 'email' ? <MailOutlined /> : undefined}
                  >
                    {ch.label}
                  </Button>
                ))}
                <Button
                  size="small"
                  icon={copiedEmail ? <CheckOutlined /> : <CopyOutlined />}
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? copy.caseStudy.copied : copy.caseStudy.copyEmail}
                </Button>
              </Space>
            </div>
          </section>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Flat Editorial Header */}
      <header className="border-b border-border pb-5">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <h1 className="m-0 text-[24px] font-bold leading-tight tracking-[-0.02em] text-text sm:text-[26px]">
            {copy.caseStudy.pageTitle}
          </h1>
          <span className="studio-pill studio-pill-accent">
            <span
              className="studio-dot"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-hidden="true"
            />
            <span>{copy.header.statusInProgress}</span>
          </span>
        </div>
        <p className="mb-0 mt-1 max-w-3xl text-[13px] leading-relaxed text-text-muted">
          {copy.caseStudy.pageSubtitle}
        </p>
      </header>

      {/* Quiet inline disclaimer strip */}
      <div className="studio-disclaimer" role="note">
        {copy.disclaimer}
      </div>

      <Tabs
        className="studio-tabs"
        items={tabItems}
        defaultActiveKey="overview"
      />
    </div>
  );
}
