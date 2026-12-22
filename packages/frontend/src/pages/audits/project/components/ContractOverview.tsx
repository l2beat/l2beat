import { formatInteger } from '@l2beat/shared-pure'
import {
  hasUnresolvedMajorFinding,
  MAJOR_FINDING_DESCRIPTION,
} from '~/components/audits/auditStatus'
import type { AuditsUnitReportRef } from '~/server/features/audits/types'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  type ContractSummary,
  formatCoverageShare,
  isNotCounted,
} from './contractView'

export function ContractOverview({
  row,
  description,
  leaveOutLibraries,
}: {
  row: ContractSummary
  description?: string
  leaveOutLibraries: boolean
}) {
  const { contract, major, lines, diff, unaudited, differs, excluded } = row
  const units = contract.sources.flatMap((s) => s.units)
  const reports = new Map<string, AuditsUnitReportRef>()
  for (const unit of units) {
    if (isNotCounted(unit, leaveOutLibraries)) continue
    for (const report of unit.match?.reports ?? [])
      reports.set(report.id, report)
  }
  return (
    <div className="space-y-4 text-sm">
      {major > 0 && (
        <div className="rounded-md bg-negative/10 p-3">
          <strong className="text-negative">Major findings</strong>
          <p className="my-1 text-[13px]">{MAJOR_FINDING_DESCRIPTION}</p>
          {units.filter(hasUnresolvedMajorFinding).map((u) => (
            <div key={u.id}>
              {u.name}{' '}
              {u.match?.findings.map((f) => (
                <a
                  key={f.report.id}
                  className="text-link underline"
                  href={f.report.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {f.report.auditor} ({f.ids.join(', ')}){' '}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
      {description && <p className="text-paragraph-14">{description}</p>}
      <div className="flex flex-wrap items-center gap-4 rounded-lg bg-surface-secondary/55 p-4 text-[13px]">
        {excluded ? (
          contract.noSource ? (
            'No verified source. Counted as not covered.'
          ) : contract.libraryOnly ? (
            'Library code only. Excluded in this reading.'
          ) : (
            'No lines counted in this reading.'
          )
        ) : (
          <>
            <div className="min-w-40 flex-1">
              <strong className="text-lg">{formatCoverageShare(lines)}</strong>{' '}
              of {formatInteger(lines.total)} deployed lines matched
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-negative/40">
                <div
                  className="h-full bg-positive"
                  style={{ width: (100 * lines.covered) / lines.total + '%' }}
                />
              </div>
            </div>
            <div>
              {differs && (
                <div className="font-mono">
                  <span className="text-positive">+{diff.added}</span>{' '}
                  <span className="text-negative">−{diff.removed}</span>
                </div>
              )}
              {unaudited > 0 && (
                <div className="text-negative">
                  {unaudited} {unaudited === 1 ? 'unit' : 'units'} not audited
                </div>
              )}
              {!differs && !unaudited && (
                <span className="text-positive">No differences</span>
              )}
            </div>
          </>
        )}
      </div>
      <div>
        <h5 className="font-bold text-xs uppercase">
          Matched audit reports{DOT_SEPARATOR}
          {reports.size}
        </h5>
        {[...reports.values()].map((r) => (
          <a
            key={r.id}
            className="block border-divider border-b py-2 text-[13px] text-link hover:underline"
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {r.auditor}
            {DOT_SEPARATOR}
            {r.title} ↗
          </a>
        ))}
      </div>
    </div>
  )
}
