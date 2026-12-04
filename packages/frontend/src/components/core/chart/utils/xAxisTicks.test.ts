import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { fitXTicks, getTickCondition, getTimeTicks } from './xAxisTicks'

describe(getTickCondition.name, () => {
  // Labels are UTC, so ticks must land on UTC dates. West of UTC, a UTC
  // midnight is still the previous local day, so local-time getters pick
  // the wrong days.
  const originalTz = process.env.TZ
  before(() => {
    process.env.TZ = 'America/New_York'
  })
  after(() => {
    if (originalTz === undefined) Reflect.deleteProperty(process.env, 'TZ')
    else process.env.TZ = originalTz
  })

  const cases = [
    {
      range: '30 days',
      from: '2026-06-15',
      to: '2026-07-14',
      ticks: [
        '2026-06-15',
        '2026-06-22',
        '2026-06-29',
        '2026-07-06',
        '2026-07-13',
      ],
    },
    {
      range: '180 days',
      from: '2026-01-01',
      to: '2026-06-29',
      ticks: [
        '2026-01-01',
        '2026-02-01',
        '2026-03-01',
        '2026-04-01',
        '2026-05-01',
        '2026-06-01',
      ],
    },
    {
      range: '1 year',
      from: '2025-07-01',
      to: '2026-06-30',
      ticks: [
        '2025-07-01',
        '2025-09-01',
        '2025-11-01',
        '2026-01-01',
        '2026-03-01',
        '2026-05-01',
      ],
    },
  ]

  for (const { range, from, to, ticks } of cases) {
    it(`places ${range} ticks on UTC dates`, () => {
      const timestamps = dailyPoints(from, to)
      const rangeInDays = timestamps.length - 1

      const result = timestamps
        .filter(getTickCondition(rangeInDays))
        .map(toIsoDate)

      expect(result).toEqual(ticks)
    })
  }
})

describe(getTimeTicks.name, () => {
  it('labels a month of daily rows by day', () => {
    const timestamps = dailyPoints('2026-06-15', '2026-07-14')

    const { values, format } = getTimeTicks(timestamps)

    expect(values.map(toIsoDate)).toEqual([
      '2026-06-15',
      '2026-06-22',
      '2026-06-29',
      '2026-07-06',
      '2026-07-13',
    ])
    expect(format(values[1] ?? 0)).toEqual('22 Jun')
  })

  it('labels a day of hourly rows every 4 hours', () => {
    const start = UnixTime.fromDate(new Date('2026-10-28T13:00:00Z'))
    const hours = Array.from(
      { length: 25 },
      (_, i) => start + i * UnixTime.HOUR,
    )

    const { values } = getTimeTicks(hours)

    expect(values.map((t) => new Date(t * 1000).toISOString())).toEqual([
      '2026-10-28T16:00:00.000Z',
      '2026-10-28T20:00:00.000Z',
      '2026-10-29T00:00:00.000Z',
      '2026-10-29T04:00:00.000Z',
      '2026-10-29T08:00:00.000Z',
      '2026-10-29T12:00:00.000Z',
    ])
  })

  it('has no ticks without rows', () => {
    expect(getTimeTicks([]).values).toEqual([])
  })
})

describe(fitXTicks.name, () => {
  it('keeps every tick when none would fit, so the axis is never blank', () => {
    const values = fitXTicks([0, 100], () => 'abcd', [0, 100], 400, 12)

    expect(values).toEqual([0, 100])
  })

  it('leaves out ticks whose labels would cross either plot edge', () => {
    const values = fitXTicks(
      [5, 20, 50, 80, 95],
      () => 'abcd',
      [0, 100],
      100,
      10,
    )

    expect(values).toEqual([20, 50, 80])
  })

  it('labels the latest month when its label fits the plot', () => {
    const timestamps = dailyPoints('2025-11-12', '2026-11-11')
    const { values, format } = getTimeTicks(timestamps)
    const domain = [timestamps[0] ?? 0, timestamps.at(-1) ?? 0] as const

    const narrow = fitXTicks(values, format, domain, 343, 12)
    const wide = fitXTicks(values, format, domain, 1500, 12)

    // 1 Nov is 10 days before the end: 9 px from the edge of a 343 px plot.
    expect(narrow.map(toIsoDate).at(-1)).toEqual('2026-09-01')
    expect(wide.map(toIsoDate).at(-1)).toEqual('2026-11-01')
  })

  it('with a minimum gap, keeps every nth tick so labels stay apart', () => {
    const ticksAt = (plotWidth: number) =>
      fitXTicks(
        [10, 20, 30, 40, 50, 60],
        () => 'abcd',
        [0, 70],
        plotWidth,
        10,
        {
          minGap: 8,
        },
      )

    // Labels about 22 px wide: 40 px apart all fit, 20 px apart every other.
    expect(ticksAt(280)).toEqual([10, 20, 30, 40, 50, 60])
    expect(ticksAt(140)).toEqual([10, 30, 50])
  })

  it('with a minimum gap, keeps a lone tick', () => {
    expect(
      fitXTicks([50], () => 'abcd', [0, 100], 100, 10, { minGap: 8 }),
    ).toEqual([50])
  })
})

function dailyPoints(from: string, to: string) {
  const points: number[] = []
  const end = UnixTime.fromDate(new Date(to))
  for (
    let timestamp = UnixTime.fromDate(new Date(from));
    timestamp <= end;
    timestamp += UnixTime.DAY
  ) {
    points.push(timestamp)
  }
  return points
}

function toIsoDate(timestamp: number) {
  return new Date(Number(timestamp) * 1000).toISOString().slice(0, 10)
}
