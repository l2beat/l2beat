import { expect } from 'earl'
import { getCostOfExitBand, getHeatmap } from './costOfExitHeatmap'

describe(getCostOfExitBand.name, () => {
  it('puts a bound in the band above it', () => {
    expect(getCostOfExitBand(0.99).label).toEqual('Under 1 day')
    expect(getCostOfExitBand(1).label).toEqual('1–7 days')
    expect(getCostOfExitBand(90).label).toEqual('Over 3 months')
    expect(getCostOfExitBand(null).label).toEqual('No priced exit')
  })
})

describe(getHeatmap.name, () => {
  const day = (
    timestamp: number,
    projects: Record<string, number | null>,
    estimated: string[] = [],
  ) => ({ timestamp, projects, estimated })
  const series = (key: string, untracked = false) => ({
    key,
    label: key.toUpperCase(),
    untracked,
  })

  it('joins days in one band and ranks rows by median, empty rows last', () => {
    const { days, rows } = getHeatmap(
      [
        day(1, { a: 40, b: 0.5, c: null, d: 3 }, ['a', 'd']),
        day(2, { a: 50, b: 0.2, c: null, d: 3 }),
        day(3, { a: 2, b: null, d: 3 }),
      ],
      [series('d', true), series('c'), series('a'), series('b')],
    )

    expect(days).toEqual([1, 2, 3])
    expect(rows.map((row) => [row.label, row.median])).toEqual([
      ['B', 0.35],
      ['A', 40],
      ['C', null],
      ['D', null],
    ])
    expect(
      rows[1]?.segments.map((s) => [s.start, s.length, s.band.label]),
    ).toEqual([
      [0, 2, '1–3 months'],
      [2, 1, '1–7 days'],
    ])
    expect([...(rows[1]?.estimated ?? [])]).toEqual([0])
    expect(rows[2]?.segments.map((s) => [s.length, s.band.label])).toEqual([
      [3, 'No priced exit'],
    ])
  })

  it('ignores any value for a protocol whose exit is not tracked', () => {
    const { rows } = getHeatmap(
      [day(1, { a: 3 }, ['a']), day(2, { a: 3 })],
      [series('a', true)],
    )

    expect(rows[0]?.values).toEqual([null, null])
    expect(rows[0]?.estimated.size).toEqual(0)
    expect(rows[0]?.segments.map((s) => [s.length, s.band.label])).toEqual([
      [2, 'Exit not tracked'],
    ])
  })
})
