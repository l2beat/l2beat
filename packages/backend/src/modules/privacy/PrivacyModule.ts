import { HttpClient } from '@l2beat/shared'
import { assert, UnixTime } from '@l2beat/shared-pure'
import { DailyIndexer } from '../../tools/DailyIndexer'
import { HourlyIndexer } from '../../tools/HourlyIndexer'
import type { Indexer } from '../../tools/uif/Indexer'
import { IndexerService } from '../../tools/uif/IndexerService'
import type { ApplicationModule, ModuleDependencies } from '../types'
import { ApprovedListProvider } from './approved-list/ApprovedListProvider'
import { PrivacyAnonymitySetIndexer } from './indexers/PrivacyAnonymitySetIndexer'
import { PrivacyApprovedListIndexer } from './indexers/PrivacyApprovedListIndexer'
import { PrivacyBlockTimestampIndexer } from './indexers/PrivacyBlockTimestampIndexer'
import { PrivacyFlowIndexer } from './indexers/PrivacyFlowIndexer'
import { PrivacyPriceIndexer } from './indexers/PrivacyPriceIndexer'
import { PrivacyRelayerActivityIndexer } from './indexers/PrivacyRelayerActivityIndexer'
import { StarknetPrivacyAnonymitySetIndexer } from './indexers/StarknetPrivacyAnonymitySetIndexer'
import { StarknetPrivacyFlowIndexer } from './indexers/StarknetPrivacyFlowIndexer'
import { createLivePrivacyFlowsLoop } from './live/createLivePrivacyFlowsLoop'
import { PrivacyRelayerSampler } from './PrivacyRelayerSampler'
import { RailgunBroadcasterProvider } from './railgun/RailgunBroadcasterProvider'
import type {
  PrivacyAnonymitySetIndexerConfig,
  PrivacyApprovedListIndexerConfig,
  PrivacyFlowIndexerConfig,
  PrivacyRelayerActivityIndexerConfig,
  StarknetPrivacyAnonymitySetIndexerConfig,
  StarknetPrivacyFlowIndexerConfig,
} from './types'
import { getPrivacyBucketIds } from './utils/getPrivacyBucketIds'

export function createPrivacyModule({
  config,
  logger,
  db,
  providers,
  clock,
}: ModuleDependencies): ApplicationModule | undefined {
  if (!config.privacy) {
    logger.info('PrivacyModule disabled')
    return
  }

  logger = logger.tag({ feature: 'privacy', module: 'privacy' })
  const indexerService = new IndexerService(db)
  const indexers: Indexer[] = []

  const bucketIds = getPrivacyBucketIds([
    ...config.privacy.flowConfigs,
    ...config.privacy.starknetFlowConfigs,
  ])
  const hourlyIndexer = new HourlyIndexer(logger, clock, {
    // One row per bucket: the flow indexers write how far each is synced.
    onTick: async (targetTimestamp) => {
      await db.syncMetadata.setTargets(
        'privacy',
        bucketIds.map((id) => ({ id, target: targetTimestamp })),
      )
    },
  })
  const dailyIndexer = new DailyIndexer(logger, clock)
  const priceIndexer =
    config.privacy.priceConfigs.length > 0
      ? new PrivacyPriceIndexer(
          {
            parents: [hourlyIndexer],
            indexerService,
            configurations: config.privacy.priceConfigs.map((priceConfig) => ({
              id: priceConfig.id,
              minHeight: UnixTime.toStartOf(priceConfig.sinceTimestamp, 'hour'),
              maxHeight: null,
              properties: priceConfig,
            })),
            priceProvider: providers.price,
            db,
          },
          logger,
        )
      : undefined

  const flowConfigsByChain = new Map<string, PrivacyFlowIndexerConfig[]>()
  for (const flowConfig of config.privacy.flowConfigs) {
    flowConfigsByChain.set(flowConfig.chain, [
      ...(flowConfigsByChain.get(flowConfig.chain) ?? []),
      flowConfig,
    ])
  }

  const anonymitySetConfigsByChain = new Map<
    string,
    PrivacyAnonymitySetIndexerConfig[]
  >()
  for (const anonymitySetConfig of config.privacy.anonymitySetConfigs) {
    anonymitySetConfigsByChain.set(anonymitySetConfig.chain, [
      ...(anonymitySetConfigsByChain.get(anonymitySetConfig.chain) ?? []),
      anonymitySetConfig,
    ])
  }

  const starknetAnonymitySetConfigsByChain = new Map<
    string,
    StarknetPrivacyAnonymitySetIndexerConfig[]
  >()
  for (const anonymitySetConfig of config.privacy.starknetAnonymitySetConfigs) {
    starknetAnonymitySetConfigsByChain.set(anonymitySetConfig.chain, [
      ...(starknetAnonymitySetConfigsByChain.get(anonymitySetConfig.chain) ??
        []),
      anonymitySetConfig,
    ])
  }

  const starknetFlowConfigsByChain = new Map<
    string,
    StarknetPrivacyFlowIndexerConfig[]
  >()
  for (const flowConfig of config.privacy.starknetFlowConfigs) {
    starknetFlowConfigsByChain.set(flowConfig.chain, [
      ...(starknetFlowConfigsByChain.get(flowConfig.chain) ?? []),
      flowConfig,
    ])
  }

  const relayerConfigsByChain = new Map<
    string,
    PrivacyRelayerActivityIndexerConfig[]
  >()
  for (const relayerConfig of config.privacy.relayerConfigs) {
    relayerConfigsByChain.set(relayerConfig.chain, [
      ...(relayerConfigsByChain.get(relayerConfig.chain) ?? []),
      relayerConfig,
    ])
  }

  const approvedListConfigsByChain = new Map<
    string,
    PrivacyApprovedListIndexerConfig[]
  >()
  for (const approvedListConfig of config.privacy.approvedListConfigs) {
    approvedListConfigsByChain.set(approvedListConfig.chain, [
      ...(approvedListConfigsByChain.get(approvedListConfig.chain) ?? []),
      approvedListConfig,
    ])
  }
  const approvedListProvider = new ApprovedListProvider(
    new HttpClient(),
    logger,
  )

  for (const blockTimestampConfig of config.privacy.blockTimestampConfigs) {
    const sinceTimestamp = UnixTime.toStartOf(
      blockTimestampConfig.sinceTimestamp,
      'hour',
    )
    const flowConfigs = flowConfigsByChain.get(blockTimestampConfig.chain) ?? []
    const anonymitySetConfigs =
      anonymitySetConfigsByChain.get(blockTimestampConfig.chain) ?? []
    const starknetAnonymitySetConfigs =
      starknetAnonymitySetConfigsByChain.get(blockTimestampConfig.chain) ?? []
    const starknetFlowConfigs =
      starknetFlowConfigsByChain.get(blockTimestampConfig.chain) ?? []
    const relayerConfigs =
      relayerConfigsByChain.get(blockTimestampConfig.chain) ?? []
    const approvedListConfigs =
      approvedListConfigsByChain.get(blockTimestampConfig.chain) ?? []
    const blockProvider = providers.block.getBlockProvider(
      blockTimestampConfig.chain,
    )
    const blockTimestampIndexer = new PrivacyBlockTimestampIndexer(
      {
        parents: [hourlyIndexer],
        indexerService,
        blockTimestampProvider: providers.blockTimestamp,
        configurations: [
          {
            id: blockTimestampConfig.id,
            minHeight: sinceTimestamp,
            maxHeight: null,
            properties: { ...blockTimestampConfig, sinceTimestamp },
          },
        ],
        db,
      },
      logger,
    )

    indexers.push(blockTimestampIndexer)

    if (anonymitySetConfigs.length > 0) {
      indexers.push(
        new PrivacyAnonymitySetIndexer(
          {
            chain: blockTimestampConfig.chain,
            parents: [blockTimestampIndexer, dailyIndexer],
            indexerService,
            blockProvider,
            logsProvider: providers.logs.getLogsProvider(
              blockTimestampConfig.chain,
            ),
            rpcClient: providers.clients.getRpcClient(
              blockTimestampConfig.chain,
            ),
            configurations: anonymitySetConfigs.map((anonymitySetConfig) => ({
              id: anonymitySetConfig.id,
              minHeight: anonymitySetConfig.sinceTimestamp,
              maxHeight: null,
              properties: anonymitySetConfig,
            })),
            db,
          },
          logger,
        ),
      )
    }

    if (flowConfigs.length > 0) {
      assert(priceIndexer, 'Privacy flow configs require a price indexer')
      indexers.push(
        new PrivacyFlowIndexer(
          {
            chain: blockTimestampConfig.chain,
            parents: [priceIndexer, blockTimestampIndexer],
            indexerService,
            blockProvider,
            logsProvider: providers.logs.getLogsProvider(
              blockTimestampConfig.chain,
            ),
            rpcClient: providers.clients.getRpcClient(
              blockTimestampConfig.chain,
            ),
            configurations: flowConfigs.map((flowConfig) => ({
              id: flowConfig.id,
              minHeight: flowConfig.sinceTimestamp,
              maxHeight: null,
              properties: flowConfig,
            })),
            db,
          },
          logger,
        ),
      )
    }

    if (starknetAnonymitySetConfigs.length > 0) {
      indexers.push(
        new StarknetPrivacyAnonymitySetIndexer(
          {
            chain: blockTimestampConfig.chain,
            parents: [blockTimestampIndexer],
            indexerService,
            blockProvider,
            starknetClient: providers.clients.getStarknetClient(
              blockTimestampConfig.chain,
            ),
            configurations: starknetAnonymitySetConfigs.map(
              (anonymitySetConfig) => ({
                id: anonymitySetConfig.id,
                minHeight: anonymitySetConfig.sinceTimestamp,
                maxHeight: null,
                properties: anonymitySetConfig,
              }),
            ),
            db,
          },
          logger,
        ),
      )
    }

    if (starknetFlowConfigs.length > 0) {
      assert(
        priceIndexer,
        'Starknet privacy flow configs require a price indexer',
      )
      indexers.push(
        new StarknetPrivacyFlowIndexer(
          {
            chain: blockTimestampConfig.chain,
            parents: [priceIndexer, blockTimestampIndexer],
            indexerService,
            blockProvider,
            starknetClient: providers.clients.getStarknetClient(
              blockTimestampConfig.chain,
            ),
            configurations: starknetFlowConfigs.map((flowConfig) => ({
              id: flowConfig.id,
              minHeight: flowConfig.sinceTimestamp,
              maxHeight: null,
              properties: flowConfig,
            })),
            db,
          },
          logger,
        ),
      )
    }

    if (approvedListConfigs.length > 0) {
      indexers.push(
        new PrivacyApprovedListIndexer(
          {
            chain: blockTimestampConfig.chain,
            parents: [blockTimestampIndexer],
            indexerService,
            blockProvider,
            logsProvider: providers.logs.getLogsProvider(
              blockTimestampConfig.chain,
            ),
            listProvider: approvedListProvider,
            configurations: approvedListConfigs.map((approvedListConfig) => ({
              id: approvedListConfig.id,
              minHeight: approvedListConfig.sinceTimestamp,
              maxHeight: null,
              properties: approvedListConfig,
            })),
            db,
          },
          logger,
        ),
      )
    }

    if (relayerConfigs.length > 0) {
      indexers.push(
        new PrivacyRelayerActivityIndexer(
          {
            rpcClient: providers.clients.getRpcClient(
              blockTimestampConfig.chain,
            ),
            chain: blockTimestampConfig.chain,
            parents: [blockTimestampIndexer],
            indexerService,
            blockProvider,
            logsProvider: providers.logs.getLogsProvider(
              blockTimestampConfig.chain,
            ),
            configurations: relayerConfigs.map((relayerConfig) => ({
              id: relayerConfig.id,
              minHeight: relayerConfig.sinceTimestamp,
              maxHeight: null,
              properties: relayerConfig,
            })),
            db,
          },
          logger,
        ),
      )
    }
  }

  const sampler =
    config.privacy.relayerSampleConfigs.length > 0
      ? new PrivacyRelayerSampler(
          {
            clock,
            configurations: config.privacy.relayerSampleConfigs,
            provider: new RailgunBroadcasterProvider(logger),
            db,
          },
          logger,
        )
      : undefined

  const liveFlowsLoop = config.privacy.liveFlows
    ? createLivePrivacyFlowsLoop(config.privacy, db, providers, logger)
    : undefined

  logger.info('Privacy config loaded', {
    projects: config.privacy.projects.length,
    flowConfigs: config.privacy.flowConfigs.length,
    anonymitySetConfigs: config.privacy.anonymitySetConfigs.length,
    starknetAnonymitySetConfigs:
      config.privacy.starknetAnonymitySetConfigs.length,
    starknetFlowConfigs: config.privacy.starknetFlowConfigs.length,
    relayerConfigs: config.privacy.relayerConfigs.length,
    approvedListConfigs: config.privacy.approvedListConfigs.length,
    relayerSampleConfigs: config.privacy.relayerSampleConfigs.length,
    priceConfigs: config.privacy.priceConfigs.length,
    chains: config.privacy.chains.length,
    liveFlows: config.privacy.liveFlows,
  })

  const hasOnchainIndexers = priceIndexer !== undefined || indexers.length > 0

  return {
    start: async () => {
      logger = logger.for('PrivacyModule')
      logger.info('Starting...')
      if (hasOnchainIndexers) {
        await hourlyIndexer.start()
        await dailyIndexer.start()
        await priceIndexer?.start()
        for (const indexer of indexers) {
          await indexer.start()
        }
      }
      sampler?.start()
      liveFlowsLoop?.start()
    },
  }
}
