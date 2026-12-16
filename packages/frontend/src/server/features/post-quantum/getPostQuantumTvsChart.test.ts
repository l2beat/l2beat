import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  buildPostQuantumTvsChart,
  groupSmallSeries,
  POST_QUANTUM_TVS_OTHERS_ID,
  type PostQuantumTvsChartData,
} from './getPostQuantumTvsChart'

const DAY = UnixTime.DAY
const HOUR = UnixTime.HOUR
const T0 = UnixTime(1_790_000_000 - (1_790_000_000 % DAY))
// Long enough for daily points, ending at the last record.
const range = (days: number): [UnixTime, UnixTime] => [
  UnixTime(T0 - 300 * DAY),
  UnixTime(T0 + days * DAY),
]
const NOW = UnixTime(T0 + 10 * DAY)

describe(buildPostQuantumTvsChart.name, () => {
  it('adds up projects into their series, largest series first', () => {
    const data = buildPostQuantumTvsChart(
      [
        record('l2a', T0, 10),
        record('l2b', T0, 5),
        record('priv', T0, 30),
        record('l2a', T0 + DAY, 11),
        record('l2b', T0 + DAY, 6),
        record('priv', T0 + DAY, 31),
      ],
      [
        project('l2a', 'layer2s'),
        project('l2b', 'layer2s'),
        project('priv', 'privacy'),
      ],
      [
        { id: 'layer2s', name: 'Layer 2' },
        { id: 'privacy', name: 'Privacy' },
      ],
      range(1),
      NOW,
    )

    expect(data.series.map((s) => s.id)).toEqual(['privacy', 'layer2s'])
    expect(data.chart).toEqual([
      [T0, { layer2s: 15, privacy: 30 }],
      [T0 + DAY, { layer2s: 17, privacy: 31 }],
    ])
    expect(data.syncedUntil).toEqual(T0 + DAY)
  })

  it('leaves a point out while a project it expects has no value', () => {
    const data = buildPostQuantumTvsChart(
      [
        record('a', T0, 10),
        record('b', T0, 5),
        record('a', T0 + DAY, 11),
        record('b', T0 + 2 * DAY, 7),
        record('a', T0 + 2 * DAY, 12),
      ],
      [project('a', 'layer2s'), project('b', 'defi')],
      [
        { id: 'layer2s', name: 'Layer 2' },
        { id: 'defi', name: 'DeFi' },
      ],
      range(2),
      NOW,
    )

    expect(data.chart).toEqual([
      [T0, { layer2s: 10, defi: 5 }],
      [T0 + DAY, null],
      [T0 + 2 * DAY, { layer2s: 12, defi: 7 }],
    ])
  })
})

describe(`${buildPostQuantumTvsChart.name} over time`, () => {
  const SERIES = [{ id: 'all', name: 'All' }]
  const build = (
    records: ReturnType<typeof record>[],
    projects: ReturnType<typeof project>[],
    days: number,
  ) => buildPostQuantumTvsChart(records, projects, SERIES, range(days), NOW)

  it('stops at the last point every project has, while one of them lags', () => {
    const data = build(
      [
        record('a', T0, 10),
        record('b', T0, 5),
        record('a', T0 + DAY, 11),
        record('b', T0 + DAY, 6),
        record('a', T0 + 2 * DAY, 12),
      ],
      [project('a', 'all'), project('b', 'all')],
      2,
    )

    expect(data.syncedUntil).toEqual(T0 + DAY)
    expect(data.chart).toEqual([
      [T0, { all: 15 }],
      [T0 + DAY, { all: 17 }],
      [T0 + 2 * DAY, null],
    ])
  })

  it('counts a project from its first value on', () => {
    const data = build(
      [
        record('a', T0, 10),
        record('a', T0 + DAY, 11),
        record('b', T0 + DAY, 6),
      ],
      [project('a', 'all'), project('b', 'all')],
      1,
    )

    expect(data.chart).toEqual([
      [T0, { all: 10 }],
      [T0 + DAY, { all: 17 }],
    ])
  })

  it('keeps the latest snapshot every project has when it is off the grid', () => {
    const data = build(
      [
        record('a', T0, 10),
        record('b', T0, 5),
        record('a', T0 + 6 * HOUR, 11),
        record('b', T0 + 6 * HOUR, 6),
        record('a', T0 + 12 * HOUR, 12),
      ],
      [project('a', 'all'), project('b', 'all')],
      1,
    )

    expect(data.syncedUntil).toEqual(T0 + 6 * HOUR)
    expect(data.chart).toEqual([
      [T0, { all: 15 }],
      [T0 + 6 * HOUR, { all: 17 }],
      [T0 + DAY, null],
    ])
  })

  it('stops counting a project when it migrated', () => {
    const data = build(
      [
        record('a', T0, 10),
        record('m', T0, 5),
        record('a', T0 + DAY, 11),
        record('m', T0 + DAY, 6),
        record('a', T0 + 2 * DAY, 12),
      ],
      [project('a', 'all'), project('m', 'all', T0 + DAY)],
      2,
    )

    expect(data.syncedUntil).toEqual(T0 + 2 * DAY)
    expect(data.chart).toEqual([
      [T0, { all: 15 }],
      [T0 + DAY, { all: 17 }],
      [T0 + 2 * DAY, { all: 12 }],
    ])
  })

  it('leaves a point out while a migrated project lacks its value before it migrated', () => {
    const data = build(
      [
        record('a', T0, 10),
        record('m', T0, 5),
        record('a', T0 + DAY, 11),
        record('a', T0 + 2 * DAY, 12),
      ],
      [project('a', 'all'), project('m', 'all', T0 + DAY)],
      2,
    )

    expect(data.chart).toEqual([
      [T0, { all: 15 }],
      [T0 + DAY, null],
      [T0 + 2 * DAY, { all: 12 }],
    ])
  })

  it('leaves out the points before a project migrated when it has no value in the range', () => {
    const data = build(
      [
        record('a', T0, 10),
        record('a', T0 + DAY, 11),
        record('a', T0 + 2 * DAY, 12),
      ],
      [project('a', 'all'), project('m', 'all', T0 + DAY)],
      2,
    )

    expect(data.syncedUntil).toEqual(T0 + 2 * DAY)
    expect(data.chart).toEqual([
      [T0, null],
      [T0 + DAY, null],
      [T0 + 2 * DAY, { all: 12 }],
    ])
  })

  it('shows zero once every project has migrated', () => {
    const data = build(
      [record('m', T0, 5), record('m', T0 + DAY, 6)],
      [project('m', 'all', T0 + DAY)],
      3,
    )

    expect(data.syncedUntil).toEqual(T0 + 3 * DAY)
    expect(data.chart).toEqual([
      [T0, { all: 5 }],
      [T0 + DAY, { all: 6 }],
      [T0 + 2 * DAY, { all: 0 }],
      [T0 + 3 * DAY, { all: 0 }],
    ])
  })

  it('shows zero when every project migrated before the range and none has a value in it', () => {
    const data = build([], [project('m', 'all', T0 - 400 * DAY)], 1)

    expect(data.syncedUntil).toEqual(T0 + DAY)
    expect(data.chart.at(0)).toEqual([T0 - 300 * DAY, { all: 0 }])
    expect(data.chart.at(-1)).toEqual([T0 + DAY, { all: 0 }])
    expect(data.chart.every(([, values]) => values?.all === 0)).toEqual(true)
  })

  it('leaves out the points before the last migration when no project has a value', () => {
    const data = build([], [project('m', 'all', T0)], 2)

    expect(data.chart.slice(-3)).toEqual([
      [T0, null],
      [T0 + DAY, { all: 0 }],
      [T0 + 2 * DAY, { all: 0 }],
    ])
  })

  it('ignores a project that migrated before the chart starts', () => {
    const data = build(
      [record('a', T0, 10), record('a', T0 + DAY, 11)],
      [project('a', 'all'), project('m', 'all', T0 - DAY)],
      1,
    )

    expect(data.chart).toEqual([
      [T0, { all: 10 }],
      [T0 + DAY, { all: 11 }],
    ])
  })

  it('is empty while a project still counted has no value at all', () => {
    const EMPTY = { series: [], chart: [], syncedUntil: undefined }
    expect(
      build(
        [record('a', T0, 10), record('a', T0 + DAY, 11)],
        [project('a', 'all'), project('b', 'all')],
        1,
      ),
    ).toEqual(EMPTY)
    expect(build([], [project('a', 'all')], 1)).toEqual(EMPTY)
  })
})

describe(groupSmallSeries.name, () => {
  const data: PostQuantumTvsChartData = {
    series: [
      { id: 'a', name: 'A' },
      { id: 'b', name: 'B' },
      { id: 'c', name: 'C' },
      { id: 'd', name: 'D' },
    ],
    chart: [
      [T0, { a: 40, b: 30, c: 20, d: 10 }],
      [T0 + DAY, null],
    ],
    syncedUntil: T0,
  }

  it('adds up the smaller series into one', () => {
    expect(groupSmallSeries(data, 2)).toEqual({
      series: [
        { id: 'a', name: 'A' },
        { id: 'b', name: 'B' },
        { id: POST_QUANTUM_TVS_OTHERS_ID, name: '2 others' },
      ],
      chart: [
        [T0, { a: 40, b: 30, [POST_QUANTUM_TVS_OTHERS_ID]: 30 }],
        [T0 + DAY, null],
      ],
      syncedUntil: T0,
    })
  })

  it('never groups a single series', () => {
    expect(groupSmallSeries(data, 3)).toEqual(data)
  })
})

function record(projectId: string, timestamp: number, value: number) {
  return { projectId, timestamp, value }
}

function project(id: string, seriesId: string, migratedAt?: number) {
  return {
    projectId: ProjectId(id),
    seriesId,
    sinceTimestamp: UnixTime(0),
    ...(migratedAt !== undefined && { untilTimestamp: UnixTime(migratedAt) }),
  }
}
