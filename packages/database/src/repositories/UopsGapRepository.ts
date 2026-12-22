import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { type ExpressionBuilder, type Insertable, sql } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { DB, UopsGap } from '../kysely/generated/types'
import type { UnreadUopsKind, UopsGapKey } from './UnreadUopsRepository'

export interface UopsGapRecord extends UopsGapKey {
  /** The UTC day of the first block it was seen in */
  firstSeen: UnixTime
  /** The UTC day of the last block it was seen in */
  lastSeen: UnixTime
  exampleTxHash: string
  exampleBlockNumber: number
  /** The smart account the example user operation called */
  exampleAccount: string | null
  /** Null when too long to keep */
  exampleCalldata: string | null
}

/** A gap with what UnreadUops holds for it on some days */
export interface UopsGapTotals extends Omit<UopsGapRecord, 'exampleCalldata'> {
  count: number
  missed: number
  /** The last of those days it was seen on */
  lastSeen: UnixTime
}

export interface UopsGapExample extends UopsGapKey {
  txHash: string
  blockNumber: number
  account: string | null
  calldata: string | null
}

function toRow(record: UopsGapRecord): Insertable<UopsGap> {
  return {
    ...record,
    projectId: record.projectId.toString(),
    firstSeen: UnixTime.toDate(record.firstSeen),
    lastSeen: UnixTime.toDate(record.lastSeen),
  }
}

/**
 * The newer example, unless only the stored one has calldata, as that is
 * what a rule is drafted from
 */
function newerExample<T>(column: keyof UopsGap) {
  return sql<T>`case when excluded."exampleCalldata" is not null or "UopsGap"."exampleCalldata" is null then excluded.${sql.ref(column)} else "UopsGap".${sql.ref(column)} end`
}

export class UopsGapRepository extends BaseRepository {
  /** Takes one record per gap. Leaves the alert of a stored gap as it is */
  async upsertMany(records: UopsGapRecord[]): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    await this.batch(rows, 1_000, async (batch) => {
      await this.db
        .insertInto('UopsGap')
        .values(batch)
        .onConflict((cb) =>
          cb
            .columns(['projectId', 'kind', 'contract', 'selector'])
            .doUpdateSet({
              firstSeen: sql`least("UopsGap"."firstSeen", excluded."firstSeen")`,
              lastSeen: sql`greatest("UopsGap"."lastSeen", excluded."lastSeen")`,
              exampleTxHash: newerExample<string>('exampleTxHash'),
              exampleBlockNumber: newerExample<number>('exampleBlockNumber'),
              exampleAccount: newerExample<string | null>('exampleAccount'),
              exampleCalldata: newerExample<string | null>('exampleCalldata'),
            }),
        )
        .execute()
    })
    return records.length
  }

  /**
   * The gaps seen on the days, with their counts summed over them. Without
   * the examples' calldata, which getExamples reads
   */
  async getSeenInRange(
    fromInclusive: UnixTime,
    toExclusive: UnixTime,
  ): Promise<UopsGapTotals[]> {
    const rows = await this.db
      .selectFrom('UnreadUops as u')
      .innerJoin('UopsGap as g', (join) =>
        join
          .onRef('g.projectId', '=', 'u.projectId')
          .onRef('g.kind', '=', 'u.kind')
          .onRef('g.contract', '=', 'u.contract')
          .onRef('g.selector', '=', 'u.selector'),
      )
      .where('u.timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('u.timestamp', '<', UnixTime.toDate(toExclusive))
      // The gap's primary key, so its other columns can be selected
      .groupBy(['g.projectId', 'g.kind', 'g.contract', 'g.selector'])
      .select((eb) => [
        'g.projectId',
        'g.kind',
        'g.contract',
        'g.selector',
        'g.firstSeen',
        'g.exampleTxHash',
        'g.exampleBlockNumber',
        'g.exampleAccount',
        eb.fn.sum('u.count').as('count'),
        eb.fn.sum('u.missed').as('missed'),
        eb.fn.max('u.timestamp').as('lastSeen'),
      ])
      .execute()
    return rows.map((row) => ({
      ...row,
      projectId: ProjectId(row.projectId),
      kind: row.kind as UnreadUopsKind,
      firstSeen: UnixTime.fromDate(row.firstSeen),
      count: Number(row.count),
      missed: Number(row.missed),
      lastSeen: UnixTime.fromDate(row.lastSeen),
    }))
  }

  /** The gaps' example calls, for those of the gaps that are stored */
  async getExamples(keys: UopsGapKey[]): Promise<UopsGapExample[]> {
    if (keys.length === 0) return []
    const rows = await this.db
      .selectFrom('UopsGap')
      .select([
        'projectId',
        'kind',
        'contract',
        'selector',
        'exampleTxHash as txHash',
        'exampleBlockNumber as blockNumber',
        'exampleAccount as account',
        'exampleCalldata as calldata',
      ])
      .where((eb) => isOneOf(eb, keys))
      .execute()
    return rows.map((row) => ({
      ...row,
      projectId: ProjectId(row.projectId),
      kind: row.kind as UnreadUopsKind,
    }))
  }

  /**
   * Forgets the calldata of the project's examples from the block on. Their
   * blocks are being replaced, and whether a gap is fixed must not be read
   * from a call that may not be in the chain any more
   */
  async forgetCalldataFrom(
    projectId: ProjectId,
    blockNumber: number,
  ): Promise<number> {
    const result = await this.db
      .updateTable('UopsGap')
      .set({ exampleCalldata: null })
      .where('projectId', '=', projectId.toString())
      .where('exampleBlockNumber', '>=', blockNumber)
      .executeTakeFirst()
    return Number(result.numUpdatedRows)
  }

  /**
   * Takes the gaps Discord was not told about, for the caller alone to tell:
   * of callers asking at once, each gap is returned to one. A claim made
   * before `abandonedBefore` with nothing sent can be taken again
   */
  async claimAlerts(
    keys: UopsGapKey[],
    now: UnixTime,
    abandonedBefore: UnixTime,
  ): Promise<UopsGapKey[]> {
    if (keys.length === 0) return []
    const rows = await this.db
      .updateTable('UopsGap')
      .set({ alertClaimedAt: UnixTime.toDate(now) })
      .where((eb) => isOneOf(eb, keys))
      .where('alertSentAt', 'is', null)
      .where((eb) =>
        eb.or([
          eb('alertClaimedAt', 'is', null),
          eb('alertClaimedAt', '<', UnixTime.toDate(abandonedBefore)),
        ]),
      )
      .returning(['projectId', 'kind', 'contract', 'selector'])
      .execute()
    return rows.map((row) => ({
      ...row,
      projectId: ProjectId(row.projectId),
      kind: row.kind as UnreadUopsKind,
    }))
  }

  /**
   * Discord was told, so the gaps are never claimed again. Only for the
   * claim made at `claimedAt`: one that grew old may be another caller's now
   */
  async markAlertsSent(
    keys: UopsGapKey[],
    claimedAt: UnixTime,
    now: UnixTime,
  ): Promise<void> {
    if (keys.length === 0) return
    await this.db
      .updateTable('UopsGap')
      .set({ alertSentAt: UnixTime.toDate(now) })
      .where((eb) => isOneOf(eb, keys))
      .where('alertClaimedAt', '=', UnixTime.toDate(claimedAt))
      .execute()
  }

  /**
   * Nothing was sent, so the gaps can be claimed again at once. Only for
   * the claim made at `claimedAt`
   */
  async releaseAlerts(keys: UopsGapKey[], claimedAt: UnixTime): Promise<void> {
    if (keys.length === 0) return
    await this.db
      .updateTable('UopsGap')
      .set({ alertClaimedAt: null })
      .where((eb) => isOneOf(eb, keys))
      .where('alertClaimedAt', '=', UnixTime.toDate(claimedAt))
      .where('alertSentAt', 'is', null)
      .execute()
  }

  /**
   * Deletes the gaps last seen before the day. By the gap's own row and
   * not the days UnreadUops holds: a sighting saved while the delete runs
   * updates the row, which the delete then reads again and keeps
   */
  async deleteUnseen(before: UnixTime): Promise<number> {
    const result = await this.db
      .deleteFrom('UopsGap')
      .where('lastSeen', '<', UnixTime.toDate(before))
      .executeTakeFirst()
    return Number(result.numDeletedRows)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db.deleteFrom('UopsGap').executeTakeFirst()
    return Number(result.numDeletedRows)
  }
}

function isOneOf(eb: ExpressionBuilder<DB, 'UopsGap'>, keys: UopsGapKey[]) {
  return eb(
    eb.refTuple('projectId', 'kind', 'contract', 'selector'),
    'in',
    keys.map((key) =>
      eb.tuple(key.projectId.toString(), key.kind, key.contract, key.selector),
    ),
  )
}
