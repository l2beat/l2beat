import type { Logger } from '@l2beat/backend-tools'
import { createDatabase } from '@l2beat/database'
import { ApiServer } from './api/ApiServer'
import type { Config } from './config'
import { initActivityModule } from './modules/activity/ActivityModule'
import { createAnomaliesModule } from './modules/anomalies/AnomaliesModule'
import { createAppStateModule } from './modules/app-state/AppStateModule'
import { createBackofficeModule } from './modules/backoffice/BackofficeModule'
import { createBlockSyncModule } from './modules/block-sync/BlockSyncModule'
import { createCropAttestationsModule } from './modules/crop-attestations/CropAttestationsModule'
import { createDaBeatModule } from './modules/da-beat/DaBeatModule'
import { initDataAvailabilityModule } from './modules/data-availability/DataAvailabilityModule'
import { createDefiTvlModule } from './modules/defi-tvl/DefiTvlModule'
import { createFlatSourcesModule } from './modules/flat-sources/createFlatSourcesModule'
import { createGasFeesModule } from './modules/gas-fees/GasFeesModule'
import { createInteropModule } from './modules/interop/engine/InteropModule'
import { createLiquidStakingModule } from './modules/liquid-staking/LiquidStakingModule'
import { createPostQuantumModule } from './modules/post-quantum/PostQuantumModule'
import { createPrivacyModule } from './modules/privacy/PrivacyModule'
import { createTrackedTxsModule } from './modules/tracked-txs/TrackedTxsModule'
import { initTvsModule } from './modules/tvs/TvsModule'
import type { ApplicationModule, ModuleDependencies } from './modules/types'
import { createUpdateMonitorModule } from './modules/update-monitor/UpdateMonitorModule'
import { createWatchMonitorModule } from './modules/watch-monitor/WatchMonitorModule'
import { Providers } from './providers/Providers'
import { Clock } from './tools/Clock'
import { exitOnLostConnection } from './tools/exitOnLostConnection'

export class Application {
  start: () => Promise<void>

  constructor(config: Config, logger: Logger) {
    const appLogger = logger.for(this)
    appLogger.info('Initializing App')
    appLogger.info('Initializing DB', {
      poolSize: config.database.connectionPoolSize,
      appName: config.database.connection.application_name,
    })

    const db = createDatabase({
      ...config.database.connection,
      ...config.database.connectionPoolSize,
      onIdleConnectionError: exitOnLostConnection(logger.for('Database')),
    })
    const clock = new Clock(
      config.clock.minBlockTimestamp,
      config.clock.safeTimeOffsetSeconds,
    )
    const providers = new Providers(config, logger)
    const deps: ModuleDependencies = {
      config,
      logger,
      clock,
      providers,
      db,
      blockProcessors: [],
    }

    // Modules with TRPC
    const interopModule = createInteropModule(deps)
    const trackedTxsModule = createTrackedTxsModule(deps)
    const dataAvailabilityModule = initDataAvailabilityModule(deps)
    const appStateModule = createAppStateModule()

    const activityModule = initActivityModule(deps)

    const modulesWithTrpc = [
      appStateModule,
      interopModule,
      trackedTxsModule,
      dataAvailabilityModule,
      activityModule,
    ]

    const trpcContributions = modulesWithTrpc.flatMap((module) =>
      module?.trpc ? [module.trpc] : [],
    )
    const backofficeModule = createBackofficeModule({
      ...deps,
      trpcContributions,
    })

    // All-modules entrypoint
    const modules: (ApplicationModule | undefined)[] = [
      activityModule,
      dataAvailabilityModule,
      createUpdateMonitorModule(deps),
      createWatchMonitorModule(deps),
      createFlatSourcesModule(deps),
      trackedTxsModule,
      initTvsModule(deps),
      createDefiTvlModule(deps),
      createLiquidStakingModule(deps),
      createGasFeesModule(deps),
      createPostQuantumModule(deps),
      createPrivacyModule(deps),
      createDaBeatModule(deps),
      createCropAttestationsModule(deps),
      createAnomaliesModule(deps),

      interopModule,
      appStateModule,
      backofficeModule,

      // Last: other modules register block processors and load their state first
      createBlockSyncModule(deps),
    ]

    const apiServer = new ApiServer(
      config.api.port,
      logger,
      modules.flatMap((x) => x?.routers ?? []),
    )

    if (config.isReadonly) {
      this.start = async () => {
        appLogger.info('Starting in readonly mode')
        await apiServer.start()
      }
      return
    }

    this.start = async () => {
      appLogger.info('Starting', { features: config.flags })
      const unusedFlags = Object.values(config.flags)
        .filter((x) => !x.used)
        .map((x) => x.feature)
      if (unusedFlags.length > 0) {
        logger
          .for(this)
          .warn('Some feature flags are not used', { unusedFlags })
      }

      await apiServer.start()
      for (const module of modules) {
        await module?.start?.()
      }
      // Kibana alerts on a Starting with no Started after it (a hung module start)
      appLogger.info('Started')
    }
  }
}
