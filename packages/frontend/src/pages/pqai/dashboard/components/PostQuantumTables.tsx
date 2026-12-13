import { useMemo, useRef, useState } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { TableFilterContextProvider } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useFilterEntries } from '~/components/table/filters/UseFilterEntries'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { PostQuantumProjectsDialog } from './PostQuantumProjectsDialog'
import { PostQuantumTable } from './PostQuantumTable'

const INITIAL_ROWS = 10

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
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const fallbackFocusRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => entries.filter(filterEntries),
    [entries, filterEntries],
  )
  const previewEntries = useMemo(
    () => filtered.slice(0, INITIAL_ROWS),
    [filtered],
  )

  if (entries.length === 0) return null

  return (
    <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
      <div ref={fallbackFocusRef} tabIndex={-1} className="focus:outline-none">
        <TableFilters className="mb-3" entries={entries} />
        <PostQuantumTable entries={previewEntries} />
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
          filteredEntries={filtered}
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
