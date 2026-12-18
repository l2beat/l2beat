import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { hashJson, type IRpcClient } from '@l2beat/shared'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { Indexer } from '../../../tools/uif/Indexer'
import type { IndexerService } from '../../../tools/uif/IndexerService'
import { createIndexerId } from '../../../tools/uif/indexerIdentity'
import { ManagedMultiIndexer } from '../../../tools/uif/multi/ManagedMultiIndexer'
import type { ConfigurationsDiff } from '../../../tools/uif/multi/mergeConfigurations'
import type {
  Configuration,
  SavedConfiguration,
} from '../../../tools/uif/multi/types'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import { UOPS_RULES_HASH } from '../services/uops/uopsRulesHash'
import { getClosedHeight } from './ClosedDayIndexer'
import { RpcShare } from './RpcShare'
import type { UopsBackfillNotifier } from './UopsBackfillNotifier'
import { checkHours, UopsRecount } from './UopsRecount'
import { type UopsBackfillRequest, validateBackfill } from './uopsBackfills'

interface Dependencies {
  db: Database
  parents: Indexer[]
  indexerService: IndexerService
  projectId: ProjectId
  rpc: IRpcClient
  adjustCountHash: string
  counter: BlockTxsCountService
  requests: UopsBackfillRequest[]
  notifier: UopsBackfillNotifier
}

/**
 * A request as saved. Every deployment that declares it has to produce the
 * same text, so the fields and their order are fixed here and defaults are
 * written out.
 */
interface Properties {
  id: string
  projectId: string
  firstDay: number
  lastDay: number
  allowDecrease: boolean
  cancelled: boolean
  rulesHash: string
  adjustCountHash: string
}

type Saved = SavedConfiguration<string>

/**
 * Not a failure: another deployment or a later attempt resolves it. A notice
 * is posted to the webhook as is, so it must not quote an RPC error.
 */
class NotYet extends Error {
  constructor(
    message: string,
    readonly notice?: string,
  ) {
    super(message)
  }
}

/**
 * Recounts the declared days of one project. The saved configurations are
 * every request any deployment has declared for it. A deployment never edits
 * or deletes them, and publishes a day only while it holds their lock and
 * runs every unfinished request that covers the day. Each request can forbid
 * a decrease, and a deployment that does not declare one cannot speak for it.
 */
export class UopsBackfillIndexer extends ManagedMultiIndexer<Properties> {
  private readonly id: string
  private readonly recount: UopsRecount
  /** The requests the update in progress recounts for */
  private running: Configuration<Properties>[] = []
  /** The requests its transaction moves past the day */
  private advancing: Configuration<Properties>[] = []
  private skipReason: string | undefined

  constructor(
    private readonly $: Dependencies,
    logger: Logger,
  ) {
    const configurations = $.requests.map((request) => {
      validateBackfill(request)
      assert(request.projectId === $.projectId, 'Wrong backfill project')
      const properties: Properties = {
        id: request.id,
        projectId: request.projectId,
        firstDay: request.firstDay,
        lastDay: request.lastDay,
        allowDecrease: request.allowDecrease ?? false,
        cancelled: request.cancelled ?? false,
        rulesHash: UOPS_RULES_HASH,
        adjustCountHash: $.adjustCountHash,
      }
      // ClosedDayIndexer reports the end of a day. Height D closes day D-1.
      return {
        id: hashJson(['uops-backfill', request.projectId, request.id]).slice(
          2,
          14,
        ),
        minHeight: UnixTime.toDays(request.firstDay) + 1,
        maxHeight: UnixTime.toDays(request.lastDay) + 1,
        properties,
      }
    })
    super(
      {
        name: 'uops_backfill',
        tags: { tag: $.projectId, project: $.projectId },
        db: $.db,
        parents: $.parents,
        indexerService: $.indexerService,
        configurations,
        updateRetryStrategy: Indexer.getInfiniteRetryStrategy(),
      },
      logger,
    )
    this.id = createIndexerId(this.options.name, $.projectId)
    this.recount = new UopsRecount({
      db: $.db,
      projectId: $.projectId,
      rpc: $.rpc,
      counter: $.counter,
      share: new RpcShare({ db: $.db, projectId: $.projectId, rpc: $.rpc }),
      rulesHash: `${UOPS_RULES_HASH}:${$.adjustCountHash}`,
    })
  }

  override async initialize() {
    const { db, notifier } = this.$
    const own = this.options.configurations
    const { state, saved } = await db.transaction(async () => {
      // Publication holds the same lock, so no request appears during one.
      const saved = await db.indexerConfiguration.lockByIndexerId(this.id)
      // A cancelled request is saved as finished. Deleting it would let a
      // deployment that still declares it start over.
      await db.indexerConfiguration.upsertMany(
        own
          .filter(
            (c) =>
              c.properties.cancelled &&
              !isFinished(saved.find((s) => s.id === c.id)),
          )
          .map((c) => ({
            ...c,
            indexerId: this.id,
            properties: JSON.stringify(c.properties),
            currentHeight: c.maxHeight,
          })),
      )
      return { state: await super.initialize(), saved }
    })
    for (const { id, properties } of own) {
      const row = saved.find((s) => s.id === id)
      if (
        row &&
        !properties.cancelled &&
        !isFinished(row) &&
        row.properties !== JSON.stringify(properties)
      ) {
        // Retrying cannot help: the days already published used other rules.
        await notifier.alert(
          properties,
          'incompatible',
          (row.currentHeight === null
            ? 'Not started'
            : 'Stopped after ' + toDate(row.currentHeight)) +
            '. The counting rules, the project adjustment or the declaration changed since it was first deployed. Set `cancelled: true` on it and declare the remaining days under a new ID. Until it is cancelled, no other entry publishes the days it covers.',
        )
      }
    }
    return state
  }

  override async updateSavedConfigurations(
    diff: ConfigurationsDiff<Properties>,
  ) {
    // Only add. What is saved pins the rules and range a request started
    // with, and an older deployment must not delete the requests it lacks.
    await super.updateSavedConfigurations({
      toAdd: diff.toAdd,
      toUpdate: [],
      toDelete: [],
      toTrimData: [],
      toWipeData: [],
    })
  }

  override async wipeData() {
    // Activity belongs to the live indexer.
  }

  override async update(from: number, to: number) {
    this.running = []
    this.advancing = []
    this.skipReason = undefined
    try {
      const height = await super.update(from, to)
      // Only now is the skip committed.
      if (this.skipReason !== undefined) {
        await this.alert(
          this.advancing,
          'skipped-' + from,
          `${toDate(from)} skipped. ${this.skipReason}`,
        )
      }
      return height
    } catch (error) {
      if (!(error instanceof NotYet)) {
        // RPC error details stay in the backend logs.
        await this.alert(
          this.running,
          'error-' + from,
          toDate(from) +
            ' failed. Check the backend logs. The indexer will retry.',
        )
      } else if (error.notice) {
        await this.alert(this.running, 'waiting-' + from, error.notice)
      }
      throw error
    }
  }

  override async updateConfigurationsCurrentHeight(height: number) {
    // UIF would advance every saved request that covers the day.
    if (this.advancing.length === 0) return
    await this.$.db.indexerConfiguration.updateCurrentHeights(
      this.id,
      height,
      this.advancing.map((c) => c.id),
    )
  }

  override async multiUpdate(from: number) {
    const day = (from - 1) * UnixTime.DAY
    const { db, projectId } = this.$

    const requests = this.requestsFor(
      from,
      await db.indexerConfiguration.getConfigurationsWithoutIndexerId(this.id),
    )
    if (requests.length === 0) return async () => from

    if (from > (await getClosedHeight(db, projectId))) {
      throw new NotYet('Live activity has not closed the day')
    }
    const rows = await db.activity.getByProjectAndTimeRange(projectId, [
      day - UnixTime.DAY,
      day + UnixTime.DAY,
    ])
    const row = rows.find((r) => r.timestamp === day)
    const hours = await db.hourlyActivity.getByProjectsAndTimeRange(
      [projectId],
      [day, day + UnixTime.DAY - 1],
    )
    const allowDecrease = requests.every((c) => c.properties.allowDecrease)
    const recounted = row && (await this.recount.run(row, rows, allowDecrease))

    return async () => {
      // Another deployment can finish, cancel or add a request during the RPC calls.
      const now = this.requestsFor(
        from,
        await db.indexerConfiguration.lockByIndexerId(this.id),
      )
      // The day ends in this transaction: published, skipped or already done.
      if (row) await db.uopsBackfillCheckpoint.deleteUpTo(projectId, row.end)
      if (now.length === 0) return from
      assert(
        now.length === requests.length,
        'Backfill requests changed during the recount',
      )

      // Live indexing can rebuild a day during the RPC calls. What was read
      // before them then says nothing about it, for a skip as for a count.
      const safe = await db.indexerState.lockSafeHeight(
        createIndexerId('activity_block_indexer', projectId),
      )
      const [current] = await db.activity.lockDay(projectId, day)
      assert(
        current?.start === row?.start &&
          current?.end === row?.end &&
          current?.count === row?.count &&
          current?.uopsCount === row?.uopsCount,
        'Daily activity changed',
      )
      // Hours pruned during the recount stay pruned.
      const retained = await db.hourlyActivity.lockDay(projectId, day)
      assert(
        retained.every((hour) =>
          hours.some(
            (h) =>
              h.timestamp === hour.timestamp &&
              h.count === hour.count &&
              h.uopsCount === hour.uopsCount,
          ),
        ),
        'Hourly activity changed',
      )
      assert(
        row
          ? safe !== undefined && row.end < safe
          : from <= (await getClosedHeight(db, projectId)),
        'Activity safe height regressed',
      )

      this.advancing = requests
      const published =
        typeof recounted === 'object'
          ? checkHours(recounted, retained, allowDecrease)
          : // A closed day without a row will never get one.
            (recounted ?? 'No published activity')
      if (typeof published === 'string') {
        this.skipReason = published
        // Logged before the cursor is saved, so no restart can lose the skip.
        this.logger.warn('Skipping a UOPS backfill day', {
          date: toDate(from),
          reason: this.skipReason,
          requests: requests.map((c) => c.properties.id),
        })
        return from
      }

      for (const [timestamp, { uopsCount }] of published.hours) {
        assert(
          await db.hourlyActivity.updateUopsCount(
            projectId,
            timestamp,
            uopsCount,
          ),
          'Lost locked hour',
        )
      }
      assert(
        await db.activity.updateUopsCount(projectId, day, published.uopsCount),
        'Lost locked day',
      )
      return from
    }
  }

  /**
   * The requests to recount a day for: those of this deployment that are
   * saved as declared here and have not passed the day. Refuses the day while
   * any other request waits for it: one this deployment does not declare, or
   * declares with other rules. Whoever runs that one could otherwise recount
   * the day again, over what was published here.
   */
  private requestsFor(from: number, saved: Saved[]) {
    const waiting = saved.filter(
      (s) =>
        s.minHeight <= from &&
        (s.maxHeight === null || from <= s.maxHeight) &&
        (s.currentHeight === null || s.currentHeight < from),
    )
    const run = this.options.configurations.filter((c) =>
      waiting.some(
        (s) => s.id === c.id && s.properties === JSON.stringify(c.properties),
      ),
    )
    this.running = run
    const others = waiting.filter((s) => !run.some((c) => c.id === s.id))
    if (run.length > 0 && others.length > 0) {
      throw new NotYet(
        'A request this deployment does not run covers the day',
        `${toDate(from)} is waiting. ${others.map(declaredId).join(', ')} also covers it, and this deployment does not declare it or declares it with other rules. A deployment that runs every entry publishes the day. To stop an entry, declare it with \`cancelled: true\`, restoring it first if it was deleted from the list.`,
      )
    }
    return run
  }

  private async alert(
    requests: Configuration<Properties>[],
    kind: string,
    detail: string,
  ) {
    for (const { properties } of requests) {
      await this.$.notifier.alert(properties, kind, detail)
    }
  }
}

function isFinished(saved: Saved | undefined) {
  return (
    saved !== undefined &&
    saved.currentHeight !== null &&
    saved.maxHeight !== null &&
    saved.currentHeight >= saved.maxHeight
  )
}

/** The day a height closes */
function toDate(height: number) {
  return UnixTime.toYYYYMMDD((height - 1) * UnixTime.DAY)
}

function declaredId(saved: Saved) {
  try {
    return String(JSON.parse(saved.properties).id)
  } catch {
    return saved.id
  }
}
