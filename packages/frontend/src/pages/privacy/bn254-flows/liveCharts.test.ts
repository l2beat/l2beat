import { UnixTime } from '@l2beat/shared-pure'
import { install } from '@sinonjs/fake-timers'
import { expect } from 'earl'
import { rangeToOption } from '~/components/core/chart/utils/rangeToOption'
import type { LiveBn254Tracker } from '~/server/features/privacy/bn254-flows/addLiveFlows'
import type { PrivacyFlowsChartResponse } from '~/server/features/privacy/getPrivacyFlowsChart'
import {
  type ChartRange,
  optionToRange,
  rangeToResolution,
} from '~/utils/range/range'
import { addLiveHours, addLiveValue, followHourlyData } from './liveCharts'

const { HOUR, DAY } = UnixTime

// rangeToResolution reads the real clock, so everything is anchored to now.
const RUNNING_HOUR = UnixTime.toStartOf(UnixTime.now(), 'hour')
const HEAD = RUNNING_HOUR + 600
const SYNCED = RUNNING_HOUR - 2 * HOUR
const LAST_24H: ChartRange = [SYNCED - DAY, SYNCED]
const LAST_5_DAYS: ChartRange = [SYNCED - 5 * DAY, SYNCED]

describe(addLiveHours.name, () => {
  it('replaces the hours not every protocol has synced and adds the newer ones', () => {
    const result = addLiveHours(
      flowsChart([SYNCED - HOUR, SYNCED, SYNCED + HOUR], SYNCED),
      live(),
      LAST_5_DAYS,
    )

    expect(result).toEqual({
      chart: [
        [SYNCED - HOUR, 1, 1, 1, 1],
        [SYNCED, 1, 1, 1, 1],
        [SYNCED + HOUR, 2, 3, 20, 30],
        [RUNNING_HOUR, 2, 3, 20, 30],
      ],
      syncedUntil: RUNNING_HOUR,
      countedTo: HEAD,
    })
  })

  it('keeps the hourly data when there is a gap before the live hours', () => {
    const data = flowsChart([SYNCED - 20 * HOUR], SYNCED - 20 * HOUR)
    expect(addLiveHours(data, live(), LAST_5_DAYS)).toEqual(data)
  })

  it('leaves longer and past ranges alone', () => {
    const data = flowsChart([SYNCED], SYNCED)
    for (const range of [
      [null, SYNCED],
      [SYNCED - 30 * DAY, SYNCED],
      [SYNCED - DAY, SYNCED - 1],
    ] satisfies ChartRange[]) {
      expect(addLiveHours(data, live(), range)).toEqual(data)
    }
  })

  it('starts the last 24 hours at the same hour a day before', () => {
    const hours = Array.from({ length: 25 }, (_, i) => SYNCED - (24 - i) * HOUR)
    const result = addLiveHours(flowsChart(hours, SYNCED), live(), LAST_24H)

    expect(result?.chart.at(0)?.[0]).toEqual(RUNNING_HOUR - DAY)
    expect(result?.chart.at(-1)?.[0]).toEqual(RUNNING_HOUR)
  })
})

describe(addLiveValue.name, () => {
  it('ends on the live value at the newest block', () => {
    const result = addLiveValue(
      {
        chart: [
          [SYNCED, { a: 100, b: 5 }],
          // Newer than the hour the live value builds on.
          [SYNCED + HOUR, { a: 200, b: 5 }],
        ],
        syncedUntil: SYNCED + HOUR,
      },
      live(),
      LAST_5_DAYS,
    )

    expect(result).toEqual({
      chart: [
        [SYNCED, { a: 100, b: 5 }],
        [HEAD, { a: 90, b: null }],
      ],
      syncedUntil: HEAD,
    })
  })

  it('does not draw a line across hours it has no values for', () => {
    const old = SYNCED - 2 * HOUR
    const data = {
      chart: [[old, { a: 100 }] as [number, Record<string, number>]],
      syncedUntil: old,
    }
    expect(addLiveValue(data, live(), LAST_5_DAYS)).toEqual(data)
  })
})

describe(followHourlyData.name, () => {
  it('moves a range that ends now and leaves a past one', () => {
    expect(followHourlyData(LAST_24H, SYNCED + HOUR)).toEqual([
      SYNCED + HOUR - DAY,
      SYNCED + HOUR,
    ])
    expect(followHourlyData([null, SYNCED], SYNCED + HOUR)).toEqual([
      null,
      SYNCED + HOUR,
    ])
    const past: ChartRange = [SYNCED - DAY, SYNCED - 1]
    expect(followHourlyData(past, SYNCED + HOUR)).toEqual(past)
  })

  it('keeps a point per hour on 7D after midnight', () => {
    const time = install({ now: Date.parse('2026-12-07T00:30:00Z') })
    try {
      const range = optionToRange('7d')
      expect(rangeToResolution(range)).toEqual('six hours')
      expect(rangeToResolution(followHourlyData(range, range[1]))).toEqual(
        'hour',
      )
    } finally {
      time.uninstall()
    }
  })

  it('keeps 24H selected', () => {
    const range = optionToRange('24h')
    const moved = followHourlyData(range, range[1] + HOUR)
    expect(rangeToOption(range, ['24h', '7d'])).toEqual('24h')
    expect(rangeToOption(moved, ['24h', '7d'])).toEqual('24h')
  })
})

function flowsChart(
  hours: number[],
  syncedUntil: number,
): PrivacyFlowsChartResponse {
  return { chart: hours.map((hour) => [hour, 1, 1, 1, 1]), syncedUntil }
}

function live(): LiveBn254Tracker {
  const protocol = {
    icon: '',
    href: '',
    keyholders: { value: 'Can take', sentiment: 'bad', description: '' },
    flows: 'notIndexed',
  } as const
  return {
    protocols: [
      { ...protocol, id: 'a', name: 'a', valueSecured: 90 },
      { ...protocol, id: 'b', name: 'b', valueSecured: undefined },
    ],
    totals: { valueSecured: 90, flows: undefined },
    tvsTimestamp: SYNCED,
    flowsUntil: SYNCED + HOUR,
    head: { number: 1, timestamp: HEAD },
    hourlyProtocolIds: [],
    recentFlows: [],
    recentFlowsFrom: 0,
    flowHours: Array.from({ length: 13 }, (_, i) => ({
      hour: RUNNING_HOUR - (12 - i) * HOUR,
      depositsCount: 2,
      withdrawalsCount: 3,
      depositsUsd: 20,
      withdrawalsUsd: 30,
    })),
  }
}
