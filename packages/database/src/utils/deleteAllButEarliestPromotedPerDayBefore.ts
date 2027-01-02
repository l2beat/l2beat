import { UnixTime } from '@l2beat/shared-pure'
import { sql } from 'kysely'
import type { QueryBuilder } from '../kysely'

type AggregatedInteropTable =
  | 'AggregatedInteropTransfer'
  | 'AggregatedInteropToken'
  | 'AggregatedInteropDeployedToken'
  | 'AggregatedInteropTokensPair'

/**
 * Deletes snapshots before `timestamp`, keeping one per UTC day: the earliest
 * promoted one, or the earliest one if none of that day's snapshots is promoted.
 */
export async function deleteAllButEarliestPromotedPerDayBefore(
  db: QueryBuilder,
  tableName: AggregatedInteropTable,
  timestamp: UnixTime,
): Promise<number> {
  const day = sql`date_trunc('day', ${sql.ref('snapshot.timestamp')})`
  const result = await db
    // One index probe per snapshot, because DISTINCT reads every row. The probe
    // after the last snapshot adds a null.
    .withRecursive('snapshot', (qb) =>
      qb
        .selectFrom(tableName)
        .select((eb) =>
          eb.fn.min('timestamp').$castTo<Date | null>().as('timestamp'),
        )
        .unionAll((qb) =>
          qb
            .selectFrom('snapshot')
            .where('snapshot.timestamp', 'is not', null)
            .select((eb) =>
              eb
                .selectFrom(`${tableName} as next`)
                .whereRef('next.timestamp', '>', 'snapshot.timestamp')
                .select((eb) => eb.fn.min('next.timestamp').as('timestamp'))
                .as('timestamp'),
            ),
        ),
    )
    .with('kept', (qb) =>
      qb
        .selectFrom('snapshot')
        .leftJoin(
          'InteropAggregateStatus',
          'InteropAggregateStatus.timestamp',
          'snapshot.timestamp',
        )
        .where('snapshot.timestamp', 'is not', null)
        .distinctOn(day)
        .select('snapshot.timestamp')
        .orderBy(day)
        .orderBy((eb) =>
          eb('InteropAggregateStatus.status', 'is distinct from', 'promoted'),
        )
        .orderBy('snapshot.timestamp'),
    )
    .deleteFrom(tableName)
    // An array, so the planner uses the index. It could join a subquery by
    // scanning the whole table.
    .where('timestamp', '=', (eb) =>
      eb.fn.any(
        sql<Date[]>`array(${eb
          .selectFrom('snapshot')
          .where('snapshot.timestamp', '<', UnixTime.toDate(timestamp))
          .where('snapshot.timestamp', 'not in', (qb) =>
            qb.selectFrom('kept').select('kept.timestamp'),
          )
          .select('snapshot.timestamp')})`,
      ),
    )
    .executeTakeFirst()
  return Number(result.numDeletedRows)
}
