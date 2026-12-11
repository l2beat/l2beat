import { UnixTime } from '@l2beat/shared-pure'
import type { Insertable, Selectable } from 'kysely'
import { BaseRepository } from '../BaseRepository'
import type { PrivacyApprovedListUpdate } from '../kysely/generated/types'

/**
 * - verified: the list file rebuilds the root posted with it
 * - unavailable: no gateway served the file
 * - mismatch: the file is not a list or rebuilds another root
 */
export type PrivacyApprovedListStatus = 'verified' | 'unavailable' | 'mismatch'

/**
 * A list an association set provider posted, stored as its difference to the
 * last verified list. Leaves are 32-byte hex strings. Only a verified list
 * has a difference: the others have no entries and empty leaf arrays.
 */
export interface PrivacyApprovedListUpdateRecord {
  configurationId: string
  projectId: string
  chain: string
  timestamp: UnixTime
  blockNumber: number
  txHash: string
  logIndex: number
  root: string
  cid: string
  status: PrivacyApprovedListStatus
  /** Leaves in the list. */
  entries: number | null
  /** Leaves the list has and the last verified list did not. */
  added: string[]
  /** Leaves the last verified list had and the list does not. */
  removed: string[]
  /** Those of `added` that an earlier update had removed. */
  returned: string[]
}

/** Without `added`, which holds every leaf of the list across the rows. */
export type PrivacyApprovedListUpdateSummaryRecord = Omit<
  PrivacyApprovedListUpdateRecord,
  'added'
>

export type PrivacyApprovedListDiffRecord = Pick<
  PrivacyApprovedListUpdateRecord,
  'added' | 'removed'
>

const SUMMARY_COLUMNS = [
  'configurationId',
  'projectId',
  'chain',
  'timestamp',
  'blockNumber',
  'txHash',
  'logIndex',
  'root',
  'cid',
  'status',
  'entries',
  'removed',
  'returned',
] as const

function toRecord(
  row: Selectable<PrivacyApprovedListUpdate>,
): PrivacyApprovedListUpdateRecord {
  return {
    ...toSummaryRecord(row),
    added: row.added,
  }
}

function toSummaryRecord(
  row: Pick<
    Selectable<PrivacyApprovedListUpdate>,
    (typeof SUMMARY_COLUMNS)[number]
  >,
): PrivacyApprovedListUpdateSummaryRecord {
  return {
    configurationId: row.configurationId,
    projectId: row.projectId,
    chain: row.chain,
    timestamp: UnixTime.fromDate(row.timestamp),
    blockNumber: row.blockNumber,
    txHash: row.txHash,
    logIndex: row.logIndex,
    root: row.root,
    cid: row.cid,
    status: row.status as PrivacyApprovedListStatus,
    entries: row.entries,
    removed: row.removed,
    returned: row.returned,
  }
}

function toRow(
  record: PrivacyApprovedListUpdateRecord,
): Insertable<PrivacyApprovedListUpdate> {
  return {
    ...record,
    timestamp: UnixTime.toDate(record.timestamp),
  }
}

export class PrivacyApprovedListUpdateRepository extends BaseRepository {
  async upsertMany(
    records: PrivacyApprovedListUpdateRecord[],
  ): Promise<number> {
    if (records.length === 0) return 0

    const rows = records.map(toRow)
    // Small batches: a row holds every leaf its list added.
    await this.batch(rows, 100, async (batch) => {
      await this.db
        .insertInto('PrivacyApprovedListUpdate')
        .values(batch)
        .onConflict((oc) =>
          oc
            .columns(['configurationId', 'txHash', 'logIndex'])
            .doUpdateSet((eb) => ({
              projectId: eb.ref('excluded.projectId'),
              chain: eb.ref('excluded.chain'),
              timestamp: eb.ref('excluded.timestamp'),
              blockNumber: eb.ref('excluded.blockNumber'),
              root: eb.ref('excluded.root'),
              cid: eb.ref('excluded.cid'),
              status: eb.ref('excluded.status'),
              entries: eb.ref('excluded.entries'),
              added: eb.ref('excluded.added'),
              removed: eb.ref('excluded.removed'),
              returned: eb.ref('excluded.returned'),
            })),
        )
        .execute()
    })

    return rows.length
  }

  /** Every update of the project in the order it was posted. */
  async getSummariesByProjectId(
    projectId: string,
  ): Promise<PrivacyApprovedListUpdateSummaryRecord[]> {
    const rows = await this.db
      .selectFrom('PrivacyApprovedListUpdate')
      .select(SUMMARY_COLUMNS)
      .where('projectId', '=', projectId)
      .orderBy('timestamp', 'asc')
      .orderBy('blockNumber', 'asc')
      .orderBy('logIndex', 'asc')
      .execute()

    return rows.map(toSummaryRecord)
  }

  /**
   * The differences of the verified lists posted before a timestamp, in the
   * order they were posted. Applied one after another they give the last
   * verified list of that time.
   */
  async getDiffsBefore(
    configurationId: string,
    toExclusive: UnixTime,
  ): Promise<PrivacyApprovedListDiffRecord[]> {
    return await this.db
      .selectFrom('PrivacyApprovedListUpdate')
      .select(['added', 'removed'])
      .where('configurationId', '=', configurationId)
      .where('status', '=', 'verified')
      .where('timestamp', '<', UnixTime.toDate(toExclusive))
      .orderBy('timestamp', 'asc')
      .orderBy('blockNumber', 'asc')
      .orderBy('logIndex', 'asc')
      .execute()
  }

  async deleteByConfigInTimeRange(
    configurationId: string,
    fromInclusive: UnixTime,
    toInclusive: UnixTime,
  ): Promise<number> {
    const result = await this.db
      .deleteFrom('PrivacyApprovedListUpdate')
      .where('configurationId', '=', configurationId)
      .where('timestamp', '>=', UnixTime.toDate(fromInclusive))
      .where('timestamp', '<=', UnixTime.toDate(toInclusive))
      .executeTakeFirst()

    return Number(result.numDeletedRows)
  }

  async deleteByConfigIds(configurationIds: string[]): Promise<number> {
    if (configurationIds.length === 0) return 0

    const result = await this.db
      .deleteFrom('PrivacyApprovedListUpdate')
      .where('configurationId', 'in', configurationIds)
      .executeTakeFirst()

    return Number(result.numDeletedRows)
  }

  async getAll(): Promise<PrivacyApprovedListUpdateRecord[]> {
    const rows = await this.db
      .selectFrom('PrivacyApprovedListUpdate')
      .selectAll()
      .orderBy('timestamp', 'asc')
      .orderBy('blockNumber', 'asc')
      .orderBy('logIndex', 'asc')
      .execute()

    return rows.map(toRecord)
  }

  async deleteAll(): Promise<number> {
    const result = await this.db
      .deleteFrom('PrivacyApprovedListUpdate')
      .executeTakeFirst()

    return Number(result.numDeletedRows)
  }
}
