import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { PostQuantumTable } from './PostQuantumTable'

interface Props {
  entries: PostQuantumEntry[]
}

export function PostQuantumTables(props: Props) {
  return (
    <TableFilterContextProvider>
      <FilteredTable {...props} />
    </TableFilterContextProvider>
  )
}

function FilteredTable({ entries }: Props) {
  const filterEntries = useFilterEntries()
  if (entries.length === 0) return null

  const filtered = entries.filter(filterEntries)

  return (
    <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
      <TableFilters className="mb-3" entries={entries} />
      <PostQuantumTable entries={filtered} />
    </PrimaryCard>
  )
}
