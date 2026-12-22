import type { Env } from '@l2beat/backend-tools'
import { type ChainConfig, ProjectService } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import type { Config, DeploymentEnvironment } from './Config'
import { getChainConfig } from './chain/getChainConfig'
import { FeatureFlags } from './FeatureFlags'
import { getActivityConfig } from './features/activity'
import { getBackofficeConfig } from './features/backoffice'
import { getDaTrackingConfig } from './features/da'
import { getDaBeatConfig } from './features/dabeat'
import { getDefiTvlConfig } from './features/defiTvl'
import { getGasFeesConfig } from './features/gasFees'
import { getInteropFeatureConfig } from './features/interop'
import { getLiquidStakingConfig } from './features/liquidStaking'
import { getPostQuantumConfig } from './features/postQuantum'
import { getPrivacyConfig } from './features/privacy'
import { getTrackedTxsConfig } from './features/trackedTxs'
import { getTvsConfig } from './features/tvs'
import { getUpdateMonitorConfig } from './features/updateMonitor'
import { getWatchMonitorConfig } from './features/watchMonitor'
import { getGitCommitHash } from './getGitCommitHash'
import { getRpcStepDownOnThrottle } from './getRpcStepDownOnThrottle'

interface MakeConfigOptions {
  name: string
  deploymentEnv: DeploymentEnvironment
  isLocal?: boolean
  minTimestampOverride?: UnixTime
}

export async function makeConfig(
  env: Env,
  { name, deploymentEnv, isLocal, minTimestampOverride }: MakeConfigOptions,
): Promise<Config> {
  const ps = new ProjectService()

  const flags = new FeatureFlags(
    env.string('FEATURES', isLocal ? '' : '*'),
  ).append('status')

  const chains = (await ps.getProjects({ select: ['chainConfig'] })).map(
    (p) => p.chainConfig,
  )
  const activeChains = (
    await ps.getProjects({ select: ['chainConfig'], whereNot: ['archivedAt'] })
  ).map((p) => p.chainConfig)
  const isReadonly = env.boolean(
    'READONLY',
    // if we connect locally to production db, we want to be readonly!
    isLocal && !env.string('LOCAL_DB_URL').includes('localhost'),
  )

  const clockOffsetSeconds = UnixTime.HOUR

  return {
    name,
    isReadonly,
    clock: {
      minBlockTimestamp:
        minTimestampOverride ?? getEthereumMinTimestamp(chains),
      safeTimeOffsetSeconds: clockOffsetSeconds,
    },
    database: isLocal
      ? {
          connection: {
            connectionString: env.string('LOCAL_DB_URL'),
            application_name: 'BE-LOCAL',
            ssl: !env.string('LOCAL_DB_URL').includes('localhost')
              ? { rejectUnauthorized: false }
              : undefined,
          },
          enableQueryLogging: env.boolean('ENABLE_QUERY_LOGGING', false),
          connectionPoolSize: {
            // defaults used by knex
            min: 2,
            max: 10,
          },
          isReadonly,
        }
      : {
          enableQueryLogging: env.boolean('ENABLE_QUERY_LOGGING', false),
          connection: {
            connectionString: env.string('DATABASE_URL'),
            application_name: env.string('DATABASE_APP_NAME', 'BE-PROD'),
            ssl: { rejectUnauthorized: false },
          },
          connectionPoolSize: {
            // our heroku plan allows us for up to 400 open connections
            min: 20,
            max: env.integer('DATABASE_MAX_POOL_SIZE', 200),
          },
          isReadonly,
        },
    notifications:
      flags.isEnabled('notifications') &&
      getNotificationsConfig(env, flags, deploymentEnv),
    coingeckoApiKey: env.string('COINGECKO_API_KEY'),
    duneApiKey: env.optionalString('DUNE_API_KEY'),
    coingeckoApiUrl: env.optionalString('COINGECKO_API_URL'),
    api: {
      port: env.integer('PORT', isLocal ? 3001 : undefined),
      cache: {
        tvs: flags.isEnabled('cache', 'tvs'),
        liveness: flags.isEnabled('cache', 'liveness'),
      },
    },
    health: {
      startedAt: new Date().toISOString(),
      commitSha: env.string('DEPLOYMENT_COMMIT_SHA', getGitCommitHash()),
    },
    metricsAuth: isLocal
      ? false
      : {
          user: env.string('METRICS_AUTH_USER'),
          pass: env.string('METRICS_AUTH_PASS'),
        },
    tvs:
      flags.isEnabled('tvs') &&
      (await getTvsConfig(
        ps,
        flags,
        env.optionalInteger('TVS_SINCE_TIMESTAMP'),
      )),
    defiTvl:
      flags.isEnabled('defi-tvl') &&
      (await getDefiTvlConfig(
        ps,
        flags,
        env.string('DEFILLAMA_API_URL', 'https://api.llama.fi'),
      )),
    liquidStaking:
      flags.isEnabled('liquid-staking') &&
      (await getLiquidStakingConfig(ps, flags)),
    gasFees: flags.isEnabled('gas-fees') && getGasFeesConfig(env),
    postQuantum: flags.isEnabled('post-quantum') && getPostQuantumConfig(env),
    trackedTxsConfig:
      flags.isEnabled('tracked-txs') && (await getTrackedTxsConfig(ps, flags)),

    activity:
      flags.isEnabled('activity') && (await getActivityConfig(ps, env, flags)),
    lzOAppsEnabled: flags.isEnabled('lzOApps'),
    statusEnabled: flags.isEnabled('status'),
    updateMonitor:
      flags.isEnabled('updateMonitor') &&
      getUpdateMonitorConfig(env, flags, chains, isLocal),
    watchMonitor:
      flags.isEnabled('watchMonitor') &&
      getWatchMonitorConfig(env, flags, isLocal),
    implementationChangeReporterEnabled: flags.isEnabled(
      'implementationChangeReporter',
    ),
    flatSourceModuleEnabled: flags.isEnabled('flatSourcesModule'),
    chains: chains.map((x) => ({ name: x.name, chainId: x.chainId })),
    daBeat: flags.isEnabled('da-beat') && (await getDaBeatConfig(ps, flags)),
    cropAttestations: flags.isEnabled('crop-attestations') && {
      githubToken: env.optionalString('GITHUB_TOKEN'),
    },
    chainConfig: await getChainConfig(ps, env),
    beaconApi: {
      url: env.optionalString(['ETHEREUM_BEACON_API_URL']),
      callsPerMinute: env.integer(
        ['ETHEREUM_BEACON_API_CALLS_PER_MINUTE'],
        600,
      ),
      timeout: env.integer(['ETHEREUM_BEACON_API_TIMEOUT'], 10000),
    },
    da: flags.isEnabled('da') && (await getDaTrackingConfig(ps, env, flags)),
    blockSync: {
      delayFromTipInSeconds: env.integer(
        ['BLOCK_SYNC_DELAY_FROM_TIP_IN_SECONDS'],
        5 * 60,
      ),
      ethereumWsUrl: env.optionalString(['ETHEREUM_WS_URL']),
    },
    anomalies: flags.isEnabled('anomalies') && {
      anomaliesMinDuration: env.integer(
        'ANOMALIES_MIN_DURATION',
        60 * 60, // 1 hour
      ),
    },
    interop: await getInteropFeatureConfig(
      ps,
      env,
      flags,
      chains,
      activeChains,
    ),
    privacy:
      flags.isEnabled('privacy') &&
      (await getPrivacyConfig(ps, env, flags, chains)),
    backoffice: getBackofficeConfig(env, flags, isLocal),
    rpcStepDownOnThrottle: getRpcStepDownOnThrottle(env),
    // Must be last
    flags: flags.getResolved(),
  }
}

function getNotificationsConfig(
  env: Env,
  flags: FeatureFlags,
  deploymentEnv: DeploymentEnvironment,
): Config['notifications'] {
  const uopsWebhookUrl = env.optionalString(
    'NOTIFICATIONS_UOPS_DISCORD_WEBHOOK_URL',
  )
  return {
    updateMonitor: flags.isEnabled('notifications', 'updateMonitor') && {
      discordWebhookUrl: env.string(
        'NOTIFICATIONS_UPDATE_MONITOR_DISCORD_WEBHOOK_URL',
      ),
    },
    anomalies: flags.isEnabled('notifications', 'anomalies') && {
      discordWebhookUrl: env.string(
        'NOTIFICATIONS_ANOMALIES_DISCORD_WEBHOOK_URL',
      ),
    },
    interop: flags.isEnabled('notifications', 'interop') && {
      discordWebhookUrl: env.string(
        'NOTIFICATIONS_INTEROP_DISCORD_WEBHOOK_URL',
      ),
      backofficeEnvironment: deploymentEnv,
    },
    ethereumBlobs: flags.isEnabled('notifications', 'ethereumBlobs') && {
      discordWebhookUrl: env.string(
        'NOTIFICATIONS_ETHEREUM_BLOBS_DISCORD_WEBHOOK_URL',
      ),
    },
    // Optional, as deployments enable every flag by default and this one
    // shipped before its webhook existed
    uops: flags.isEnabled('notifications', 'uops') &&
      uopsWebhookUrl !== undefined && {
        discordWebhookUrl: uopsWebhookUrl,
        backofficeEnvironment: deploymentEnv,
      },
  }
}

function getEthereumMinTimestamp(chains: ChainConfig[]) {
  const minBlockTimestamp = chains.find(
    (c) => c.name === 'ethereum',
  )?.sinceTimestamp
  if (!minBlockTimestamp) {
    throw new Error('Missing minBlockTimestamp for ethereum')
  }
  return minBlockTimestamp
}
