import type { PartyProperty } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import {
  createColumnHelper,
  getCoreRowModel,
  getSortedRowModel,
} from '@tanstack/react-table'
import { useMemo } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { NotApplicableBadge } from '~/components/badge/NotApplicableBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PartiesCell } from '~/components/parties/PartiesCell'
import { PARTIES } from '~/components/parties/partiesUi'
import {
  PARTY_PROPERTIES,
  PARTY_RATING,
  PARTY_RISK,
  type PartyRosetteValue,
} from '~/components/parties/partyDetails'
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
import { cn } from '~/utils/cn'
import { sentimentToOpaqueBgColor } from '~/utils/sentiment'
import { toPrivacyProjectCellProject } from '../../toPrivacyProjectCellProject'
import { compareSovereignty, getPowerRank } from '../compareSovereignty'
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
  property,
  entries,
  hiddenColumns,
  anonymitySetTooltip,
}: {
  property: PartyProperty | 'all'
  entries: PrivacySummaryEntry[]
  hiddenColumns: PrivacySummaryOptionalColumn[]
  anonymitySetTooltip: string | undefined
}) {
  const columns = useMemo(
    () => getColumns(anonymitySetTooltip, property, entries[0]?.parties ?? []),
    [anonymitySetTooltip, property, entries],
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
    initialState: {
      // The single property tables have no such column and keep the server's order.
      sorting:
        property === 'all' ? [{ id: PARTIES.sectionId, desc: false }] : [],
    },
  })

  return <BasicTable table={table} />
}

function getColumns(
  anonymitySetTooltip: string | undefined,
  property: PartyProperty | 'all',
  parties: PartyRosetteValue[],
) {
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
      sortDescFirst: false,
      meta: {
        cellClassName: 'pl-4',
        headClassName: 'pl-4',
      },
    }),
    ...(property === 'all'
      ? [
          columnHelper.accessor('parties', {
            id: PARTIES.sectionId,
            header: PARTIES.title,
            cell: (ctx) => (
              <PartiesCell
                projectName={ctx.row.original.name}
                values={ctx.getValue()}
                scope={ctx.row.original.scope}
                href={ctx.row.original.href}
                isUnderReview={ctx.row.original.isUnderReview}
              />
            ),
            sortDescFirst: false,
            sortingFn: (a, b) => compareSovereignty(a.original, b.original),
            meta: {
              align: 'center',
              tooltip: PARTY_RATING,
            },
          }),
        ]
      : getPowerColumns(parties, property)),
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

// Privacy projects share the same roles and applicable powers.
function getPowerColumns(
  parties: PartyRosetteValue[],
  property: PartyProperty,
) {
  return parties.flatMap(({ id, name, href, powers }, index) => {
    if (!powers[property]) return []
    return [
      columnHelper.accessor(
        (entry) =>
          getPowerRank(
            entry.isUnderReview
              ? 'UnderReview'
              : entry.parties[index]?.powers[property]?.sentiment,
          ),
        {
          id: `${property}-${id}`,
          header: name,
          sortDescFirst: false,
          sortUndefined: 'last',
          meta: { align: 'center' },
          cell: ({ row }) => {
            const entry = row.original
            const cell = entry.isUnderReview
              ? undefined
              : entry.parties[index]?.powers[property]
            const risk = cell?.sentiment ?? 'UnderReview'
            const label = `${entry.name}, ${name}, ${PARTY_PROPERTIES[property]}, ${PARTY_RISK[risk]}`
            return (
              <Tooltip>
                <TooltipTrigger asChild disabledOnTouch>
                  <TableLink
                    aria-label={label}
                    href={`${entry.href}${
                      entry.isUnderReview
                        ? `#${PARTIES.sectionId}`
                        : `${href}-${property}`
                    }`}
                    className="justify-center"
                  >
                    {risk === 'neutral' || risk === 'UnderReview' ? (
                      <span className="text-secondary">
                        {risk === 'neutral' ? '–' : '?'}
                      </span>
                    ) : (
                      <span
                        className={cn(
                          'block size-3 rounded-xs',
                          sentimentToOpaqueBgColor(risk),
                        )}
                      />
                    )}
                  </TableLink>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="font-semibold">{label}</div>
                  <p>{cell?.text}</p>
                  {cell && (
                    <p className="mt-2 text-paragraph-13 text-secondary">
                      {entry.scope}
                    </p>
                  )}
                </TooltipContent>
              </Tooltip>
            )
          },
        },
      ),
    ]
  })
}
