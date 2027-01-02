import { useInfiniteQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '~/components/core/Dialog'
import { Drawer, DrawerContent, DrawerTitle } from '~/components/core/Drawer'
import { Skeleton } from '~/components/core/Skeleton'
import { useBreakpoint } from '~/hooks/useBreakpoint'
import { useIsOnScreen } from '~/hooks/useIsOnScreen'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { useTRPC } from '~/trpc/React'
import { formatRange } from '~/utils/dates'
import { FlowFilterControl } from './FlowFilterControl'
import { FlowsTable } from './FlowsTable'
import type { FlowFilter } from './recent-flows-chart/flowMinutes'

const TITLE = 'All deposits and withdrawals'

interface Props {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  filter: FlowFilter
  setFilter: (filter: FlowFilter) => void
  protocols: Bn254Protocol[]
  now: number
  /** It has no trigger of its own to give the focus back to */
  onCloseAutoFocus: () => void
}

/** Every single flow we have, loaded as the reader scrolls */
export function FlowsDialog({
  isOpen,
  setIsOpen,
  filter,
  setFilter,
  protocols,
  now,
  onCloseAutoFocus,
}: Props) {
  const breakpoint = useBreakpoint()
  const control = (
    <FlowFilterControl
      name="bn254AllFlows"
      filter={filter}
      setFilter={setFilter}
    />
  )
  // Starts at the top for another filter
  const list = (
    <FlowsList key={filter} filter={filter} protocols={protocols} now={now} />
  )

  if (breakpoint === 'xs' || breakpoint === 'sm') {
    return (
      <Drawer open={isOpen} onOpenChange={setIsOpen}>
        <DrawerContent
          contentClassName="flex flex-col overflow-hidden pb-0"
          onCloseAutoFocus={onCloseAutoFocus}
        >
          <DrawerTitle className="mb-2 text-xl">{TITLE}</DrawerTitle>
          {control}
          <div className="mt-3 h-[calc(65dvh+16px)] min-h-0">{list}</div>
        </DrawerContent>
      </Drawer>
    )
  }
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
        className="h-[min(732px,90dvh)] max-w-[min(960px,calc(100vw-2rem))] grid-rows-[auto_minmax(0,1fr)] bg-surface-primary pb-0"
      >
        <DialogClose className="top-8 right-6" />
        <div className="flex items-center justify-between gap-4 pr-8">
          <DialogTitle>{TITLE}</DialogTitle>
          {control}
        </div>
        {list}
      </DialogContent>
    </Dialog>
  )
}

function FlowsList({
  filter,
  protocols,
  now,
}: Pick<Props, 'filter' | 'protocols' | 'now'>) {
  const trpc = useTRPC()
  const endRef = useRef<HTMLDivElement>(null)
  const isNearEnd = useIsOnScreen(endRef)
  const {
    data,
    isPending,
    isError,
    isFetching,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteQuery(
    trpc.privacy.bn254FlowsPage.infiniteQueryOptions(
      { type: filter === 'all' ? undefined : filter },
      {
        getNextPageParam: (page) => page.nextCursor,
        // Starts at the newest flow each time it opens, and stays put while it is
        gcTime: 0,
        staleTime: Number.POSITIVE_INFINITY,
      },
    ),
  )

  useEffect(() => {
    if (isNearEnd && hasNextPage && !isFetching && !isError) fetchNextPage()
  }, [isNearEnd, hasNextPage, isFetching, isError, fetchNextPage])

  const flows = data?.pages.flatMap((page) => page.flows) ?? []
  const gap = data?.pages[0]?.gap
  return (
    <div className="max-md:-mr-4 h-full overflow-y-auto overscroll-contain pb-4 max-md:pr-4">
      {gap && (
        <p className="mb-2 text-paragraph-13">
          Some flows of {formatRange(gap.from, gap.to)} are missing until they
          are indexed.
        </p>
      )}
      <div className="relative">
        <FlowsTable flows={flows} protocols={protocols} now={now} />
        {/* Reaches up, so the next page is there before the end is */}
        <div
          ref={endRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[600px] max-h-full"
        />
      </div>
      {(isPending || hasNextPage) && !isError && (
        <div className="flex flex-col gap-2 pt-2" aria-hidden>
          {Array.from({ length: isPending ? 16 : 3 }, (_, i) => (
            <Skeleton key={i} className="h-6 w-full" />
          ))}
        </div>
      )}
      {isError && (
        <p className="py-4 text-center text-paragraph-15">
          Could not load the flows.{' '}
          <button
            type="button"
            className="font-medium text-link underline"
            onClick={() => (data ? fetchNextPage() : refetch())}
          >
            Try again
          </button>
        </p>
      )}
      {data && flows.length === 0 && !hasNextPage && (
        <p className="py-6 text-center text-paragraph-15">None yet.</p>
      )}
    </div>
  )
}
