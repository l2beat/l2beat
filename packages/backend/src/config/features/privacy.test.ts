import { Env } from '@l2beat/backend-tools'
import {
  type ChainConfig,
  type PrivacyFlowSource,
  type ProjectPrivacyBucket,
  type ProjectPrivacyToken,
  ProjectService,
} from '@l2beat/config'
import { createPrivacyAnonymitySetConfigurationId } from '@l2beat/shared'
import {
  ChainSpecificAddress,
  EthereumAddress,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import {
  APPROVED_LIST_EVENTS,
  PrivacyApprovedListIndexer,
} from '../../modules/privacy/indexers/PrivacyApprovedListIndexer'
import { PrivacyRelayerSampler } from '../../modules/privacy/PrivacyRelayerSampler'
import { ERC20_TRANSFER_TOPIC } from '../../modules/privacy/utils/erc20'
import { FeatureFlags } from '../FeatureFlags'
import { getPrivacyConfig } from './privacy'

const ps = new ProjectService()
const env = new Env({})
const POOL = EthereumAddress('0x1111111111111111111111111111111111111111')
const TOKEN = EthereumAddress('0x2222222222222222222222222222222222222222')

describe(getPrivacyConfig.name, () => {
  it('indexes additional withdrawals of a bucket next to its single deposit', async () => {
    const configs = await getFlowConfigs({
      deposit: {
        event: '0xdeposit',
        extractor: 'fixedAmount',
        params: { amount: '1' },
      },
      withdrawal: {
        event: '0xclose',
        extractor: 'fixedAmount',
        params: { amount: '1' },
      },
      additionalWithdrawals: [
        {
          event: '0xescape',
          extractor: 'fixedAmount',
          params: { amount: '1' },
        },
      ],
    })

    const deposits = configs.filter((c) => c.direction === 'deposit')
    const withdrawals = configs.filter((c) => c.direction === 'withdrawal')
    expect(deposits).toHaveLength(1)
    expect(withdrawals.map((c) => c.event)).toEqual(['0xclose', '0xescape'])
    expect(configs.map((c) => c.bucketId)).toEqual([
      'bucket',
      'bucket',
      'bucket',
    ])
    expect(new Set(configs.map((c) => c.id)).size).toEqual(3)
  })

  it('returns false if enabled privacy projects have no tracked buckets', async () => {
    const project = await ps.getProject({
      slug: 'privacy-pools',
      select: ['privacyInfo'],
    })
    if (!project) throw new Error('Privacy Pools project not found')

    const untrackedProject = {
      ...project,
      privacyInfo: {
        ...project.privacyInfo,
        relayerTracking: undefined,
        approvedList: undefined,
        tokens: project.privacyInfo.tokens.map((token) => ({
          ...token,
          buckets: [],
        })),
      },
    }
    const projectService = mockObject<ProjectService>({
      getProjects: mockFn().resolvesToOnce([untrackedProject]),
    })

    const config = await getPrivacyConfig(
      projectService,
      env,
      new FeatureFlags('privacy'),
      [],
    )

    expect(config).toEqual(false)
  })

  it('reads live flows unless they are switched off', async () => {
    const liveFlows = async (features: string) => {
      const config = await getPrivacyConfig(
        ps,
        env,
        new FeatureFlags(features),
        [],
      )
      return config && config.liveFlows
    }

    // Without other projects: their chain ids need the chain configs.
    const only = '!privacy.*,privacy.tornado-cash'
    expect(await liveFlows(`privacy,${only},privacy.liveFlows`)).toEqual(true)
    expect(await liveFlows(`privacy,${only}`)).toEqual(false)
    expect(await liveFlows('*,!privacy.railgun')).toEqual(true)
    expect(await liveFlows('*,!privacy.railgun,!privacy.liveFlows')).toEqual(
      false,
    )
  })

  it('includes a project that only tracks relayers', async () => {
    const project = await ps.getProject({
      slug: 'privacy-pools',
      select: ['privacyInfo'],
    })
    if (!project) throw new Error('Privacy Pools project not found')

    const relayerOnlyProject = {
      ...project,
      privacyInfo: {
        ...project.privacyInfo,
        tokens: project.privacyInfo.tokens.map((token) => ({
          ...token,
          buckets: [],
        })),
      },
    }
    const projectService = mockObject<ProjectService>({
      getProjects: mockFn().resolvesToOnce([relayerOnlyProject]),
    })

    const config = await getPrivacyConfig(
      projectService,
      env,
      new FeatureFlags('privacy'),
      [],
    )

    if (!config) throw new Error('Privacy config not created')
    expect(config.projects).toHaveLength(1)
    expect(config.flowConfigs).toHaveLength(0)
    expect(config.priceConfigs).toHaveLength(0)
    expect(config.relayerConfigs).toHaveLength(1)
    expect(config.blockTimestampConfigs).toHaveLength(1)
  })

  it('follows the approved list of a project that tracks nothing else', async () => {
    const project = await ps.getProject({
      slug: 'privacy-pools',
      select: ['privacyInfo'],
    })
    if (!project) throw new Error('Privacy Pools project not found')

    const registry = ChainSpecificAddress.fromLong('ethereum', POOL)
    const sinceTimestamp = UnixTime(1_700_000_000)
    const listOnlyProject = {
      ...project,
      privacyInfo: {
        ...project.privacyInfo,
        tokens: [],
        relayerTracking: undefined,
        anonymitySet: undefined,
        approvedList: {
          registry,
          sinceTimestamp,
          extractor: 'privacyPoolsV2AspRootUpdated' as const,
        },
      },
    }
    const projectService = mockObject<ProjectService>({
      getProjects: mockFn().resolvesToOnce([listOnlyProject]),
    })

    const config = await getPrivacyConfig(
      projectService,
      env,
      new FeatureFlags('privacy'),
      [],
    )

    if (!config) throw new Error('Privacy config not created')
    const properties = {
      projectId: project.id.toString(),
      chain: 'ethereum',
      address: POOL,
      sinceTimestamp,
      event: APPROVED_LIST_EVENTS.privacyPoolsV2AspRootUpdated,
      extractor: 'privacyPoolsV2AspRootUpdated' as const,
    }
    expect(config.approvedListConfigs).toEqual([
      {
        id: PrivacyApprovedListIndexer.idToConfigurationId(properties),
        ...properties,
      },
    ])
    expect(config.chains).toEqual(['ethereum'])
    expect(config.blockTimestampConfigs).toHaveLength(1)
    expect(config.blockTimestampConfigs[0]?.sinceTimestamp).toEqual(
      sinceTimestamp,
    )
  })

  it('indexes key registrations of a project without token buckets', async () => {
    const project = await ps.getProject({
      slug: 'privacy-pools',
      select: ['privacyInfo'],
    })
    if (!project) throw new Error('Privacy Pools project not found')

    const registryOnlyProject = {
      ...project,
      id: ProjectId('registry'),
      privacyInfo: {
        ...project.privacyInfo,
        relayerTracking: undefined,
        tokens: [],
        anonymitySet: {
          type: 'key-registrations' as const,
          registry: ChainSpecificAddress.fromLong('ethereum', POOL),
          sinceTimestamp: UnixTime(1000),
          event: '0xregistered',
          extractor: 'umbraStealthKeyChanged' as const,
        },
      },
    }
    const projectService = mockObject<ProjectService>({
      getProjects: mockFn().resolvesToOnce([registryOnlyProject]),
    })

    const config = await getPrivacyConfig(
      projectService,
      env,
      new FeatureFlags('privacy'),
      [],
    )

    if (!config) throw new Error('Privacy config not created')
    expect(config.anonymitySetConfigs).toEqual([
      {
        id: expect.a(String),
        projectId: 'registry',
        bucketId: 'key-registrations',
        chain: 'ethereum',
        address: POOL,
        sinceTimestamp: UnixTime(1000),
        event: '0xregistered',
        extractor: 'umbraStealthKeyChanged',
        params: {},
      },
    ])
    expect(config.flowConfigs).toHaveLength(0)
    expect(config.chains).toEqual(['ethereum'])
  })

  it('keeps the Umbra key registrations configuration id', async () => {
    const config = await getPrivacyConfig(
      ps,
      env,
      new FeatureFlags('privacy'),
      [{ name: 'ethereum', chainId: 1, apis: [] } as ChainConfig],
    )

    if (!config) throw new Error('Privacy config not created')
    // A changed id drops the indexed registrations and re-indexes them from 2021.
    expect(
      config.anonymitySetConfigs.find((c) => c.projectId === 'umbra')?.id,
    ).toEqual('46fe8385cd6e')
  })

  it('builds Railgun Waku sample configs without onchain dependencies', async () => {
    const project = await ps.getProject({
      slug: 'railgun',
      select: ['privacyInfo'],
    })
    if (!project) throw new Error('Railgun project not found')

    const wakuOnlyProject = {
      ...project,
      privacyInfo: {
        ...project.privacyInfo,
        tokens: project.privacyInfo.tokens.map((token) => ({
          ...token,
          buckets: [],
        })),
      },
    }
    const projectService = mockObject<ProjectService>({
      getProjects: mockFn().resolvesToOnce([wakuOnlyProject]),
    })

    const config = await getPrivacyConfig(
      projectService,
      env,
      new FeatureFlags('privacy'),
      [{ name: 'ethereum', chainId: 1, apis: [] } as ChainConfig],
    )

    if (!config) throw new Error('Privacy config not created')
    const source = wakuOnlyProject.privacyInfo.relayerTracking
    if (source?.type !== 'railgunWaku') {
      throw new Error('Railgun should declare railgunWaku relayer tracking')
    }
    expect(config.relayerSampleConfigs).toEqual([
      {
        id: PrivacyRelayerSampler.idToConfigurationId({
          projectId: 'railgun',
          chain: 'ethereum',
          chainId: source.chainId,
          sinceTimestamp: source.sinceTimestamp,
        }),
        projectId: 'railgun',
        chain: 'ethereum',
        chainId: source.chainId,
        sinceTimestamp: source.sinceTimestamp,
      },
    ])
    expect(config.relayerConfigs).toHaveLength(0)
    expect(config.blockTimestampConfigs).toHaveLength(0)
    expect(config.chains).toHaveLength(0)
  })

  describe('erc20Transfer sources', () => {
    const POOL_TOPIC = `0x${'00'.repeat(12)}${POOL.slice(2).toLowerCase()}`

    it('queries the token contract filtered by the pool as receiver or sender', async () => {
      const [deposit, withdrawal] = await getFlowConfigs({
        deposit: {
          event: ERC20_TRANSFER_TOPIC,
          extractor: 'erc20Transfer',
          params: { to: POOL },
        },
        withdrawal: {
          event: ERC20_TRANSFER_TOPIC,
          extractor: 'erc20Transfer',
          params: { from: POOL },
        },
      })

      expect(deposit).toEqual(
        expect.subset({
          direction: 'deposit',
          chain: 'ethereum',
          address: TOKEN,
          event: ERC20_TRANSFER_TOPIC,
          topics: [null, POOL_TOPIC],
        }),
      )
      expect(withdrawal).toEqual(
        expect.subset({
          direction: 'withdrawal',
          chain: 'ethereum',
          address: TOKEN,
          event: ERC20_TRANSFER_TOPIC,
          topics: [POOL_TOPIC],
        }),
      )
      expect(deposit.id).not.toEqual(withdrawal.id)
    })

    it('filters both ends when from and to are set', async () => {
      const [deposit] = await getFlowConfigs({
        deposit: {
          event: ERC20_TRANSFER_TOPIC,
          extractor: 'erc20Transfer',
          params: { from: TOKEN, to: POOL },
        },
        withdrawal: {
          event: ERC20_TRANSFER_TOPIC,
          extractor: 'erc20Transfer',
          params: { from: POOL },
        },
      })

      expect(deposit.topics).toEqual([
        `0x${'00'.repeat(12)}${TOKEN.slice(2).toLowerCase()}`,
        POOL_TOPIC,
      ])
    })

    it('rejects a source without any filter', async () => {
      await expect(
        getFlowConfigs({
          deposit: {
            event: ERC20_TRANSFER_TOPIC,
            extractor: 'erc20Transfer',
            // The type forbids this, so bypass it to exercise the runtime guard.
            params: {} as { from: typeof POOL },
          },
          withdrawal: {
            event: ERC20_TRANSFER_TOPIC,
            extractor: 'erc20Transfer',
            params: { from: POOL },
          },
        }),
      ).toBeRejectedWith('erc20Transfer source needs a from or to filter')
    })
  })

  describe('price is tracked no later than flows', () => {
    it('every privacy bucket starts at or after its token price', async () => {
      const projects = await ps.getProjects({ select: ['privacyInfo'] })
      for (const project of projects) {
        for (const token of project.privacyInfo.tokens) {
          const priceSince = token.token.sinceTimestamp
          if (!token.token.priceId || !priceSince) continue
          for (const bucket of token.buckets) {
            expect(priceSince <= bucket.sinceTimestamp).toEqual(true)
          }
        }
      }
    })
  })

  it('clamps anonymity set backfills to PRIVACY_MIN_TIMESTAMP', async () => {
    const minTimestamp = UnixTime(2_000_000_000)
    const config = await getPrivacyConfig(
      ps,
      new Env({ PRIVACY_MIN_TIMESTAMP: minTimestamp.toString() }),
      new FeatureFlags('privacy'),
      [{ name: 'ethereum', chainId: 1, apis: [] } as ChainConfig],
    )

    if (config === false) throw new Error('Privacy config should be enabled')
    expect(config.anonymitySetConfigs.length).toBeGreaterThan(0)
    expect(config.starknetAnonymitySetConfigs.length).toBeGreaterThan(0)
    for (const anonymitySetConfig of [
      ...config.anonymitySetConfigs,
      ...config.starknetAnonymitySetConfigs,
    ]) {
      expect(anonymitySetConfig.sinceTimestamp).toEqual(minTimestamp)
    }
  })

  it('routes STRK-20 anonymity sets to the Starknet indexer', async () => {
    const project = await ps.getProject({
      slug: 'strk20',
      select: ['privacyInfo'],
    })
    if (!project) throw new Error('STRK-20 project not found')
    const strkBucket = project.privacyInfo.tokens
      .flatMap((token) => token.buckets)
      .find((bucket) => bucket.id === 'strk20-STRK')
    if (!strkBucket?.anonymitySet) throw new Error('STRK bucket not tracked')
    if (typeof strkBucket.address === 'string') {
      throw new Error('STRK-20 pool should use an explicit chain address')
    }
    const deposit = strkBucket.deposit
    if (deposit.extractor !== 'strk20Deposit') {
      throw new Error('STRK-20 deposits should use the strk20Deposit extractor')
    }

    const projectService = mockObject<ProjectService>({
      getProjects: mockFn().resolvesToOnce([project]),
    })

    const config = await getPrivacyConfig(
      projectService,
      env,
      new FeatureFlags('privacy'),
      [],
    )

    if (config === false) throw new Error('Privacy config should be enabled')
    expect(config.anonymitySetConfigs).toEqual([])
    expect(config.starknetAnonymitySetConfigs.map((c) => c.bucketId)).toEqual(
      project.privacyInfo.tokens
        .filter((token) => token.buckets[0]?.anonymitySet !== undefined)
        .map((token) => `strk20-${token.token.symbol}`),
    )
    const strkConfig = config.starknetAnonymitySetConfigs.find(
      (c) => c.bucketId === 'strk20-STRK',
    )
    expect(strkConfig).toEqual({
      id: createPrivacyAnonymitySetConfigurationId({
        projectId: 'strk20',
        bucketId: 'strk20-STRK',
        chain: 'starknet',
        address: strkBucket.address.address,
        event: deposit.event,
        extractor: 'strk20Deposit',
        params: deposit.params,
      }),
      projectId: 'strk20',
      bucketId: 'strk20-STRK',
      chain: 'starknet',
      address: strkBucket.address.address,
      event: deposit.event,
      sinceTimestamp: strkBucket.sinceTimestamp,
      extractor: 'strk20Deposit',
      params: deposit.params,
    })
    expect(config.chains).toEqual(['starknet'])
  })
})

type BucketFlows = Pick<
  ProjectPrivacyBucket,
  'withdrawal' | 'additionalWithdrawals'
> & { deposit: PrivacyFlowSource }

// Swaps the real buckets of an existing project for one synthetic bucket, so
// the test controls exactly which flow sources reach getPrivacyConfig.
async function getFlowConfigs(flows: BucketFlows) {
  const project = await ps.getProject({
    slug: 'privacy-pools',
    select: ['privacyInfo'],
  })
  if (!project) throw new Error('Privacy Pools project not found')

  const token: ProjectPrivacyToken = {
    token: {
      address: TOKEN,
      iconUrl: undefined,
      symbol: 'TKN',
      decimals: 18,
      priceId: 'tkn',
      sinceTimestamp: UnixTime(1000),
    },
    buckets: [
      {
        id: 'bucket',
        type: 'pool',
        label: 'TKN',
        address: ChainSpecificAddress.fromLong('ethereum', POOL),
        sinceTimestamp: UnixTime(1000),
        ...flows,
      },
    ],
  }
  const projectService = mockObject<ProjectService>({
    getProjects: mockFn().resolvesToOnce([
      {
        ...project,
        privacyInfo: {
          ...project.privacyInfo,
          relayerTracking: undefined,
          tokens: [token],
        },
      },
    ]),
  })

  const config = await getPrivacyConfig(
    projectService,
    env,
    new FeatureFlags('privacy'),
    [],
  )
  if (!config) throw new Error('Privacy config not created')
  return config.flowConfigs
}
