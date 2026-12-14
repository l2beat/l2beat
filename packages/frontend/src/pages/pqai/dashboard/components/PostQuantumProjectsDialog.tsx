import type { OnChangeFn, SortingState } from '@tanstack/react-table'
import { useMemo, useRef, useState } from 'react'
import { CountBadge } from '~/components/badge/CountBadge'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '~/components/core/Dialog'
import { Drawer, DrawerContent, DrawerTitle } from '~/components/core/Drawer'
import { TooltipsInPortal } from '~/components/core/tooltip/Tooltip'
import { linkVariants } from '~/components/link/CustomLink'
import { useTableFilterReset } from '~/components/table/filters/TableFilterContext'
import { TableFilters } from '~/components/table/filters/TableFilters'
import { useBreakpoint } from '~/hooks/useBreakpoint'
import { CloseIcon } from '~/icons/Close'
import { SearchIcon } from '~/icons/Search'
import type { PostQuantumEntry } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import { POST_QUANTUM_CATEGORY_LABELS } from '../postQuantumConstants'
import { PostQuantumTable } from './PostQuantumTable'
import {
  type PostQuantumTierFilter,
  PostQuantumTierTabs,
} from './PostQuantumTables'

interface Props {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  /** Unfiltered entries, used to populate filter options. */
  allEntries: PostQuantumEntry[]
  /** Entries after Type/Cryptography filters, before tier tab filtering. */
  baseFilteredEntries: PostQuantumEntry[]
  /** Entries after applying all active filters and tier tab, sorted by `sorting`. */
  filteredEntries: PostQuantumEntry[]
  activeTier: PostQuantumTierFilter
  onActiveTierChange: (tier: PostQuantumTierFilter) => void
  sorting: SortingState
  onSortingChange: OnChangeFn<SortingState>
  onCloseAutoFocus: (event: Event) => void
}

export function PostQuantumProjectsDialog({
  isOpen,
  setIsOpen,
  allEntries,
  baseFilteredEntries,
  filteredEntries,
  activeTier,
  onActiveTierChange,
  sorting,
  onSortingChange,
  onCloseAutoFocus,
}: Props) {
  const breakpoint = useBreakpoint()
  const resetFilters = useTableFilterReset()
  const [query, setQuery] = useState('')
  const pendingThreatIdRef = useRef<string | null>(null)

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    if (!open) setQuery('')
  }

  const handleThreatLinkClick = (threatId: string) => {
    pendingThreatIdRef.current = threatId
    handleOpenChange(false)
  }

  const handleCloseAutoFocus = (event: Event) => {
    const threatId = pendingThreatIdRef.current
    pendingThreatIdRef.current = null
    if (threatId) {
      event.preventDefault()
      const target = document.getElementById(threatId)
      if (target) {
        if (!target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1')
        }
        target.focus({ preventScroll: true })
        target.scrollIntoView({ block: 'start' })
      }
      return
    }
    onCloseAutoFocus(event)
  }

  const handleResetAll = () => {
    setQuery('')
    onActiveTierChange('all')
    resetFilters?.()
  }

  const visibleEntries = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return filteredEntries
    return filteredEntries.filter((entry) => {
      const category = POST_QUANTUM_CATEGORY_LABELS[entry.category]
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.slug.toLowerCase().includes(q) ||
        category.toLowerCase().includes(q) ||
        entry.primitives.some((p) => p.toLowerCase().includes(q))
      )
    })
  }, [filteredEntries, query])

  const controls = (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1 sm:max-w-[280px]">
          <SearchIcon className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-2.5 size-4 fill-secondary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search affected projects"
            className="h-8 w-full rounded-lg border border-divider bg-surface-secondary pr-8 pl-8 text-label-value-14 text-primary placeholder:text-secondary focus:border-brand focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="-translate-y-1/2 absolute top-1/2 right-2 cursor-pointer p-0.5 text-secondary hover:text-primary"
            >
              <CloseIcon className="size-3.5 fill-current" />
            </button>
          )}
        </div>
        <TableFilters entries={allEntries} />
      </div>
      <PostQuantumTierTabs
        entries={baseFilteredEntries}
        value={activeTier}
        onValueChange={onActiveTierChange}
      />
    </div>
  )

  const tableContent = (
    <TooltipsInPortal>
      {visibleEntries.length === 0 ? (
        <div className="mt-4 flex flex-col items-center justify-center gap-1 rounded-lg bg-blue-700/10 px-4 py-6 text-center">
          <span className="font-medium text-label-value-15">No results</span>
          <span className="text-label-value-13 text-secondary">
            There are no results meeting the criteria
          </span>
          {(query || resetFilters) && (
            <button
              type="button"
              onClick={handleResetAll}
              className={cn(
                'mt-3 cursor-pointer',
                linkVariants({ variant: 'primary' }),
              )}
            >
              Reset all filters
            </button>
          )}
        </div>
      ) : (
        <PostQuantumTable
          entries={visibleEntries}
          sorting={sorting}
          onSortingChange={onSortingChange}
          stickyHeader={false}
          onThreatLinkClick={handleThreatLinkClick}
        />
      )}
    </TooltipsInPortal>
  )

  if (breakpoint === 'xs' || breakpoint === 'sm') {
    return (
      <Drawer open={isOpen} onOpenChange={handleOpenChange}>
        <DrawerContent
          contentClassName="pb-0"
          onCloseAutoFocus={handleCloseAutoFocus}
        >
          <DrawerTitle className="mb-2 flex items-center gap-2 text-xl">
            Affected projects
            <CountBadge>{visibleEntries.length}</CountBadge>
          </DrawerTitle>
          <div className="mb-3">{controls}</div>
          <div className="h-[65dvh] overflow-y-auto pb-4">{tableContent}</div>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        onCloseAutoFocus={handleCloseAutoFocus}
        className="primary-card flex h-[min(820px,88dvh)] w-[1120px] max-w-[calc(100vw-2rem)] flex-col gap-0 overflow-hidden bg-surface-primary px-0 pt-0 pb-0"
      >
        <DialogClose className="top-6 right-6" />
        <DialogHeader className="relative z-20 shrink-0 border-divider border-b bg-surface-primary px-6 pt-6 pb-4 text-left">
          <DialogTitle className="flex items-center gap-2 pr-8">
            Affected projects
            <CountBadge>{visibleEntries.length}</CountBadge>
          </DialogTitle>
          <div className="mt-3">{controls}</div>
        </DialogHeader>
        <div className="min-h-0 flex-1 overflow-x-auto overflow-y-auto px-6 pb-4">
          {tableContent}
        </div>
      </DialogContent>
    </Dialog>
  )
}
