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

  it('keeps past ranges fixed', () => {
    const data = flowsChart([SYNCED], SYNCED)
    expect(addLiveHours(data, live(), [SYNCED - DAY, SYNCED - 1])).toEqual(data)
  })

  it('sums counts and USD separately on each side of midnight', () => {
    const midnight = UnixTime.toStartOf(HEAD, 'day')
    const tracker = live()
    tracker.head.timestamp = midnight + HOUR + 600
    tracker.flowHours = Array.from({ length: 26 }, (_, i) => ({
      hour: midnight - DAY + i * HOUR,
      depositsCount: 2,
      withdrawalsCount: 3,
      depositsUsd: 20,
      withdrawalsUsd: 30,
    }))
    for (const days of [30, 365, null]) {
      const step = days === 30 ? 6 * HOUR : DAY
      const last = midnight - 2 * step
      const result = addLiveHours(flowsChart([last], last), tracker, [
        days === null ? null : midnight - days * DAY,
        midnight,
      ])
      expect(result?.chart).toEqual([
        [last, 1, 1, 1, 1],
        days === 30
          ? [midnight - step, 12, 18, 120, 180]
          : [midnight - step, 48, 72, 480, 720],
        [midnight, 4, 6, 40, 60],
      ])
      expect(result?.countedTo).toEqual(tracker.head.timestamp)
    }
  })

  it('leaves no period shaded when a protocol lacks live flows', () => {
    const tracker = live()
    tracker.flowsUntil = SYNCED
    tracker.hourlyProtocolIds = ['a']
    tracker.protocols = tracker.protocols.map((p) => ({
      ...p,
      flows: {
        depositsCount: 1,
        withdrawalsCount: 0,
        depositsUsd: 1,
        withdrawalsUsd: 0,
      },
    }))
    const last = UnixTime.toStartOf(SYNCED, 'six hours') - 6 * HOUR
    const result = addLiveHours(flowsChart([last], last), tracker, [
      SYNCED - 30 * DAY,
      SYNCED,
    ])
    expect(result?.syncedUntil).toEqual(result?.chart.at(-1)?.[0])
    expect(result?.countedTo).toEqual(HEAD)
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

  it('extends six-hour and daily samples to the latest block', () => {
    for (const days of [30, 365, null]) {
      const last = SYNCED - (days === 30 ? 5 : 23) * HOUR
      const result = addLiveValue(
        { chart: [[last, { a: 100 }]], syncedUntil: last },
        live(),
        [days === null ? null : SYNCED - days * DAY, SYNCED],
      )
      expect(result?.chart.at(-1)).toEqual([HEAD, { a: 90, b: null }])
    }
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
    keyholders: { value: 'Safety at risk', sentiment: 'bad', description: '' },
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
