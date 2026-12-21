import { expect } from 'earl'
import { L2ProjectDaThroughputChartParams } from './getL2ProjectDaThroughtputChart'

describe('L2ProjectDaThroughputChartParams', () => {
  const projectId = 'example'
  const date = Date.UTC(2025, 0, 1)
  const to = date / 1000

  it('accepts chart ranges in seconds with an optional start', () => {
    expect(
      L2ProjectDaThroughputChartParams.safeParse({
        projectId,
        range: [null, to],
      }).success,
    ).toEqual(true)
    expect(
      L2ProjectDaThroughputChartParams.safeParse({
        projectId,
        range: [to - 1, to],
      }).success,
    ).toEqual(true)
  })

  it('rejects a range ending in milliseconds', () => {
    expect(
      L2ProjectDaThroughputChartParams.safeParse({
        projectId,
        range: [null, date],
      }).success,
    ).toEqual(false)
  })

  it('rejects a range starting in milliseconds', () => {
    expect(
      L2ProjectDaThroughputChartParams.safeParse({
        projectId,
        range: [date, to],
      }).success,
    ).toEqual(false)
  })
})
