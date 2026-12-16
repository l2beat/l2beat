import type { PostQuantumActionKind } from '@l2beat/config'
import type { SortingState } from '@tanstack/react-table'
import { useMemo, useState } from 'react'
import { OverflowWrapper } from '~/components/core/OverflowWrapper'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import { ChevronIcon } from '~/icons/Chevron'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import { POST_QUANTUM_TIER_LABELS } from '../postQuantumConstants'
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

function PostQuantumTierTabs({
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
  const [showAll, setShowAll] = useState(false)
  const [activeTier, setActiveTier] = useState<PostQuantumTierFilter>('all')
  // `#` is the server's order, by value secured.
  const [sorting, setSorting] = useState<SortingState>([
    { id: '#', desc: false },
  ])

  const baseFiltered = useMemo(
    () => entries.filter(filterEntries),
    [entries, filterEntries],
  )

  const filtered = useMemo(
    () =>
      activeTier === 'all'
        ? baseFiltered
        : baseFiltered.filter((entry) => entry.tier === activeTier),
    [baseFiltered, activeTier],
  )

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <PostQuantumTierTabs
          entries={baseFiltered}
          value={activeTier}
          onValueChange={setActiveTier}
        />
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
