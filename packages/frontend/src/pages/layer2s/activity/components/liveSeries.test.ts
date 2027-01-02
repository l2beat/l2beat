import { expect } from 'earl'
import { lastMinute, projectSeries } from './liveSeries'

describe('live activity ranking', () => {
  const row = {
    projectId: 'base',
    bucket: 29,
    count: 60,
    uops: 120,
    gas: 3000000,
  }
  it('uses the last six ten-second intervals including empty ones', () => {
    const points =
      projectSeries([row, { ...row, bucket: 23 }, { ...row, bucket: 24 }]).get(
        'base',
      ) ?? []
    expect(lastMinute(points, 'tps')).toEqual(2)
    expect(lastMinute(points, 'uops')).toEqual(4)
    expect(lastMinute(points, 'gas')).toEqual(100000)
  })
  it('excludes new and stale projects independently', () => {
    expect(
      projectSeries([
        row,
        { ...row, projectId: 'other', bucket: 10 },
        { ...row, projectId: 'other', bucket: 26 },
      ]).size,
    ).toEqual(0)
  })
})
