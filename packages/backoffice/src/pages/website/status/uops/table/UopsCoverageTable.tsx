import { useState } from 'react'
import { TanStackTable } from '~/components/table/TanStackTable'
import { useTanStackTable } from '~/components/table/useTanStackTable'
import { cn } from '~/utils/cn'
import { formatDay, getRowId, type UopsCoverageRow } from '../types'
import { UopsGapSheet } from '../UopsGapSheet'
import { uopsCoverageColumns } from './columns'

export function UopsCoverageTable({
  data,
  countedSince,
}: {
  data: UopsCoverageRow[]
  /** The first day with blocks counted */
  countedSince: number | undefined
}) {
  const [selectedRowId, setSelectedRowId] = useState<string>()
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
    columns: uopsCoverageColumns,
    initialSorting: [
      { id: 'share', desc: true },
      { id: 'count', desc: true },
    ],
    initialPageSizeOption: 'all',
    getRowId,
    searchPlaceholder: 'Search projects, selectors and contracts',
  })

  const selected = data.find((row) => getRowId(row) === selectedRowId)

  return (
    <>
      <TanStackTable
        table={table}
        pageSizeOption={pageSizeOption}
        onPageSizeOptionChange={setPageSizeOption}
        emptyMessage={
          totalRowsCount > 0
            ? 'No gaps match the search or filters.'
            : countedSince !== undefined
              ? `No gaps in the blocks counted since ${formatDay(countedSince)}.`
              : 'No blocks counted in the last 7 complete days, so no gaps could be found.'
        }
        fillHeight
        enableCsvExport
        getCsvFilename={() => `uops-coverage-${new Date().toISOString()}.csv`}
        onRowClick={(row) => setSelectedRowId(row.id)}
        rowClassName={(row) =>
          cn(
            'cursor-pointer',
            row.original.worthFixing &&
              'bg-red-50/80 text-red-950 odd:bg-red-50/80 hover:bg-red-50 odd:hover:bg-red-50 dark:bg-red-950/20 dark:text-red-100 dark:hover:bg-red-950/30 dark:odd:bg-red-950/20 dark:odd:hover:bg-red-950/30',
          )
        }
        totalRowsCount={totalRowsCount}
        filteredRowsCount={filteredRowsCount}
        searchValue={isSearchEnabled ? searchValue : undefined}
        onSearchValueChange={isSearchEnabled ? setSearchValue : undefined}
        searchPlaceholder={searchPlaceholder}
        isSearchPending={isSearchPending}
      />
      <UopsGapSheet
        row={selected}
        onClose={() => setSelectedRowId(undefined)}
      />
    </>
  )
}
