import type { DaLayerThroughput } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getDataWithConfiguredThroughputs } from './getDataWithConfiguredThroughputs'

describe(getDataWithConfiguredThroughputs.name, () => {
  // During SSR the configs are the frozen values all requests share, so sorting
  // them in place would fail the page. Frozen, unsorted configs reproduce that.
  it('orders the configs without changing the list it was given', () => {
    const later = {
      size: 0,
      target: 200,
      frequency: 10,
      sinceTimestamp: UnixTime.DAY * 5,
    }
    const earlier = { size: 0, target: 100, frequency: 10, sinceTimestamp: 0 }
    const configs = Object.freeze([later, earlier]) as DaLayerThroughput[]

    const result = getDataWithConfiguredThroughputs(
      [
        [UnixTime.DAY, 1],
        [UnixTime.DAY * 6, 1],
      ],
      configs,
      'day',
    )

    const batchesPerDay = UnixTime.DAY / 10
    expect(result?.map((point) => point[2])).toEqual([
      100 * batchesPerDay,
      200 * batchesPerDay,
    ])
    expect(configs).toEqual([later, earlier])
  })
})
