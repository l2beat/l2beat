import { DiscordClient, hashJson } from '@l2beat/shared'
import { assertUnreachable, UnixTime } from '@l2beat/shared-pure'
import { instrumentCoreFeatureRpcMetricsRun } from '../../tools/coreFeatureRpcMetrics'
import { IndexerService } from '../../tools/uif/IndexerService'
import type { ApplicationModule, ModuleDependencies } from '../types'
import { ClosedDayIndexer } from './backfill/ClosedDayIndexer'
import { UopsBackfillIndexer } from './backfill/UopsBackfillIndexer'
import { UopsBackfillNotifier } from './backfill/UopsBackfillNotifier'
import { supportsBackfill, UOPS_BACKFILLS } from './backfill/uopsBackfills'
import { BlockActivityIndexer } from './indexers/BlockActivityIndexer'
import { BlockTargetIndexer } from './indexers/BlockTargetIndexer'
import { DayActivityIndexer } from './indexers/DayActivityIndexer'
import { DayTargetIndexer } from './indexers/DayTargetIndexer'
import { HourActivityIndexer } from './indexers/HourActivityIndexer'
import { HourTargetIndexer } from './indexers/HourTargetIndexer'
import { SlotTargetIndexer } from './indexers/SlotTargetIndexer'
import type { ActivityIndexer } from './indexers/types'
import { HeadFollower } from './live/HeadFollower'
import { LiveActivityCleaner } from './live/LiveActivityCleaner'
import { RpcBlockFetcher } from './live/RpcBlockFetcher'
import { SealedBlockSource } from './live/SealedBlockSource'
import { StoredBlockSource } from './live/StoredBlockSource'
import { BlockTxsCountService } from './services/txs/BlockTxsCountService'
import { DayTxsCountService } from './services/txs/DayTxsCountService'
import { SlotTxsCountService } from './services/txs/SlotTxsCountService'
import { createActivityTrpcRouter } from './trpc/router'
import { SignatureDatabase } from './trpc/SignatureDatabase'
import { UopsCoverageCleaner } from './UopsCoverageCleaner'
import { UopsCoverageNotifier } from './UopsCoverageNotifier'
import { assessCount } from './utils/assessCount'

export function initActivityModule({
  config,
  logger,
  db: database,
  clock,
  providers,
}: ModuleDependencies): ApplicationModule | undefined {
  if (!config.activity) {
    logger.info('Activity module disabled')
    return
  }

  logger = logger.tag({ feature: 'activity', module: 'activity' })

  const indexerService = new IndexerService(database)

  const indexers: ActivityIndexer[] = []
  const uopsNotifications = config.notifications && config.notifications.uops
  const discord = uopsNotifications
    ? new DiscordClient(uopsNotifications.discordWebhookUrl)
    : undefined
  const backfillNotifier = new UopsBackfillNotifier(database, logger, discord)
  const unassigned = new Set(UOPS_BACKFILLS)
  const backfills: (ClosedDayIndexer | UopsBackfillIndexer)[] = []
  const headFollowers: HeadFollower[] = []
  const sealedBlockSources: SealedBlockSource[] = []

  for (const project of config.activity.projects) {
    const onTick = async (target: UnixTime, blockTarget?: number) => {
      await database.syncMetadata.setTargets('activity', [
        { id: project.id, target, blockTarget },
      ])
    }

    switch (project.activityConfig.type) {
      case 'block': {
        const blockTargetIndexer = new BlockTargetIndexer(
          logger,
          clock,
          providers.blockTimestamp,
          database,
          project,
          { onTick },
        )

        const provider = providers.activityBlock.getProvider(project.chainName)
        const blockSource = new BlockTxsCountService(
          {
            provider,
            projectId: project.id,
            assessCount: assessCount(project.activityConfig.adjustCount),
          },
          logger,
        )

        const rpc = providers.clients.rpcClients.find(
          (client) => client.chain === project.chainName,
        )
        const adjustCountHash = hashJson(
          project.activityConfig.adjustCount ?? null,
        )
        const requests = UOPS_BACKFILLS.filter(
          (r) => r.projectId === project.id,
        )
        if (
          requests.length &&
          rpc &&
          supportsBackfill(project, config.chainConfig)
        ) {
          for (const request of requests) unassigned.delete(request)
          const target = new ClosedDayIndexer(
            logger,
            clock,
            database,
            project.id,
          )
          backfills.push(
            target,
            new UopsBackfillIndexer(
              {
                db: database,
                indexerService,
                parents: [target],
                projectId: project.id,
                rpc,
                adjustCountHash,
                counter: blockSource,
                requests,
                notifier: backfillNotifier,
              },
              logger,
            ),
          )
        }
        const fetcher =
          project.followHead &&
          rpc &&
          new RpcBlockFetcher(
            rpc,
            providers.uops.getUopsAnalyzer(project.chainName),
            blockSource,
          )
        const headFollower =
          fetcher &&
          instrumentCoreFeatureRpcMetricsRun(
            new HeadFollower(
              {
                projectId: project.id,
                batchSize: project.activityConfig.batchSize ?? 100,
                configHash: adjustCountHash,
                fetcher,
                db: database,
              },
              logger,
            ),
            'activity.live',
            { chain: project.chainName, mode: 'head' },
          )

        // Other clients give no parent hash, which it needs to notice a reorg
        const sealedBlockSource =
          !fetcher && rpc
            ? new SealedBlockSource(
                {
                  projectId: project.id,
                  batchSize: project.activityConfig.batchSize ?? 100,
                  sealSeconds: clock.delayInSeconds,
                  source: blockSource,
                  db: database,
                },
                logger,
              )
            : undefined
        if (sealedBlockSource) sealedBlockSources.push(sealedBlockSource)

        const activityIndexer = new BlockActivityIndexer(
          {
            projectId: project.id,
            batchSize: project.activityConfig.batchSize ?? 100,
            minHeight: project.activityConfig.startBlock ?? 1,
            parents: [blockTargetIndexer],
            blockSource: fetcher
              ? new StoredBlockSource(
                  {
                    projectId: project.id,
                    db: database,
                    fallback: blockSource,
                    hashes: fetcher,
                  },
                  logger,
                )
              : (sealedBlockSource ?? blockSource),
            indexerService,
            db: database,
          },
          logger,
        )

        indexers.push(blockTargetIndexer, activityIndexer)
        if (headFollower) headFollowers.push(headFollower)
        break
      }

      case 'slot': {
        const slotTargetIndexer = new SlotTargetIndexer(
          logger,
          clock,
          providers.slotTimestamp,
          project,
          { onTick },
        )

        const provider = providers.svmBlock.getBlockProvider(project.chainName)
        const blockSource = new SlotTxsCountService(
          {
            provider,
            projectId: project.id,
          },
          logger,
        )

        const activityIndexer = new BlockActivityIndexer(
          {
            projectId: project.id,
            batchSize: project.activityConfig.batchSize ?? 100,
            minHeight: project.activityConfig.startSlot ?? 1,
            parents: [slotTargetIndexer],
            blockSource,
            indexerService,
            db: database,
          },
          logger,
        )

        indexers.push(slotTargetIndexer, activityIndexer)
        break
      }

      case 'day': {
        const dayTargetIndexer = new DayTargetIndexer(logger, clock, { onTick })

        const provider = providers.day.getDayProvider(project.chainName)
        const txsCountService = new DayTxsCountService({
          provider,
          projectId: project.id,
        })

        const activityIndexer = new DayActivityIndexer(
          {
            projectId: project.id,
            minHeight: UnixTime.toDays(
              UnixTime.toStartOf(project.activityConfig.sinceTimestamp, 'day'),
            ),
            parents: [dayTargetIndexer],
            txsCountService,
            indexerService,
            db: database,
            batchSize:
              project.activityConfig.batchSize ?? Number.POSITIVE_INFINITY,
            uncertaintyBuffer: project.activityConfig.resyncLastDays ?? 0,
          },
          logger,
        )

        indexers.push(dayTargetIndexer, activityIndexer)
        break
      }

      case 'hour': {
        const hourTargetIndexer = new HourTargetIndexer(logger, clock, {
          onTick,
        })

        const activityIndexer = new HourActivityIndexer(
          {
            projectId: project.id,
            minHeight:
              UnixTime.toStartOf(project.activityConfig.sinceTimestamp, 'day') /
              UnixTime.HOUR,
            parents: [hourTargetIndexer],
            provider: providers.day.getHourlyProvider(project.chainName),
            indexerService,
            db: database,
          },
          logger,
        )

        indexers.push(hourTargetIndexer, activityIndexer)
        break
      }

      default:
        assertUnreachable(project.activityConfig)
    }
  }

  // also with no follower, so blocks stored before it was turned off go too
  const cleaner = new LiveActivityCleaner(database, logger)
  const uopsCoverageCleaner = new UopsCoverageCleaner(database, logger)
  const uopsCoverageNotifier =
    uopsNotifications && discord
      ? new UopsCoverageNotifier(
          {
            clock,
            db: database,
            discord,
            projects: config.activity.projects,
            backofficeEnvironment: uopsNotifications.backofficeEnvironment,
          },
          logger,
        )
      : undefined

  return {
    trpc: {
      namespace: 'activity',
      trpcRouter: createActivityTrpcRouter({
        projects: config.activity.projects,
        signatures: new SignatureDatabase(),
      }),
    },
    start: async () => {
      await Promise.all(headFollowers.map((follower) => follower.initialize()))
      await Promise.all(
        [...indexers, ...backfills].map(async (indexer) => {
          await indexer.start()
        }),
      )
      for (const request of unassigned) {
        void backfillNotifier.alert(
          request,
          'unsupported',
          'Project is disabled or has no supported EVM block RPC.',
        )
      }
      cleaner.start()
      uopsCoverageCleaner.start()
      uopsCoverageNotifier?.start()
      for (const follower of headFollowers) {
        follower.start()
      }
      for (const source of sealedBlockSources) {
        source.start()
      }
    },
  }
}
