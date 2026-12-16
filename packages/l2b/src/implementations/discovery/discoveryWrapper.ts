import type { Logger } from '@l2beat/backend-tools'
import {
  type ConfigReader,
  createSharedProviders,
  type DiscoveryModuleConfig,
  type DiscoveryPaths,
  discover,
  generateEntrypointsCommand,
  getChainConfigs,
  getDiscoveryTimestamp,
  modelPermissionsCommand,
  type TemplateService,
} from '@l2beat/discovery'
import {
  assertProjectCanUpdateDiffHistory,
  settlePreviousDiscoveryOnFailure,
  startPreviousDiscovery,
  updateDiffHistory,
} from './updateDiffHistory'

export interface Options {
  logger: Logger
  configReader: ConfigReader
  description?: string
  templateService?: TemplateService
  paths?: DiscoveryPaths
  debug?: boolean
}

export async function discoverAndUpdateDiffHistory(
  config: DiscoveryModuleConfig,
  options: Options,
) {
  if (config.maxDepth === undefined) {
    // Reject unmerged watch entries before mutating discovered.json on disk.
    assertProjectCanUpdateDiffHistory(
      config.project,
      options.configReader,
      options.logger,
    )
  }
  const chainConfigs = getChainConfigs()
  const sharedProviders = createSharedProviders(
    chainConfigs,
    config.overwriteCache,
    options.logger,
  )
  // Fixed before discovery starts, so that the previous discovery, which
  // diffHistory compares against, can start now and run alongside it.
  const timestamp = getDiscoveryTimestamp(options.configReader, config)
  const timedConfig: DiscoveryModuleConfig = { ...config, timestamp }
  const previousDiscovery = mayStartPreviousDiscovery(config)
    ? startPreviousDiscovery(
        config.project,
        timestamp,
        config.overwriteCache,
        options.configReader,
        options.logger,
        sharedProviders,
      )
    : undefined
  await settlePreviousDiscoveryOnFailure(previousDiscovery, async () => {
    await discover(timedConfig, chainConfigs, options.logger, sharedProviders)
    await modelPermissionsCommand(
      config.project,
      options.configReader,
      options.templateService,
      options.paths,
      options.debug,
      options.logger,
    )
    if (config.maxDepth !== undefined) {
      options.logger.info(
        'discovered.json is partial (--max-depth), so diffHistory.md and entrypoints are left as they are; run without --max-depth before committing',
      )
      return
    }
    await updateDiffHistory(
      config.project,
      options.description,
      config.overwriteCache,
      options.logger,
      previousDiscovery,
    )
    await generateEntrypointsCommand(
      options.configReader,
      config.project,
      options.logger,
      {
        updateOnly: true,
        keepLegacy: true,
      },
    )
  })
}

/**
 * Whether the previous discovery may run alongside this one: it has to use
 * the configs and templates this one ends with, and `--ai` writes templates
 * while it runs. A depth-limited run and a dry run update no diffHistory.
 * diffHistory compares against discovered.json, which a run writing another
 * file leaves as it was, so its timestamp is not this run's.
 */
function mayStartPreviousDiscovery(config: DiscoveryModuleConfig): boolean {
  if (config.maxDepth !== undefined) {
    return false
  }
  if (config.discoveryFilename !== undefined) {
    return false
  }
  if (config.dryRun === true) {
    return false
  }
  if (config.ai === true || config.aiRevisit === true) {
    return false
  }
  return true
}
