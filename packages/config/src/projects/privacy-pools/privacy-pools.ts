import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { BN254_ADVISORY } from '../../common/bn254Advisory'
import { formatBasisPoints } from '../../common/formatBasisPoints'
import { PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS } from '../../common/privacyAnonymitySets'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
  PRIVACY_REPRODUCIBILITY,
} from '../../common/privacySummaryValues'
import { ZK_CATALOG_ATTESTERS } from '../../common/zkCatalogAttesters'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { getTokenByAddress } from '../../tokens/getTokenByAddress'
import type { BaseProject, ProjectPrivacyToken } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { privacyPoolsAdversaries } from './adversaries'
import { privacyPoolsRiskSummary } from './riskSummary'

const discovery = new ProjectDiscovery('privacy-pools')

const PRIVACY_POOLS_DEPOSIT_EVENT =
  '0xe3b53cd1a44fbf11535e145d80b8ef1ed6d57a73bf5daa7e939b6b01657d6549'
const PRIVACY_POOLS_WITHDRAWAL_EVENT =
  '0x75e161b3e824b114fc1a33274bd7091918dd4e639cede50b78b15a4eea956a21'

interface PrivacyPoolsAssetConfig {
  minimumDepositAmount: string | number
  vettingFeeBPS: number
  maxRelayFeeBPS: number
}

interface PrivacyPoolBucket {
  id: string
  address: ChainSpecificAddress
  tokenAddress: EthereumAddress
  tokenInfo: {
    symbol: string
    decimals: number
    priceId: string
    iconUrl: string | undefined
  }
  sinceTimestamp: UnixTime
  feeConfig: PrivacyPoolsAssetConfig
  minimumAmounts?: string[]
  depositEvent: string
  withdrawalEvent: string
}

const BUCKETS = getPrivacyPoolBuckets()
const ENTRYPOINT = discovery.getContract('PrivacyPoolsEntrypoint')
assert(
  ENTRYPOINT.sinceTimestamp !== undefined,
  'PrivacyPoolsEntrypoint must have a sinceTimestamp',
)
const PRIVACY_POOLS_SINCE_TIMESTAMP = UnixTime(
  Math.min(...BUCKETS.map((bucket) => bucket.sinceTimestamp)),
)

const multisigStats = discovery.getMultisigStats('Privacy Pools Multisig')
const feeSummary = formatPrivacyPoolsFeeSummary()

export const privacyPools: BaseProject = {
  id: ProjectId('privacy-pools'),
  slug: 'privacy-pools',
  name: 'Privacy Pools v1',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-05-12')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  ossificationHistory: discovery.getOssificationHistory(),
  statuses: {
    yellowWarning: undefined,
    redWarning: {
      text: `${BN254_ADVISORY} The pools check Groth16 withdrawal proofs on BN254, and the pools and their verifiers are immutable, so anyone who can break the curve can forge withdrawals. The multisig can upgrade the Entrypoint, not the pools.`,
    },
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'A privacy pool system for any amount, where only centrally approved deposits can be withdrawn privately.',
    detailedDescription: readProjectMarkdown(
      'privacy-pools',
      'detailedDescription',
      { multisigStats, feeSummary },
    ),
    links: {
      websites: ['https://v1.privacypools.com'],
      documentation: ['https://docs.privacypools.com'],
      repositories: [
        'https://github.com/0xbow-io/privacy-pools-core',
        'https://github.com/0xbow-io/privacy-pools-website',
      ],
    },
    badges: [],
  },
  milestones: [
    {
      // Up to SDK 1.1.1 both master keys passed through a JS number, which
      // keeps 53 bits. 0xbow-io/privacy-pools-core 381a6f49 replaces
      // bytesToNumber with bytesToBigInt, and website 2.12.0 ships that SDK
      // with an upgrade flow for existing accounts. Its changelog says
      // 2026-03-19 and its git tag 2026-03-23.
      title: 'Website fixes 53-bit account keys',
      url: 'https://github.com/0xbow-io/privacy-pools-website/blob/8b3fbf0ce8cf00fbb7461df218dbea3b71a84c76/CHANGELOG.md?plain=1#L189-L209',
      date: '2026-03-19T00:00:00Z',
      description:
        'Withdrawals made with the earlier 53-bit keys stay linkable by a large search.',
      type: 'incident',
    },
    // Both incidents fall on the day 0xbow fixed a key-entropy bug in its v1
    // SDK (bounty to z0r0zzz on @0xprivacypools, fix in website v2.12.0 on
    // 2026-03-19). 0xbow has not explained either root, so the texts stay
    // factual. Evidence in l2beat-notes privacy-pools.md, 2026-03-11 section.
    {
      // Root 933, 21:26 UTC: the first real root after the halt drops all 66
      // approved fxUSD labels (IPFS trees of roots 931 and 933). Root 1022 on
      // 2026-03-24 restores all 66. Four of those depositors ragequit in
      // between. No fxUSD incident at f(x) Protocol found.
      title: 'ASP revokes every fxUSD approval',
      url: 'https://etherscan.io/tx/0xd67628764f6ba49ef61e8e16b9aa3b3e4143b5daea4e37e914594c152f6120cb',
      date: '2026-03-11T00:00:00Z',
      description:
        'Approved fxUSD deposits leave the list for 13 days, with public ragequit as the only exit.',
      type: 'incident',
    },
    {
      // Root 932, 19:10 UTC: the postman EOA posts root 1 with the IPFS CID
      // "eEEee…", which no label can prove against. Fast Relay relayed every
      // few minutes before, then nothing until 22:17. Website v2.11.0 adds a
      // maintenance banner at 20:04 UTC: "Withdrawals may be limited. Exit
      // remains available at all times." (commit 26db9f7).
      title: 'ASP halts all private withdrawals',
      url: 'https://etherscan.io/tx/0x4fbb5ecd0d2436b89756ddb584d31de6b71eaf743f71d09605bba3dff36adac0',
      date: '2026-03-11T00:00:00Z',
      description:
        'The ASP posts a root no deposit belongs to, blocking every private withdrawal for two hours.',
      type: 'incident',
    },
  ],
  escrows: BUCKETS.map((bucket) => ({
    address: ChainSpecificAddress.address(bucket.address),
    chain: ChainSpecificAddress.longChain(bucket.address),
    sinceTimestamp: bucket.sinceTimestamp,
    tokens: [bucket.tokenInfo.symbol],
  })),
  tvsInfo: {
    associatedTokens: [],
    warnings: [],
  },
  zkCatalogInfo: {
    creator: '0xbow',
    techStack: {
      zkVM: [ZK_CATALOG_TAGS.curve.BN254, ZK_CATALOG_TAGS.Groth16.Snarkjs],
    },
    proofSystemInfo: '',
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
        ...TRUSTED_SETUPS.PrivacyPools,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('privacy-pools'),
        sinceTimestamp: PRIVACY_POOLS_SINCE_TIMESTAMP,
      },
    ],
    verifierHashes: [
      {
        hash: 'Privacy Pools Withdrawal and Ragequit verifiers 03.07.2026',
        name: 'Privacy Pools verifiers v1.2.1',
        sourceLink:
          'https://github.com/0xbow-io/privacy-pools-core/tree/v1.2.1/packages/circuits',
        proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6',
            ),
          },
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d',
            ),
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'privacy-pools',
          'verificationSteps-03.07.2026',
        ),
      },
    ],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.pool,
    referenceApp: {
      name: 'Ambire extension',
      icon: 'ambire',
      url: 'https://github.com/AmbireTech/extension/releases/tag/v7.2.2',
      since: '2026-12-16',
      delivery: {
        type: 'pinned',
        pin: {
          type: 'sha256',
          file: 'ambire-extension-v7.2.2-webkit.zip',
          hash: '770bd4ae74ab44421c95f77e237e9fddde3baa5bbd8dc3e12bd69b51efe5484c',
        },
        rebuild:
          'https://github.com/AmbireTech/extension/blob/204a05b33c6ad8fe08c3947fd5533874e9b5bb0a/.github/workflows/build-extensions.yml',
      },
      version: '7.2.2',
      source: {
        repository: 'https://github.com/AmbireTech/extension',
        commit: '204a05b33c6ad8fe08c3947fd5533874e9b5bb0a',
      },
      checkedApps: [
        {
          name: 'v1.privacypools.com',
          icon: 'privacy-pools',
          finding:
            "0xbow serves the website anew at each visit, so a changed build could read the user's recovery phrase.",
          fix: 'Serve each build under an onchain pin, such as an ENS contenthash, so every code change shows onchain.',
          source: 'https://v1.privacypools.com',
          checked: '2026-12-16',
        },
        {
          name: 'Cloaked web app',
          icon: 'cloaked',
          finding:
            'Its relay submits both the deposit and the withdrawal, and Cloaked keeps which belong together.',
          fix: 'Track notes on the device and send withdrawals to a relayer with no tie to the Cloaked account.',
          source: 'https://clkd.xyz/docs/privacy',
          checked: '2026-12-16',
        },
        {
          name: 'moneysurfer',
          finding:
            'Resumes each sync where its last run stopped, so the RPC can tie the deposit run to the withdrawal run across IPs.',
          fix: "Start every sync at the pool's deployment block.",
          source:
            'https://github.com/microprivacy/moneysurfer/blob/82ee3fab36e02c4c0018d3f7a095bfb9fd737b25/src/v1/chain.ts#L456-L493',
        },
        {
          name: 'kohaku-cli',
          icon: 'kohaku-cli',
          finding:
            'Its release rebuilds from public source, but it cannot withdraw deposits made on v1.privacypools.com. It withdraws only through its own paymaster contract, which marks each withdrawal onchain as made with this app.',
          fix: 'Offer the relayers Ambire uses as a withdrawal path.',
          source:
            'https://github.com/kassandraoftroy/kohaku-cli/blob/f5acc2be48ac21ca3720903477e706c32c57770b/src/utils/plugins.ts#L252-L256',
        },
      ],
    },
    trackedOn: ['ethereum'],
    // Chains v1.privacypools.com serves (src/config/chainData.ts). Ambire serves
    // Ethereum only.
    runsOn: [ProjectId('arbitrum'), ProjectId('optimism')],
    tokens: getPrivacyTokens(),
    relayerTracking: {
      type: 'onchainEvents',
      sources: [
        {
          address: ENTRYPOINT.address,
          sinceTimestamp: UnixTime(ENTRYPOINT.sinceTimestamp),
          extractor: 'privacyPoolsWithdrawalRelayed',
        },
      ],
    },
    approvedList: {
      registry: ENTRYPOINT.address,
      sinceTimestamp: UnixTime(ENTRYPOINT.sinceTimestamp),
      extractor: 'privacyPoolsRootUpdated',
    },
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            'The Privacy Pools multisig can instantly upgrade the Entrypoint, which handles every deposit and relayed withdrawal, while ragequit from the immutable pools bypasses it.',
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'The release zip, loaded unpacked, rebuilds from public source and changes only when the user installs another.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'Relayers cannot change recipient or fee, which the proof binds.',
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          'Private withdrawals need the ASP to approve each deposit and keep posting roots.',
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.full,
      description:
        "The verifiers' keys and Ambire's release zip rebuild from public source and match what runs.",
    },
    attributes: [PRIVACY_ATTRIBUTES.zk, PRIVACY_ATTRIBUTES.anyAmount],
    adversaries: privacyPoolsAdversaries,
    riskSummary: privacyPoolsRiskSummary,
    upgradesAndGovernance: {
      content: readProjectMarkdown('privacy-pools', 'upgradesAndGovernance', {
        multisigStats,
      }),
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
    zkVerifiers: [
      discovery.getContract('WithdrawalVerifier').address,
      discovery.getContract('RagequitVerifier').address,
    ],
  },
}

function getPrivacyTokens(): ProjectPrivacyToken[] {
  const grouped = new Map<string, ProjectPrivacyToken>()

  for (const bucket of BUCKETS) {
    let token = grouped.get(bucket.tokenInfo.symbol)
    if (!token) {
      token = {
        token: {
          address: bucket.tokenAddress,
          iconUrl: bucket.tokenInfo.iconUrl,
          symbol: bucket.tokenInfo.symbol,
          decimals: bucket.tokenInfo.decimals,
          priceId: bucket.tokenInfo.priceId,
          sinceTimestamp: bucket.sinceTimestamp,
        },
        buckets: [],
      }
      grouped.set(bucket.tokenInfo.symbol, token)
    }

    token.token.sinceTimestamp = UnixTime(
      Math.min(
        token.token.sinceTimestamp ?? Number.MAX_SAFE_INTEGER,
        bucket.sinceTimestamp,
      ),
    )

    token.buckets.push({
      id: bucket.id,
      type: 'pool',
      label: `${bucket.tokenInfo.symbol} pool`,
      address: bucket.address,
      sinceTimestamp: bucket.sinceTimestamp,
      anonymitySet:
        bucket.minimumAmounts === undefined
          ? undefined
          : { minimumAmounts: bucket.minimumAmounts },
      deposit: {
        event: bucket.depositEvent,
        extractor: 'privacyPoolsValue',
        params: {},
      },
      withdrawal: {
        event: bucket.withdrawalEvent,
        extractor: 'privacyPoolsValue',
        params: {},
      },
    })
  }

  return Array.from(grouped.values()).sort((a, b) =>
    a.token.symbol.localeCompare(b.token.symbol, undefined, {
      numeric: true,
    }),
  )
}

function getPrivacyPoolBuckets(): PrivacyPoolBucket[] {
  const pools = discovery
    .getContracts()
    .filter((entry) => entry.template?.startsWith('privacy-pools/PrivacyPool'))

  return pools.map((pool) => {
    const asset = pool.values?.ASSET?.toString()
    const isNativeEth =
      asset === 'eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'

    const tokenAddress = isNativeEth
      ? EthereumAddress('0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE')
      : EthereumAddress(
          ChainSpecificAddress.address(asset as ChainSpecificAddress),
        )
    const resolved = getTokenByAddress(tokenAddress.toString())
    assert(resolved, `Unknown asset ${asset}`)
    const feeConfig = pool.values
      ?.assetConfigFromEntrypoint as unknown as PrivacyPoolsAssetConfig
    assert(feeConfig, `Missing fee config for ${pool.name}`)

    return {
      id: `privacy-pools-${resolved.symbol}`,
      address: pool.address,
      tokenAddress,
      tokenInfo: {
        symbol: resolved.symbol,
        decimals: resolved.decimals,
        priceId: resolved.coingeckoId,
        iconUrl: resolved.iconUrl,
      },
      sinceTimestamp: UnixTime(pool.sinceTimestamp ?? 0),
      feeConfig,
      minimumAmounts: PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS[resolved.symbol],
      depositEvent: PRIVACY_POOLS_DEPOSIT_EVENT,
      withdrawalEvent: PRIVACY_POOLS_WITHDRAWAL_EVENT,
    }
  })
}

function formatPrivacyPoolsFeeSummary(): string {
  const grouped = new Map<string, string[]>()

  for (const bucket of BUCKETS) {
    const key = `${formatBasisPoints(
      bucket.feeConfig.vettingFeeBPS,
    )} vetting fee, ${formatBasisPoints(
      bucket.feeConfig.maxRelayFeeBPS,
    )} maximum relayer fee`
    const symbols = grouped.get(key) ?? []
    symbols.push(bucket.tokenInfo.symbol)
    grouped.set(key, symbols)
  }

  return Array.from(grouped.entries())
    .map(([key, symbols]) => {
      const sortedSymbols = symbols.sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true }),
      )
      return `- ${key}: ${sortedSymbols.join(', ')}.`
    })
    .join('\n')
}
