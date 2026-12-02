import { useEffect, useState } from 'react'
import {
  ChainClockContext,
  createChainClock,
} from '~/components/chain-clock/chainClock'
import { NextBlock } from '~/components/chain-clock/NextBlock'
import { LiveIndicator } from '~/components/LiveIndicator'
import { formatTimestamp } from '~/utils/dates'
import type { LiveTips } from './useLiveTips'

export function LiveStatus({ live }: { live: LiveTips }) {
  // The countdown runs on the device's clock, set by the server's when that one is off
  const [clock] = useState(createChainClock)
  const serverAhead = live.status === 'live' ? live.serverAhead : undefined
  useEffect(() => {
    if (serverAhead !== undefined) clock.syncTo(Date.now() / 1000 + serverAhead)
  }, [clock, serverAhead])

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-label-value-14">
      {/* Announced when it changes; the countdown stays out of it */}
      <span role="status" className="flex items-center gap-2 text-primary">
        {live.status === 'live' && (
          <>
            <LiveIndicator />
            Live from Ethereum
          </>
        )}
        {live.status === 'stale' && (
          <>
            <LiveIndicator disabled />
            Not live: last read{' '}
            {formatTimestamp(live.updatedAt, { mode: 'datetime' })}
          </>
        )}
        {live.status === 'none' && 'No estimate right now'}
      </span>
      {live.status === 'live' && (
        <ChainClockContext value={clock}>
          <NextBlock hidden={false} />
        </ChainClockContext>
      )}
    </div>
  )
}
