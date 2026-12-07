import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { PrivacyFlowsChartPoint } from '~/server/features/privacy/getPrivacyFlowsChart'
import { mergeFlowPeriods } from './mergeFlowPeriods'

const START = UnixTime.fromDate(new Date('2026-01-01T00:00:00Z'))

describe(mergeFlowPeriods.name, () => {
  it('returns nothing for no points', () => {
    expect(mergeFlowPeriods([], 'day', undefined)).toEqual([])
  })

  it('keeps points that are few enough to draw as they are', () => {
    const result = mergeFlowPeriods(points(2, UnixTime.HOUR), 'hour', undefined)

    expect(result).toEqual([
      { from: START, to: START + UnixTime.HOUR, flows: [1, 2, 10, 20] },
      {
        from: START + UnixTime.HOUR,
        to: START + 2 * UnixTime.HOUR,
        flows: [1, 2, 10, 20],
      },
    ])
  })

  // Weeks are counted from the end, so 100 days are 2 days and 14 weeks.
  it('sums long ranges into full periods, with the remainder first', () => {
    const result = mergeFlowPeriods(points(100, UnixTime.DAY), 'day', undefined)

    expect(result.length).toEqual(15)
    expect(result[0]).toEqual({
      from: START,
      to: START + 2 * UnixTime.DAY,
      flows: [2, 4, 20, 40],
    })
    expect(result.at(-1)).toEqual({
      from: START + 93 * UnixTime.DAY,
      to: START + 100 * UnixTime.DAY,
      flows: [7, 14, 70, 140],
    })
  })

  // The chart hatches from the end of the synced data, which must not cut
  // through a bar that mixes complete and incomplete days.
  it('never mixes synced and unsynced points in one period', () => {
    const syncedUntil = START + 96 * UnixTime.DAY
    const result = mergeFlowPeriods(
      points(100, UnixTime.DAY),
      'day',
      syncedUntil,
    )

    expect(result.at(-2)?.to).toEqual(syncedUntil + UnixTime.DAY)
    expect(result.at(-1)).toEqual({
      from: syncedUntil + UnixTime.DAY,
      to: START + 100 * UnixTime.DAY,
      flows: [3, 6, 30, 60],
    })
  })
})

function points(count: number, step: number) {
  return Array.from(
    { length: count },
    (_, i): PrivacyFlowsChartPoint => [START + i * step, 1, 2, 10, 20],
  )
}
