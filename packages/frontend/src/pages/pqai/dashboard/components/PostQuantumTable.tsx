import type { PostQuantumPrimitive } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import {
  type ColumnPinningState,
  createColumnHelper,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type OnChangeFn,
  type SortingState,
} from '@tanstack/react-table'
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
import { NoDataBanner } from '~/components/NoDataBanner'
import { PercentageChangeTooltipContent } from '~/components/PercentChange'
import { SyncStatusWrapper } from '~/components/SyncStatusWrapper'
import { BasicTable } from '~/components/table/BasicTable'
import {
  ProjectNameCell,
  ProjectNameInfoTooltip,
} from '~/components/table/cells/ProjectNameCell'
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
import { compareContractMigration } from '../compareContractMigration'
import {
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_INCOMPLETE_SCAN_NOTE,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_PRIMITIVE_NOTES,
  POST_QUANTUM_PROJECT_TVS_DISCLAIMER,
} from '../postQuantumConstants'
import {
  getTvsChange7d,
  getTvsUsd,
  type PostQuantumTvs,
} from '../postQuantumTvs'
import {
  PostQuantumContractsBreakdownCell,
  PostQuantumSignersCell,
} from './PostQuantumContractsCell'

const columnHelper = createColumnHelper<PostQuantumEntry>()

// The server sorts by value secured, which is the order `#` numbers.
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
    cell: (ctx) => {
      const project = {
        name: ctx.row.original.name,
        nameSecondLine: POST_QUANTUM_CATEGORY_LABELS[ctx.row.original.category],
        slug: ctx.row.original.slug,
        icon: ctx.row.original.icon,
        detailsHref: ctx.row.original.href,
        backgroundColor: ctx.row.original.backgroundColor,
        statuses: ctx.row.original.statuses,
      }
      // As in the scaling and privacy tables: hovering the name explains its
      // status icons, such as a red warning's shield.
      return (
        <ProjectNameInfoTooltip project={project}>
          <TableLink href={ctx.row.original.href}>
            <ProjectNameCell project={project} withInfoTooltip />
          </TableLink>
        </ProjectNameInfoTooltip>
      )
    },
  }),
  ...withChangeSort(
    columnHelper,
    columnHelper.accessor((entry) => getTvsUsd(entry.tvs), {
      id: 'tvs',
      header: 'TVS',
      sortUndefined: 'last',
      sortDescFirst: true,
      meta: {
        align: 'right',
        tooltip:
          'Value secured by the project, shown together with a percentage change compared to 7 days ago.',
      },
      cell: (ctx) => <TvsCell tvs={ctx.row.original.tvs} />,
    }),
    (entry) => ({ change: getTvsChange7d(entry.tvs), period: '7D' }),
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
        {ctx.row.original.hasIncompletePrecompileScan && (
          <Tooltip>
            <TooltipTrigger className="ml-0.5 inline-flex items-center">
              <RoundedWarningIcon
                className="size-3.5 fill-icon-warning"
                aria-label="Incomplete precompile scan"
              />
            </TooltipTrigger>
            <TooltipContent className="max-w-[280px]">
              {POST_QUANTUM_INCOMPLETE_SCAN_NOTE}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    ),
  }),
  columnHelper.accessor('tier', {
    id: 'contracts',
    header: 'Contract migration',
    sortDescFirst: true,
    sortingFn: (a, b) => compareContractMigration(a.original, b.original),
    meta: {
      tooltip:
        'Count of affected non-signer contracts by migration path (user migration, unreviewed, or protocol upgrade). Hover any item for the exact contracts and upgrade paths.',
    },
    cell: (ctx) => (
      <PostQuantumContractsBreakdownCell entry={ctx.row.original} />
    ),
  }),
  columnHelper.accessor((entry) => entry.signers.count, {
    id: 'signers',
    sortDescFirst: true,
    header: 'Signers',
    meta: {
      align: 'center',
      tooltip: POST_QUANTUM_KIND_TOOLTIPS.signerMigration,
    },
    cell: (ctx) => <PostQuantumSignersCell group={ctx.row.original.signers} />,
  }),
]

const columnPinning: ColumnPinningState = { left: ['#', 'logo'] }

export function PostQuantumTable({
  entries,
  sorting,
  onSortingChange,
  maxRows,
}: {
  entries: PostQuantumEntry[]
  sorting: SortingState
  onSortingChange: OnChangeFn<SortingState>
  /** Shows only the first rows, or every row when left out. The sort still
   *  reaches every project: the rows are cut after it. */
  maxRows?: number
}) {
  const table = useTable('PostQuantumTable', {
    data: entries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    // Always paged, as the table keeps a row model once it has made one:
    // showing every row is one page of them all.
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange,
    state: {
      sorting,
      pagination: {
        pageIndex: 0,
        pageSize: maxRows ?? Math.max(entries.length, 1),
      },
      columnPinning,
    },
  })

  return <BasicTable table={table} />
}

/** A project's value secured. Every value carries the caveat that not all of
 *  it is at risk, since the figure alone reads as the amount exposed. */
function TvsCell({ tvs }: { tvs: PostQuantumTvs }) {
  if (tvs.status === 'untracked' || tvs.status === 'unavailable') {
    return (
      <Tooltip>
        <TooltipTrigger>
          <NoDataBadge />
        </TooltipTrigger>
        <TooltipContent className="max-w-[260px]">
          {tvs.status === 'untracked'
            ? 'Value secured is not tracked for this project.'
            : 'Value secured is tracked for this project, but it has no recent value.'}
        </TooltipContent>
      </Tooltip>
    )
  }
  // A value that stopped updating is greyed out
  const syncWarning = tvs.status === 'stale' ? tvs.warning : undefined
  return (
    <Tooltip>
      <TooltipTrigger className="tabular-nums">
        <SyncStatusWrapper isSynced={!syncWarning}>
          <ValueWithPercentageChange
            className="font-medium md:text-label-value-15"
            change={tvs.change7d}
            changePeriod="7D"
            containerClassName="flex-nowrap justify-end"
            disabledOnTouch
          >
            {formatCurrency(tvs.usd, 'usd')}
          </ValueWithPercentageChange>
        </SyncStatusWrapper>
      </TooltipTrigger>
      <TooltipContent className="flex max-w-[320px] flex-col gap-2">
        {syncWarning && <NoDataBanner content={syncWarning} />}
        <span>{POST_QUANTUM_PROJECT_TVS_DISCLAIMER}</span>
        <TooltipFootnote>
          <PercentageChangeTooltipContent period="7D" />
        </TooltipFootnote>
      </TooltipContent>
    </Tooltip>
  )
}

/** The tag, with what it stands for in the tooltip. Red for BN254, which
 *  the Ethereum Foundation advises treating as insecure already, and yellow
 *  for the rest. BN254's tooltip sets the advisory apart from the note. */
function PrimitiveBadge({ primitive }: { primitive: PostQuantumPrimitive }) {
  const isBn254 = primitive === 'BN254'
  return (
    // BN254's tooltip holds a link, so the pointer has to be able to enter it
    <Tooltip disableHoverableContent={!isBn254}>
      <TooltipTrigger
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
        {isBn254 && (
          <RoundedWarningIcon sentiment="bad" className="size-3" aria-hidden />
        )}
        {primitive.toUpperCase()}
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
