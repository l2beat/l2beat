import { createColumnHelper, getCoreRowModel } from '@tanstack/react-table'
import { Badge } from '~/components/badge/Badge'
import { BasicTable } from '~/components/table/BasicTable'
import { ProjectNameCell } from '~/components/table/cells/ProjectNameCell'
import { getCommonProjectColumns } from '~/components/table/common-project-columns/CommonProjectColumns'
import { TableLink } from '~/components/table/TableLink'
import { useTable } from '~/hooks/useTable'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { POST_QUANTUM_KIND_LABELS } from '../postQuantumConstants'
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
    id: 'cryptography',
    header: 'Cryptography',
    cell: (ctx) => (
      <div className="flex flex-wrap gap-1">
        {ctx.row.original.primitives.map((primitive) => (
          <Badge key={primitive} type="gray" size="small">
            {primitive.toUpperCase()}
          </Badge>
        ))}
      </div>
    ),
  }),
  columnHelper.display({
    id: 'contracts',
    header: 'Affected contracts',
    cell: (ctx) => (
      <PostQuantumContractsCell
        empty="Safes only"
        groups={[
          {
            ...ctx.row.original.notUpgradeable,
            label: POST_QUANTUM_KIND_LABELS.notUpgradeable,
            upgradeable: false,
          },
          {
            ...ctx.row.original.upgradeable,
            label: POST_QUANTUM_KIND_LABELS.upgradeable,
            upgradeable: true,
          },
        ]}
      />
    ),
  }),
  columnHelper.display({
    id: 'safes',
    header: 'Safes',
    cell: (ctx) => (
      <PostQuantumContractsCell
        groups={[
          {
            ...ctx.row.original.safes,
            label: POST_QUANTUM_KIND_LABELS.safe,
            upgradeable: true,
          },
        ]}
      />
    ),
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
