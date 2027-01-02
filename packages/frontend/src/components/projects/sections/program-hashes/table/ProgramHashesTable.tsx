import { getCoreRowModel, getSortedRowModel } from '@tanstack/react-table'
import { useMemo } from 'react'
import { BasicTable, type BasicTableRow } from '~/components/table/BasicTable'
import { useTable } from '~/hooks/useTable'
import type { StateValidationProgramHashData } from '../ProgramHashesSection'
import { getProgramHashesColumns } from './columns'

export type ProgramHashRow = StateValidationProgramHashData & BasicTableRow

interface Props {
  entries: ProgramHashRow[]
}

export function ProgramHashesTable({ entries }: Props) {
  const columns = useMemo(
    () =>
      getProgramHashesColumns({
        reserveIcon: entries.some((entry) => entry.zkCatalogProject),
      }),
    [entries],
  )

  const table = useTable('ProgramHashesTable', {
    data: entries,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    manualFiltering: true,
    initialState: {
      sorting: [],
    },
  })

  return <BasicTable table={table} />
}
