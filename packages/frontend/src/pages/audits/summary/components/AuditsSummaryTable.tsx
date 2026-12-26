import { formatInteger } from '@l2beat/shared-pure'
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
} from '@tanstack/react-table'
import { useState } from 'react'
import { AuditsCoverageSparkline } from '~/components/audits/AuditsCoverageSparkline'
import { formatShare } from '~/components/audits/auditStatus'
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

const columnHelper = createColumnHelper<AuditsSummaryEntry>()

type Numbers = AuditsSummaryEntry['protocolOnly']

const READING_NOTE = {
  protocolOnly:
    'Protocol-only code: well-known external libraries are left out, and only code that an audit report explicitly includes counts as audited.',
  relaxed:
    'Relaxed report reading: well-known external libraries are left out, and code that no report names also counts when audited code depends on it.',
}

/** The two shares of one reading, as a pair of plain columns. */
function readingColumns(
  id: 'protocolOnly' | 'relaxed',
  title: string,
  pick: (row: AuditsSummaryEntry) => Numbers | null,
) {
  return columnHelper.group({
    id,
    header: title,
    columns: [
      columnHelper.accessor(
        (row) => {
          const numbers = pick(row)
          return numbers === null ? -1 : fullyCoveredShare(numbers)
        },
        {
          id: `${id}FullyCovered`,
          header: 'Fully audited\ncontracts',
          cell: (ctx) => {
            const numbers = pick(ctx.row.original)
            if (numbers === null) return <NotApplicableBadge />
            return (
              <span className="font-medium text-sm">
                {formatShare(numbers.fullyCoveredContracts, numbers.contracts)}
              </span>
            )
          },
          sortDescFirst: true,
          meta: {
            tooltip: `Share of the critical contracts whose whole deployed source is identical to audited code. ${READING_NOTE[id]}`,
          },
        },
      ),
      columnHelper.accessor(
        (row) => {
          const numbers = pick(row)
          return numbers === null ? -1 : linesCoveredShare(numbers)
        },
        {
          id: `${id}Lines`,
          header: 'Lines identical\nto audited',
          cell: (ctx) => {
            const numbers = pick(ctx.row.original)
            if (numbers === null) return <NotApplicableBadge />
            const { lines } = numbers.coverage
            return (
              <Tooltip>
                <TooltipTrigger className="font-medium text-sm">
                  {formatShare(lines.covered, lines.total)}
                </TooltipTrigger>
                <TooltipContent>
                  {formatInteger(lines.covered)} of {formatInteger(lines.total)}{' '}
                  lines
                </TooltipContent>
              </Tooltip>
            )
          },
          sortDescFirst: true,
          meta: {
            tooltip: `Share of deployed lines identical to audited code, across the critical contracts. ${READING_NOTE[id]}`,
          },
        },
      ),
    ],
  })
}

const columns = [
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
  columnHelper.display({
    id: 'timeline',
    header: 'Timeline',
    cell: (ctx) =>
      ctx.row.original.coverageHistory === null ? (
        <NotApplicableBadge />
      ) : (
        <AuditsCoverageSparkline
          history={ctx.row.original.coverageHistory}
          to={ctx.row.original.timeline.to}
          href={`${ctx.row.original.href}#unaudited-lines`}
          className="mx-auto"
        />
      ),
    meta: {
      align: 'center',
      tooltip: 'Unaudited lines over time',
    },
  }),
  readingColumns(
    'protocolOnly',
    'Protocol-only code',
    (row) => row.protocolOnly,
  ),
  readingColumns('relaxed', 'Relaxed report reading', (row) => row.relaxed),
]

const initialSorting: SortingState = [
  { id: 'protocolOnlyFullyCovered', desc: true },
  { id: 'protocolOnlyLines', desc: true },
]

export function AuditsSummaryTable({
  entries,
}: {
  entries: AuditsSummaryEntry[]
}) {
  const [sorting, setSorting] = useState<SortingState>(initialSorting)
  const table = useTable('AuditsSummaryTable', {
    data: entries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: { sorting, columnPinning: { left: ['#', 'logo'] } },
    onSortingChange: setSorting,
  })

  return (
    <PrimaryCard className="mt-2">
      <BasicTable table={table} />
    </PrimaryCard>
  )
}
