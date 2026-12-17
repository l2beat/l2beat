import { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  EthereumStakingCompaniesDailyRecord,
  EthereumStakingCompaniesHistoryRecord,
  EthereumStakingDailyRecord,
} from '@l2beat/database'
import { slotProgressAt, slotStart, UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { mockDatabase } from '../../../test/database'
import type { IndexerService } from '../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../tools/uif/ids'
import type {
  StakalyticsClient,
  StakalyticsManifest,
} from './StakalyticsClient'
import { StakingCompaniesIndexer } from './StakingCompaniesIndexer'

const { DAY, HOUR } = UnixTime
const ETH = 10n ** 18n
const FIRST_DAY = UnixTime.fromDate(new Date('2024-01-01T00:00:00Z'))
const day = (n: number) => UnixTime(FIRST_DAY + n * DAY)

describe(StakingCompaniesIndexer.name, () => {
  let clock: InstalledClock

  beforeEach(() => {
    _TEST_ONLY_resetUniqueIds()
    clock = install({ now: (day(10) + 6 * HOUR) * 1000, toFake: ['Date'] })
  })

  afterEach(() => {
    clock.uninstall()
  })

  it('stores the latest release on the day it runs to', async () => {
    const { indexer, companiesDaily, stakalytics } = createIndexer({
      release: release(9),
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesDaily.upsert).toHaveBeenOnlyCalledWith({
      timestamp: day(9),
      epoch: epochOf(9),
      epochTimestamp: epochTimeOf(9),
      totalEth: 1000,
      attributedEth: 600,
      companies: [
        {
          id: 'bitmine',
          name: 'BitMine',
          kind: 'treasury_company',
          eth: 400,
          validators: 2,
          inferredEth: 0,
          inferredValidators: 0,
        },
        {
          id: 'coinbase',
          name: 'Coinbase',
          kind: 'exchange',
          eth: 200,
          validators: 1,
          inferredEth: 200,
          inferredValidators: 1,
        },
      ],
    })
    expect(stakalytics.readLines).toHaveBeenCalledTimes(3)
  })

  it('swaps the history for that of the release, once its snapshot is stored', async () => {
    const { indexer, companiesHistory } = createIndexer({
      release: release(9),
      storedHistory: frame(8),
    })

    await indexer.update(day(1), day(10))

    expect(companiesHistory.replaceAll).toHaveBeenOnlyCalledWith([
      {
        timestamp: epochTimeOf(-5),
        epoch: epochOf(-5),
        totalEth: 1000,
        companies: { bitmine: 200 },
      },
      {
        timestamp: epochTimeOf(2),
        epoch: epochOf(2),
        totalEth: 1000,
        companies: { bitmine: 300, coinbase: 100 },
      },
      {
        timestamp: epochTimeOf(9),
        epoch: epochOf(9),
        totalEth: 1000,
        companies: { bitmine: 400, coinbase: 400 },
      },
    ])
  })

  it('does nothing when the release is the one stored', async () => {
    const { indexer, companiesDaily, companiesHistory, stakalytics } =
      createIndexer({
        release: release(9),
        stored: stored(9),
        storedHistory: frame(9),
      })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(stakalytics.readLines).not.toHaveBeenCalled()
    expect(stakalytics.readFile).not.toHaveBeenCalled()
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('stores the history of a release whose snapshot is already stored', async () => {
    const { indexer, companiesDaily, companiesHistory } = createIndexer({
      release: release(9),
      stored: stored(9),
      storedHistory: frame(8),
    })

    await indexer.update(day(1), day(10))

    expect(companiesDaily.upsert).not.toHaveBeenCalled()
    expect(companiesHistory.replaceAll).toHaveBeenCalledTimes(1)
  })

  it('keeps the last history when the release is older than the stored snapshot', async () => {
    const { indexer, companiesDaily, companiesHistory } = createIndexer({
      release: release(9),
      stored: stored(10),
    })

    await indexer.update(day(1), day(11))

    expect(companiesDaily.upsert).not.toHaveBeenCalled()
    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('keeps the last history when its latest frame is not the snapshot', async () => {
    const { indexer, companiesHistory } = createIndexer({
      release: release(9),
      // Coinbase with 1 ETH less than the history's latest frame.
      stored: {
        ...stored(9),
        companies: stored(9).companies.map((company) =>
          company.id === 'coinbase' ? { ...company, eth: 199 } : company,
        ),
      },
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('keeps the last history when the release starts after our first day', async () => {
    const { indexer, companiesHistory } = createIndexer({
      release: release(9),
      // A day before the first frame of the release.
      firstDay: day(-6),
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('keeps the last history when a frame is over 2% from the beacon chain', async () => {
    const { indexer, companiesDaily, companiesHistory } = createIndexer({
      release: release(9),
      staking: [staking(2, 1021n), staking(9, 1000n)],
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesDaily.upsert).toHaveBeenCalledTimes(1)
    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('accepts frames within 2% of the beacon chain, and those of days without a read', async () => {
    const { indexer, companiesHistory } = createIndexer({
      release: release(9),
      staking: [staking(2, 1019n), staking(9, 1000n)],
    })

    await indexer.update(day(1), day(10))

    expect(companiesHistory.replaceAll).toHaveBeenCalledTimes(1)
  })

  it('throws, to retry, when the history fails to download or its hash check', async () => {
    const { indexer, companiesHistory } = createIndexer({
      release: release(9),
      stored: stored(9),
      fileError: new Error('Stakalytics file does not match its manifest hash'),
    })

    await expect(indexer.update(day(1), day(10))).toBeRejectedWith(
      'Stakalytics file does not match its manifest hash',
    )
    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('waits until the staking day of the release is stored', async () => {
    const { indexer, companiesDaily, stakalytics } = createIndexer({
      release: release(9),
    })

    // A backfilling parent: the staking days stored end at day 5.
    expect(await indexer.update(day(1), day(5))).toEqual(day(5))

    expect(stakalytics.readLines).not.toHaveBeenCalled()
    expect(stakalytics.readFile).not.toHaveBeenCalled()
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('throws when the staking day is missing', async () => {
    const { indexer } = createIndexer({ release: release(9), staking: [] })

    await expect(indexer.update(day(1), day(10))).toBeRejectedWith(
      'Ethereum staking day missing',
    )
  })

  it('keeps the last snapshot and history when its total is over 2% from the beacon chain', async () => {
    const { indexer, companiesDaily, companiesHistory } = createIndexer({
      release: release(9),
      staking: [staking(9, 1021n)],
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesDaily.upsert).not.toHaveBeenCalled()
    expect(companiesHistory.replaceAll).not.toHaveBeenCalled()
  })

  it('accepts a total within 2% of the beacon chain', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: release(9),
      staking: [staking(9, 1019n)],
    })

    await indexer.update(day(1), day(10))

    expect(companiesDaily.upsert).toHaveBeenCalledTimes(1)
  })

  it('keeps the last snapshot when attributed ETH drops over 10% in 3 days', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: release(9),
      stored: { ...stored(6), attributedEth: 667 },
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('accepts a drop of 10%', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: release(9),
      stored: { ...stored(8), attributedEth: 666 },
    })

    await indexer.update(day(1), day(10))

    expect(companiesDaily.upsert).toHaveBeenCalledTimes(1)
  })

  it('accepts a larger drop once the stored snapshot is over 3 days old', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: release(9),
      stored: { ...stored(5), attributedEth: 2_000 },
    })

    await indexer.update(day(1), day(10))

    expect(companiesDaily.upsert).toHaveBeenCalledTimes(1)
  })

  it('keeps the last snapshot when the validators differ from the manifest', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: { ...release(9), rows: 5 },
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('keeps the last snapshot when the measure changed', async () => {
    const { indexer, companiesDaily, stakalytics } = createIndexer({
      release: { ...release(9), measure: 'balance_eth' },
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(stakalytics.readLines).not.toHaveBeenCalled()
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('keeps the last snapshot when the epoch does not match its time', async () => {
    const { indexer, companiesDaily, stakalytics } = createIndexer({
      release: { ...release(9), epochOffset: 1_000_000 },
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(stakalytics.readLines).not.toHaveBeenCalled()
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('throws, to retry, when a file fails to download or its hash check', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: release(9),
      readError: new Error('Stakalytics file does not match its manifest hash'),
    })

    await expect(indexer.update(day(1), day(10))).toBeRejectedWith(
      'Stakalytics file does not match its manifest hash',
    )
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('deletes nothing on invalidation', async () => {
    const { indexer, companiesDaily } = createIndexer({ release: release(9) })

    expect(await indexer.invalidate(day(3))).toEqual(day(3))
    expect(companiesDaily.deleteAll).not.toHaveBeenCalled()
  })
})

interface Release {
  day: number
  measure: string
  rows: number
  /** Off by this many epochs from the release's time. */
  epochOffset?: number
}

function release(n: number): Release {
  return { day: n, measure: 'effective_balance_eth', rows: 6 }
}

/** The epoch starting around noon of day `n`. */
function epochOf(n: number) {
  return Math.floor(slotProgressAt(day(n) + 12 * HOUR) / 32)
}

function epochTimeOf(n: number) {
  return UnixTime(slotStart(epochOf(n) * 32))
}

function manifest({
  day: n,
  measure,
  rows,
  epochOffset = 0,
}: Release): StakalyticsManifest {
  return {
    licence: 'CC-BY-4.0',
    through_epoch: epochOf(n) + epochOffset,
    through_time: new Date(epochTimeOf(n) * 1000).toISOString(),
    measure,
    files: [
      { name: 'validators.csv.gz', sha256: 'aa', rows },
      { name: 'entities.csv', sha256: 'bb', rows: 3 },
      { name: 'boxes.csv', sha256: 'cc', rows: 5 },
      { name: 'treemap.parquet', sha256: 'dd', rows: 10 },
    ],
  }
}

/** 1000 ETH staked, 600 of it attributed. */
const FILES: Record<string, string[]> = {
  'validators.csv.gz': [
    'validator_index,effective_balance_eth,organisation,allocator_basis',
    '0,200,bitmine,asserted',
    '1,200,bitmine,derived',
    '2,200,coinbase,asserted',
    '3,200,coinbase,inferred',
    '4,100,lido,derived',
    '5,100,,',
  ],
  'entities.csv': [
    'entity,name,kind',
    'bitmine,BitMine,treasury_company',
    'coinbase,Coinbase,exchange',
  ],
  'boxes.csv': [
    'box_id,organisation,basis',
    '1,bitmine,asserted',
    '2,coinbase,asserted',
    '3,coinbase,inferred',
    '4,lido,derived',
    '5,,',
  ],
}

/**
 * treemap.parquet with three frames of those boxes, a week apart, written
 * with pyarrow. At epochOf(-5): 200, -, -, 800, - ETH. At epochOf(2): 300,
 * 100, -, 600, - ETH. At epochOf(9), as the validators above: 400, 200,
 * 200, 100, 100 ETH.
 */
const TREEMAP = Buffer.from(
  'UEFSMRUEFTAVQkwVBhUAEgAAKLUv/SAYwQAAQNkDAAAAAABn3wMAAAAAAI7lAwAAAAAAFQAV' +
    'GBUqLBUUFRAVBhUGHAAAACi1L/0gDGEAAAIAAAAUAQIFUKkKABUEFTAVQkwVBhUAEgAAKLUv' +
    '/SAYwQAAwINTdHwNBgDAIzdFCQ4GAMDDGhaWDgYAFQAVGBUqLBUUFRAVBhUGHAAAACi1L/0g' +
    'DGEAAAIAAAAUAQIFUKkKABUEFVAVQEwVChUAEgAAKLUv/SAovQAAgAEABAACAAMABQAAAAAA' +
    'AAAEVAIAAwEVABUcFS4sFRQVEBUGFQYcAAAAKLUv/SAOcQAAAgAAABQBAwUIFGghAAAVBBVg' +
    'FVJMFQwVABIAACi1L/0gMAUBAKjIACADACwBAGQAWAIAkAEAAAAAAAAFEABiDL7RBoYFFQAV' +
    'HBUuLBUUFRAVBhUGHAAAACi1L/0gDnEAAAIAAAAUAQMFiMYCGwAAFQQVYBVETBUMFQASAAAo' +
    'tS/9IDDNAACQBgAYAAkAAwASAAwAAAAAAAAABVQCAAMBFQAVHBUuLBUUFRAVBhUGHAAAACi1' +
    'L/0gDnEAAAIAAAAUAQMFiMYCGwAAFQQZbDUAGAZzY2hlbWEVCgAVBCUCGAVlcG9jaAAVBCUC' +
    'GAR0aW1lJRRMjBIcLAAAAAAAFQQlAhgHbm9kZV9pZAAVBCUCGANldGgAFQQlAhgKdmFsaWRh' +
    'dG9ycwAWFBkcGVwmABwVBBk1AAYQGRgFZXBvY2gVDBYUFooBFq4BJmYmCCksFQQVABUCABUA' +
    'FRAVAgA8KQYZJgAUAAAAJgAcFQQZNQAGEBkYBHRpbWUVDBYUFooBFq4BJpQCJrYBKSwVBBUA' +
    'FQIAFQAVEBUCADwpBhkmABQAAAAmABwVBBk1AAYQGRgHbm9kZV9pZBUMFhQWrgEWsAEmwAMm' +
    '5AIpLBUEFQAVAgAVABUQFQIAPCkGGSYAFAAAACYAHBUEGTUABhAZGANldGgVDBYUFr4BFsIB' +
    'JoIFJpQEKSwVBBUAFQIAFQAVEBUCADwpBhkmABQAAAAmABwVBBk1AAYQGRgKdmFsaWRhdG9y' +
    'cxUMFhQWvgEWtAEmtgYm1gUpLBUEFQAVAgAVABUQFQIAPCkGGSYAFAAAABa+BhYUJggWggcA' +
    'KCBwYXJxdWV0LWNwcC1hcnJvdyB2ZXJzaW9uIDI2LjAuMRlcHAAAHAAAHAAAHAAAHAAAAM8B' +
    'AABQQVIx',
  'base64',
)

function stored(n: number): EthereumStakingCompaniesDailyRecord {
  return {
    timestamp: day(n),
    epoch: epochOf(n),
    epochTimestamp: epochTimeOf(n),
    totalEth: 1000,
    attributedEth: 600,
    companies: [
      {
        id: 'bitmine',
        name: 'BitMine',
        kind: 'treasury_company',
        eth: 400,
        validators: 2,
        inferredEth: 0,
        inferredValidators: 0,
      },
      {
        id: 'coinbase',
        name: 'Coinbase',
        kind: 'exchange',
        eth: 200,
        validators: 1,
        inferredEth: 200,
        inferredValidators: 1,
      },
    ],
  }
}

/** The latest frame of a history from the release of day `n`. */
function frame(n: number): EthereumStakingCompaniesHistoryRecord {
  return {
    timestamp: epochTimeOf(n),
    epoch: epochOf(n),
    totalEth: 1000,
    companies: { bitmine: 400, coinbase: 400 },
  }
}

function staking(n: number, activeEth: bigint): EthereumStakingDailyRecord {
  return {
    timestamp: day(n),
    slot: 0,
    totalBalance: activeEth * ETH,
    activeBalance: activeEth * ETH,
    pendingDeposits: 0n,
    withdrawals: 0n,
    deposits: 0n,
    builderPayments: 0n,
    priorityFees: 0n,
    directTransfers: 0n,
    blockCount: 7_200,
    builderBlockCount: 0,
  }
}

function createIndexer({
  release,
  stored,
  storedHistory,
  staking: stakingDays = [staking(release.day, 1000n)],
  readError,
  fileError,
  firstDay = FIRST_DAY,
}: {
  release: Release
  stored?: EthereumStakingCompaniesDailyRecord
  storedHistory?: EthereumStakingCompaniesHistoryRecord
  staking?: EthereumStakingDailyRecord[]
  readError?: Error
  fileError?: Error
  firstDay?: UnixTime
}) {
  const companiesDaily = mockObject<Database['ethereumStakingCompaniesDaily']>({
    findLatest: mockFn().resolvesTo(stored),
    upsert: mockFn().resolvesTo(undefined),
    deleteAll: mockFn().resolvesTo(0),
  })
  const companiesHistory = mockObject<
    Database['ethereumStakingCompaniesHistory']
  >({
    findLatest: mockFn().resolvesTo(storedHistory),
    replaceAll: mockFn().resolvesTo(undefined),
  })
  const stakingDaily = mockObject<Database['ethereumStakingDaily']>({
    getInRange: mockFn().executes(async (from: UnixTime, to: UnixTime) =>
      stakingDays.filter((d) => d.timestamp >= from && d.timestamp <= to),
    ),
  })
  const stakalytics = mockObject<
    Pick<StakalyticsClient, 'getManifest' | 'readLines' | 'readFile'>
  >({
    getManifest: mockFn().resolvesTo(manifest(release)),
    readLines: mockFn().executes(async function* (
      _manifest: StakalyticsManifest,
      name: string,
    ) {
      if (readError) throw readError
      for (const line of FILES[name] ?? []) yield line
    }),
    readFile: mockFn().executes(async () => {
      if (fileError) throw fileError
      return TREEMAP
    }),
  })
  const indexer = new StakingCompaniesIndexer(
    {
      parents: [],
      indexerService: mockObject<IndexerService>(),
      firstDay,
      db: mockDatabase({
        ethereumStakingCompaniesDaily: companiesDaily,
        ethereumStakingCompaniesHistory: companiesHistory,
        ethereumStakingDaily: stakingDaily,
      }),
      stakalytics,
    },
    Logger.SILENT,
  )
  return { indexer, companiesDaily, companiesHistory, stakalytics }
}
