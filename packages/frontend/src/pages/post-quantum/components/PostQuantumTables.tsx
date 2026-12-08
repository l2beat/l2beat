import { CountBadge } from '~/components/badge/CountBadge'
import {
  DirectoryTabs,
  DirectoryTabsContent,
  DirectoryTabsList,
  DirectoryTabsTrigger,
} from '~/components/core/DirectoryTabs'
import {
  POST_QUANTUM_TAB_LABELS,
  POST_QUANTUM_TABS,
  type PostQuantumTab,
} from '~/pages/post-quantum/postQuantumConstants'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { PostQuantumTable } from './PostQuantumTable'

export function PostQuantumTables({
  entries,
}: {
  entries: Record<PostQuantumTab, PostQuantumEntry[]>
}) {
  const tabs = POST_QUANTUM_TABS.filter((tab) => entries[tab].length > 0)
  const defaultTab = tabs[0]
  if (defaultTab === undefined) return null

  return (
    <DirectoryTabs defaultValue={defaultTab}>
      <DirectoryTabsList>
        {tabs.map((tab) => (
          <DirectoryTabsTrigger key={tab} value={tab}>
            {POST_QUANTUM_TAB_LABELS[tab]}
            <CountBadge>{entries[tab].length}</CountBadge>
          </DirectoryTabsTrigger>
        ))}
      </DirectoryTabsList>
      {tabs.map((tab) => (
        <DirectoryTabsContent key={tab} value={tab}>
          <p className="mb-3 text-sm">Sorted by value secured.</p>
          <PostQuantumTable entries={entries[tab]} />
        </DirectoryTabsContent>
      ))}
    </DirectoryTabs>
  )
}
