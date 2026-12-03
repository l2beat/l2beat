import type { DataAvailabilityRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  getDaThroughputTable,
  getLatestTimestampByDaLayer,
} from './getDaThroughputTable'

describe(getDaThroughputTable.name, () => {
  it('returns an empty table for a poster ID passed as a DA layer', async () => {
    const table = await getDaThroughputTable(['arbitrum'])

    expect(table).toEqual({ data: {}, l2OnlyData: {} })
  })
})

describe(getLatestTimestampByDaLayer.name, () => {
  it('gets the latest timestamp from the selected data set', () => {
    const records = [
      record('avail', UnixTime(100)),
      record('celestia', UnixTime(300)),
      record('avail', UnixTime(200)),
    ]

    expect(getLatestTimestampByDaLayer(records, 'avail')).toEqual(UnixTime(200))
  })
})

function record(daLayer: string, timestamp: UnixTime): DataAvailabilityRecord {
  return {
    configurationId: 'configuration-id',
    projectId: 'project',
    timestamp,
    totalSize: 1n,
    daLayer,
  }
}
