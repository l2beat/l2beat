import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
} from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { AuditsCoverageSparkline } from '~/components/audits/AuditsCoverageSparkline'
import { formatShare } from '~/components/audits/auditStatus'
import { CoverageInterval } from '~/components/audits/CoverageInterval'
import { intervalFloor } from '~/components/audits/coverageScale'
import { NotApplicableBadge } from '~/components/badge/NotApplicableBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { BasicTable } from '~/components/table/BasicTable'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { TableLink } from '~/components/table/TableLink'
import { useTable } from '~/hooks/useTable'
// Client-safe: only coverage arithmetic, no server dependencies.
import {
  fullyCoveredShare,
  linesCoveredShare,
} from '~/server/features/audits/countFullyCoveredContracts'
import type { AuditsSummaryEntry } from '~/server/features/audits/types'
import { cn } from '~/utils/cn'

type Reading = 'protocolOnly' | 'relaxed'
type Row = AuditsSummaryEntry & {
  numbers: AuditsSummaryEntry['relaxed']
  history: AuditsSummaryEntry['coverageHistory']
}
const columnHelper = createColumnHelper<Row>()

function getColumns(reading: Reading, floor: number, sharedMax: number) {
  return [
    ...getCommonProjectColumns(columnHelper, (row) => row.href),
    columnHelper.accessor('name', {
      header: 'Project',
      enableHiding: false,
      cell: (ctx) => (
        <TableLink href={ctx.row.original.href}>
          <span className="font-bold text-sm">
            {ctx.row.original.shortName ?? ctx.row.original.name}
          </span>
        </TableLink>
      ),
      enableSorting: false,
      meta: { cellClassName: 'pl-4', headClassName: 'pl-4' },
    }),
    columnHelper.accessor('projectType', {
      header: 'Type',
      cell: (ctx) => <span className="text-sm">{ctx.getValue()}</span>,
    }),
    columnHelper.display({
      id: 'timeline',
      header: 'Unmatched over time',
      cell: ({ row: { original: row } }) =>
        row.history?.points.length ? (
          <AuditsCoverageSparkline
            history={row.history}
            sharedMax={sharedMax}
            to={row.timeline.to}
            href={`${row.href}#unaudited-lines`}
            className="mx-auto"
          />
        ) : (
          <NotApplicableBadge />
        ),
      meta: {
        align: 'center',
        tooltip:
          'All projects share a logarithmic scale of unmatched lines plus one, so zero remains visible.',
      },
    }),
    columnHelper.accessor(
      (row) =>
        row.numbers?.contracts ? fullyCoveredShare(row.numbers) : undefined,
      {
        id: 'contracts',
        header: 'Fully audited\ncontracts',
        sortUndefined: 'last',
        sortDescFirst: true,
        cell: (ctx) => {
          const n = ctx.row.original.numbers
          if (!n?.contracts) return <NotApplicableBadge />
          return (
            <Tooltip>
              <TooltipTrigger className="font-medium text-sm tabular-nums">
                {formatShare(n.fullyCoveredContracts, n.contracts)}
              </TooltipTrigger>
              <TooltipContent>
                {n.fullyCoveredContracts} of {n.contracts} critical contracts
              </TooltipContent>
            </Tooltip>
          )
        },
        meta: {
          tooltip:
            'Share of critical contracts whose entire counted source matches audited code. Unverified contracts count as uncovered.',
        },
      },
    ),
    columnHelper.accessor(
      (row) =>
        row.numbers?.coverage.lines.total
          ? linesCoveredShare(row.numbers)
          : undefined,
      {
        id: 'lines',
        header: 'Line coverage interval',
        sortUndefined: 'last',
        sortDescFirst: true,
        cell: (ctx) => {
          const row = ctx.row.original
          if (!row.relaxed)
            return row.numbers ? (
              formatShare(
                row.numbers.coverage.lines.covered,
                row.numbers.coverage.lines.total,
              )
            ) : (
              <NotApplicableBadge />
            )
          if (
            !row.protocolOnly.coverage.lines.total ||
            !row.relaxed.coverage.lines.total
          )
            return <NotApplicableBadge />
          return (
            <CoverageInterval
              strict={row.protocolOnly.coverage.lines}
              relaxed={row.relaxed.coverage.lines}
              selected={reading}
              floor={floor}
            />
          )
        },
      },
    ),
    columnHelper.accessor(
      (row) =>
        row.numbers?.coverage.lines.total
          ? row.numbers.coverage.lines.uncovered
          : undefined,
      {
        id: 'unmatched',
        header: 'Unmatched\nlines',
        sortUndefined: 'last',
        sortDescFirst: true,
        cell: (ctx) => {
          const lines = ctx.row.original.numbers?.coverage.lines
          if (!lines?.total) return <NotApplicableBadge />
          return (
            <Tooltip>
              <TooltipTrigger className="font-bold text-sm tabular-nums">
                {lines.uncovered.toLocaleString('en-US')}
              </TooltipTrigger>
              <TooltipContent>
                {lines.covered.toLocaleString('en-US')} of{' '}
                {lines.total.toLocaleString('en-US')} lines match audited code.
              </TooltipContent>
            </Tooltip>
          )
        },
        meta: {
          tooltip:
            'Deployed lines with no match in the audited code under the selected reading.',
        },
      },
    ),
  ]
}

const initialSorting: SortingState = [
  { id: 'contracts', desc: true },
  { id: 'lines', desc: true },
]

export function AuditsSummaryTable({
  entries,
}: {
  entries: AuditsSummaryEntry[]
}) {
  const [sorting, setSorting] = useState<SortingState>(initialSorting)
  const [reading, setReading] = useState<Reading>('protocolOnly')
  const data = useMemo(
    () =>
      entries.map((row) => ({
        ...row,
        numbers: row[reading],
        history:
          reading === 'protocolOnly' ? row.coverageHistory : row.relaxedHistory,
      })),
    [entries, reading],
  )
  const columns = useMemo(() => {
    let peak = 0
    let floor = 75
    for (const row of entries) {
      if (row.relaxed && row.protocolOnly.coverage.lines.total) {
        floor = Math.min(
          floor,
          intervalFloor(linesCoveredShare(row.protocolOnly)),
        )
      }
      for (const history of [row.coverageHistory, row.relaxedHistory]) {
        for (const point of history?.points ?? [])
          peak = Math.max(peak, point.uncovered)
      }
    }
    return getColumns(reading, floor, peak)
  }, [entries, reading])
  const table = useTable('AuditsSummaryTable', {
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting, columnPinning: { left: ['#', 'logo'] } },
    onSortingChange: setSorting,
  })

  return (
    <PrimaryCard className="mt-2">
      <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3">
        <fieldset className="flex items-center gap-3">
          <legend className="sr-only">Audit reading</legend>
          <span className="font-bold text-xs uppercase">Reading</span>
          <div className="flex rounded-md bg-surface-secondary p-0.5">
            {(['protocolOnly', 'relaxed'] as const).map((mode) => (
              <button
                type="button"
                key={mode}
                aria-pressed={reading === mode}
                onClick={() => setReading(mode)}
                className={cn(
                  'rounded px-4 py-1 font-medium text-[13px]',
                  reading === mode ? 'bg-brand text-white' : 'hover:bg-divider',
                )}
              >
                {mode === 'protocolOnly' ? 'Strict' : 'Relaxed'}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-[13px]">
          Strict counts explicit scope only. Relaxed adds dependencies. Both
          exclude well-known external libraries.
        </p>
      </div>
      <BasicTable table={table} />
    </PrimaryCard>
  )
}
