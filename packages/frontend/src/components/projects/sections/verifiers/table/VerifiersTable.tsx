import type { Row } from '@tanstack/react-table'
import {
  getCoreRowModel,
  getExpandedRowModel,
  getSortedRowModel,
} from '@tanstack/react-table'
import { BasicTable, type BasicTableRow } from '~/components/table/BasicTable'
import { useTable } from '~/hooks/useTable'
import {
  VerifierRowDetails,
  type VerifiersSectionProps,
} from '../VerifiersSection'
import { verifiersColumns, verifiersColumnsWithoutActions } from './columns'

export type VerifierRow =
  VerifiersSectionProps['proofSystemVerifiers'][number]['verifierHashes'][number] &
    BasicTableRow

interface Props {
  entries: VerifierRow[]
  collapsible?: boolean
}

export function VerifiersTable({ entries, collapsible = true }: Props) {
  const table = useTable('VerifiersTable', {
    data: entries,
    columns: collapsible ? verifiersColumns : verifiersColumnsWithoutActions,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getRowCanExpand: () => true,
    // No '#' column, so opt out of useTable's default '#' sort.
    initialState: collapsible
      ? { sorting: [] }
      : { sorting: [], expanded: true },
  })
  return (
    <BasicTable
      table={table}
      // Always-expanded rows read as a list of details, where a moving header
      // adds nothing.
      stickyHeader={collapsible}
      renderSubComponent={renderVerifierRowDetails}
    />
  )
}

function renderVerifierRowDetails({ row }: { row: Row<VerifierRow> }) {
  return <VerifierRowDetails verifierHash={row.original} />
}
