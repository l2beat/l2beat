import { useQuery } from '@tanstack/react-query'
import {
  formatFindingIds,
  hasUnresolvedMajorFinding,
  MAJOR_FINDING_DESCRIPTION,
} from '~/components/audits/auditStatus'
import { ChevronIcon } from '~/icons/Chevron'
import { CustomLinkIcon } from '~/icons/Outlink'
import type {
  AuditReading,
  AuditsUnitEntry,
} from '~/server/features/audits/types'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'

import { getUnitStatusLabel, getUnitTone, isNotCounted } from './contractView'
import { UnitDiffView } from './UnitDiffView'
import { UnitSourceView } from './UnitSourceView'

/** The declaration as Solidity writes it. */
const KEYWORD: Record<AuditsUnitEntry['kind'], string> = {
  contract: 'contract',
  abstract: 'abstract contract',
  interface: 'interface',
  library: 'library',
  function: 'function',
}

export type View = 'audited' | 'deployed' | 'diff'

const VIEWS: { id: View; label: string }[] = [
  { id: 'diff', label: 'Diff' },
  { id: 'deployed', label: 'Deployed' },
  { id: 'audited', label: 'Audited' },
]
interface UnitProps {
  slug: string
  unit: AuditsUnitEntry
  reading?: AuditReading
  leaveOutLibraries: boolean
}
export function UnitFold({
  view,
  onView,
  current,
  ...props
}: UnitProps & {
  view?: View
  onView: (view: View | undefined) => void
  current: boolean
}) {
  const { unit, leaveOutLibraries } = props
  const tone = getUnitTone(unit, leaveOutLibraries)
  const match = unit.match
  const major = hasUnresolvedMajorFinding(unit)
  return (
    <div className="border-divider/60 border-b">
      <button
        type="button"
        aria-expanded={!!view}
        data-current={current}
        onClick={() => onView(view ? undefined : 'diff')}
        className={cn(
          'flex w-full flex-wrap items-center gap-x-2 gap-y-1 bg-surface-primary px-2 py-2 text-left text-xs hover:bg-surface-secondary',
          view && 'sticky top-0 z-10 border-divider border-b',
        )}
      >
        <span className="flex min-w-0 max-w-full items-center gap-2">
          <span className="w-9 shrink-0 text-right font-mono text-secondary">
            {unit.startLine}
          </span>
          <ChevronIcon
            className={cn('size-3 shrink-0', !view && '-rotate-90')}
          />
          <code className="wrap-anywhere min-w-0 text-[13px]">
            <span className="text-link">{KEYWORD[unit.kind]}</span>{' '}
            <b>{unit.name}</b> {view ? '' : '{ … }'}
          </code>
        </span>
        <span className="ml-auto flex flex-wrap items-center gap-2">
          {unit.changedLines && (
            <span
              className="font-mono"
              title="Deployed lines added and audited lines removed. Formatting, comments and revert messages are ignored."
            >
              <span className="text-positive">+{unit.changedLines.added}</span>{' '}
              <span className="text-negative">
                −{unit.changedLines.removed}
              </span>
            </span>
          )}
          <span
            className={cn(
              tone === 'excluded'
                ? 'text-secondary'
                : tone === 'differs'
                  ? 'text-warning'
                  : tone === 'unaudited'
                    ? 'text-negative'
                    : 'text-positive',
            )}
          >
            ● {getUnitStatusLabel(unit, leaveOutLibraries)}
          </span>
          {major && (
            <span className="font-bold text-negative uppercase">
              Major finding
            </span>
          )}
        </span>
      </button>
      {view && (
        <>
          {match && (
            <div className="space-y-1 bg-surface-secondary/30 px-4 py-2 text-xs">
              {major && (
                <p className="text-negative">{MAJOR_FINDING_DESCRIPTION}</p>
              )}
              <details open={major}>
                <summary className="cursor-pointer font-medium">
                  {match.report.auditor}
                  {match.reports.length > 1 &&
                    ' +' + (match.reports.length - 1)}
                  {DOT_SEPARATOR}Audit evidence
                </summary>
                {match.reports.map((r) => (
                  <a
                    key={r.id}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-link hover:underline"
                  >
                    {r.auditor}
                    {DOT_SEPARATOR}
                    {r.title}
                    {formatFindingIds(
                      match.findings.find((f) => f.report.id === r.id)?.ids,
                    )}{' '}
                    ↗
                  </a>
                ))}
              </details>
            </div>
          )}
          <UnitCode {...props} view={view} setView={onView} />
        </>
      )}
    </div>
  )
}

function UnitCode({
  slug,
  unit,
  reading,
  leaveOutLibraries,
  view,
  setView,
}: UnitProps & { view: View; setView: (view: View) => void }) {
  const hasAudited = unit.match !== undefined
  const differs = unit.status === 'differs'
  // The diff of a unit that does not differ is one line of text, so nothing
  // is loaded until the reader asks for a source.
  const needsData = differs || view !== 'diff'
  const trpc = useTRPC()
  const { data, isLoading, error } = useQuery(
    trpc.audits.unitDetails.queryOptions(
      {
        slug,
        flat: unit.flat,
        unitId: unit.unitId,
        reading,
        withAudited: view === 'audited' && !differs ? true : undefined,
      },
      { enabled: needsData },
    ),
  )
  const note = getNote(unit, leaveOutLibraries)
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2 pr-3 pl-4 text-xs">
        <span className="min-w-0">
          {view === 'audited' && unit.match ? (
            <a
              href={unit.match.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link underline"
            >
              Open in repository: {unit.match.repository} @
              {unit.match.commit.slice(0, 8)}
              <CustomLinkIcon className="ml-1 inline size-3 fill-current" />
            </a>
          ) : (
            view === 'diff' &&
            (!differs || isNotCounted(unit, leaveOutLibraries)) &&
            note
          )}
        </span>
        <fieldset className="inline-flex rounded-md border border-divider p-0.5">
          <legend className="sr-only">What to show of {unit.name}</legend>
          {VIEWS.map((option) => {
            const disabled = option.id === 'audited' && !hasAudited
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={view === option.id}
                disabled={disabled}
                title={disabled ? 'No audited source matched.' : undefined}
                onClick={() => setView(option.id)}
                className={cn(
                  'rounded px-3 py-1 font-medium text-[13px]',
                  view === option.id
                    ? 'bg-brand text-white'
                    : 'text-primary hover:bg-surface-secondary',
                  disabled && 'cursor-not-allowed opacity-40',
                )}
              >
                {option.label}
              </button>
            )
          })}
        </fieldset>
      </div>
      {needsData && (
        <div className="pb-2">
          {isLoading ? (
            <p className="px-4 py-2 text-secondary text-xs">Loading source…</p>
          ) : error || !data ? (
            <p className="px-4 py-2 text-negative text-xs">
              Could not load the unit source.
            </p>
          ) : data.stale ? (
            <p className="px-4 py-2 text-secondary text-xs">
              The deployed source of this contract is not the one the audit
              coverage was generated from, so its code is not shown. Either the
              contract changed since, and the coverage is regenerated with the
              next discovery update, or the flat sources at hand are outdated
              (locally, run{' '}
              <span className="font-mono">l2b fetch-flat-sources</span>).
            </p>
          ) : view === 'diff' && data.diff ? (
            <UnitDiffView
              diff={data.diff}
              source={data.source}
              startLine={data.startLine}
            />
          ) : view === 'audited' ? (
            data.auditedSource !== undefined && data.audited ? (
              <UnitSourceView
                source={data.auditedSource}
                startLine={data.audited.startLine}
              />
            ) : (
              <p className="px-4 py-2 text-secondary text-xs">
                The audited source could not be loaded.
              </p>
            )
          ) : (
            <UnitSourceView source={data.source} startLine={data.startLine} />
          )}
        </div>
      )}
    </>
  )
}

/** What stands in for the diff of a unit that has none. */
function getNote(unit: AuditsUnitEntry, leaveOutLibraries: boolean): string {
  if (unit.notCounted === 'interface') {
    return 'Interfaces declare no logic and are left out of every count.'
  }
  if (isNotCounted(unit, leaveOutLibraries)) {
    return `Code of the ${unit.library?.name ?? 'external'} library, left out of the count in this reading.`
  }
  if (unit.status === 'unaudited') {
    return 'Not audited: there is no audited source to compare this unit with.'
  }
  return 'Identical to the audited source: no differences.'
}
