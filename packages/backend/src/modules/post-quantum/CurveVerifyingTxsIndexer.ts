import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { INDEXER_NAMES } from '../../tools/uif/indexerIdentity'
import {
  ManagedChildIndexer,
  type ManagedChildIndexerOptions,
} from '../../tools/uif/ManagedChildIndexer'
import { DuneDayWait, nextDays, settlesAt } from '../gas-fees/days'
import type { CurveVerifyingDayQueryInput } from './getCurveVerifyingDayQuery'
import type { CurveVerifyingDay } from './readCurveVerifyingDay'

/** Bump it when a fix changes what past days store: every day is read again from Dune */
const STORED_DATA_VERSION = '2'

/** Finds the last Ethereum block at or before a time, and reads a block's own time */
export interface DayBlockFinder {
  getBlockNumberAtOrBefore(timestamp: UnixTime): Promise<number>
  getBlockHeader(number: number): Promise<{ timestamp: number }>
}

interface CurveVerifyingTxsIndexerDeps
  extends Omit<ManagedChildIndexerOptions, 'name' | 'minHeight'> {
  firstDay: UnixTime
  db: Database
  blockFinder: DayBlockFinder
  readCurveVerifyingDay: (
    input: CurveVerifyingDayQueryInput,
  ) => Promise<CurveVerifyingDay>
  now?: () => UnixTime
}

/**
 * Ethereum transactions, and those that verified elliptic-curve or RSA
 * cryptography in a precompile, per finished UTC day. A height is the end of
 * the last stored day.
 */
export class CurveVerifyingTxsIndexer extends ManagedChildIndexer {
  private readonly waits: DuneDayWait

  constructor(
    private readonly $: CurveVerifyingTxsIndexerDeps,
    logger: Logger,
  ) {
    const waits = new DuneDayWait('Curve verifying day incomplete on Dune')
    super(
      {
        ...$,
        name: INDEXER_NAMES.CURVE_VERIFYING_TXS,
        minHeight: $.firstDay + UnixTime.DAY,
        configHash: `${STORED_DATA_VERSION}:${$.firstDay}`,
        updateRetryStrategy: waits.retryStrategy,
      },
      logger,
    )
    this.waits = waits
  }

  override async update(from: number, to: number): Promise<number> {
    const day = nextDays(this.$.firstDay, from, to)[0]
    if (day === undefined) return to
    const now = this.$.now?.() ?? UnixTime.now()

    return await this.waits.run(
      day,
      now,
      async (wait) => {
        const blocks = await getDayBlocks(this.$.blockFinder, day)
        const curve = await this.$.readCurveVerifyingDay({ day, ...blocks })
        // The page says every transaction is signed with secp256k1: a person must check a new type first
        if (curve.unknownTxTypes.length > 0) {
          throw new Error('Unknown transaction types', {
            cause: {
              day: UnixTime.toYYYYMMDD(day),
              types: curve.unknownTxTypes,
            },
          })
        }
        if (!curve.whole && now < settlesAt(day)) {
          return wait({ day, ...curve.check })
        }

        if (curve.whole) {
          await this.$.db.curveVerifyingTxsDaily.upsert({
            timestamp: day,
            status: 'complete',
            ...curve.figures,
            ...blocks,
          })
          this.logger.info('Saved curve verifying day', { day })
        } else {
          // Never as partial totals
          await this.$.db.curveVerifyingTxsDaily.upsert({
            timestamp: day,
            status: 'missing',
          })
          this.logger.warn('Saved missing curve verifying day', {
            day,
            ...curve.check,
          })
        }
        return day + UnixTime.DAY
      },
      settlesAt(day),
    )
  }

  override async invalidate(targetHeight: number): Promise<number> {
    await this.$.db.curveVerifyingTxsDaily.deleteAfter(
      UnixTime(targetHeight - UnixTime.DAY),
    )
    return targetHeight
  }
}

/**
 * The first and last block of a UTC day, each edge checked against the times
 * of the blocks on both sides of it. A block at midnight starts a day.
 *
 * The two lookups are each bounded by the newest block the node has at that
 * moment: one answered from an older head cuts the day short or starts it
 * early, and every check of the day would still pass on the blocks of that
 * range. Reading the block after the last one also shows the node is past the day.
 */
async function getDayBlocks(
  finder: DayBlockFinder,
  day: UnixTime,
): Promise<{ firstBlock: number; lastBlock: number }> {
  const dayEnd = day + UnixTime.DAY
  const [beforeDay, lastBlock] = await Promise.all([
    finder.getBlockNumberAtOrBefore(UnixTime(day - 1)),
    finder.getBlockNumberAtOrBefore(UnixTime(dayEnd - 1)),
  ])
  const blocks = { firstBlock: beforeDay + 1, lastBlock }
  const [before, first, last, after] = await Promise.all(
    [
      blocks.firstBlock - 1,
      blocks.firstBlock,
      blocks.lastBlock,
      blocks.lastBlock + 1,
    ].map((number) => finder.getBlockHeader(number)),
  )
  if (
    !before ||
    !first ||
    !last ||
    !after ||
    before.timestamp >= day ||
    first.timestamp < day ||
    last.timestamp >= dayEnd ||
    after.timestamp < dayEnd
  ) {
    throw new Error('Block range is not the day', {
      cause: { day: UnixTime.toYYYYMMDD(day), ...blocks },
    })
  }
  return blocks
}
