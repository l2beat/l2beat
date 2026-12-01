import { expect } from 'earl'
import { getCostOfExitBand, getHeatmapRows } from './costOfExitHeatmap'

describe(getCostOfExitBand.name, () => {
  it('puts a bound in the band above it', () => {
    expect(getCostOfExitBand(0.99).label).toEqual('Under 1 day')
    expect(getCostOfExitBand(1).label).toEqual('1–7 days')
    expect(getCostOfExitBand(90).label).toEqual('Over 3 months')
    expect(getCostOfExitBand(null).label).toEqual('No priced exit')
  })
})

describe(getHeatmapRows.name, () => {
  const day = (
    projects: Record<string, number | null>,
    estimated: string[] = [],
  ) => ({ timestamp: 0, projects, estimated })

  it('joins days in one band and ranks rows by median, empty rows last', () => {
    const rows = getHeatmapRows(
      [
        day({ a: 40, b: 0.5, c: null }, ['a']),
        day({ a: 50, b: 0.2, c: null }),
        day({ a: 2, b: null }),
      ],
      ['c', 'a', 'b'],
    )

    expect(rows.map((row) => [row.key, row.median])).toEqual([
      ['b', 0.35],
      ['a', 40],
      ['c', null],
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
})
