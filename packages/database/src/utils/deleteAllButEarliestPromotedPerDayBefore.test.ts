import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { sql } from 'kysely'
import { describeDatabase } from '../test/database'
import { deleteAllButEarliestPromotedPerDayBefore } from './deleteAllButEarliestPromotedPerDayBefore'

type Status = 'promoted' | 'blocked' | undefined

const START = UnixTime.fromDate(new Date('2026-01-01T00:00:00Z'))

const REQUIRED_COLUMNS = {
  AggregatedInteropTransfer: {},
  AggregatedInteropToken: { abstractTokenId: 'token', volume: 1 },
  AggregatedInteropDeployedToken: {
    tokenChain: 'ethereum',
    tokenAddress: '0x1',
    volume: 1,
  },
  AggregatedInteropTokensPair: { tokenA: 'a', tokenB: 'b', volume: 1 },
}
type Table = keyof typeof REQUIRED_COLUMNS
const TABLES = Object.keys(REQUIRED_COLUMNS) as Table[]

describeDatabase(deleteAllButEarliestPromotedPerDayBefore.name, (db) => {
  const client = db.activity['client']

  beforeEach(clear)
  afterEach(clear)

  for (const table of TABLES) {
    // Why: this deletes production data, so a wrongly deleted snapshot is lost.
    // How: compare what is left with the rule written in plain code, over random
    // snapshots, statuses and cutoffs that often fall on a day's edge. The
    // random numbers are seeded, so a failure repeats. One transaction saves
    // hundreds of commits.
    it(`keeps the right snapshots of ${table}`, async () => {
      await client.transaction(async () => {
        const random = seededRandom(1)
        for (let i = 0; i < 50; i++) {
          const statuses = randomStatuses(random)
          const timestamps = [...statuses.keys()]
          const cutoff = randomTimestamp(random)
          await clear()
          await insertSnapshots(table, timestamps, 2)
          await insertStatuses(statuses)

          const expected = expectedToRemain(statuses, cutoff)
          const deleted = await deleteAllButEarliestPromotedPerDayBefore(
            client.db,
            table,
            cutoff,
          )

          expect({ i, deleted, remaining: await getTimestamps(table) }).toEqual(
            {
              i,
              deleted: 2 * (timestamps.length - expected.length),
              remaining: expected,
            },
          )
        }
      })
    })

    // Why: the tables hold millions of rows, and this runs every hour to delete
    // about one snapshot.
    // How: Postgres counts the rows read from the table. Only the deleted rows
    // and about one more per snapshot may be read.
    it(`does not read every row of ${table}`, async () => {
      const days = Array.from(
        { length: 100 },
        (_, i) => START + i * UnixTime.DAY,
      )
      await insertSnapshots(table, [...days, START + UnixTime.HOUR], 50)

      await client.transaction(async () => {
        const readBefore = await getRowsRead(table)
        const deleted = await deleteAllButEarliestPromotedPerDayBefore(
          client.db,
          table,
          START + 100 * UnixTime.DAY,
        )
        expect(deleted).toEqual(50)
        const read = (await getRowsRead(table)) - readBefore
        expect(read).toBeLessThan(500)
      })
    })
  }

  async function clear() {
    const tables = [...TABLES, 'InteropAggregateStatus']
    const deletes = tables.map((table) => `DELETE FROM "${table}"`)
    await sql.raw(deletes.join(';')).execute(client.db)
  }

  async function insertSnapshots(
    table: Table,
    timestamps: UnixTime[],
    rowsPerSnapshot: number,
  ) {
    const rows = timestamps.flatMap((timestamp) =>
      Array.from({ length: rowsPerSnapshot }, (_, i) => ({
        timestamp: UnixTime.toDate(timestamp),
        id: `id${i}`,
        srcChain: 'ethereum',
        dstChain: 'arbitrum',
        transferCount: 1,
        totalDurationSum: 1,
        ...REQUIRED_COLUMNS[table],
      })),
    )
    if (rows.length > 0) {
      await client.db.insertInto(table).values(rows).execute()
    }
  }

  async function insertStatuses(statuses: Map<UnixTime, Status>) {
    const now = new Date()
    const rows = [...statuses].flatMap(([timestamp, status]) =>
      status
        ? {
            timestamp: UnixTime.toDate(timestamp),
            status,
            checkedAt: now,
            updatedAt: now,
          }
        : [],
    )
    if (rows.length > 0) {
      await client.db
        .insertInto('InteropAggregateStatus')
        .values(rows)
        .execute()
    }
  }

  async function getTimestamps(table: Table) {
    const rows = await client.db
      .selectFrom(table)
      .select('timestamp')
      .distinct()
      .orderBy('timestamp')
      .execute()
    return rows.map((row) => UnixTime.fromDate(row.timestamp))
  }

  async function getRowsRead(table: Table) {
    const { rows } = await sql<{ count: string }>`
      SELECT seq_tup_read + idx_tup_fetch AS count
      FROM pg_stat_xact_user_tables
      WHERE relid = ${`"${table}"`}::regclass
    `.execute(client.db)
    return Number(rows[0]?.count)
  }
})

function expectedToRemain(statuses: Map<UnixTime, Status>, cutoff: UnixTime) {
  const timestamps = [...statuses.keys()].sort((a, b) => a - b)
  return timestamps.filter((timestamp) => {
    const sameDay = timestamps.filter(
      (other) =>
        UnixTime.toStartOf(other, 'day') ===
        UnixTime.toStartOf(timestamp, 'day'),
    )
    const kept =
      sameDay.find((other) => statuses.get(other) === 'promoted') ?? sameDay[0]
    return timestamp >= cutoff || timestamp === kept
  })
}

function randomStatuses(random: () => number) {
  const statuses = new Map<UnixTime, Status>()
  const count = Math.floor(random() * 16)
  for (let i = 0; i < count; i++) {
    const status = (['promoted', 'blocked', undefined] as const)[
      Math.floor(random() * 3)
    ]
    statuses.set(randomTimestamp(random), status)
  }
  return statuses
}

/** The first, second or last hour, or the last second, of one of three days. */
function randomTimestamp(random: () => number): UnixTime {
  const day = START + Math.floor(random() * 3) * UnixTime.DAY
  const offsets = [
    0,
    UnixTime.HOUR,
    2 * UnixTime.HOUR,
    12 * UnixTime.HOUR,
    23 * UnixTime.HOUR,
    UnixTime.DAY - 1,
  ]
  return UnixTime(day + (offsets[Math.floor(random() * offsets.length)] ?? 0))
}

function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state * 48271) % 2147483647
    return state / 2147483647
  }
}
