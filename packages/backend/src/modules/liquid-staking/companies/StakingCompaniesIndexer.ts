import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  EthereumStakingCompaniesDailyRecord,
  EthereumStakingCompaniesHistoryRecord,
} from '@l2beat/database'
import { slotStart, UnixTime } from '@l2beat/shared-pure'
import { Indexer } from '../../../tools/uif/Indexer'
import { INDEXER_NAMES } from '../../../tools/uif/indexerIdentity'
import {
  ManagedChildIndexer,
  type ManagedChildIndexerOptions,
} from '../../../tools/uif/ManagedChildIndexer'
import {
  type StakalyticsClient,
  StakalyticsDataError,
  type StakalyticsManifest,
} from './StakalyticsClient'
import { type Box, isSameStake, readBoxes } from './stakeFrames'
import { readEntities, summariseCompanies } from './summariseCompanies'
import {
  getFrameEpochs,
  readIntervals,
  summariseHistory,
} from './summariseHistory'
import {
  matchesTreemap,
  readTreemap,
  summariseTreemap,
} from './summariseTreemap'

const DAY = UnixTime.DAY
const SLOTS_PER_EPOCH = 32
const VALIDATORS_FILE = 'validators.csv.gz'
const ENTITIES_FILE = 'entities.csv'
const BOXES_FILE = 'boxes.csv'
const STAKE_FILE = 'stake.parquet'
const ATTRIBUTIONS_FILE = 'attributions.parquet'
const TREEMAP_FILE = 'treemap.parquet'
/**
 * The largest of the three is 13 MB, and its columns that we read unpack
 * to 37 MB; a much larger one is not the file we expect.
 */
const MAX_HISTORY_FILE_BYTES = 128 * 1024 * 1024
const MAX_HISTORY_UNPACKED_BYTES = 256 * 1024 * 1024
const MEASURE = 'effective_balance_eth'
/**
 * Between the dataset's staked ETH and our own beacon reads. A larger gap
 * means one of them is wrong; the two agree to about 0.2%.
 */
const MAX_TOTAL_GAP = 0.02
/** A larger drop in attributed ETH is held back as a likely upstream error… */
const MAX_ATTRIBUTED_DROP = 0.1
/**
 * …while the stored snapshot is at most this much older. After that it is
 * taken as real, such as a large holder unstaking, so that one real change
 * does not hold back every later release until the page hides the data.
 */
const DROP_CHECK_WINDOW = 3 * DAY
/** Logged as an error, ahead of the page hiding data older than 7 days. */
const STALE_AFTER = 3 * DAY

interface StakingCompaniesIndexerDeps
  extends Omit<ManagedChildIndexerOptions, 'name' | 'minHeight'> {
  /** The parent's first day. */
  firstDay: UnixTime
  db: Database
  stakalytics: Pick<StakalyticsClient, 'getManifest' | 'readLines' | 'readFile'>
}

/**
 * The organisations that stake the most ETH, from the latest release of the
 * Stakalytics attributed validator set: one snapshot per day it runs to, and
 * their stake over time.
 *
 * Only the latest release can be fetched, so it never backfills and never
 * deletes a snapshot: each update stores the latest release once, and keeps
 * the last good snapshot when a release fails a check. A release recomputes
 * the whole history, so the stored one is swapped for it, once the release's
 * snapshot is stored. A child of the staking indexer, as a release is
 * checked against its beacon reads.
 */
export class StakingCompaniesIndexer extends ManagedChildIndexer {
  constructor(
    private readonly $: StakingCompaniesIndexerDeps,
    logger: Logger,
  ) {
    super(
      {
        ...$,
        name: INDEXER_NAMES.ETHEREUM_STAKING_COMPANIES,
        minHeight: $.firstDay + DAY,
        updateRetryStrategy: Indexer.getInfiniteRetryStrategy(),
      },
      logger,
    )
  }

  /**
   * A failed download or hash check throws, to be retried. A release we
   * cannot use is logged and skipped until the next one.
   */
  override async update(_from: number, to: number): Promise<number> {
    try {
      const manifest = await this.$.stakalytics.getManifest()
      const snapshot = await this.saveSnapshot(manifest, UnixTime(to))
      // Only with the snapshot of the same release, which has passed its
      // checks: the page draws the two together.
      if (snapshot) await this.saveHistory(manifest, snapshot)
    } catch (error) {
      if (!(error instanceof StakalyticsDataError)) throw error
      this.logger.error('Stakalytics release rejected, keeping the last', {
        error,
      })
    }
    return to
  }

  /** The stored snapshot of the release, or none while it cannot be stored. */
  private async saveSnapshot(
    manifest: StakalyticsManifest,
    height: UnixTime,
  ): Promise<EthereumStakingCompaniesDailyRecord | undefined> {
    if (manifest.measure !== MEASURE) {
      throw new StakalyticsDataError('Stakalytics measure changed', {
        measure: manifest.measure,
      })
    }
    const epochTimestamp = parseTime(manifest.through_time)
    // The epoch is what a release is told apart by, so a wrong one would
    // hide every later release behind it.
    if (
      slotStart(manifest.through_epoch * SLOTS_PER_EPOCH) !== epochTimestamp
    ) {
      throw new StakalyticsDataError(
        'Stakalytics epoch does not match its time',
        {
          epoch: manifest.through_epoch,
          epochTimestamp,
        },
      )
    }
    if (UnixTime.now() - epochTimestamp > STALE_AFTER) {
      this.logger.error('Stakalytics has not released for days', {
        epoch: manifest.through_epoch,
        epochTimestamp,
      })
    }

    const latest = await this.$.db.ethereumStakingCompaniesDaily.findLatest()
    if (latest && manifest.through_epoch === latest.epoch) return latest
    if (latest && manifest.through_epoch < latest.epoch) return

    const day = UnixTime.toStartOf(epochTimestamp, 'day')
    if (height < day + DAY) {
      this.logger.info('Waiting for the staking day of the release', { day })
      return
    }
    const [staking] = await this.$.db.ethereumStakingDaily.getInRange(day, day)
    if (!staking) {
      throw new Error('Ethereum staking day missing', { cause: { day } })
    }

    const summary = await this.summarise(manifest)

    const beaconEth = Number(staking.activeBalance) / 1e18
    if (Math.abs(summary.totalEth - beaconEth) > beaconEth * MAX_TOTAL_GAP) {
      const gap = summary.totalEth / beaconEth - 1
      throw new StakalyticsDataError(
        'Stakalytics staked ETH differs from the beacon chain',
        { day, datasetEth: summary.totalEth, beaconEth, gap },
      )
    }

    if (latest) {
      const drop = 1 - summary.attributedEth / latest.attributedEth
      if (drop > MAX_ATTRIBUTED_DROP) {
        const details = {
          previousEpoch: latest.epoch,
          previousEth: latest.attributedEth,
          attributedEth: summary.attributedEth,
          drop,
        }
        if (epochTimestamp - latest.epochTimestamp <= DROP_CHECK_WINDOW) {
          throw new StakalyticsDataError(
            'Stakalytics attributed ETH dropped',
            details,
          )
        }
        this.logger.warn(
          'Stakalytics attributed ETH dropped since an old snapshot, saved',
          details,
        )
      }
    }

    const snapshot = {
      timestamp: day,
      epoch: manifest.through_epoch,
      epochTimestamp,
      totalEth: summary.totalEth,
      attributedEth: summary.attributedEth,
      companies: summary.companies,
    }
    await this.$.db.ethereumStakingCompaniesDaily.upsert(snapshot)
    this.logger.info('Saved staking companies', {
      epoch: manifest.through_epoch,
      companies: summary.companies.length,
    })
    return snapshot
  }

  /**
   * Swaps the stored history for the release's, unless it is the one stored,
   * once it has passed every check.
   */
  private async saveHistory(
    manifest: StakalyticsManifest,
    snapshot: EthereumStakingCompaniesDailyRecord,
  ): Promise<void> {
    const stored = await this.$.db.ethereumStakingCompaniesHistory.findLatest()
    if (stored && stored.epoch >= manifest.through_epoch) return

    const boxes = await readBoxes(
      this.$.stakalytics.readLines(manifest, BOXES_FILE),
    )
    const frames = await this.readHistory(manifest, boxes)
    checkEndsAtSnapshot(frames, snapshot)
    await this.checkTreemap(manifest, boxes, frames)
    await this.checkBeaconReads(frames)

    await this.$.db.ethereumStakingCompaniesHistory.replaceAll(frames)
    this.logger.info('Saved staking companies history', {
      epoch: manifest.through_epoch,
      frames: frames.length,
    })
  }

  /**
   * A frame for every day since our first, summed from each validator's
   * balance and box on that day.
   */
  private async readHistory(
    manifest: StakalyticsManifest,
    boxes: Map<number, Box>,
  ): Promise<EthereumStakingCompaniesHistoryRecord[]> {
    // One after the other: each is held in memory whole while it is read.
    const stakes = await readIntervals(
      await this.readHistoryFile(manifest, STAKE_FILE),
      {
        name: STAKE_FILE,
        valueColumn: 'effective_balance_eth',
        maxUnpackedBytes: MAX_HISTORY_UNPACKED_BYTES,
      },
    )
    const attributions = await readIntervals(
      await this.readHistoryFile(manifest, ATTRIBUTIONS_FILE),
      {
        name: ATTRIBUTIONS_FILE,
        valueColumn: 'node_id',
        maxUnpackedBytes: MAX_HISTORY_UNPACKED_BYTES,
      },
    )
    for (const [name, { rows }] of [
      [STAKE_FILE, stakes],
      [ATTRIBUTIONS_FILE, attributions],
    ] as const) {
      const expected = manifest.files.find((file) => file.name === name)?.rows
      if (expected !== undefined && expected !== rows) {
        throw new StakalyticsDataError(
          'Stakalytics history differs from its manifest',
          { name, expected, actual: rows },
        )
      }
    }
    return summariseHistory(
      stakes,
      attributions,
      boxes,
      getFrameEpochs(this.$.firstDay, manifest.through_epoch),
    )
  }

  /**
   * The history's frame of each week that Stakalytics sums itself, for its
   * treemap, has to be that sum.
   */
  private async checkTreemap(
    manifest: StakalyticsManifest,
    boxes: Map<number, Box>,
    frames: EthereumStakingCompaniesHistoryRecord[],
  ): Promise<void> {
    const treemap = summariseTreemap(
      await readTreemap(await this.readHistoryFile(manifest, TREEMAP_FILE), {
        name: TREEMAP_FILE,
        maxUnpackedBytes: MAX_HISTORY_UNPACKED_BYTES,
      }),
      boxes,
    )
    if (!matchesTreemap(frames, treemap)) {
      throw new StakalyticsDataError(
        'Stakalytics history differs from its treemap',
        { frames: frames.length, treemapFrames: treemap.length },
      )
    }
  }

  /**
   * Every frame's stake has to agree with our beacon read of its day, where
   * we have one.
   */
  private async checkBeaconReads(
    frames: EthereumStakingCompaniesHistoryRecord[],
  ): Promise<void> {
    const dayOf = (frame: EthereumStakingCompaniesHistoryRecord) =>
      UnixTime.toStartOf(frame.timestamp, 'day')
    const first = frames.at(0)
    const last = frames.at(-1)
    if (!first || !last) return
    const staking = await this.$.db.ethereumStakingDaily.getInRange(
      dayOf(first),
      dayOf(last),
    )
    const beaconEth = new Map(
      staking.map((day) => [day.timestamp, Number(day.activeBalance) / 1e18]),
    )
    for (const frame of frames) {
      const day = dayOf(frame)
      const eth = beaconEth.get(day)
      if (
        eth !== undefined &&
        Math.abs(frame.totalEth - eth) > eth * MAX_TOTAL_GAP
      ) {
        throw new StakalyticsDataError(
          'Stakalytics history differs from the beacon chain',
          { day, datasetEth: frame.totalEth, beaconEth: eth },
        )
      }
    }
  }

  private readHistoryFile(manifest: StakalyticsManifest, name: string) {
    return this.$.stakalytics.readFile(manifest, name, MAX_HISTORY_FILE_BYTES)
  }

  private async summarise(manifest: StakalyticsManifest) {
    const entities = await readEntities(
      this.$.stakalytics.readLines(manifest, ENTITIES_FILE),
    )
    const summary = await summariseCompanies(
      this.$.stakalytics.readLines(manifest, VALIDATORS_FILE),
      entities,
    )
    const rows = manifest.files.find(
      (file) => file.name === VALIDATORS_FILE,
    )?.rows
    if (rows !== undefined && rows !== summary.validators) {
      throw new StakalyticsDataError(
        'Stakalytics validators differ from its manifest',
        { expected: rows, actual: summary.validators },
      )
    }
    return summary
  }

  /**
   * Snapshots cannot be fetched again, so none is deleted. The history is
   * only ever the latest release's.
   */
  override invalidate(targetHeight: number): Promise<number> {
    return Promise.resolve(targetHeight)
  }
}

/** The history's latest frame has to be the snapshot of the same release. */
function checkEndsAtSnapshot(
  frames: EthereumStakingCompaniesHistoryRecord[],
  snapshot: EthereumStakingCompaniesDailyRecord,
): void {
  const latest = frames.at(-1)
  const companies = Object.fromEntries(
    snapshot.companies.map((company) => [
      company.id,
      company.eth + company.inferredEth,
    ]),
  )
  if (
    !latest ||
    latest.epoch !== snapshot.epoch ||
    latest.totalEth !== snapshot.totalEth ||
    !isSameStake(latest.companies, companies)
  ) {
    throw new StakalyticsDataError(
      'Stakalytics history does not end at its snapshot',
      {
        epoch: snapshot.epoch,
        latestEpoch: latest?.epoch,
        totalEth: snapshot.totalEth,
        latestTotalEth: latest?.totalEth,
      },
    )
  }
}

function parseTime(value: string): UnixTime {
  const ms = Date.parse(value)
  if (Number.isNaN(ms)) {
    throw new StakalyticsDataError('Stakalytics time is invalid', { value })
  }
  return UnixTime(Math.floor(ms / 1000))
}
