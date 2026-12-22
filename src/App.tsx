import { AtAGlance } from './components/case-study/AtAGlance';
import { DecisionRecordCard } from './components/case-study/DecisionRecordCard';
import { FeatureStatusTable } from './components/case-study/FeatureStatusTable';
import { ProgressNoteCard } from './components/case-study/ProgressNoteCard';
import { StatusBadge } from './components/case-study/StatusBadge';
import { TableOfContents } from './components/case-study/TableOfContents';
import { SahabadAdminDemo } from './components/demos/SahabadAdminDemo';
import { SimplifiedBookingFlowDiagram } from './components/diagrams/SimplifiedBookingFlowDiagram';
import { ThreeAppArchitectureDiagram } from './components/diagrams/ThreeAppArchitectureDiagram';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { SkipLink } from './components/layout/SkipLink';
import { profile } from './data/profile';
import { project04 } from './data/project04';

export function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <SkipLink />
      <SiteHeader authorName={profile.name} caseStudyLabel={project04.shortTitle} />

      <main id="main-content" className="mx-auto max-w-page px-4 py-10 sm:px-6 sm:py-14">
        <header className="border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Project {project04.number} · Public Case Study
            </p>
            <StatusBadge project={project04} />
          </div>
          <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            {project04.title}
          </h1>
          <p className="mt-3 max-w-prose text-base text-text-muted sm:text-lg">
            {project04.summary}
          </p>
          <p className="mt-4 inline-block rounded-md border border-border bg-surface-muted px-3 py-1.5 text-xs text-text-muted">
            {project04.availabilityNote}
          </p>
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-14">
            <section id="overview" aria-labelledby="overview-heading" className="space-y-5">
              <h2 id="overview-heading" className="text-2xl font-semibold tracking-tight text-text">
                Overview &amp; Progress
              </h2>
              <div className="max-w-prose space-y-3 text-base text-text-muted">
                {project04.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ProgressNoteCard progress={project04.progress} />

              <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <caption className="border-b border-border bg-surface-muted px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-text-muted">
                    Three-Application Concept ({project04.apiNote})
                  </caption>
                  <thead className="bg-surface-muted/60 text-xs uppercase tracking-wide text-text-muted">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Application</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Primary Users</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Intended Scope</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Current State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {project04.apps.map((row) => (
                      <tr key={row.app}>
                        <td className="px-4 py-2.5 font-semibold text-text">{row.app}</td>
                        <td className="px-4 py-2.5 text-text-muted">{row.primaryUsers}</td>
                        <td className="px-4 py-2.5 text-text-muted">{row.responsibilities}</td>
                        <td className="px-4 py-2.5 text-xs text-text-muted">{row.stateNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              id="interactive-demo"
              aria-labelledby="demo-heading"
              className="space-y-4"
            >
              <div>
                <h2 id="demo-heading" className="text-2xl font-semibold tracking-tight text-text">
                  Interactive Admin Web App Dispatch Demo
                </h2>
                <p className="mt-1 max-w-prose text-sm text-text-muted">
                  Inspect incoming mock service bookings, review distance/zone-based technician recommendations, assign technicians, and advance statuses along the simplified concept flow.
                </p>
              </div>
              <SahabadAdminDemo
                simulationDisclaimer={project04.simulationDisclaimer}
                conceptFlowNote={project04.conceptFlowNote}
              />
            </section>

            <section id="features" aria-labelledby="features-heading" className="space-y-4">
              <h2 id="features-heading" className="text-2xl font-semibold tracking-tight text-text">
                Feature Status Table
              </h2>
              <p className="max-w-prose text-sm text-text-muted">
                Every core feature remains listed as Planned until individual screens and workflows are confirmed as Partial or Implemented.
              </p>
              <FeatureStatusTable features={project04.features} />
            </section>

            <section id="diagrams" aria-labelledby="diagrams-heading" className="space-y-6">
              <h2 id="diagrams-heading" className="text-2xl font-semibold tracking-tight text-text">
                Architecture &amp; Flow Diagrams
              </h2>
              <ThreeAppArchitectureDiagram meta={project04.diagrams.architecture} />
              <SimplifiedBookingFlowDiagram meta={project04.diagrams.flow} />
            </section>

            <section
              id="personas-permissions"
              aria-labelledby="personas-heading"
              className="space-y-6"
            >
              <h2 id="personas-heading" className="text-2xl font-semibold tracking-tight text-text">
                Personas &amp; Role Permissions
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                {project04.personas.map((persona) => (
                  <article
                    key={persona.role}
                    className="rounded-lg border border-border bg-surface p-4 text-sm"
                  >
                    <h3 className="text-base font-semibold text-text">{persona.role}</h3>
                    <p className="mt-2.5 text-xs font-semibold uppercase tracking-wide text-text-muted">
                      Goals
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-text-muted">
                      {persona.goals.map((g) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-text-muted">
                      Pain points
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-text-muted">
                      {persona.painPoints.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="overflow-x-auto rounded-lg border border-border bg-surface">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <caption className="border-b border-border bg-surface-muted px-4 py-2.5 text-left text-xs text-text-muted">
                    {project04.permissionsNote}
                  </caption>
                  <thead className="bg-surface-muted/60 text-xs uppercase tracking-wide text-text-muted">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Capability</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Customer</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Technician</th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {project04.permissions.map((row) => (
                      <tr key={row.capability}>
                        <td className="px-4 py-2.5 font-medium text-text">{row.capability}</td>
                        <td className="px-4 py-2.5 text-text-muted">{row.customer}</td>
                        <td className="px-4 py-2.5 text-text-muted">{row.technician}</td>
                        <td className="px-4 py-2.5 text-text-muted">{row.admin}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section id="decisions" aria-labelledby="decisions-heading" className="space-y-5">
              <h2 id="decisions-heading" className="text-2xl font-semibold tracking-tight text-text">
                Important Technical Decisions
              </h2>
              <div className="space-y-4">
                {project04.decisions.map((item) => (
                  <DecisionRecordCard key={item.id} item={item} />
                ))}
              </div>
            </section>

            <section id="notes" aria-labelledby="notes-heading" className="space-y-6">
              <h2 id="notes-heading" className="text-2xl font-semibold tracking-tight text-text">
                Location Privacy, Future Scalability &amp; Lessons
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Location &amp; Privacy</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project04.locationAndPrivacy.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Future Scalability Ideas</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project04.futureScalability.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">Limitations</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project04.limitations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-surface p-5">
                  <h3 className="text-base font-semibold text-text">What I Learned</h3>
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
                    {project04.whatILearned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <AtAGlance project={project04} />
            <TableOfContents items={project04.toc} />
          </aside>
        </div>
      </main>

      <SiteFooter profile={profile} />
    </div>
  );
}
