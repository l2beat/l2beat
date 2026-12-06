import type { Logger } from '@l2beat/backend-tools'
import type { Database, LivePrivacyFlowsChain } from '@l2beat/database'
import { unique } from '@l2beat/shared-pure'
import type { Providers } from '../../../providers/Providers'
import { instrumentCoreFeatureRpcMetricsRun } from '../../../tools/coreFeatureRpcMetrics'
import type { PrivacyConfig } from '../types'
import { LivePrivacyFlowsLoop } from './LivePrivacyFlowsLoop'

const CHAINS: LivePrivacyFlowsChain[] = ['ethereum', 'base']

/** One Ethereum slot */
const INTERVAL_MS = 12_000

type FlowConfigs = Pick<PrivacyConfig, 'flowConfigs' | 'starknetFlowConfigs'>

export function createLivePrivacyFlowsLoops(
  config: FlowConfigs,
  db: Database,
  providers: Providers,
  logger: Logger,
): LivePrivacyFlowsLoop[] {
  return CHAINS.flatMap((chain) => {
    const projectIds = getLiveProjectIds(config, chain)
    if (projectIds.length === 0) return []

    const loop = new LivePrivacyFlowsLoop(
      {
        chain,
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
  })
}

/** A project with flows on another chain too would be live in part only. */
export function getLiveProjectIds(
  { flowConfigs, starknetFlowConfigs }: FlowConfigs,
  chain: LivePrivacyFlowsChain,
): string[] {
  const elsewhere = [...flowConfigs, ...starknetFlowConfigs]
    .filter((flow) => flow.chain !== chain)
    .map((flow) => flow.projectId)
  return unique(flowConfigs.map((flow) => flow.projectId)).filter(
    (projectId) => !elsewhere.includes(projectId),
  )
}
