import type { SortingState } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { PostQuantumTable } from './PostQuantumTable'

interface Props {
  entries: PostQuantumEntry[]
}

/** Every affected project, filtered by type, cryptography or migration path. */
export function PostQuantumTables(props: Props) {
  return (
    <TableFilterContextProvider>
      <FilteredTable {...props} />
    </TableFilterContextProvider>
  )
}

function FilteredTable({ entries }: Props) {
  const filterEntries = useFilterEntries()
  // `#` is the server's order, by value secured.
  const [sorting, setSorting] = useState<SortingState>([
    { id: '#', desc: false },
  ])

  const filtered = useMemo(
    () => entries.filter(filterEntries),
    [entries, filterEntries],
  )

  return (
    <div>
      <div className="mb-3">
        <TableFilters entries={entries} />
      </div>
      <PostQuantumTable
        entries={filtered}
        sorting={sorting}
        onSortingChange={setSorting}
      />
    </div>
  )
}
