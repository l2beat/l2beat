import type { Env } from '@l2beat/backend-tools'
import type {
  ChainConfig,
  PrivacyFlowSource,
  ProjectPrivacyApprovedList,
  ProjectPrivacyBucket,
  ProjectPrivacyInfo,
  ProjectPrivacyOnchainRelayerSource,
  ProjectPrivacyRailgunWakuRelayerSource,
  ProjectPrivacyToken,
  ProjectService,
} from '@l2beat/config'
import {
  getPrivacyAnonymitySetSources,
  getPrivacyBucketAddress,
  type PrivacyAnonymitySetSource,
} from '@l2beat/shared'
import {
  assert,
  assertUnreachable,
  ChainSpecificAddress,
  EthereumAddress,
  type UnixTime,
} from '@l2beat/shared-pure'
import { utils } from 'ethers'
import { PrivacyAnonymitySetIndexer } from '../../modules/privacy/indexers/PrivacyAnonymitySetIndexer'
import {
  APPROVED_LIST_EVENTS,
  PrivacyApprovedListIndexer,
} from '../../modules/privacy/indexers/PrivacyApprovedListIndexer'
import { PrivacyBlockTimestampIndexer } from '../../modules/privacy/indexers/PrivacyBlockTimestampIndexer'
import { PrivacyFlowIndexer } from '../../modules/privacy/indexers/PrivacyFlowIndexer'
import { PrivacyPriceIndexer } from '../../modules/privacy/indexers/PrivacyPriceIndexer'
import { PrivacyRelayerActivityIndexer } from '../../modules/privacy/indexers/PrivacyRelayerActivityIndexer'
import { StarknetPrivacyAnonymitySetIndexer } from '../../modules/privacy/indexers/StarknetPrivacyAnonymitySetIndexer'
import { StarknetPrivacyFlowIndexer } from '../../modules/privacy/indexers/StarknetPrivacyFlowIndexer'
import { PrivacyRelayerSampler } from '../../modules/privacy/PrivacyRelayerSampler'
import type {
  PrivacyAnonymitySetIndexerConfig,
  PrivacyAnonymitySetIndexerConfigProperties,
  PrivacyApprovedListIndexerConfig,
  PrivacyBlockTimestampConfig,
  PrivacyConfig,
  PrivacyFlowIndexerConfig,
  PrivacyLogTopicFilter,
  PrivacyPriceIndexerConfig,
  PrivacyRelayerActivityIndexerConfig,
  PrivacyRelayerSampleConfig,
  StarknetPrivacyAnonymitySetIndexerConfig,
  StarknetPrivacyFlowIndexerConfig,
} from '../../modules/privacy/types'
import { getPrivacyRelayerExtractor } from '../../modules/privacy/utils/extractPrivacyRelayerActivity'
import type { FeatureFlags } from '../FeatureFlags'

export async function getPrivacyConfig(
  ps: ProjectService,
  env: Env,
  flags: FeatureFlags,
  chainConfigs: ChainConfig[],
): Promise<PrivacyConfig | false> {
  const minTimestamp = env.integer('PRIVACY_MIN_TIMESTAMP', 0)

  const projectsWithPrivacy = await ps.getProjects({
    select: ['privacyInfo'],
  })

  const projects = projectsWithPrivacy
    .filter((project) => flags.isEnabled('privacy', project.id))
    .filter(
      (project) =>
        project.privacyInfo.tokens.some((token) => token.buckets.length > 0) ||
        getPrivacyAnonymitySetSources(project.privacyInfo).length > 0 ||
        project.privacyInfo.relayerTracking !== undefined ||
        project.privacyInfo.approvedList !== undefined,
    )
    .map((project) => ({
      projectId: project.id.toString(),
      privacyInfo: project.privacyInfo,
    }))

  if (projects.length === 0) {
    return false
  }

  const chainNames: ReadonlyMap<number, string> = new Map(
    chainConfigs.flatMap((chain) =>
      chain.chainId === undefined ? [] : [[chain.chainId, chain.name] as const],
    ),
  )

  const flowConfigs: PrivacyFlowIndexerConfig[] = []
  const anonymitySetConfigs: PrivacyAnonymitySetIndexerConfig[] = []
  const starknetAnonymitySetConfigs: StarknetPrivacyAnonymitySetIndexerConfig[] =
    []
  const starknetFlowConfigs: StarknetPrivacyFlowIndexerConfig[] = []
  const relayerConfigs: PrivacyRelayerActivityIndexerConfig[] = []
  const relayerSampleConfigs: PrivacyRelayerSampleConfig[] = []
  const approvedListConfigs: PrivacyApprovedListIndexerConfig[] = []
  for (const project of projects) {
    for (const source of getPrivacyAnonymitySetSources(project.privacyInfo)) {
      const config = toAnonymitySetConfig(
        project.projectId,
        source,
        minTimestamp,
      )
      if (config.extractor === 'strk20Deposit') {
        starknetAnonymitySetConfigs.push(config)
      } else {
        anonymitySetConfigs.push(config)
      }
    }

    for (const token of project.privacyInfo.tokens) {
      for (const bucket of token.buckets) {
        const configs = [
          toFlowConfig(
            project.projectId,
            bucket,
            'deposit',
            bucket.deposit,
            token.token,
            minTimestamp,
          ),
          ...[bucket.withdrawal, ...(bucket.additionalWithdrawals ?? [])].map(
            (source) =>
              toFlowConfig(
                project.projectId,
                bucket,
                'withdrawal',
                source,
                token.token,
                minTimestamp,
              ),
          ),
        ]
        for (const config of configs) {
          if (
            config.extractor === 'strk20Deposit' ||
            config.extractor === 'strk20Withdrawal'
          ) {
            starknetFlowConfigs.push(config)
          } else {
            flowConfigs.push(config)
          }
        }
      }
    }

    if (project.privacyInfo.approvedList) {
      approvedListConfigs.push(
        toApprovedListConfig(
          project.projectId,
          project.privacyInfo.approvedList,
          minTimestamp,
        ),
      )
    }

    const tracking = project.privacyInfo.relayerTracking
    if (tracking) {
      switch (tracking.type) {
        case 'onchainEvents':
          relayerConfigs.push(
            ...tracking.sources.map((source) =>
              toRelayerConfig(project.projectId, source, minTimestamp),
            ),
          )
          break
        case 'railgunWaku':
          relayerSampleConfigs.push(
            toRelayerSampleConfig(project.projectId, tracking, chainNames),
          )
          break
        default:
          assertUnreachable(tracking)
      }
    }
  }

  const priceIdMap = new Map<string, UnixTime>()
  for (const project of projects) {
    for (const token of project.privacyInfo.tokens) {
      if (token.buckets.length === 0) continue

      const priceId = token.token.priceId
      const sinceTimestamp = token.token.sinceTimestamp
      if (!priceId || !sinceTimestamp) continue

      const clamped = Math.max(sinceTimestamp, minTimestamp)
      const current = priceIdMap.get(priceId)
      priceIdMap.set(
        priceId,
        current === undefined ? clamped : Math.min(current, clamped),
      )
    }
  }

  const priceConfigs: PrivacyPriceIndexerConfig[] = Array.from(
    priceIdMap.entries(),
  ).map(([priceId, sinceTimestamp]) => {
    const config = { priceId, sinceTimestamp }
    return {
      id: PrivacyPriceIndexer.idToConfigurationId(config),
      ...config,
    }
  })

  const onchainConfigs = [
    ...flowConfigs,
    ...anonymitySetConfigs,
    ...starknetAnonymitySetConfigs,
    ...starknetFlowConfigs,
    ...relayerConfigs,
    ...approvedListConfigs,
  ]
  const chains = Array.from(
    new Set(onchainConfigs.map((config) => config.chain)),
  )

  const blockTimestampConfigs: PrivacyBlockTimestampConfig[] = chains.map(
    (chain) => {
      const sinceTimestamp = Math.min(
        ...onchainConfigs
          .filter((c) => c.chain === chain)
          .map((c) => c.sinceTimestamp),
      )
      const config = { chain, sinceTimestamp }
      return {
        id: PrivacyBlockTimestampIndexer.idToConfigurationId(config),
        ...config,
      }
    },
  )

  return {
    projects,
    anonymitySetConfigs,
    starknetAnonymitySetConfigs,
    flowConfigs,
    starknetFlowConfigs,
    relayerConfigs,
    approvedListConfigs,
    relayerSampleConfigs,
    priceConfigs,
    blockTimestampConfigs,
    chains,
    liveFlows: flags.isEnabled('privacy', 'liveFlows'),
  }
}

function toRelayerSampleConfig(
  projectId: string,
  source: ProjectPrivacyRailgunWakuRelayerSource,
  chainNames: ReadonlyMap<number, string>,
): PrivacyRelayerSampleConfig {
  const chain = chainNames.get(source.chainId)
  assert(chain, `No chain config for Railgun Waku chain id: ${source.chainId}`)

  const base = {
    projectId,
    chain,
    chainId: source.chainId,
    sinceTimestamp: source.sinceTimestamp,
  }

  return {
    id: PrivacyRelayerSampler.idToConfigurationId(base),
    ...base,
  }
}

function toApprovedListConfig(
  projectId: string,
  { registry, sinceTimestamp, extractor }: ProjectPrivacyApprovedList,
  minTimestamp: UnixTime,
): PrivacyApprovedListIndexerConfig {
  const base = {
    projectId,
    chain: ChainSpecificAddress.longChain(registry),
    address: ChainSpecificAddress.address(registry),
    sinceTimestamp: Math.max(sinceTimestamp, minTimestamp),
    event: APPROVED_LIST_EVENTS[extractor],
    extractor,
  }

  return {
    id: PrivacyApprovedListIndexer.idToConfigurationId(base),
    ...base,
  }
}

function toRelayerConfig(
  projectId: string,
  source: ProjectPrivacyOnchainRelayerSource,
  minTimestamp: UnixTime,
): PrivacyRelayerActivityIndexerConfig {
  const { address, sinceTimestamp, ...extractor } = source
  const base = {
    projectId,
    chain: ChainSpecificAddress.longChain(address),
    address: ChainSpecificAddress.address(address),
    sinceTimestamp: Math.max(sinceTimestamp, minTimestamp),
    event: getPrivacyRelayerExtractor(extractor).event,
    ...extractor,
  }

  return {
    id: PrivacyRelayerActivityIndexer.idToConfigurationId(base),
    ...base,
  }
}

function toAnonymitySetConfig(
  projectId: string,
  {
    bucketId,
    chain,
    address,
    sinceTimestamp,
    source,
  }: PrivacyAnonymitySetSource<ProjectPrivacyInfo>,
  minTimestamp: UnixTime,
): PrivacyAnonymitySetIndexerConfig | StarknetPrivacyAnonymitySetIndexerConfig {
  const base = {
    projectId,
    bucketId,
    chain,
    sinceTimestamp: Math.max(sinceTimestamp, minTimestamp),
  }
  if (source.extractor === 'strk20Deposit') {
    const config = { ...base, address, ...source }
    return {
      id: StarknetPrivacyAnonymitySetIndexer.idToConfigurationId(config),
      ...config,
    }
  }

  const config: PrivacyAnonymitySetIndexerConfigProperties = {
    ...base,
    address: EthereumAddress(address),
    ...source,
  }
  return {
    id: PrivacyAnonymitySetIndexer.idToConfigurationId(config),
    ...config,
  }
}

function toFlowConfig(
  projectId: string,
  bucket: ProjectPrivacyBucket,
  direction: 'deposit' | 'withdrawal',
  source: PrivacyFlowSource,
  token: ProjectPrivacyToken['token'],
  minTimestamp: UnixTime,
): PrivacyFlowIndexerConfig | StarknetPrivacyFlowIndexerConfig {
  const privacyAddress = getPrivacyBucketAddress(bucket.address)
  const base = {
    projectId,
    bucketId: bucket.id,
    direction,
    chain: privacyAddress.chain,
    address: privacyAddress.address,
    sinceTimestamp: Math.max(bucket.sinceTimestamp, minTimestamp),
    priceId: token.priceId,
    decimals: token.decimals,
  }
  if (
    source.extractor === 'strk20Deposit' ||
    source.extractor === 'strk20Withdrawal'
  ) {
    const config = { ...base, ...source }
    return {
      id: StarknetPrivacyFlowIndexer.idToConfigurationId(config),
      ...config,
    }
  }

  if (source.extractor === 'erc20Transfer') {
    // Transfer logs are emitted by the token contract, not by the pool.
    const config = {
      ...base,
      ...source,
      address: EthereumAddress(token.address),
      topics: getErc20TransferTopics(source.params),
    }
    return { id: PrivacyFlowIndexer.idToConfigurationId(config), ...config }
  }

  const config = {
    ...base,
    address: EthereumAddress(privacyAddress.address),
    ...source,
  }
  return { id: PrivacyFlowIndexer.idToConfigurationId(config), ...config }
}

/**
 * Transfer(address indexed from, address indexed to, uint256 value): the
 * from/to params become topic1/topic2 filters so the query returns only
 * transfers touching the pool instead of every transfer of the token.
 */
function getErc20TransferTopics(params: {
  from?: EthereumAddress
  to?: EthereumAddress
}): PrivacyLogTopicFilter {
  assert(
    params.from !== undefined || params.to !== undefined,
    'erc20Transfer source needs a from or to filter',
  )
  const topics = [addressTopic(params.from), addressTopic(params.to)]
  // Trailing wildcards do not change the query, so drop them to keep one
  // canonical shape per filter: `[pool]` rather than `[pool, null]`.
  while (topics.length > 0 && topics[topics.length - 1] === null) {
    topics.pop()
  }
  return topics
}

function addressTopic(address: EthereumAddress | undefined): string | null {
  if (address === undefined) return null
  return utils.hexZeroPad(address, 32).toLowerCase()
}
