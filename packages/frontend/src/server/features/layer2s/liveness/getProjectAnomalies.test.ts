import type { ProjectRiskView, TableReadyValue } from '@l2beat/config'
import type {
  AnomalyRecord,
  Database,
  IndexerConfigurationRecord,
  RealTimeAnomalyRecord,
} from '@l2beat/database'
import { createTrackedTxId } from '@l2beat/shared'
import { EthereumAddress, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { readProjectAnomalies } from './getProjectAnomalies'

const NOW = UnixTime.fromDate(new Date('2026-06-15T12:30:00Z'))
const HOUR_START = UnixTime.toStartOf(NOW, 'hour')
const LAST_FULL_HOUR = HOUR_START - UnixTime.HOUR
const PROJECT_ID = ProjectId('project')
const TRACKED_TX = {
  projectId: PROJECT_ID,
  type: 'liveness' as const,
  subtype: 'stateUpdates' as const,
  sinceTimestamp: UnixTime(0),
  params: {
    formula: 'transfer' as const,
    from: EthereumAddress.random(),
    to: EthereumAddress.random(),
  },
}
const AVERAGE = {
  projectId: PROJECT_ID,
  subtype: 'stateUpdates' as const,
  min: 1,
  avg: 600,
  max: 900,
}
const FAILURE = { value: 'Withdrawals frozen' }

// The database is mocked: which reads a page load costs is part of the contract.
describe(readProjectAnomalies.name, () => {
  let clock: ReturnType<typeof install>
  beforeEach(() => {
    clock = install({ now: UnixTime.toDate(NOW), toFake: ['Date'] })
  })
  afterEach(() => {
    clock.uninstall()
  })

  it('reads neither configurations nor averages without anomalies', async () => {
    const { db, getByIndexerId, getAggregatesByTimeRange } = mockDatabase({})

    expect(await readProjectAnomalies(db, makeProject())).toEqual([])

    expect(getByIndexerId).not.toHaveBeenCalled()
    expect(getAggregatesByTimeRange).not.toHaveBeenCalled()
  })

  it('reads nothing for archived projects and projects without tracked transactions', async () => {
    // Every read would throw: none of them is mocked.
    const db = mockObject<Database>()

    expect(
      await readProjectAnomalies(db, makeProject({ archivedAt: UnixTime(1) })),
    ).toEqual([])
    expect(
      await readProjectAnomalies(
        db,
        makeProject({ trackedTxsConfig: undefined }),
      ),
    ).toEqual([])
  })

  it('shows an approved ongoing anomaly when it is the only one', async () => {
    const start = NOW - 5 * UnixTime.HOUR
    const { db, getAggregatesByTimeRange } = mockDatabase({
      realTimeAnomalies: [realTimeAnomaly({ start })],
    })

    expect(await readProjectAnomalies(db, makeProject())).toEqual([
      {
        start,
        end: undefined,
        status: 'ongoing',
        durationInSeconds: 5 * UnixTime.HOUR,
        subtype: 'stateUpdates',
        avgInterval: 600,
        isApproved: true,
        failureMechanism: FAILURE,
      },
    ])
    // One all-time read, no 30 or 90 day ones.
    expect(getAggregatesByTimeRange).toHaveBeenOnlyCalledWith(
      [null, LAST_FULL_HOUR - 15 * UnixTime.MINUTE],
      PROJECT_ID,
    )
  })

  it('shows computed anomalies, ongoing first', async () => {
    const past = anomaly({ timestamp: NOW - 9 * UnixTime.DAY, duration: 7200 })
    const ongoing = anomaly({
      timestamp: LAST_FULL_HOUR - 7200,
      duration: 7200,
    })
    const { db } = mockDatabase({ anomalies: [past, ongoing] })

    const result = await readProjectAnomalies(db, makeProject())

    expect(result.map((a) => [a.start, a.end, a.status, a.isApproved])).toEqual(
      [
        [ongoing.timestamp, undefined, 'ongoing', false],
        [past.timestamp, past.timestamp + 7200, 'recovered', false],
      ],
    )
  })

  it('shows an event found both ways once, as approved', async () => {
    const start = LAST_FULL_HOUR - 7200
    const { db } = mockDatabase({
      anomalies: [anomaly({ timestamp: start, duration: 7200 })],
      realTimeAnomalies: [realTimeAnomaly({ start })],
    })

    const result = await readProjectAnomalies(db, makeProject())

    expect(result.map((a) => [a.start, a.isApproved])).toEqual([[start, true]])
  })

  it('takes the failure mechanism from the stacked risks when there are any', async () => {
    const { db } = mockDatabase({
      realTimeAnomalies: [realTimeAnomaly({ start: NOW - 3600 })],
    })
    const stacked = { value: 'Host chain failure' }
    const project = makeProject({
      scalingRisks: mockObject<AnomaliesProject['scalingRisks']>({
        self: makeRiskView(FAILURE),
        stacked: makeRiskView(stacked),
      }),
    })

    const [result] = await readProjectAnomalies(db, project)

    expect(result?.failureMechanism).toEqual(stacked)
  })

  it('hides anomalies of a project that never synced or has no averages', async () => {
    const realTimeAnomalies = [realTimeAnomaly({ start: NOW - 3600 })]
    const neverSynced = mockDatabase({ realTimeAnomalies, syncedUntil: null })
    const noAverages = mockDatabase({ realTimeAnomalies, averages: [] })

    expect(await readProjectAnomalies(neverSynced.db, makeProject())).toEqual(
      [],
    )
    expect(await readProjectAnomalies(noAverages.db, makeProject())).toEqual([])
  })

  it('throws instead of dropping an anomaly whose type has no average', async () => {
    const { db } = mockDatabase({
      realTimeAnomalies: [
        realTimeAnomaly({ start: NOW - 3600, subtype: 'batchSubmissions' }),
      ],
    })

    await expect(readProjectAnomalies(db, makeProject())).toBeRejectedWith(
      'Avg interval must exist',
    )
  })
})

type AnomaliesProject = Parameters<typeof readProjectAnomalies>[1]

function makeProject(overrides?: Partial<AnomaliesProject>): AnomaliesProject {
  return {
    id: PROJECT_ID,
    slug: 'project',
    name: 'Project',
    shortName: undefined,
    archivedAt: undefined,
    addedAt: UnixTime(0),
    trackedTxsConfig: [TRACKED_TX],
    scalingRisks: mockObject<AnomaliesProject['scalingRisks']>({
      self: makeRiskView(FAILURE),
      stacked: undefined,
    }),
    ...overrides,
  }
}

function makeRiskView(proposerFailure: TableReadyValue) {
  return mockObject<ProjectRiskView>({ proposerFailure })
}

function anomaly(record: Pick<AnomalyRecord, 'timestamp' | 'duration'>) {
  return {
    projectId: PROJECT_ID,
    subtype: 'stateUpdates' as const,
    ...record,
  }
}

function realTimeAnomaly(
  record: Partial<RealTimeAnomalyRecord> & { start: UnixTime },
): RealTimeAnomalyRecord {
  return {
    projectId: PROJECT_ID,
    subtype: 'stateUpdates',
    status: 'ongoing',
    isApproved: true,
    ...record,
  }
}

function mockDatabase(rows: {
  anomalies?: AnomalyRecord[]
  realTimeAnomalies?: RealTimeAnomalyRecord[]
  averages?: (typeof AVERAGE)[]
  syncedUntil?: UnixTime | null
}) {
  const configuration: IndexerConfigurationRecord = {
    id: createTrackedTxId(TRACKED_TX),
    indexerId: 'tracked_txs_indexer',
    currentHeight:
      rows.syncedUntil === undefined ? HOUR_START : rows.syncedUntil,
    minHeight: 0,
    maxHeight: null,
    properties: '',
  }
  const getByIndexerId = mockFn().resolvesTo([configuration])
  const getAggregatesByTimeRange = mockFn().resolvesTo(
    rows.averages ?? [AVERAGE],
  )
  const db = mockObject<Database>({
    anomalies: mockObject<Database['anomalies']>({
      getByProjectIdsFrom: mockFn().resolvesTo(rows.anomalies ?? []),
    }),
    realTimeAnomalies: mockObject<Database['realTimeAnomalies']>({
      getApprovedAnomaliesByProjectIds: mockFn().resolvesTo(
        rows.realTimeAnomalies ?? [],
      ),
    }),
    indexerConfiguration: mockObject<Database['indexerConfiguration']>({
      getByIndexerId,
    }),
    aggregatedLiveness: mockObject<Database['aggregatedLiveness']>({
      getAggregatesByTimeRange,
    }),
  })
  return { db, getByIndexerId, getAggregatesByTimeRange }
}
