import type { PostQuantumPrimitive } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import {
  createColumnHelper,
  getCoreRowModel,
  type OnChangeFn,
  type SortingState,
} from '@tanstack/react-table'
import { createContext, useContext } from 'react'
import { badgeVariants } from '~/components/badge/Badge'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { Callout } from '~/components/Callout'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { TooltipFootnote } from '~/components/core/tooltip/TooltipParts'
import { CustomLink } from '~/components/link/CustomLink'
import { PercentageChangeTooltipContent } from '~/components/PercentChange'
import { BasicTable } from '~/components/table/BasicTable'
import { ProjectNameCell } from '~/components/table/cells/ProjectNameCell'
import { ValueWithPercentageChange } from '~/components/table/cells/ValueWithPercentageChange'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { withChangeSort } from '~/components/table/sorting/changeSortColumn'
import { TableLink } from '~/components/table/TableLink'
import { useTable } from '~/hooks/useTable'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { THREAT_ROW_BY_PRIMITIVE } from '../../content/prose'
import {
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_PRIMITIVE_NOTES,
  POST_QUANTUM_PROJECT_TVS_DISCLAIMER,
} from '../postQuantumConstants'
import { PostQuantumContractsCell } from './PostQuantumContractsCell'

const columnHelper = createColumnHelper<PostQuantumEntry>()

// The server sorts by value secured. The numeric columns sort too, but the
// parent sorts the whole list (`sortPostQuantumEntries`) before it cuts it to
// the rows shown, so the table only keeps the sort state.
const columns = [
  ...getCommonProjectColumns(columnHelper, (entry) => entry.href),
  columnHelper.accessor('name', {
    header: 'Name',
    enableSorting: false,
    enableHiding: false,
    meta: {
      cellClassName: 'pl-4',
      headClassName: 'pl-4',
    },
    cell: (ctx) => (
      <TableLink href={ctx.row.original.href}>
        <ProjectNameCell
          project={{
            name: ctx.row.original.name,
            slug: ctx.row.original.slug,
            icon: ctx.row.original.icon,
            detailsHref: ctx.row.original.href,
            backgroundColor: ctx.row.original.backgroundColor,
            statuses: ctx.row.original.statuses,
          }}
        />
      </TableLink>
    ),
  }),
  columnHelper.display({
    id: 'type',
    header: 'Type',
    cell: (ctx) => POST_QUANTUM_CATEGORY_LABELS[ctx.row.original.category],
  }),
  ...withChangeSort(
    columnHelper,
    columnHelper.accessor('tvsUsd', {
      id: 'tvs',
      header: 'TVS',
      sortUndefined: 'last',
      sortDescFirst: true,
      meta: {
        align: 'right',
        tooltip:
          'Value secured by the project, shown together with a percentage change compared to 7 days ago.',
      },
      cell: (ctx) => (
        <TvsCell
          tvsUsd={ctx.row.original.tvsUsd}
          change={ctx.row.original.tvsChange7d}
        />
      ),
    }),
    (entry) => ({ change: entry.tvsChange7d, period: '7D' }),
  ),
  columnHelper.display({
    id: 'cryptography',
    header: 'Cryptography',
    cell: (ctx) => (
      // One line, so every row keeps one height where the table scrolls
      // sideways and its columns shrink to their narrowest.
      <div className="flex items-center gap-1">
        {ctx.row.original.primitives.map((primitive) => (
          <PrimitiveBadge key={primitive} primitive={primitive} />
        ))}
      </div>
    ),
  }),
  columnHelper.group({
    id: 'contracts',
    header: () => <div className="text-center">Affected contracts</div>,
    columns: [
      columnHelper.accessor((entry) => entry.notUpgradeable.count, {
        id: 'immutable',
        sortDescFirst: true,
        header: 'Immutable',
        meta: {
          align: 'center',
          tooltip: POST_QUANTUM_KIND_TOOLTIPS.notUpgradeable,
        },
        cell: (ctx) => (
          <PostQuantumContractsCell
            group={ctx.row.original.notUpgradeable}
            label={POST_QUANTUM_KIND_LABELS.notUpgradeable}
            kind="notUpgradeable"
          />
        ),
      }),
      columnHelper.accessor((entry) => entry.upgradeable.count, {
        id: 'upgradeable',
        sortDescFirst: true,
        header: 'Upgradeable',
        meta: {
          align: 'center',
          tooltip: POST_QUANTUM_KIND_TOOLTIPS.upgradeable,
        },
        cell: (ctx) => (
          <PostQuantumContractsCell
            group={ctx.row.original.upgradeable}
            label={POST_QUANTUM_KIND_LABELS.upgradeable}
            kind="upgradeable"
          />
        ),
      }),
      columnHelper.accessor((entry) => entry.safes.count, {
        id: 'safes',
        sortDescFirst: true,
        header: 'Safes',
        meta: { align: 'center', tooltip: POST_QUANTUM_KIND_TOOLTIPS.safe },
        cell: (ctx) => (
          <PostQuantumContractsCell
            group={ctx.row.original.safes}
            label={POST_QUANTUM_KIND_LABELS.safe}
            kind="safe"
          />
        ),
      }),
    ],
  }),
]

const ThreatLinkClickContext = createContext<
  ((threatId: string) => void) | undefined
>(undefined)

export function PostQuantumTable({
  entries,
  sorting,
  onSortingChange,
  stickyHeader,
  onThreatLinkClick,
}: {
  /** Already sorted by `sorting`. */
  entries: PostQuantumEntry[]
  sorting: SortingState
  onSortingChange: OnChangeFn<SortingState>
  stickyHeader?: boolean
  onThreatLinkClick?: (threatId: string) => void
}) {
  const table = useTable('PostQuantumTable', {
    data: entries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualSorting: true,
    onSortingChange,
    state: {
      sorting,
      columnPinning: {
        left: ['#', 'logo'],
      },
    },
  })

  return (
    <ThreatLinkClickContext value={onThreatLinkClick}>
      <BasicTable table={table} stickyHeader={stickyHeader} />
    </ThreatLinkClickContext>
  )
}

/** A project's value secured. Every value carries the caveat that not all of
 *  it is at risk, since the figure alone reads as the amount exposed. */
function TvsCell({
  tvsUsd,
  change,
}: {
  tvsUsd: number | undefined
  /** Over the last 7 days, as a ratio. */
  change: number | undefined
}) {
  if (tvsUsd === undefined) {
    return (
      <Tooltip>
        <TooltipTrigger>
          <NoDataBadge />
        </TooltipTrigger>
        <TooltipContent className="max-w-[260px]">
          Value secured is not tracked for this project.
        </TooltipContent>
      </Tooltip>
    )
  }
  return (
    <Tooltip>
      <TooltipTrigger disabledOnTouch className="tabular-nums">
        <ValueWithPercentageChange
          className="font-medium md:text-label-value-15"
          change={change}
          changePeriod="7D"
          containerClassName="flex-nowrap justify-end"
          disabledOnTouch
        >
          {formatCurrency(tvsUsd, 'usd')}
        </ValueWithPercentageChange>
      </TooltipTrigger>
      <TooltipContent className="flex max-w-[320px] flex-col gap-2">
        <span>{POST_QUANTUM_PROJECT_TVS_DISCLAIMER}</span>
        {change !== undefined && (
          <TooltipFootnote>
            <PercentageChangeTooltipContent period="7D" />
          </TooltipFootnote>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

/** The tag, with what it stands for in the tooltip, linked to its row of the
 *  article's threat map when it has one. The colours are the threat map's:
 *  red for BN254, insecure already, and yellow for the rest. BN254's tooltip
 *  sets the advisory apart from the explanation. */
function PrimitiveBadge({ primitive }: { primitive: PostQuantumPrimitive }) {
  const onThreatLinkClick = useContext(ThreatLinkClickContext)
  const isBn254 = primitive === 'BN254'
  const threatRow = THREAT_ROW_BY_PRIMITIVE[primitive]
  const label = (
    <>
      {isBn254 && (
        <RoundedWarningIcon className="size-3 fill-current" aria-hidden />
      )}
      {primitive.toUpperCase()}
    </>
  )

  return (
    <Tooltip>
      <TooltipTrigger
        asChild={!!threatRow}
        className={cn(
          isBn254
            ? [
                badgeVariants({ type: 'error', size: 'small' }),
                'inline-flex items-center gap-1 border border-negative font-bold',
              ]
            : [
                badgeVariants({ size: 'small' }),
                'border border-icon-warning bg-icon-warning/20 font-medium text-warning',
              ],
        )}
      >
        {threatRow ? (
          <a
            href={`#${threatRow}`}
            onClick={
              onThreatLinkClick
                ? (event) => {
                    if (
                      event.button !== 0 ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey
                    ) {
                      return
                    }
                    // Defer until TooltipTrigger's touch handler runs so a
                    // first-tap tooltip open (`preventDefault()`) does not
                    // close a parent drawer.
                    const nativeEvent = event.nativeEvent
                    queueMicrotask(() => {
                      if (!nativeEvent.defaultPrevented) {
                        onThreatLinkClick(threatRow)
                      }
                    })
                  }
                : undefined
            }
          >
            {label}
          </a>
        ) : (
          label
        )}
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <p>{POST_QUANTUM_PRIMITIVE_NOTES[primitive]}</p>
        {isBn254 && (
          <Callout
            compact
            className="mt-2"
            color="yellow"
            icon={<RoundedWarningIcon sentiment="warning" className="size-4" />}
            message={
              <span className="font-medium text-2xs text-warning uppercase">
                Advisory{DOT_SEPARATOR}
                {formatTimestamp(POST_QUANTUM_BN254_ADVISORY.timestamp)}
              </span>
            }
            body={
              <>
                {POST_QUANTUM_BN254_ADVISORY.text}{' '}
                <CustomLink href={POST_QUANTUM_BN254_ADVISORY.url}>
                  Read the advisory
                </CustomLink>
              </>
            }
          />
        )}
      </TooltipContent>
    </Tooltip>
  )
}
