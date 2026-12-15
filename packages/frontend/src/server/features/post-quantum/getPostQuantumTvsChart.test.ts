import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  buildPostQuantumTvsChart,
  groupSmallSeries,
  POST_QUANTUM_TVS_OTHERS_ID,
  type PostQuantumTvsChartData,
} from './getPostQuantumTvsChart'

const DAY = UnixTime.DAY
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

function project(id: string, seriesId: string) {
  return {
    projectId: ProjectId(id),
    seriesId,
    sinceTimestamp: UnixTime(0),
  }
}
