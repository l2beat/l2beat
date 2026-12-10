import { CountBadge } from '~/components/badge/CountBadge'
import {
  DirectoryTabs,
  DirectoryTabsContent,
  DirectoryTabsList,
  DirectoryTabsTrigger,
} from '~/components/core/DirectoryTabs'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import {
  POST_QUANTUM_TAB_LABELS,
  POST_QUANTUM_TABS,
  type PostQuantumTab,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { PostQuantumTable } from './PostQuantumTable'

interface Props {
  entries: Record<PostQuantumTab, PostQuantumEntry[]>
}

export function PostQuantumTables(props: Props) {
  return (
    <TableFilterContextProvider>
      <FilteredTables {...props} />
    </TableFilterContextProvider>
  )
}

function FilteredTables({ entries }: Props) {
  const filterEntries = useFilterEntries()

  // A tab stays while a filter empties it, so tabs do not come and go.
  const tabs = POST_QUANTUM_TABS.filter((tab) => entries[tab].length > 0)
  const defaultTab = tabs[0]
  if (defaultTab === undefined) return null

  const filtered = Object.fromEntries(
    tabs.map((tab) => [tab, entries[tab].filter(filterEntries)]),
  ) as Partial<Record<PostQuantumTab, PostQuantumEntry[]>>

  return (
    <>
      <TableFilters
        className="mt-4 max-md:px-4"
        entries={tabs.flatMap((tab) => entries[tab])}
      />
      <DirectoryTabs defaultValue={defaultTab}>
        <DirectoryTabsList>
          {tabs.map((tab) => (
            <DirectoryTabsTrigger key={tab} value={tab}>
              {POST_QUANTUM_TAB_LABELS[tab]}
              <CountBadge>{filtered[tab]?.length ?? 0}</CountBadge>
            </DirectoryTabsTrigger>
          ))}
        </DirectoryTabsList>
        {tabs.map((tab) => (
          <DirectoryTabsContent key={tab} value={tab}>
            <PostQuantumTable entries={filtered[tab] ?? []} />
          </DirectoryTabsContent>
        ))}
      </DirectoryTabs>
    </>
  )
}
