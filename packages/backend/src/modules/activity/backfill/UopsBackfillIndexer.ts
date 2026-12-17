import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { hashJson, type IRpcClient } from '@l2beat/shared'
import { assert, type ProjectId, UnixTime } from '@l2beat/shared-pure'
import { Indexer } from '@l2beat/uif'
import type { IndexerService } from '../../../tools/uif/IndexerService'
import { createIndexerId } from '../../../tools/uif/indexerIdentity'
import { ManagedMultiIndexer } from '../../../tools/uif/multi/ManagedMultiIndexer'
import type { ConfigurationsDiff } from '../../../tools/uif/multi/mergeConfigurations'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { BlockTxsCountService } from '../services/txs/BlockTxsCountService'
import { UOPS_RULES_HASH } from '../services/uops/uopsRulesHash'
import type { UopsBackfillNotifier } from './UopsBackfillNotifier'
import { UopsRecount } from './UopsRecount'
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

type Properties = UopsBackfillRequest & {
  rulesHash: string
  adjustCountHash: string
}

export class UopsBackfillIndexer extends ManagedMultiIndexer<Properties> {
  private readonly recount: UopsRecount

  constructor(
    private readonly $: Dependencies,
    logger: Logger,
  ) {
    const configurations = $.requests.map((request) => {
      validateBackfill(request)
      assert(request.projectId === $.projectId, 'Wrong backfill project')
      // DayTargetIndexer reports the start of today. Height D closes day D-1.
      return {
        id: hashJson(['uops-backfill', request.projectId, request.id]).slice(
          2,
          14,
        ),
        minHeight: UnixTime.toDays(request.firstDay) + 1,
        maxHeight: UnixTime.toDays(request.lastDay) + 1,
        properties: {
          ...request,
          rulesHash: UOPS_RULES_HASH,
          adjustCountHash: $.adjustCountHash,
        },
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
    this.recount = new UopsRecount($.db, $.projectId, $.rpc, $.counter)
  }

  override async updateSavedConfigurations(
    diff: ConfigurationsDiff<Properties>,
  ) {
    // Pin the original rules and range. Changing a declaration requires a new ID.
    await super.updateSavedConfigurations({ ...diff, toUpdate: [] })
  }

  override async wipeData() {
    // Activity belongs to the live indexer. Removing a request only drops its cursor.
  }

  override async update(from: number, to: number) {
    try {
      return await super.update(from, to)
    } catch (error) {
      // Keep RPC error details in backend logs.
      for (const { properties } of this.findRange(from).configurations) {
        await this.$.notifier.alert(
          properties,
          'error-' + from,
          UnixTime.toYYYYMMDD((from - 1) * UnixTime.DAY) +
            ' failed. Check the backend logs. The indexer will retry.',
        )
      }
      throw error
    }
  }

  override async updateConfigurationsCurrentHeight(height: number) {
    // UIF advances every matching configuration. An older deployment must
    // never advance a newly added range that it hasn't recounted.
    await this.$.db.indexerConfiguration.updateCurrentHeights(
      createIndexerId(this.options.name, this.$.projectId),
      height,
      this.findRange(height).configurations.map((c) => c.id),
    )
  }

  override async multiUpdate(
    from: number,
    _to: number,
    configs: Configuration<Properties>[],
  ) {
    const day = (from - 1) * UnixTime.DAY
    const { db, projectId, notifier } = this.$
    const activityId = createIndexerId('activity_block_indexer', projectId)

    const saved = await db.indexerConfiguration.getByConfigurationIds(
      configs.map((c) => c.id),
    )
    for (const config of configs) {
      assert(
        saved.find((c) => c.id === config.id)?.properties ===
          JSON.stringify(config.properties),
        'Backfill rules or scope changed. Declare a new ID.',
      )
    }
    if (saved.every((c) => c.currentHeight !== null && c.currentHeight >= from))
      return async () => from

    const rows = await db.activity.getByProjectAndTimeRange(projectId, [
      day - UnixTime.DAY,
      day + UnixTime.DAY,
    ])
    const row = rows.find((r) => r.timestamp === day)
    const height = await this.$.indexerService.getSafeHeight(activityId)
    assert(
      row && height !== undefined && row.end < height,
      'Waiting for closed activity',
    )
    const hours = await db.hourlyActivity.getByProjectsAndTimeRange(
      [projectId],
      [day, day + UnixTime.DAY - 1],
    )
    const result = await this.recount.run(
      row,
      rows,
      hours,
      configs.every((c) => c.properties.allowDecrease),
    )

    if (typeof result === 'string') {
      for (const { properties } of configs) {
        await notifier.alert(
          properties,
          'skipped-' + from,
          UnixTime.toYYYYMMDD(day) + ' skipped. ' + result,
        )
      }
    }
    return async () => {
      // A second replica can finish or remove a request during the RPC calls.
      let pending = false
      for (const config of configs) {
        const current = await db.indexerConfiguration.lockById(config.id)
        assert(
          current && current.properties === JSON.stringify(config.properties),
          'Backfill configuration changed',
        )
        if (current.currentHeight === null || current.currentHeight < from)
          pending = true
      }
      if (!pending || typeof result === 'string') return from
      const safe = await db.indexerState.lockSafeHeight(activityId)
      assert(
        safe !== undefined && row.end < safe,
        'Activity safe height regressed',
      )
      const [current] = await db.activity.lockDay(projectId, day)
      assert(
        current &&
          current.start === row.start &&
          current.end === row.end &&
          current.count === row.count &&
          current.uopsCount === row.uopsCount,
        'Daily activity changed',
      )
      const retained = await db.hourlyActivity.lockDay(projectId, day)
      for (const hour of retained) {
        const original = hours.find((h) => h.timestamp === hour.timestamp)
        assert(
          original &&
            original.count === hour.count &&
            original.uopsCount === hour.uopsCount,
          'Hourly activity changed',
        )
        const count = result.hours.get(hour.timestamp)
        assert(
          count !== undefined &&
            (await db.hourlyActivity.updateUopsCount(
              projectId,
              hour.timestamp,
              count.uopsCount,
            )),
          'Lost locked hour',
        )
      }
      assert(
        await db.activity.updateUopsCount(projectId, day, result.uopsCount),
        'Lost locked day',
      )
      return from
    }
  }
}
