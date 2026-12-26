import { sql } from 'kysely'
import type { DB, QueryBuilder } from '../kysely'

/**
 * Hash of a small table's contents, computed without sending the rows.
 *
 * It reads whole rows because cheaper marks can miss a change: the highest
 * history id skips a transaction that commits late, and a failover that loses
 * the last writes hands their transaction ids (xmin) out again.
 *
 * It hashes each row as text because Postgres combines the column hashes of
 * hash_record_extended linearly. Summed over rows, two tokens that swap their
 * values would cancel out.
 */
export async function getTableVersion(
  db: QueryBuilder,
  table: keyof DB & string,
): Promise<string> {
  const { rows } = await sql<{ version: string }>`
    SELECT coalesce(sum(hashtextextended(record::text, 0)), 0)::text AS version
    FROM ${sql.table(table)} AS record
  `.execute(db)
  return rows[0]?.version ?? '0'
}
