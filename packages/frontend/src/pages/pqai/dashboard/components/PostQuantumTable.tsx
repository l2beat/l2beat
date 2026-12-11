import type { PostQuantumPrimitive } from '@l2beat/config'
import { formatCurrency } from '@l2beat/shared-pure'
import { createColumnHelper, getCoreRowModel } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { badgeVariants } from '~/components/badge/Badge'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { Callout } from '~/components/Callout'
import { Button } from '~/components/core/Button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import { BasicTable } from '~/components/table/BasicTable'
import { ProjectNameCell } from '~/components/table/cells/ProjectNameCell'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { TableLink } from '~/components/table/TableLink'
import { useTable } from '~/hooks/useTable'
import { ChevronIcon } from '~/icons/Chevron'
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

// The server sorts by value secured, and the table keeps that order: no
// column sorts.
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
  columnHelper.display({
    id: 'tvs',
    header: 'TVS',
    meta: { align: 'right' },
    cell: (ctx) => <TvsCell tvsUsd={ctx.row.original.tvsUsd} />,
  }),
  columnHelper.display({
    id: 'cryptography',
    header: 'Cryptography',
    cell: (ctx) => (
      <div className="flex flex-wrap items-center gap-1">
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
      columnHelper.display({
        id: 'immutable',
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
      columnHelper.display({
        id: 'upgradeable',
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
      columnHelper.display({
        id: 'safes',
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

const INITIAL_ROWS = 10

export function PostQuantumTable({ entries }: { entries: PostQuantumEntry[] }) {
  const [showAll, setShowAll] = useState(false)
  const visibleEntries = useMemo(
    () => (showAll ? entries : entries.slice(0, INITIAL_ROWS)),
    [entries, showAll],
  )

  const table = useTable('PostQuantumTable', {
    data: visibleEntries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnPinning: {
        left: ['#', 'logo'],
      },
    },
  })

  return (
    <>
      <BasicTable table={table} />
      {entries.length > INITIAL_ROWS && (
        <Button
          variant="outline"
          className="mx-auto mt-4 gap-2.5 text-sm"
          aria-expanded={showAll}
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? 'Show fewer' : `Show all ${entries.length}`}
          <ChevronIcon
            className={cn(
              'size-3 transition-transform duration-300',
              showAll && 'rotate-180',
            )}
          />
        </Button>
      )}
    </>
  )
}

/** A project's value secured. Every value carries the caveat that not all of
 *  it is at risk, since the figure alone reads as the amount exposed. */
function TvsCell({ tvsUsd }: { tvsUsd: number | undefined }) {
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
      <TooltipTrigger className="font-medium tabular-nums">
        {formatCurrency(tvsUsd, 'usd')}
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        {POST_QUANTUM_PROJECT_TVS_DISCLAIMER}
      </TooltipContent>
    </Tooltip>
  )
}

/** The tag, with what it stands for in the tooltip, linked to its row of the
 *  article's threat map when it has one. The colours are the threat map's:
 *  red for BN254, insecure already, and yellow for the rest. BN254's tooltip
 *  sets the advisory apart from the explanation. */
function PrimitiveBadge({ primitive }: { primitive: PostQuantumPrimitive }) {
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
        {threatRow ? <a href={`#${threatRow}`}>{label}</a> : label}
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
