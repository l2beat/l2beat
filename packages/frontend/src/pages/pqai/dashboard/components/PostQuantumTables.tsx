import type { PostQuantumActionKind } from '@l2beat/config'
import type { SortingState } from '@tanstack/react-table'
import { useMemo, useRef, useState } from 'react'
import { OverflowWrapper } from '~/components/core/OverflowWrapper'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { POST_QUANTUM_TIER_LABELS } from '../postQuantumConstants'
import { sortPostQuantumEntries } from '../sortPostQuantumEntries'
import { PostQuantumProjectsDialog } from './PostQuantumProjectsDialog'
import { PostQuantumTable } from './PostQuantumTable'

const INITIAL_ROWS = 10

export type PostQuantumTierFilter = 'all' | PostQuantumActionKind

const TIER_TAB_ORDER: readonly PostQuantumActionKind[] = [
  'userMigration',
  'protocolUpgrade',
  'signerMigration',
  'unknown',
]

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

export function PostQuantumTierTabs({
  entries,
  value,
  onValueChange,
}: {
  /** Entries after Type/Cryptography filters, before applying tier filter. */
  entries: PostQuantumEntry[]
  value: PostQuantumTierFilter
  onValueChange: (next: PostQuantumTierFilter) => void
}) {
  const counts = useMemo(() => {
    const map: Record<PostQuantumActionKind, number> = {
      userMigration: 0,
      protocolUpgrade: 0,
      signerMigration: 0,
      unknown: 0,
    }
    for (const entry of entries) {
      map[entry.tier]++
    }
    return map
  }, [entries])

  return (
    <OverflowWrapper className="max-w-full">
      <RadioGroup
        name="pqai-tier-filter"
        variant="highlighted"
        value={value}
        onValueChange={(v) => onValueChange(v as PostQuantumTierFilter)}
      >
        <RadioGroupItem value="all" className="whitespace-nowrap">
          All ({entries.length})
        </RadioGroupItem>
        {TIER_TAB_ORDER.map((tier) => (
          <RadioGroupItem key={tier} value={tier} className="whitespace-nowrap">
            {POST_QUANTUM_TIER_LABELS[tier]} ({counts[tier]})
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </OverflowWrapper>
  )
}

function FilteredTable({ entries }: Props) {
  const filterEntries = useFilterEntries()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTier, setActiveTier] = useState<PostQuantumTierFilter>('all')
  // Shared with the dialog, so both list the projects in one order.
  const [sorting, setSorting] = useState<SortingState>([])
  const buttonRef = useRef<HTMLButtonElement>(null)
  const fallbackFocusRef = useRef<HTMLDivElement>(null)

  const baseFiltered = useMemo(
    () => entries.filter(filterEntries),
    [entries, filterEntries],
  )

  // Sorted before the first rows are cut, so a sort reaches every project.
  const filtered = useMemo(() => {
    const tierFiltered =
      activeTier === 'all'
        ? baseFiltered
        : baseFiltered.filter((entry) => entry.tier === activeTier)
    return sortPostQuantumEntries(tierFiltered, sorting)
  }, [baseFiltered, activeTier, sorting])

  const previewEntries = useMemo(
    () => filtered.slice(0, INITIAL_ROWS),
    [filtered],
  )

  if (entries.length === 0) return null

  return (
    <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
      <div ref={fallbackFocusRef} tabIndex={-1} className="focus:outline-none">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <PostQuantumTierTabs
            entries={baseFiltered}
            value={activeTier}
            onValueChange={setActiveTier}
          />
          <TableFilters entries={entries} />
        </div>
        <PostQuantumTable
          entries={previewEntries}
          sorting={sorting}
          onSortingChange={setSorting}
        />
        {filtered.length > INITIAL_ROWS && (
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="mt-3 h-9 w-full cursor-pointer rounded-md bg-surface-secondary font-medium text-label-value-14 text-primary transition-colors hover:bg-surface-tertiary"
          >
            View all {filtered.length} projects
          </button>
        )}
        <PostQuantumProjectsDialog
          isOpen={isDialogOpen}
          setIsOpen={setIsDialogOpen}
          allEntries={entries}
          baseFilteredEntries={baseFiltered}
          filteredEntries={filtered}
          activeTier={activeTier}
          onActiveTierChange={setActiveTier}
          sorting={sorting}
          onSortingChange={setSorting}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            ;(buttonRef.current ?? fallbackFocusRef.current)?.focus({
              preventScroll: true,
            })
          }}
        />
      </div>
    </PrimaryCard>
  )
}
