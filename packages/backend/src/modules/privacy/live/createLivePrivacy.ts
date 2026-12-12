import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import { unique } from '@l2beat/shared-pure'
import type { Providers } from '../../../providers/Providers'
import type { PrivacyConfig } from '../types'
import { LivePrivacyFlowsLoop } from './LivePrivacyFlowsLoop'
import {
  LIVE_PRIVACY_FLOWS_CHAIN,
  LivePrivacyIndexer,
} from './LivePrivacyIndexer'

export function createLivePrivacy(
  config: Pick<PrivacyConfig, 'flowConfigs' | 'starknetFlowConfigs'>,
  db: Database,
  providers: Providers,
  logger: Logger,
) {
  const projectIds = getLiveProjectIds(config)
  if (projectIds.length === 0) return undefined

  const chain = LIVE_PRIVACY_FLOWS_CHAIN
  const indexer = new LivePrivacyIndexer(
    providers.chainHeads.get(providers.clients.getRpcClient(chain)),
    db,
    config.flowConfigs
      .filter((flow) => projectIds.includes(flow.projectId))
      .map((flow) => ({
        id: flow.id,
        minHeight: flow.sinceTimestamp,
        maxHeight: null,
        properties: flow,
      })),
    logger,
  )
  const view = new LivePrivacyFlowsLoop(indexer, logger)
  return {
    async start() {
      await indexer.prepare()
      await indexer.start()
      view.start()
    },
  }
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
