import type { Row } from '@tanstack/react-table'
import { TanStackTable } from '~/components/table/TanStackTable'
import { useTanStackTable } from '~/components/table/useTanStackTable'
import type { UndecodedUopsRow } from '../types'
import { undecodedUopsColumns } from './columns'

/** A gap above this share of a chain's UOPS changes its numbers visibly */
export const SIGNIFICANT_SHARE = 0.01

export function UndecodedUopsTable({ data }: { data: UndecodedUopsRow[] }) {
  const {
    filteredRowsCount,
    isSearchEnabled,
    isSearchPending,
    pageSizeOption,
    searchPlaceholder,
    searchValue,
    setPageSizeOption,
    setSearchValue,
    table,
    totalRowsCount,
  } = useTanStackTable({
    data,
    columns: undecodedUopsColumns,
    initialSorting: [
      { id: 'share', desc: true },
      { id: 'count', desc: true },
    ],
    initialPageSizeOption: 'all',
    getRowId: (row) => `${row.chain}:${row.selector}`,
    searchPlaceholder: 'Search chains and selectors',
  })

  return (
    <TanStackTable
      table={table}
      pageSizeOption={pageSizeOption}
      onPageSizeOptionChange={setPageSizeOption}
      emptyMessage="The counter decoded every user operation in the last 7 days."
      fillHeight
      enableCsvExport
      getCsvFilename={() => `undecoded-uops-${new Date().toISOString()}.csv`}
      rowClassName={getRowClassName}
      totalRowsCount={totalRowsCount}
      filteredRowsCount={filteredRowsCount}
      searchValue={isSearchEnabled ? searchValue : undefined}
      onSearchValueChange={isSearchEnabled ? setSearchValue : undefined}
      searchPlaceholder={searchPlaceholder}
      isSearchPending={isSearchPending}
    />
  )
}

function getRowClassName(row: Row<UndecodedUopsRow>) {
  if ((row.original.share ?? 0) < SIGNIFICANT_SHARE) {
    return undefined
  }
  return 'bg-red-50/80 text-red-950 odd:bg-red-50/80 hover:bg-red-50 odd:hover:bg-red-50 dark:bg-red-950/20 dark:text-red-100 dark:odd:bg-red-950/20 dark:hover:bg-red-950/30 dark:odd:hover:bg-red-950/30'
}
