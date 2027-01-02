import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { resolveInteropTransferTimeRange } from './transferDataRange'

describe(resolveInteropTransferTimeRange.name, () => {
  it('uses a rolling 24-hour window', async () => {
    const range = await resolveInteropTransferTimeRange(
      mockObject<Database>({}),
      'last24h',
    )

    if (range === undefined) {
      throw new Error('Expected a default time range')
    }

    expect(range.to - range.from).toEqual(UnixTime.DAY)
  })

  it('does not turn a missing promoted aggregate into an unbounded query', async () => {
    const db = mockObject<Database>({
      interopAggregateStatus: mockObject<Database['interopAggregateStatus']>({
        getLatestPromotedTimestamp: mockFn().resolvesTo(undefined),
      }),
    })

    await expect(
      resolveInteropTransferTimeRange(db, 'lastPromoted'),
    ).toBeRejectedWith('No promoted aggregate snapshot is available.')
  })
})
