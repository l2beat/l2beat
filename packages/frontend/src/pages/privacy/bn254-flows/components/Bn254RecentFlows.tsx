import { UnixTime } from '@l2beat/shared-pure'
import { useRef, useState } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { Bn254Protocol } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { RecentBn254Flow } from '~/server/features/privacy/bn254-flows/getRecentFlows'
import { BN254_RECENT_ROWS } from '../bn254Advisory'
import { getEtherscanUrl } from '../formatFigures'
import type { LiveBn254State } from '../useLiveBn254Tracker'
import { FlowFilterControl } from './FlowFilterControl'
import { FlowsDialog } from './FlowsDialog'
import { FlowsTable } from './FlowsTable'
import type { FlowFilter } from './recent-flows-chart/flowMinutes'
import { RecentFlowsChart } from './recent-flows-chart/RecentFlowsChart'

/** The single deposits and withdrawals behind the live figures. */
export function Bn254RecentFlows({
  live,
  protocols,
}: {
  live: LiveBn254State
  protocols: Bn254Protocol[]
}) {
  const [filter, setFilter] = useState<FlowFilter>('all')
  const [isOpen, setIsOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  // What the ages in the dialog count from, also when the figures are not live
  const [now, setNow] = useState(0)
  if (live.tracker && live.read.at !== now) setNow(live.read.at)
  // The backend that keeps them may deploy after this does.
  if (live.tracker && !live.tracker.recentFlows) return null

  const open = () => {
    if (!live.tracker) setNow(UnixTime.now())
    setIsOpen(true)
  }

  return (
    <PrimaryCard className="flex flex-col gap-2">
      <ChartCardHeader
        title="Recent deposits and withdrawals"
        accessory={
          live.tracker && (
            <FlowFilterControl
              name="bn254RecentFlows"
              filter={filter}
              setFilter={setFilter}
            />
          )
        }
        meta={
          !live.tracker && (
            <p className="text-paragraph-15 text-secondary">
              {live.status === 'loading'
                ? 'Loading the newest flows.'
                : 'Unavailable until the figures are live again.'}
            </p>
          )
        }
      />
      {live.tracker?.recentFlows && (
        <>
          <RecentFlowsChart
            flows={live.tracker.recentFlows}
            filter={filter}
            tracker={live.tracker}
            read={live.read}
          />
          <LatestFlows
            flows={live.tracker.recentFlows.filter(
              (flow) => filter === 'all' || flow.direction === filter,
            )}
            filter={filter}
            tracker={live.tracker}
            now={live.read.at}
            onOpen={open}
          />
        </>
      )}
      {/* The indexed flows are there also when the figures are not live */}
      {live.status !== 'loading' && (
        <button
          ref={buttonRef}
          type="button"
          onClick={open}
          className="h-8 w-full rounded-md bg-surface-secondary font-medium text-label-value-14 text-primary transition-colors hover:bg-surface-tertiary"
        >
          View all
        </button>
      )}
      <FlowsDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        filter={filter}
        setFilter={setFilter}
        protocols={protocols}
        now={now}
        onCloseAutoFocus={() => buttonRef.current?.focus()}
      />
    </PrimaryCard>
  )
}

function LatestFlows({
  flows,
  filter,
  tracker,
  now,
  onOpen,
}: {
  flows: RecentBn254Flow[]
  filter: FlowFilter
  tracker: LiveBn254Tracker
  now: number
  onOpen: () => void
}) {
  const previousHead = usePreviousHead(tracker.head.timestamp, filter)
  return (
    <FlowsTable
      flows={flows.slice(0, BN254_RECENT_ROWS).map((flow) => ({
        ...flow,
        txUrl: getEtherscanUrl(flow),
      }))}
      protocols={tracker.protocols}
      now={now}
      isNew={(flow) => flow.timestamp > previousHead}
      onClick={onOpen}
    />
  )
}

/**
 * The head before the current one: what is newer came with the last poll. After
 * a change of filter nothing is, as its rows would light up again.
 */
function usePreviousHead(head: number, filter: FlowFilter) {
  const [heads, setHeads] = useState({ current: head, previous: head, filter })
  if (heads.filter !== filter) {
    setHeads({ current: head, previous: head, filter })
  } else if (heads.current !== head) {
    setHeads({ current: head, previous: heads.current, filter })
  }
  return heads.previous
}
