import type { Logger } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'
import { ChainSpecificAddress, UnixTime, unique } from '@l2beat/shared-pure'
import chalk from 'chalk'
import path from 'path'
import type {
  DiscoveryChainConfig,
  DiscoveryModuleConfig,
} from '../config/types'
import {
  findEntrypointConsumers,
  ownsEntrypoints,
  printEntrypointConsumers,
} from '../utils/printEntrypointConsumers'
import type { Analysis } from './analysis/AddressAnalyzer'
import { TEMPLATES_PATH, TemplateService } from './analysis/TemplateService'
import type { ConfigReader } from './config/ConfigReader'
import type { ConfigRegistry } from './config/ConfigRegistry'
import type { DiscoveryPaths } from './config/getDiscoveryPaths'
import type { StructureConfig } from './config/StructureConfig'
import { makeEntryStructureConfig } from './config/structureUtils'
import type { AddressStats, BetweenLevels } from './engine/DiscoveryEngine'
import { getDiscoveryEngine } from './getDiscoveryEngine'
import { HandlerExecutor } from './handlers/HandlerExecutor'
import { OverwriteCacheWrapper } from './OverwriteCacheWrapper'
import { diffDiscovery } from './output/diffDiscovery'
import { printFrontier } from './output/printFrontier'
import { printTemplatization } from './output/printTemplatization'
import { saveDiscoveryResult } from './output/saveDiscoveryResult'
import { toDiscoveryOutput } from './output/toDiscoveryOutput'
import type { DiscoveryOutput } from './output/types'
import type { AllProviders } from './provider/AllProviders'
import type { DiscoveryCache } from './provider/DiscoveryCache'
import { SQLiteCache } from './provider/SQLiteCache'
import { type AllProviderStats, printProviderStats } from './provider/Stats'
import {
  gatherRequest,
  Templatizer,
  type TemplatizerSettings,
} from './templatizer/Templatizer'
import { getTemplatizerSettings } from './templatizer/templatizerSettings'

/**
 * The time `runDiscovery` reads the chains at. Exported so that a caller can
 * know it before discovery ends, and pass it in as `timestamp` to be sure.
 */
export function getDiscoveryTimestamp(
  configReader: ConfigReader,
  config: DiscoveryModuleConfig,
): UnixTime {
  // TODO(radomski): I don't know how to handle discovery on a block with different chains
  if (config.blockNumber !== undefined) {
    throw new Error('Discovery on a block is not supported yet')
    // const provider = new providers.StaticJsonRpcProvider(config.chain.rpcUrl)
    // return UnixTime.toDate(
    //   (await provider.getBlock(config.blockNumber)).timestamp,
    // )
  }

  const configuredTimestamp =
    config.timestamp ??
    (config.dev && configReader.hasDiscovery(config.project)
      ? configReader.readDiscovery(config.project).timestamp
      : undefined) ??
    UnixTime.now() - UnixTime.MINUTE

  return configuredTimestamp
}

function readProjectConfig(
  configReader: ConfigReader,
  config: DiscoveryModuleConfig,
): ConfigRegistry {
  if (config.maxDepth === undefined) {
    return configReader.readConfig(config.project)
  }
  return configReader.readConfig(config.project, { maxDepth: config.maxDepth })
}

export async function runDiscovery(
  paths: DiscoveryPaths,
  http: HttpClient,
  configReader: ConfigReader,
  config: DiscoveryModuleConfig,
  chainConfigs: DiscoveryChainConfig[],
  logger: Logger,
  sharedProviders?: AllProviders,
): Promise<void> {
  const projectConfig = readProjectConfig(configReader, config)

  const timestampDate = UnixTime.toDate(
    getDiscoveryTimestamp(configReader, config),
  )

  const { result, timestamp, usedBlockNumbers, providerStats, addressStats } =
    await discover(
      paths,
      chainConfigs,
      projectConfig,
      logger,
      timestampDate,
      http,
      config.overwriteCache,
      await getTemplatizerSettings(config, paths, configReader),
      sharedProviders,
    )

  const templatesFolder = path.join(paths.discovery, TEMPLATES_PATH)

  await saveDiscoveryResult(
    result,
    projectConfig,
    timestamp,
    usedBlockNumbers,
    logger,
    {
      paths,
      sourcesFolder: config.sourcesFolder,
      flatSourcesFolder: config.flatSourcesFolder,
      discoveryFilename: config.discoveryFilename,
      saveSources: config.saveSources,
      templatesFolder,
      projectDiscoveryFolder: configReader.getProjectPath(
        projectConfig.structure.name,
      ),
    },
  )

  if (ownsEntrypoints(projectConfig.structure)) {
    printEntrypointConsumers(
      logger,
      findEntrypointConsumers(configReader, config.project),
    )
  }

  if (config.printStats) {
    printProviderStats(logger, providerStats)
  }

  const templateService = new TemplateService(paths.discovery)

  printTemplatization(
    logger,
    result,
    !!config.verboseTemplatization,
    projectConfig.color,
    templateService,
  )

  if (addressStats.beyondMaxDepth.length > 0) {
    printFrontier(
      logger,
      result,
      addressStats.beyondMaxDepth,
      projectConfig.structure.maxDepth,
    )
  }

  if (addressStats.skipped > 0) {
    printMaxAddressesWarning(
      logger,
      addressStats.skipped,
      projectConfig.structure.maxAddresses,
    )
  }
}

function printMaxAddressesWarning(
  logger: Logger,
  skipped: number,
  maxAddresses: number,
) {
  const lines = [
    '  ⚠  WARNING — DISCOVERY IS INCOMPLETE  ⚠  ',
    '',
    `  maxAddresses limit reached: ${skipped} address${skipped === 1 ? '' : 'es'} were SKIPPED.`,
    '  These addresses were NOT analyzed and are MISSING from discovered.json.',
    '',
    `  FIX: raise "maxAddresses" (currently ${maxAddresses}) in the project config,`,
    '       then re-run discovery.',
  ]
  const width = lines.reduce((max, l) => Math.max(max, l.length), 0)
  const padded = lines.map((l) => ' ' + l.padEnd(width) + ' ')
  const blank = ' '.repeat(width + 2)
  const banner = [blank, ...padded, blank].map((l) => chalk.bgRed.white.bold(l))
  logger.info('')
  for (const line of banner) {
    logger.info(line)
  }
  logger.info('')
}

export async function dryRunDiscovery(
  paths: DiscoveryPaths,
  http: HttpClient,
  configReader: ConfigReader,
  config: DiscoveryModuleConfig,
  chainConfigs: DiscoveryChainConfig[],
  logger: Logger,
): Promise<void> {
  const now = UnixTime.now() - UnixTime.MINUTE
  const yesterday = now - UnixTime.DAY

  const projectConfig = readProjectConfig(configReader, config)

  const [discovered, discoveredYesterday] = await Promise.all([
    justDiscover(
      paths,
      chainConfigs,
      projectConfig,
      UnixTime.toDate(now),
      http,
      config.overwriteCache,
      logger,
    ),
    justDiscover(
      paths,
      chainConfigs,
      projectConfig,
      UnixTime.toDate(yesterday),
      http,
      config.overwriteCache,
      logger,
    ),
  ])

  const diff = diffDiscovery(discoveredYesterday.entries, discovered.entries)

  if (diff.length > 0) {
    console.log(JSON.stringify(diff, null, 2))
  } else {
    console.log('No changes!')
  }
}

async function justDiscover(
  paths: DiscoveryPaths,
  chainConfigs: DiscoveryChainConfig[],
  config: ConfigRegistry,
  timestampDate: Date,
  http: HttpClient,
  overwriteCache: boolean,
  logger: Logger,
): Promise<DiscoveryOutput> {
  const { result, timestamp, usedBlockNumbers } = await discover(
    paths,
    chainConfigs,
    config,
    logger,
    timestampDate,
    http,
    overwriteCache,
  )

  const templateService = new TemplateService(paths.discovery)

  return toDiscoveryOutput(
    templateService,
    config,
    timestamp,
    usedBlockNumbers,
    result,
  )
}

export async function discover(
  paths: DiscoveryPaths,
  chainConfigs: DiscoveryChainConfig[],
  config: ConfigRegistry,
  logger: Logger,
  timestampDate: Date | undefined,
  http: HttpClient,
  overwriteCache: boolean,
  templatizerSettings?: TemplatizerSettings,
  sharedProviders?: AllProviders,
): Promise<{
  result: Analysis[]
  timestamp: UnixTime
  usedBlockNumbers: Record<string, number>
  providerStats: Record<string, AllProviderStats>
  addressStats: AddressStats
}> {
  const { allProviders, discoveryEngine, templateService } = getDiscoveryEngine(
    paths,
    chainConfigs,
    sharedProviders ?? openCache(paths.cache, overwriteCache),
    http,
    logger,
  )
  const timestamp = UnixTime.fromDate(timestampDate ?? new Date())
  const { analyses: result, stats: addressStats } =
    await discoveryEngine.discover(
      allProviders,
      config.structure,
      timestamp,
      undefined,
      templatizerSettings === undefined
        ? undefined
        : templatizeBetweenLevels({
            templateService,
            allProviders,
            structure: config.structure,
            timestamp,
            settings: templatizerSettings,
            logger,
          }),
    )
  const chains = unique(
    result.map((c) => ChainSpecificAddress.longChain(c.address)),
  )

  const usedBlockNumbers: Record<string, number> = {}
  for (const chain of chains) {
    const provider = await allProviders.get(chain, timestamp)
    usedBlockNumbers[chain] = provider.blockNumber
  }

  return {
    result,
    timestamp,
    usedBlockNumbers,
    providerStats: allProviders.getStats(),
    addressStats,
  }
}

export function openCache(
  cachePath: string,
  overwriteCache: boolean,
): DiscoveryCache {
  const sqliteCache = new SQLiteCache(cachePath)
  return overwriteCache ? new OverwriteCacheWrapper(sqliteCache) : sqliteCache
}

interface TemplatizeContext {
  templateService: TemplateService
  allProviders: AllProviders
  structure: StructureConfig
  timestamp: UnixTime
  settings: TemplatizerSettings
  logger: Logger
}

/**
 * `--ai`: the templatizer runs between the levels of discovery, over every
 * contract found so far, one at a time. The engine then analyzes again each
 * contract a written template now applies to, and follows the relatives of
 * that analysis, not of the one made without the template. It shares the
 * analyzer's `TemplateService`, which then needs no second load.
 */
function templatizeBetweenLevels(context: TemplatizeContext): BetweenLevels {
  const templatizer = new Templatizer(
    context.templateService,
    new HandlerExecutor(),
    context.settings,
    context.logger.for('Templatizer'),
  )
  const requestFor = async (address: ChainSpecificAddress) =>
    gatherRequest(
      await context.allProviders.get(
        ChainSpecificAddress.longChain(address),
        context.timestamp,
      ),
      address,
      makeEntryStructureConfig(context.structure, address),
    )
  return async (analyses) => {
    await templatizer.templatizeDiscovered(analyses, requestFor)
  }
}
