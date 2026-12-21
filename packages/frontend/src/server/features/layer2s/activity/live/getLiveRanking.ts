import { UnixTime } from '@l2beat/shared-pure'
import { getDb } from '~/server/database'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'

const cache = new FrontendInMemoryCache('liveRanking')

export function getLiveRanking() {
  return cache.get({ key: ['ranking'], ttl: 5 }, async () => {
    // Allow blocks to arrive before closing the last interval.
    const to = UnixTime(UnixTime.now() - 20)
    const rows = await getDb().liveActivityBlock.getRecentBuckets(
      UnixTime(to - 300),
      to,
    )
    return { to, rows }
  })
}
