import { sql } from 'kysely'
import type { DB, QueryBuilder } from '../kysely'

/**
 * Fingerprint of a small table's rows, computed without sending them.
 *
 * Postgres stamps every row version with the transaction that wrote it (xmin),
 * so hashing the primary key with xmin catches writes that skip our code. The
 * highest xmin or history id alone would miss a transaction that started
 * earlier but committed later than one already seen.
 */
export async function getTableVersion<T extends keyof DB & string>(
  db: QueryBuilder,
  table: T,
  primaryKey: (keyof DB[T] & string)[],
): Promise<string> {
  const key = sql.join(primaryKey.map((column) => sql.ref(column)))
  const { rows } = await sql<{ version: string }>`
    SELECT coalesce(
      sum(hashtextextended(concat_ws(':', ${key}, xmin::text), 0)), 0
    )::text AS version
    FROM ${sql.table(table)}
  `.execute(db)
  return rows[0]?.version ?? '0'
}
