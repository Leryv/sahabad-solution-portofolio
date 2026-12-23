import { Collapse, Progress, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo, useState } from 'react';
import { project04 } from '../data/project04';
import { FEATURE_TRANSLATIONS, UI_COPY } from '../data/translations';
import { useAppSelector } from '../store';
import type { AppArchitectureRow } from '../types/domain';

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
      render: (val: string) => (
        <span className="text-[13px] font-semibold text-text">{val}</span>
      ),
    },
    {
      title: copy.roadmap.colUsers,
      dataIndex: 'primaryUsers',
      key: 'primaryUsers',
      render: (val: string) => (
        <span className="text-[12px] text-text-muted">{val}</span>
      ),
    },
    {
      title: copy.roadmap.colScope,
      dataIndex: 'responsibilities',
      key: 'responsibilities',
      render: (val: string) => (
        <span className="text-[12px] text-text-muted">{val}</span>
      ),
    },
    {
      title: copy.roadmap.colState,
      dataIndex: 'stateNote',
      key: 'stateNote',
      width: 240,
      render: (val: string) => (
        <span
          className={
            val.includes('70%')
              ? 'studio-pill studio-pill-accent tabular-nums'
              : 'studio-pill studio-pill-muted'
          }
        >
          <span
            className="studio-dot"
            style={{
              backgroundColor: val.includes('70%')
                ? 'var(--accent)'
                : 'var(--dot-maint)',
            }}
            aria-hidden="true"
          />
          <span>{val}</span>
        </span>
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
          <span className="text-[13px] font-medium text-text">{title}</span>
          <div className="flex items-center gap-1.5">
            <span className="studio-pill studio-pill-muted">{feature.app}</span>
            <span className="studio-pill">
              <span
                className="studio-dot"
                style={{ backgroundColor: 'var(--dot-scheduled)' }}
                aria-hidden="true"
              />
              <span>{copy.plannedLabel}</span>
            </span>
          </div>
        </div>
      ),
      children: (
        <div className="space-y-1 text-[12px] text-text-muted">
          <div className="text-[10px] font-semibold uppercase tracking-[0.05em] text-text-muted">
            {copy.roadmap.expandHint}
          </div>
          <p className="m-0 leading-relaxed">{detail}</p>
        </div>
      ),
    };
  });

  return (
    <div className="space-y-5">
      {/* Flat Editorial Header */}
      <header className="border-b border-border pb-5">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <h1 className="m-0 text-[24px] font-bold leading-tight tracking-[-0.02em] text-text sm:text-[26px]">
            {copy.roadmap.pageTitle}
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
          {copy.roadmap.pageSubtitle}
        </p>
      </header>

      {/* Quiet inline disclaimer strip */}
      <div className="studio-disclaimer" role="note">
        {copy.disclaimer}
      </div>

      {/* 2-Column Developer-Reported Progress Ledger */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <h2 className="m-0 text-[14px] font-semibold text-text">
            {copy.roadmap.progressCardTitle}
          </h2>
          <span className="studio-pill studio-pill-accent">
            {copy.reportedQualifier}
          </span>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[13px] font-semibold text-text">
                {copy.roadmap.webLabel}
              </span>
              <span className="tabular-nums font-mono text-[13px] font-semibold text-accent">
                ~70% ({copy.reportedQualifier})
              </span>
            </div>
            <Progress
              percent={70}
              strokeColor="#EA580C"
              trailColor="var(--surface-muted)"
              size={['100%', 6]}
              showInfo={false}
            />
            <div className="mt-2 text-[11px] text-text-muted">
              {locale === 'id'
                ? 'Komponen paling maju saat ini (dilaporkan oleh pengembang).'
                : 'Most advanced component (reported by the developer).'}
            </div>
          </div>

          <div className="p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[13px] font-semibold text-text">
                {copy.roadmap.overallLabel}
              </span>
              <span className="tabular-nums font-mono text-[13px] font-semibold text-accent">
                ~30% ({copy.reportedQualifier})
              </span>
            </div>
            <Progress
              percent={30}
              strokeColor="#1E3A5F"
              trailColor="var(--surface-muted)"
              size={['100%', 6]}
              showInfo={false}
            />
            <div className="mt-2 text-[11px] text-text-muted">
              {copy.roadmap.separationNote}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border border-t border-border bg-bg sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-[12px] font-medium text-text">
              {copy.roadmap.mobileCustomerLabel}
            </span>
            <span className="studio-pill studio-pill-muted">
              <span
                className="studio-dot"
                style={{ backgroundColor: 'var(--dot-maint)' }}
                aria-hidden="true"
              />
              <span>{copy.roadmap.notStartedLabel}</span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-[12px] font-medium text-text">
              {copy.roadmap.mobileTechnicianLabel}
            </span>
            <span className="studio-pill studio-pill-muted">
              <span
                className="studio-dot"
                style={{ backgroundColor: 'var(--dot-maint)' }}
                aria-hidden="true"
              />
              <span>{copy.roadmap.notStartedLabel}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Fused App Filter + 8 Planned Features */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="m-0 text-[14px] font-semibold text-text">
              {copy.roadmap.moduleStatusHeading}
            </h2>
            <div className="mt-0.5 text-[11px] text-text-muted">
              {copy.roadmap.filterTitle}
            </div>
          </div>
          <span className="tabular-nums shrink-0 font-mono text-[11px] font-medium text-text-muted">
            {filteredFeatures.length} {copy.roadmap.plannedCountSuffix}
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 border-b border-border bg-bg px-4 py-2.5"
          role="group"
          aria-label={copy.roadmap.filterTitle}
        >
          {appCategories.map((cat) => {
            const count =
              cat === 'ALL'
                ? project04.features.length
                : project04.features.filter((f) => f.app === cat).length;
            const selected = appFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setAppFilter(cat)}
                className="inline-flex items-center gap-1.5 rounded-[4px] border px-2.5 py-1 text-[12px] transition"
                style={{
                  borderColor: selected ? 'var(--accent)' : 'var(--border)',
                  backgroundColor: selected
                    ? 'var(--accent-soft)'
                    : 'var(--surface)',
                  color: selected
                    ? 'var(--in-progress-text)'
                    : 'var(--text-muted)',
                  fontWeight: selected ? 600 : 500,
                }}
              >
                <span>{cat === 'ALL' ? copy.roadmap.allApps : cat}</span>
                <span className="tabular-nums font-mono text-[10px] opacity-75">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <Collapse
          className="studio-collapse"
          items={collapseItems}
          defaultActiveKey={['f-booking', 'f-recommendation']}
        />
      </section>

      {/* Three-Application Concept Table */}
      <section className="overflow-hidden rounded-[6px] border border-border bg-surface">
        <div className="flex flex-col gap-1 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="m-0 text-[14px] font-semibold text-text">
            {copy.roadmap.threeAppHeading}
          </h2>
          <span className="text-[11px] text-text-muted">
            {copy.roadmap.apiNote}
          </span>
        </div>
        <div className="studio-table">
          <Table
            rowKey="app"
            columns={appColumns}
            dataSource={project04.apps}
            pagination={false}
            scroll={{ x: 640 }}
          />
        </div>
      </section>
    </div>
  );
}
