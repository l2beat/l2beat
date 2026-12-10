import type { PostQuantumPrimitive } from '@l2beat/config'
import { createColumnHelper, getCoreRowModel } from '@tanstack/react-table'
import { badgeVariants } from '~/components/badge/Badge'
import { getStageBadgeClassName } from '~/components/badge/StageBadge'
import { Callout } from '~/components/Callout'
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
            kind="notUpgradeable"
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

/** The tag, with what it stands for in the tooltip, linked to its row of the
 *  article's threat map when it has one. BN254 takes the Stage 1
 *  yellow, and its tooltip sets the advisory apart from the explanation. */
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
                badgeVariants({ size: 'small' }),
                getStageBadgeClassName('Stage 1'),
                'inline-flex items-center gap-1 font-bold',
              ]
            : badgeVariants({ type: 'gray', size: 'small' }),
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
