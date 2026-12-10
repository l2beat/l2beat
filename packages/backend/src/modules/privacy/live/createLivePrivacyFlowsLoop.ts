import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { unique } from '@l2beat/shared-pure'
import type { Providers } from '../../../providers/Providers'
import { instrumentCoreFeatureRpcMetricsRun } from '../../../tools/coreFeatureRpcMetrics'
import type { PrivacyConfig } from '../types'
import {
  LIVE_PRIVACY_FLOWS_CHAIN,
  LivePrivacyFlowsLoop,
} from './LivePrivacyFlowsLoop'

/** One Ethereum slot */
const INTERVAL_MS = 12_000

export function createLivePrivacyFlowsLoop(
  config: Pick<PrivacyConfig, 'flowConfigs' | 'starknetFlowConfigs'>,
  db: Database,
  providers: Providers,
  logger: Logger,
): LivePrivacyFlowsLoop | undefined {
  const projectIds = getLiveProjectIds(config)
  if (projectIds.length === 0) return undefined

  const chain = LIVE_PRIVACY_FLOWS_CHAIN
  const loop = new LivePrivacyFlowsLoop(
    {
      db,
      blockProvider: providers.block.getBlockProvider(chain),
      logsProvider: providers.logs.getLogsProvider(chain),
      rpcClient: providers.clients.getRpcClient(chain),
      configurations: config.flowConfigs
        .filter((flow) => projectIds.includes(flow.projectId))
        .map((flow) => ({
          id: flow.id,
          minHeight: flow.sinceTimestamp,
          maxHeight: null,
          properties: flow,
        })),
      intervalMs: INTERVAL_MS,
    },
    logger,
  )
  return instrumentCoreFeatureRpcMetricsRun(loop, 'privacy.liveFlows', {
    chain,
  })
}

/** A project with flows on another chain too would be live in part only. */
function getLiveProjectIds({
  flowConfigs,
  starknetFlowConfigs,
}: Pick<PrivacyConfig, 'flowConfigs' | 'starknetFlowConfigs'>): string[] {
  const elsewhere = [...flowConfigs, ...starknetFlowConfigs]
    .filter((flow) => flow.chain !== LIVE_PRIVACY_FLOWS_CHAIN)
    .map((flow) => flow.projectId)
  return unique(flowConfigs.map((flow) => flow.projectId)).filter(
    (projectId) => !elsewhere.includes(projectId),
  )
}
