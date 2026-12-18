import type { Logger } from '@l2beat/backend-tools'
import type { TvsToken } from '@l2beat/config'
import { COINGECKO_CORRECTIONS } from '@l2beat/config/build/global/coingeckoCorrections'
import type { Database, TokenMetadataRecord } from '@l2beat/database'
import { assert } from '@l2beat/shared-pure'
import { HourlyIndexer } from '../../tools/HourlyIndexer'
import type { Indexer } from '../../tools/uif/Indexer'
import { IndexerService } from '../../tools/uif/IndexerService'
import type { ApplicationModule, ModuleDependencies } from '../types'
import { BlockTimestampIndexer } from './indexers/BlockTimestampIndexer'
import { CirculatingSupplyAmountIndexer } from './indexers/CirculatingSupplyAmountIndexer'
import { OnchainAmountIndexer } from './indexers/OnchainAmountIndexer'
import { TokenValueIndexer } from './indexers/TokenValueIndexer'
import { TvsCleaner } from './indexers/TvsCleaner'
import { TvsPriceIndexer } from './indexers/TvsPriceIndexer'
import { ValueService } from './services/ValueService'
import { DBStorage } from './tools/DBStorage'
import { EthLockboxShareProvider } from './tools/EthLockboxShareProvider'
import { createAmountConfig } from './tools/extractPricesAndAmounts'
import { getTokenSyncRange } from './tools/getTokenSyncRange'
import { overwriteCorrectedHours } from './tools/overwriteCorrectedHours'
import { SyncOptimizer } from './tools/SyncOptimizer'
import { updateSyncMetadataTargets } from './tools/updateSyncMetadataTargets'
import { isOnchainAmountConfig, type ProjectTvsConfig } from './types'
export function initTvsModule({
  config,
  logger,
  db,
  providers,
  clock,
}: ModuleDependencies): ApplicationModule | undefined {
  if (!config.tvs) {
    logger.info('TvsModule disabled')
    return
  }

  logger = logger.tag({ feature: 'tvs', module: 'tvs' })

  logger.info('TVS config loaded', {
    projects: config.tvs.projects.length,
    prices: config.tvs.prices.length,
    amounts: config.tvs.amounts.length,
    chains: config.tvs.chains.length,
    tvsCleaner: config.tvs.cleaner,
    maxSources: config.tvs.projects.reduce(
      (prev, curr) =>
        prev < curr.amountSources.length ? curr.amountSources.length : prev,
      0,
    ),
  })

  const syncOptimizer = new SyncOptimizer(clock)
  const indexerService = new IndexerService(db)

  const { projects } = config.tvs
  const hourlyIndexer = new HourlyIndexer(logger, clock, {
    onTick: (targetTimestamp) =>
      updateSyncMetadataTargets(db, projects, targetTimestamp),
  })

  const priceIndexer = new TvsPriceIndexer(
    {
      parents: [hourlyIndexer],
      indexerService,
      configurations: config.tvs.prices.map((price) => ({
        // configurationId has to be 12 characters long so we cannot use the priceId directly
        id: price.id,
        minHeight: price.sinceTimestamp,
        maxHeight: price.untilTimestamp ?? null,
        properties: price,
      })),
      priceProvider: providers.price,
      coingeckoCorrections: COINGECKO_CORRECTIONS,
      syncOptimizer,
      db: db,
    },
    logger,
  )

  const amountIndexers = new Map<string, Indexer>()

  const circulatingSupplyConfigurations = config.tvs.amounts
    .filter((a) => a.type === 'circulatingSupply')
    .map((amount) => ({
      // configurationId has to be 12 characters long so we cannot use the apiId directly
      id: amount.id,
      minHeight: amount.sinceTimestamp,
      maxHeight: amount.untilTimestamp ?? null,
      properties: amount,
    }))

  if (circulatingSupplyConfigurations.length > 0) {
    const circulatingSupplyIndexer = new CirculatingSupplyAmountIndexer(
      {
        parents: [hourlyIndexer],
        indexerService,
        configurations: circulatingSupplyConfigurations,
        circulatingSupplyProvider: providers.circulatingSupply,
        coingeckoCorrections: COINGECKO_CORRECTIONS,
        syncOptimizer,
        db: db,
      },
      logger,
    )
    amountIndexers.set(
      CirculatingSupplyAmountIndexer.SOURCE(),
      circulatingSupplyIndexer,
    )
  }

  const blockTimestampIndexers = new Map<string, Indexer>()

  for (const block of config.tvs.blockTimestamps) {
    const blockTimestampIndexer = new BlockTimestampIndexer(
      {
        syncOptimizer,
        blockTimestampProvider: providers.blockTimestamp,
        parents: [hourlyIndexer],
        indexerService,
        configurations: [
          {
            id: block.configurationId,
            minHeight: block.sinceTimestamp,
            maxHeight: block.untilTimestamp ?? null,
            properties: block,
          },
        ],
        db: db,
      },
      logger,
    )
    blockTimestampIndexers.set(block.chainName, blockTimestampIndexer)
  }

  const onchainAmounts = config.tvs.amounts.filter(isOnchainAmountConfig)
  const ethLockboxShareProvider = new EthLockboxShareProvider((chain) =>
    providers.logs.getLogsProvider(chain),
  )

  for (const chain of config.tvs.chains) {
    const blockTimestampIndexer = blockTimestampIndexers.get(chain)
    assert(blockTimestampIndexer, `${chain}: No blockTimestampIndexer found`)

    const configurations = onchainAmounts.filter((a) => a.chain === chain)

    const amountIndexer = new OnchainAmountIndexer(
      {
        syncOptimizer,
        chain: chain,
        totalSupplyProvider: providers.totalSupply,
        starknetTotalSupplyProvider: providers.starknetTotalSupply,
        starknetBalanceProvider: providers.starknetBalance,
        balanceProvider: providers.balance,
        ethLockboxShareProvider,
        parents: [blockTimestampIndexer],
        indexerService,
        configurations: configurations.map((c) => ({
          id: createAmountConfig(c).id,
          minHeight: c.sinceTimestamp,
          maxHeight: c.untilTimestamp ?? null,
          properties: c,
        })),
        db: db,
      },
      logger,
    )
    amountIndexers.set(chain, amountIndexer)
  }

  const valueIndexers: Indexer[] = []

  for (const project of config.tvs.projects) {
    const dbStorage = new DBStorage(db, logger)
    const valueService = new ValueService(dbStorage, logger)

    const amountSources = project.amountSources.map((source) => {
      const indexer = amountIndexers.get(source)
      assert(indexer, `${project.projectId} no indexer found for ${source}`)
      return indexer
    })

    const tokensWithRanges = getTokensWithRanges(project.tokens)

    const tokenValueIndexer = new TokenValueIndexer(
      {
        syncOptimizer,
        valueService,
        dbStorage,
        project: project.projectId,
        storeEscrowValues: project.storeEscrowValues,
        maxTimestampsToProcessAtOnce: 500,
        parents: [priceIndexer, ...amountSources],
        indexerService,
        configurations: tokensWithRanges.map((t) => {
          return {
            id: TokenValueIndexer.idToConfigurationId(
              t,
              project.storeEscrowValues,
            ),
            minHeight: t.sinceTimestamp,
            maxHeight: t.untilTimestamp ?? null,
            properties: t,
          }
        }),
        db: db,
      },
      logger,
    )

    valueIndexers.push(tokenValueIndexer)
  }

  let cleaner: TvsCleaner | undefined
  if (config.tvs.cleaner) {
    cleaner = new TvsCleaner(
      {
        parents: [hourlyIndexer],
        indexerService,
        db,
        syncOptimizer,
        configurations: config.tvs.cleaner,
      },
      logger,
    )
  }

  const tvsConfig = config.tvs
  const tvsProjects = config.tvs.projects
  const start = async () => {
    await updateTokenMetadata(tvsProjects, db, logger)
    await overwriteCorrectedHours(
      COINGECKO_CORRECTIONS,
      tvsConfig,
      syncOptimizer,
      db,
      logger,
    )
    await hourlyIndexer.start()
    await priceIndexer.start()

    for (const indexer of Array.from(blockTimestampIndexers.values())) {
      await indexer.start()
    }

    for (const indexer of Array.from(amountIndexers.values())) {
      await indexer.start()
    }

    for (const indexer of valueIndexers) {
      await indexer.start()
    }

    if (cleaner) {
      await cleaner.start()
    }
  }

  return {
    start,
  }
}

function getTokensWithRanges(tokens: TvsToken[]) {
  return tokens.map((t) => {
    const { sinceTimestamp, untilTimestamp } = getTokenSyncRange(t)

    return {
      ...t,
      sinceTimestamp,
      untilTimestamp,
    }
  })
}

async function updateTokenMetadata(
  projects: ProjectTvsConfig[],
  db: Database,
  logger: Logger,
) {
  const records: TokenMetadataRecord[] = projects.flatMap((project) =>
    project.tokens.map((token) => {
      return {
        tokenId: token.id,
        projectId: project.projectId,
        source: token.source,
        category: token.category,
        isAssociated: token.isAssociated,
      }
    }),
  )
  await db.transaction(async () => {
    await db.tvsTokenMetadata.deleteAll()
    await db.tvsTokenMetadata.insertMany(records)
    logger.info('Token metadata updated', { count: records.length })
  })
}
