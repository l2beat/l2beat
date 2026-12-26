import type { PrivacyFlowPeriodRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getDb } from '~/server/database'
import { ps } from '~/server/projects'
import {
  getEmptyChartFrom,
  getPrivacyFlowsChart,
  getPrivacyFlowsChartWindow,
} from './getPrivacyFlowsChart'

// rangeToResolution reads the real clock, so the ranges are anchored to today.
const DAY = UnixTime.toStartOf(UnixTime.now(), 'day')
const NOW = DAY + 10 * UnixTime.HOUR + 10 * UnixTime.MINUTE

describe(getPrivacyFlowsChart.name, () => {
  const db = getDb()
  const START = DAY - 4 * UnixTime.DAY
  const range: [UnixTime, UnixTime] = [
    DAY - 400 * UnixTime.DAY,
    DAY - UnixTime.DAY,
  ]
  const originals = {
    getProjects: ps.getProjects,
    getByFeatureAndIds: db.syncMetadata.getByFeatureAndIds,
    getSummed: db.privacyFlowEvent.getSummedByProjectIds,
    getFirstTimestamp: db.privacyFlowEvent.getFirstTimestampByProjectIds,
  }

  function setup(options: {
    synced: boolean
    rows: PrivacyFlowPeriodRecord[]
  }) {
    const requestedBuckets: (string[] | undefined)[] = []
    ps.getProjects = (async () => [
      {
        privacyInfo: {
          tokens: [
            {
              buckets: ['one', 'two'].map((id) => ({
                id,
                sinceTimestamp: START,
              })),
            },
          ],
        },
      },
    ]) as never
    db.syncMetadata.getByFeatureAndIds = async (feature, ids) =>
      options.synced
        ? ids.map((id) => ({
            feature,
            id,
            target: DAY,
            syncedUntil: DAY,
            blockTarget: null,
            blockSyncedUntil: null,
          }))
        : []
    db.privacyFlowEvent.getSummedByProjectIds = async (...args) => {
      requestedBuckets.push(args[4])
      return options.rows
    }
    db.privacyFlowEvent.getFirstTimestampByProjectIds = async () =>
      options.rows.length > 0 ? START : undefined
    return requestedBuckets
  }

  afterEach(() => {
    ps.getProjects = originals.getProjects
    db.syncMetadata.getByFeatureAndIds = originals.getByFeatureAndIds
    db.privacyFlowEvent.getSummedByProjectIds = originals.getSummed
    db.privacyFlowEvent.getFirstTimestampByProjectIds =
      originals.getFirstTimestamp
  })

  it('puts each period on the axis and fills the ones without flows', async () => {
    const requestedBuckets = setup({
      synced: true,
      rows: [
        // Newest first: the repository promises no order.
        flows(START + 2 * UnixTime.DAY, 3, 4, 30, 40),
        flows(START, 1, 2, 10, 20),
      ],
    })

    const result = await getPrivacyFlowsChart({ projectIds: ['p'], range })

    expect(result.chart).toEqual([
      [START, 1, 2, 10, 20],
      [START + UnixTime.DAY, 0, 0, 0, 0],
      [START + 2 * UnixTime.DAY, 3, 4, 30, 40],
      [START + 3 * UnixTime.DAY, 0, 0, 0, 0],
    ])
    expect(requestedBuckets).toEqual([undefined])
  })

  it('reads only the selected buckets', async () => {
    const requestedBuckets = setup({ synced: true, rows: [] })

    await getPrivacyFlowsChart({ projectIds: ['p'], range, bucketIds: ['two'] })

    expect(requestedBuckets).toEqual([['two']])
  })

  it('charts a synced pool without flows as zeros', async () => {
    setup({ synced: true, rows: [] })

    const result = await getPrivacyFlowsChart({
      projectIds: ['p'],
      range,
      bucketIds: ['one'],
    })

    expect(result.chart).toEqual(
      [0, 1, 2, 3].map((day) => [START + day * UnixTime.DAY, 0, 0, 0, 0]),
    )
  })

  it('gives no chart when there are no flows and nothing is synced', async () => {
    setup({ synced: false, rows: [] })

    const result = await getPrivacyFlowsChart({
      projectIds: ['p'],
      range,
      bucketIds: ['one'],
    })

    expect(result).toEqual({ chart: [], syncedUntil: undefined })
  })
})

function flows(
  timestamp: UnixTime,
  depositCount: number,
  withdrawalCount: number,
  depositValueUsd: number,
  withdrawalValueUsd: number,
): PrivacyFlowPeriodRecord {
  return {
    timestamp,
    depositCount,
    withdrawalCount,
    depositValueUsd,
    withdrawalValueUsd,
  }
}

describe(getEmptyChartFrom.name, () => {
  it('starts at the range start for all buckets', () => {
    expect(
      getEmptyChartFrom(UnixTime(10 * UnixTime.DAY), undefined, 'day'),
    ).toEqual(10 * UnixTime.DAY)
  })

  it('starts on the day the selected buckets started', () => {
    expect(
      getEmptyChartFrom(
        UnixTime(10 * UnixTime.DAY),
        20 * UnixTime.DAY + 3600,
        'day',
      ),
    ).toEqual(20 * UnixTime.DAY)
  })

  it('starts the whole history of selected buckets when they started', () => {
    expect(getEmptyChartFrom(null, 20 * UnixTime.DAY + 3600, 'day')).toEqual(
      20 * UnixTime.DAY,
    )
    expect(getEmptyChartFrom(null, undefined, 'day')).toEqual(null)
  })

  it('keeps a range start after the buckets started', () => {
    expect(
      getEmptyChartFrom(UnixTime(30 * UnixTime.DAY), 20 * UnixTime.DAY, 'day'),
    ).toEqual(30 * UnixTime.DAY)
  })
})

describe(getPrivacyFlowsChartWindow.name, () => {
  it('charts complete hours up to the furthest indexed height', () => {
    const result = getPrivacyFlowsChartWindow(
      [DAY - 7 * UnixTime.DAY, DAY + 8 * UnixTime.HOUR],
      { reached: DAY + 9 * UnixTime.HOUR, slowest: DAY + 9 * UnixTime.HOUR },
      NOW,
    )

    expect(result).toEqual({
      resolution: 'hour',
      from: DAY - 7 * UnixTime.DAY,
      to: DAY + 9 * UnixTime.HOUR,
      syncedUntil: DAY + 8 * UnixTime.HOUR,
    })
  })

  it('marks the last period the slowest configuration completed', () => {
    const result = getPrivacyFlowsChartWindow(
      [DAY - 30 * UnixTime.DAY, NOW],
      { reached: DAY + 9 * UnixTime.HOUR, slowest: DAY + 7 * UnixTime.HOUR },
      NOW,
    )

    expect(result).toEqual({
      resolution: 'six hours',
      from: DAY - 30 * UnixTime.DAY,
      to: DAY + 6 * UnixTime.HOUR,
      syncedUntil: DAY,
    })
  })

  it('shows complete days only on long ranges', () => {
    const result = getPrivacyFlowsChartWindow(
      [null, NOW],
      { reached: DAY + 9 * UnixTime.HOUR, slowest: DAY + 9 * UnixTime.HOUR },
      NOW,
    )

    expect(result).toEqual({
      resolution: 'day',
      from: null,
      to: DAY,
      syncedUntil: DAY - UnixTime.DAY,
    })
  })

  it('keeps the end of a range that stops before the indexed height', () => {
    const end = DAY - 2 * UnixTime.DAY
    const result = getPrivacyFlowsChartWindow(
      [DAY - 7 * UnixTime.DAY, end + 23 * UnixTime.HOUR + 59 * UnixTime.MINUTE],
      { reached: DAY + 9 * UnixTime.HOUR, slowest: DAY + 9 * UnixTime.HOUR },
      NOW,
    )

    expect(result.to).toEqual(end + UnixTime.DAY)
  })

  it('falls back to the current time without indexer heights', () => {
    const result = getPrivacyFlowsChartWindow(
      [DAY - 7 * UnixTime.DAY, NOW],
      undefined,
      NOW,
    )

    expect(result).toEqual({
      resolution: 'hour',
      from: DAY - 7 * UnixTime.DAY,
      to: DAY + 10 * UnixTime.HOUR,
      syncedUntil: undefined,
    })
  })
})
