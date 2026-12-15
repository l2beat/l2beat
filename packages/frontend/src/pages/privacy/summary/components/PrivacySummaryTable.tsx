import { formatCurrency } from '@l2beat/shared-pure'
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
} from '@tanstack/react-table'
import { useMemo } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { NotApplicableBadge } from '~/components/badge/NotApplicableBadge'
import { PartiesCell } from '~/components/parties/PartiesCell'
import { PARTIES } from '~/components/parties/partiesUi'
import { BasicTable } from '~/components/table/BasicTable'
import {
  ProjectNameCell,
  ProjectNameInfoTooltip,
} from '~/components/table/cells/ProjectNameCell'
import { TwoRowCell } from '~/components/table/cells/TwoRowCell'
import { ValueWithPercentageChange } from '~/components/table/cells/ValueWithPercentageChange'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { withChangeSort } from '~/components/table/sorting/changeSortColumn'
import { TableLink } from '~/components/table/TableLink'
import { useTable } from '~/hooks/useTable'
import type { PrivacySummaryEntry } from '~/server/features/privacy/getPrivacySummaryEntries'
import { toPrivacyProjectCellProject } from '../../toPrivacyProjectCellProject'
import { compareSovereignty } from '../compareSovereignty'
import {
  PRIVACY_SUMMARY_OPTIONAL_COLUMNS as OPTIONAL_COLUMNS,
  type PrivacySummaryOptionalColumn,
} from '../privacySummaryGroups'
import { AnonymitySetCell } from './AnonymitySetCell'

const columnHelper = createColumnHelper<PrivacySummaryEntry>()

function MetricCell({ children }: { children: React.ReactNode }) {
  if (children === undefined || children === null) {
    return <NoDataBadge />
  }

  return <span className="font-medium text-sm">{children}</span>
}

export function PrivacySummaryTable({
  entries,
  hiddenColumns,
  anonymitySetTooltip,
}: {
  entries: PrivacySummaryEntry[]
  hiddenColumns: PrivacySummaryOptionalColumn[]
  anonymitySetTooltip: string | undefined
}) {
  const columns = useMemo(
    () => getColumns(anonymitySetTooltip),
    [anonymitySetTooltip],
  )
  const table = useTable('PrivacySummaryTable', {
    data: entries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      columnVisibility: Object.fromEntries(
        hiddenColumns.map((column) => [column, false]),
      ),
      columnPinning: {
        left: ['#', 'logo'],
      },
    },
    // The server already hands the entries over in Sovereignty order; starting the
    // table on the same column marks its arrow so the ordering is visible.
    initialState: {
      sorting: [{ id: PARTIES.sectionId, desc: false }],
    },
  })

  return <BasicTable table={table} />
}

function getColumns(anonymitySetTooltip: string | undefined) {
  return [
    ...getCommonProjectColumns(columnHelper, (row) => row.href),
    columnHelper.accessor('name', {
      header: 'Name',
      enableHiding: false,
      cell: (ctx) => {
        const project = toPrivacyProjectCellProject(ctx.row.original)

        return (
          <ProjectNameInfoTooltip project={project}>
            <TableLink href={ctx.row.original.href}>
              <TwoRowCell>
                <TwoRowCell.First>
                  <ProjectNameCell project={project} withInfoTooltip />
                </TwoRowCell.First>
                <TwoRowCell.Second>
                  {ctx.row.original.category.label}
                </TwoRowCell.Second>
              </TwoRowCell>
            </TableLink>
          </ProjectNameInfoTooltip>
        )
      },
      enableSorting: false,
      meta: {
        cellClassName: 'pl-4',
        headClassName: 'pl-4',
      },
    }),
    columnHelper.accessor('parties', {
      id: PARTIES.sectionId,
      header: PARTIES.title,
      cell: (ctx) => (
        <PartiesCell
          values={ctx.getValue()}
          href={ctx.row.original.href}
          isUnderReview={ctx.row.original.isUnderReview}
        />
      ),
      sortDescFirst: false,
      sortingFn: (a, b) => compareSovereignty(a.original, b.original),
      meta: {
        align: 'center',
        tooltip:
          'Who can see private activity, stop you or take control? Each slice shows one party’s strongest power.',
      },
    }),
    ...withChangeSort(
      columnHelper,
      columnHelper.accessor('totalValueLockedUsd', {
        id: OPTIONAL_COLUMNS.tvl,
        header: 'TVL',
        cell: (ctx) => {
          if (!ctx.row.original.hasTvl) {
            return <NotApplicableBadge />
          }

          const value = ctx.getValue()
          if (value === undefined) {
            return <NoDataBadge />
          }
          return (
            <ValueWithPercentageChange
              change={ctx.row.original.totalValueLockedChange7d}
              changePeriod="7D"
              className="font-medium text-sm md:text-sm"
              containerClassName="flex-nowrap justify-end"
            >
              {formatCurrency(value, 'usd')}
            </ValueWithPercentageChange>
          )
        },
        sortUndefined: 'last',
        meta: {
          align: 'right',
          tooltip:
            'Total USD value currently held across all tracked assets for the protocol, shown together with a percentage change compared to 7 days ago.',
        },
      }),
      (entry) => ({ change: entry.totalValueLockedChange7d, period: '7D' }),
    ),
    columnHelper.accessor('totalValueDeposited30dUsd', {
      id: OPTIONAL_COLUMNS.volume30d,
      header: '30D vol.',
      cell: (ctx) => {
        const value = ctx.getValue()
        return (
          <MetricCell>
            {value === undefined ? undefined : formatCurrency(value, 'usd')}
          </MetricCell>
        )
      },
      sortUndefined: 'last',
      meta: {
        align: 'right',
        tooltip: 'Total USD value deposited over the last 30 days.',
      },
    }),
    columnHelper.accessor(
      (entry) => {
        if (entry.anonymitySet.status === 'available') {
          return entry.anonymitySet.value
        }
        // Sorts below every measured set, including 0, but above projects without one
        return entry.anonymitySet.status === 'too-small' ? -1 : undefined
      },
      {
        id: OPTIONAL_COLUMNS.anonymitySet,
        header: 'Anon. set',
        cell: (ctx) => (
          <AnonymitySetCell anonymitySet={ctx.row.original.anonymitySet} />
        ),
        sortUndefined: 'last',
        meta: {
          align: 'right',
          tooltip: anonymitySetTooltip,
        },
      },
    ),
  ]
}
