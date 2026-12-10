import type { PostQuantumPrimitive } from '@l2beat/config'
import { createColumnHelper, getCoreRowModel } from '@tanstack/react-table'
import { Badge, badgeVariants } from '~/components/badge/Badge'
import { getStageBadgeClassName } from '~/components/badge/StageBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { BasicTable } from '~/components/table/BasicTable'
import { ProjectNameCell } from '~/components/table/cells/ProjectNameCell'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { TableLink } from '~/components/table/TableLink'
import { useTable } from '~/hooks/useTable'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import {
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
} from '../postQuantumConstants'
import { PostQuantumContractsCell } from './PostQuantumContractsCell'

const columnHelper = createColumnHelper<PostQuantumEntry>()

// The server sorts by value secured and the value itself is not shown, so the
// table keeps that order: no column sorts.
const columns = [
  ...getCommonProjectColumns(columnHelper, (entry) => entry.href),
  columnHelper.accessor('name', {
    header: 'Name',
    enableSorting: false,
    enableHiding: false,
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
        id: 'redeploy',
        header: 'Redeploy',
        meta: {
          align: 'center',
          tooltip: POST_QUANTUM_KIND_TOOLTIPS.notUpgradeable,
        },
        cell: (ctx) => (
          <PostQuantumContractsCell
            group={ctx.row.original.notUpgradeable}
            label={POST_QUANTUM_KIND_LABELS.notUpgradeable}
            redeploy
          />
        ),
      }),
      columnHelper.display({
        id: 'noRedeploy',
        header: 'No redeploy',
        meta: {
          align: 'center',
          tooltip: POST_QUANTUM_KIND_TOOLTIPS.upgradeable,
        },
        cell: (ctx) => (
          <PostQuantumContractsCell
            group={ctx.row.original.upgradeable}
            label={POST_QUANTUM_KIND_LABELS.upgradeable}
            redeploy={false}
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
            redeploy={false}
          />
        ),
      }),
    ],
  }),
]

export function PostQuantumTable({ entries }: { entries: PostQuantumEntry[] }) {
  const table = useTable('PostQuantumTable', {
    data: entries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnPinning: {
        left: ['#', 'logo'],
      },
    },
  })

  return <BasicTable table={table} />
}

function PrimitiveBadge({ primitive }: { primitive: PostQuantumPrimitive }) {
  if (primitive !== 'BN254') {
    return (
      <Badge type="gray" size="small">
        {primitive.toUpperCase()}
      </Badge>
    )
  }

  return (
    <Tooltip>
      <TooltipTrigger
        className={cn(
          badgeVariants({ size: 'small' }),
          // The same yellow as the Stage 1 badge.
          getStageBadgeClassName('Stage 1'),
          'inline-flex items-center gap-1 font-bold',
        )}
      >
        <RoundedWarningIcon className="size-3 fill-current" aria-hidden />
        {primitive}
      </TooltipTrigger>
      <TooltipContent>{POST_QUANTUM_BN254_ADVISORY.text}</TooltipContent>
    </Tooltip>
  )
}
