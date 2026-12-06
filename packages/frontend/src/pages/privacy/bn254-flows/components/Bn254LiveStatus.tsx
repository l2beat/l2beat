import { LiveIndicator } from '~/components/LiveIndicator'
import type { LiveBn254State } from '../useLiveBn254Tracker'

export function Bn254LiveStatus({ live }: { live: LiveBn254State }) {
  return (
    <div className="flex items-center gap-2 font-medium text-label-value-14 tabular-nums">
      <LiveIndicator
        disabled={live.status !== 'live'}
        className="shrink-0 max-sm:mt-[3px] max-sm:self-start"
      />
      <div className="flex flex-wrap gap-x-2 gap-y-1">
        {/* Announced when it changes; the block stays out of it */}
        <span role="status">
          {live.status === 'live' &&
            (live.tracker.baseHead
              ? 'Live from Ethereum and Base'
              : 'Live from Ethereum')}
          {live.status === 'loading' && 'Hourly data'}
          {live.status === 'unavailable' &&
            'Live figures are unavailable, showing hourly data'}
        </span>
        {live.status === 'live' && (
          <span className="font-normal">
            Ethereum block {live.tracker.head.number.toLocaleString('en-US')}
          </span>
        )}
      </div>
    </div>
  )
}
