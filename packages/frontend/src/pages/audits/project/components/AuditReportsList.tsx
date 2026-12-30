import { useState } from 'react'
import { reportDisplayTitle } from '~/components/audits/reportDisplayTitle'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '~/components/core/Collapsible'
import { ChevronIcon } from '~/icons/Chevron'
import { CustomLinkIcon } from '~/icons/Outlink'
import { TrustedSetupRiskDot } from '~/pages/zk-catalog/v2/components/TrustedSetupRiskDot'
import type {
  AuditsReportEntry,
  AuditsReportScope,
  AuditsScopeShare,
} from '~/server/features/audits/types'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { AuditScopeGraph } from './AuditScopeGraph'

/** Rows of the main list shown before the reader asks for the rest. */
const INITIAL_ROWS = 8

/**
 * The audit reports behind the page. The project's audits whose code is
 * deployed come first as a table: its own reports and the matched reports of
 * its stack alike. Its older reports, the library audits and the audits of
 * other projects are folded away below. A report with a dependency map says
 * how much of its code it names and opens the map in place.
 */
export function AuditReportsList({
  reports,
  scope,
}: {
  reports: AuditsReportEntry[]
  /** Scope graphs of the project's own reports, by report id. */
  scope?: Record<string, AuditsReportScope>
}) {
  const [showAll, setShowAll] = useState(false)
  const matching = reports.filter(
    (r) => (r.origin === 'own' || r.origin === 'stack') && r.matched,
  )
  const older = reports.filter((r) => r.origin === 'own' && !r.matched)
  const libraries = reports.filter((r) => r.origin === 'library')
  const others = reports.filter((r) => r.origin === 'other')
  const visible = showAll ? matching : matching.slice(0, INITIAL_ROWS)
  return (
    <div className="flex flex-col gap-3">
      <p className="text-paragraph-15 md:text-paragraph-16">
        Audit reports rarely list every file their audited code depends on, so
        for the rest we can only guess what was reviewed.
        {scope &&
          ' The dot says how much of the code a report depends on it also names.'}
      </p>
      <GroupLabel>
        Project audits that match deployed code ({matching.length})
      </GroupLabel>
      {matching.length === 0 ? (
        <p className="text-secondary text-sm">
          No audit of this project matches the deployed code.
        </p>
      ) : (
        <ProjectAuditsTable reports={visible} scope={scope} />
      )}
      {matching.length > INITIAL_ROWS && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="self-start py-1 font-medium text-link text-sm hover:underline"
        >
          {showAll
            ? 'Show fewer'
            : `Show ${matching.length - INITIAL_ROWS} more`}
        </button>
      )}
      <div className="mt-1 flex flex-col border-divider border-t">
        <Fold
          title="Older project audits"
          count={older.length}
          hint="Their audited code is no longer deployed."
        >
          <ProjectAuditsTable reports={older} scope={scope} />
        </Fold>
        <Fold
          title="Library audits"
          count={libraries.length}
          hint="Audits of standard libraries whose code is deployed here."
        >
          <OtherAuditsTable reports={libraries} collectionHeader="Library" />
        </Fold>
        <Fold
          title="Audits of other projects"
          count={others.length}
          hint="Reports for other projects whose audited code is deployed here."
        >
          <OtherAuditsTable reports={others} collectionHeader="Project" />
        </Fold>
      </div>
    </div>
  )
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-1 font-bold text-xs uppercase tracking-[0.02em]">
      {children}
    </h3>
  )
}

function Fold({
  title,
  count,
  hint,
  children,
}: {
  title: string
  count: number
  hint: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  if (count === 0) return null
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="border-divider border-b"
    >
      <CollapsibleTrigger className="flex min-h-12 w-full flex-wrap items-center gap-x-2.5 px-1 text-left text-sm hover:bg-surface-secondary">
        <ChevronIcon
          className={cn(
            'size-3 shrink-0 transition-transform',
            open ? 'rotate-0' : '-rotate-90',
          )}
        />
        <span className="font-bold">{title}</span>
        <span className="font-medium">{count}</span>
        <span className="text-[13px] text-secondary">{hint}</span>
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-2">{children}</CollapsibleContent>
    </Collapsible>
  )
}

const TH =
  'px-3 py-2 text-left font-medium text-2xs uppercase tracking-[0.02em] whitespace-nowrap'
const TD = 'px-3 py-2 align-middle'

function ProjectAuditsTable({
  reports,
  scope,
}: {
  reports: AuditsReportEntry[]
  scope?: Record<string, AuditsReportScope>
}) {
  const [open, setOpen] = useState<string>()
  return (
    <div className="relative overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-divider border-b">
            <th scope="col" className={TH}>
              Auditor
            </th>
            <th scope="col" className={TH}>
              Report
            </th>
            <th scope="col" className={TH}>
              Date
            </th>
            {scope && (
              <>
                <th scope="col" className={TH}>
                  Explicit scope
                </th>
                <th scope="col" className={TH}>
                  <span className="sr-only">Dependency map</span>
                </th>
              </>
            )}
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => {
            const reportScope = scope?.[report.id]
            const graph =
              reportScope?.status === 'graph'
                ? reportScope.snapshots.at(-1)
                : undefined
            const isOpen = graph !== undefined && open === report.id
            const panelId = `scope-${report.id}`
            const title = reportDisplayTitle(report.title, report.auditor)
            return (
              <ReportRows key={report.id}>
                <tr
                  className={cn(
                    'border-divider border-b',
                    isOpen && 'border-b-0 bg-surface-secondary',
                  )}
                >
                  <th scope="row" className={cn(TD, 'text-left font-bold')}>
                    {report.auditor}
                  </th>
                  <td className={TD}>
                    <ReportLink report={report} title={title} />
                  </td>
                  <td className={cn(TD, 'whitespace-nowrap')}>
                    {formatReportDate(report)}
                  </td>
                  {scope && (
                    <>
                      <td className={TD}>
                        {graph ? (
                          <Explicitness share={graph.explicitness.own} />
                        ) : (
                          <span className="text-[13px] text-secondary">
                            {reportScope && reportScope.status !== 'graph'
                              ? NO_GRAPH_REASON[reportScope.status]
                              : 'No dependency map'}
                          </span>
                        )}
                      </td>
                      <td className={cn(TD, 'whitespace-nowrap')}>
                        {graph && (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() =>
                              setOpen(isOpen ? undefined : report.id)
                            }
                            className="inline-flex items-center gap-1.5 font-medium text-[13px] text-link underline"
                          >
                            <MapIcon />
                            Dependency map
                            <ChevronIcon
                              className={cn(
                                'size-2.5 transition-transform',
                                isOpen ? 'rotate-180' : '-rotate-90',
                              )}
                            />
                          </button>
                        )}
                      </td>
                    </>
                  )}
                </tr>
                {isOpen && reportScope && (
                  <tr className="border-divider border-b bg-surface-secondary">
                    <td id={panelId} colSpan={5} className="px-3 pt-1 pb-3">
                      <ReportScopePanel scope={reportScope} />
                    </td>
                  </tr>
                )}
              </ReportRows>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/** A report's row and, when open, the row of its dependency map. */
function ReportRows({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

function OtherAuditsTable({
  reports,
  collectionHeader,
}: {
  reports: AuditsReportEntry[]
  collectionHeader: string
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className="border-divider border-b">
            <th scope="col" className={TH}>
              Auditor
            </th>
            <th scope="col" className={TH}>
              Report
            </th>
            <th scope="col" className={TH}>
              Date
            </th>
            <th scope="col" className={TH}>
              {collectionHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr
              key={report.id}
              className="border-divider border-b last:border-b-0"
            >
              <th scope="row" className={cn(TD, 'text-left font-bold')}>
                {report.auditor}
              </th>
              <td className={TD}>
                <ReportLink
                  report={report}
                  title={reportDisplayTitle(report.title, report.auditor)}
                />
              </td>
              <td className={cn(TD, 'whitespace-nowrap')}>
                {formatReportDate(report)}
              </td>
              <td className={TD}>{report.collectionName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ReportLink({
  report,
  title,
}: {
  report: AuditsReportEntry
  title: string
}) {
  return (
    <a
      href={report.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link underline"
    >
      {title}
      <CustomLinkIcon className="ml-1 inline size-3 fill-current" />
    </a>
  )
}

function formatReportDate(report: AuditsReportEntry): string {
  return report.timestamp === null
    ? 'Undated'
    : formatTimestamp(report.timestamp)
}

/**
 * How much of the project's own code in its dependency map the report names:
 * green when it names all of it, red when it names less than half.
 */
function Explicitness({ share }: { share: AuditsScopeShare }) {
  const ratio = share.total === 0 ? 1 : share.named / share.total
  const risk = ratio === 1 ? 'green' : ratio < 0.5 ? 'red' : 'yellow'
  // Never 100% unless every unit is named, and never 0% unless none is.
  const percent =
    ratio === 1
      ? 100
      : ratio === 0
        ? 0
        : Math.min(99, Math.max(1, Math.round(100 * ratio)))
  return (
    <span className="flex items-center gap-2 whitespace-nowrap font-medium">
      <TrustedSetupRiskDot risk={risk} size="sm" className="shrink-0" />
      {percent}% explicit
    </span>
  )
}

function MapIcon() {
  return (
    <svg
      width="16"
      height="14"
      viewBox="0 0 16 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
      aria-hidden
      className="shrink-0"
    >
      <rect x="1" y="4.5" width="5" height="5" rx="1" />
      <rect x="10" y="1" width="5" height="4.5" rx="1" />
      <rect x="10" y="8.5" width="5" height="4.5" rx="1" />
      <path d="M6 7H8M8 3.2V10.8M8 3.2H10M8 10.8H10" />
    </svg>
  )
}

const NO_GRAPH_REASON: Record<
  Exclude<AuditsReportScope['status'], 'graph'>,
  string
> = {
  partial: 'Reviews fixes or a diff only',
  unpinned: 'Not pinned to a commit',
  unreviewed: 'Scope not reviewed yet',
  'no-solidity': 'No Solidity in scope',
}

function ReportScopePanel({ scope }: { scope: AuditsReportScope }) {
  const [index, setIndex] = useState(scope.snapshots.length - 1)
  const snapshot = scope.snapshots[index]
  if (!snapshot) return null
  return (
    <div className="flex flex-col gap-2">
      {scope.snapshots.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 text-secondary text-xs">
          Audited commits
          {scope.snapshots.map((s, i) => (
            <button
              key={`${s.repository}@${s.commit}`}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                'rounded border px-1.5 py-0.5',
                i === index
                  ? 'border-brand bg-surface-primary text-primary'
                  : 'border-divider hover:text-primary',
              )}
            >
              {s.commit.slice(0, 8)}
            </button>
          ))}
        </div>
      )}
      <p className="text-secondary text-xs">
        <ScopeStatement scope={scope} snapshot={snapshot} /> Code at{' '}
        <a
          href={snapshot.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link underline"
        >
          {snapshot.repository}@{snapshot.commit.slice(0, 8)}
        </a>
        .
      </p>
      <AuditScopeGraph
        key={`${snapshot.repository}@${snapshot.commit}`}
        snapshot={snapshot}
      />
    </div>
  )
}

/** In full what the row's percentage sums up. */
function ScopeStatement({
  scope,
  snapshot,
}: {
  scope: AuditsReportScope
  snapshot: AuditsReportScope['snapshots'][number]
}) {
  const { own, external } = snapshot.explicitness
  const outOfScope = snapshot.nodes.filter(
    (node) => !node.external && node.state === 'excluded',
  ).length
  const silent = own.total - own.named + (external.total - external.named)
  return (
    <>
      The audited code and what it depends on come to{' '}
      <Strong>{units(own.total)}</Strong> of the project's own code. The report
      names <Strong>{own.named}</Strong> of them
      {outOfScope > 0 &&
        (outOfScope === own.named
          ? ', all as out of scope'
          : `, ${outOfScope} only to say ${outOfScope === 1 ? 'it is' : 'they are'} out of scope`)}
      {external.total > 0 ? (
        <>
          , and <Strong>{external.named}</Strong> of the{' '}
          <Strong>{units(external.total)}</Strong> from external dependencies.
        </>
      ) : (
        '. The code has no external dependencies.'
      )}{' '}
      {scope.unlisted === 'excluded'
        ? 'It states that code it does not list is out of scope.'
        : silent > 0
          ? `It says nothing about the other ${silent}, so whether they were reviewed is a guess.`
          : ''}
    </>
  )
}

function Strong({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-primary">{children}</span>
}

function units(count: number): string {
  return `${count} ${count === 1 ? 'unit' : 'units'}`
}
