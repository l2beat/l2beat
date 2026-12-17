import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  EthereumStakingCompaniesDailyRecord,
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
import { readEntities, summariseCompanies } from './summariseCompanies'
import {
  coversHistory,
  readBoxes,
  readTreemap,
  summariseHistory,
} from './summariseHistory'

const DAY = UnixTime.DAY
const SLOTS_PER_EPOCH = 32
const VALIDATORS_FILE = 'validators.csv.gz'
const ENTITIES_FILE = 'entities.csv'
const BOXES_FILE = 'boxes.csv'
const TREEMAP_FILE = 'treemap.parquet'
/** It is under 1 MB; a much larger one is not the file we expect. */
const MAX_TREEMAP_BYTES = 32 * 1024 * 1024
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
   * Swaps the stored history for the release's, unless it is the one stored.
   * Its latest frame has to be the snapshot, it has to cover every week
   * since our first day, and every frame's stake has to agree with our
   * beacon read of the day, where we have one.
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
    const stakes = await readTreemap(
      await this.$.stakalytics.readFile(
        manifest,
        TREEMAP_FILE,
        MAX_TREEMAP_BYTES,
      ),
    )
    const frames = summariseHistory(stakes, boxes)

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

    if (!coversHistory(frames, this.$.firstDay)) {
      throw new StakalyticsDataError('Stakalytics history is incomplete', {
        frames: frames.length,
        firstEpoch: frames[0].epoch,
      })
    }

    const staking = await this.$.db.ethereumStakingDaily.getInRange(
      UnixTime.toStartOf(frames[0].timestamp, 'day'),
      UnixTime.toStartOf(latest.timestamp, 'day'),
    )
    const beaconEth = new Map(
      staking.map((day) => [day.timestamp, Number(day.activeBalance) / 1e18]),
    )
    for (const frame of frames) {
      const day = UnixTime.toStartOf(frame.timestamp, 'day')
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

    await this.$.db.ethereumStakingCompaniesHistory.replaceAll(frames)
    this.logger.info('Saved staking companies history', {
      epoch: manifest.through_epoch,
      frames: frames.length,
    })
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

/** The same organisations, each with the same ETH. */
function isSameStake(a: Record<string, number>, b: Record<string, number>) {
  const ids = Object.keys(a)
  return (
    ids.length === Object.keys(b).length && ids.every((id) => a[id] === b[id])
  )
}

function parseTime(value: string): UnixTime {
  const ms = Date.parse(value)
  if (Number.isNaN(ms)) {
    throw new StakalyticsDataError('Stakalytics time is invalid', { value })
  }
  return UnixTime(Math.floor(ms / 1000))
}
