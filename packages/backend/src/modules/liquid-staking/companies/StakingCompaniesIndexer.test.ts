import { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  EthereumStakingCompaniesDailyRecord,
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
    expect(stakalytics.readLines).toHaveBeenCalledTimes(2)
  })

  it('does nothing when the release is the one stored', async () => {
    const { indexer, companiesDaily, stakalytics } = createIndexer({
      release: release(9),
      stored: stored(9),
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(stakalytics.readLines).not.toHaveBeenCalled()
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('waits until the staking day of the release is stored', async () => {
    const { indexer, companiesDaily, stakalytics } = createIndexer({
      release: release(9),
    })

    // A backfilling parent: the staking days stored end at day 5.
    expect(await indexer.update(day(1), day(5))).toEqual(day(5))

    expect(stakalytics.readLines).not.toHaveBeenCalled()
    expect(companiesDaily.upsert).not.toHaveBeenCalled()
  })

  it('throws when the staking day is missing', async () => {
    const { indexer } = createIndexer({ release: release(9), staking: [] })

    await expect(indexer.update(day(1), day(10))).toBeRejectedWith(
      'Ethereum staking day missing',
    )
  })

  it('keeps the last snapshot when its total is over 2% from the beacon chain', async () => {
    const { indexer, companiesDaily } = createIndexer({
      release: release(9),
      staking: [staking(9, 1021n)],
    })

    expect(await indexer.update(day(1), day(10))).toEqual(day(10))

    expect(companiesDaily.upsert).not.toHaveBeenCalled()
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
}

function stored(n: number): EthereumStakingCompaniesDailyRecord {
  return {
    timestamp: day(n),
    epoch: epochOf(n),
    epochTimestamp: epochTimeOf(n),
    totalEth: 1000,
    attributedEth: 600,
    companies: [],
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
  staking: stakingDays = [staking(release.day, 1000n)],
  readError,
}: {
  release: Release
  stored?: EthereumStakingCompaniesDailyRecord
  staking?: EthereumStakingDailyRecord[]
  readError?: Error
}) {
  const companiesDaily = mockObject<Database['ethereumStakingCompaniesDaily']>({
    findLatest: mockFn().resolvesTo(stored),
    upsert: mockFn().resolvesTo(undefined),
    deleteAll: mockFn().resolvesTo(0),
  })
  const stakingDaily = mockObject<Database['ethereumStakingDaily']>({
    getInRange: mockFn().executes(async (from: UnixTime, to: UnixTime) =>
      stakingDays.filter((d) => d.timestamp >= from && d.timestamp <= to),
    ),
  })
  const stakalytics = mockObject<
    Pick<StakalyticsClient, 'getManifest' | 'readLines'>
  >({
    getManifest: mockFn().resolvesTo(manifest(release)),
    readLines: mockFn().executes(async function* (
      _manifest: StakalyticsManifest,
      name: string,
    ) {
      if (readError) throw readError
      for (const line of FILES[name] ?? []) yield line
    }),
  })
  const indexer = new StakingCompaniesIndexer(
    {
      parents: [],
      indexerService: mockObject<IndexerService>(),
      firstDay: FIRST_DAY,
      db: mockDatabase({
        ethereumStakingCompaniesDaily: companiesDaily,
        ethereumStakingDaily: stakingDaily,
      }),
      stakalytics,
    },
    Logger.SILENT,
  )
  return { indexer, companiesDaily, stakalytics }
}
