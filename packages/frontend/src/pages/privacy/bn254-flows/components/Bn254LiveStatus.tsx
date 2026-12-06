import { LiveIndicator } from '~/components/LiveIndicator'
import type { LiveBn254State } from '../useLiveBn254Tracker'

export function Bn254LiveStatus({ live }: { live: LiveBn254State }) {
  return (
    <div className="flex items-center gap-2 font-medium text-label-value-14 tabular-nums">
      <LiveIndicator disabled={live.status !== 'live'} className="shrink-0" />
      {/* Announced when it changes; the block stays out of it */}
      <span role="status">
        {live.status === 'live' && 'Live from Ethereum'}
        {live.status === 'loading' && 'Hourly data'}
        {live.status === 'unavailable' &&
          'Live figures are unavailable, showing hourly data'}
      </span>
      {live.status === 'live' && (
        <span className="text-secondary">
          Block {live.tracker.head.number.toLocaleString('en-US')}
        </span>
      )}
    </div>
  )
}
