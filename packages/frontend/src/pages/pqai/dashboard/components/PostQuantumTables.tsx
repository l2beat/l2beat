import type { SortingState } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import { ChevronIcon } from '~/icons/Chevron'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import { PostQuantumTable } from './PostQuantumTable'

/** Rows shown before "Show all", so the methodology below stays in reach. */
const INITIAL_ROWS = 10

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
  const [showAll, setShowAll] = useState(false)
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
        maxRows={showAll ? undefined : INITIAL_ROWS}
        sorting={sorting}
        onSortingChange={setSorting}
      />
      {filtered.length > INITIAL_ROWS && (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((show) => !show)}
          className="mx-auto mt-3 flex cursor-pointer items-center gap-2.5 rounded-md border border-divider px-3 py-1.5 font-medium text-label-value-13 text-primary leading-4 transition-colors hover:bg-surface-secondary"
        >
          {showAll ? 'Show fewer' : `Show all ${filtered.length} projects`}
          <ChevronIcon
            className={cn(
              'size-3 fill-current transition-transform duration-300',
              showAll && 'rotate-180',
            )}
          />
        </button>
      )}
    </div>
  )
}
