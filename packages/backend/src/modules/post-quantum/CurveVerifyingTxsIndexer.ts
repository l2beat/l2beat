import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { INDEXER_NAMES } from '../../tools/uif/indexerIdentity'
import {
  ManagedChildIndexer,
  type ManagedChildIndexerOptions,
} from '../../tools/uif/ManagedChildIndexer'
import { getDayBlocks } from '../gas-fees/dayInputs'
import { DuneDayWait, nextDays, settlesAt } from '../gas-fees/days'
import type { BlockFinder } from '../gas-fees/types'
import type { CurveVerifyingDayQueryInput } from './getCurveVerifyingDayQuery'
import type { CurveVerifyingDay } from './readCurveVerifyingDay'

/** Bump it when a fix changes what past days store: every day is read again from Dune */
const STORED_DATA_VERSION = '1'

interface CurveVerifyingTxsIndexerDeps
  extends Omit<ManagedChildIndexerOptions, 'name' | 'minHeight'> {
  firstDay: UnixTime
  db: Database
  blockFinder: BlockFinder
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
