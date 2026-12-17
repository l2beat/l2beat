import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS } from '../../common/privacyAnonymitySets'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
  PRIVACY_REPRODUCIBILITY,
} from '../../common/privacySummaryValues'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { getTokenByAddress } from '../../tokens/getTokenByAddress'
import type { BaseProject, ProjectPrivacyToken } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import {
  REFERENCE_APP,
  TACIT_COMMIT,
  TACIT_REPOSITORY,
  tacitStarfishAdversaries,
} from './adversaries'
import { tacitStarfishRiskSummary } from './riskSummary'

const discovery = new ProjectDiscovery('tacit-starfish')

// TacitBlocksV2's events: one Deposited per deposit, one Published per block
// with the block's lists.
const DEPOSITED_EVENT =
  '0x6d416aa11f7b944874fb73a05959b85779562f9bec1bcfe93dfa8ad5ad743c37'
const PUBLISHED_EVENT =
  '0x48e8ae899223da1e5ce9475cb52ee864ebe68cc2f92e86ed0c97fe7af17be6e4'
const ETH = '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'

const CHAIN = discovery.getContract('TacitBlocksV2')
const ZIREN_LEG = discovery.getContract('ZirenBlockVerifier')
const ZIREN_VERIFIER = discovery.getContract('ZirenShrinkVerifier')
const SP1_LEG = discovery.getContract('SP1BlockVerifier')
const SP1_VERIFIER = discovery.getContract('SP1VerifierPraxis')
const OPS = discovery.getContract('Multisig')
assert(
  CHAIN.sinceTimestamp !== undefined,
  'The chain must have a sinceTimestamp',
)
const SINCE_TIMESTAMP = UnixTime(CHAIN.sinceTimestamp)

// The exit window, the governance text and the risk summary rest on the
// values below.
assert(
  discovery.getContractValue<string>('TacitBlocksV2', 'GOVERNANCE') ===
    OPS.address,
  'The ops multisig must be the governance of the chain',
)
const OPS_DELAY = discovery.getContractValue<number>('Multisig', 'delay')
assert(
  OPS_DELAY === 3600 &&
    discovery.getContractValue<number>('Multisig', '$threshold') === 2 &&
    discovery.getContractValue<string[]>('Multisig', '$members').length === 5 &&
    discovery.getContractValue<boolean>(
      'TimelockExecutor',
      'opsForwardEnabled',
    ),
  'The ops multisig must run a call 1 hour after 2 of 5 owners sign, or at once with all 5',
)
const VERIFIERS = discovery.getContractValue<string[]>(
  'TacitBlocksV2',
  'verifierAt',
)
assert(
  discovery.getContractValue<number>('TacitBlocksV2', 'VERIFIER_COUNT') === 2 &&
    VERIFIERS[0] === ZIREN_LEG.address &&
    VERIFIERS[1] === SP1_LEG.address &&
    discovery.getContractValue<number>('TacitBlocksV2', 'disabled') === 0 &&
    discovery.getContractValue<number>('TacitBlocksV2', 'dropping') === 0,
  'Every block must need the Ziren and the SP1 proof, with no drop scheduled',
)
assert(
  discovery.getContractValue<string>('ZirenBlockVerifier', 'SHRINK') ===
    ZIREN_VERIFIER.address &&
    discovery.getContractValue<string>('SP1BlockVerifier', 'SP1') ===
      SP1_VERIFIER.address,
  'The two legs must check with the discovered verifiers',
)
const PRAXIS_VERIFIER_HASH = discovery.getContractValue<string>(
  'SP1VerifierPraxis',
  'VERIFIER_HASH',
)
assert(
  discovery.getContractValue<string>('TacitBlocksV2', 'successor') ===
    'eth:0x0000000000000000000000000000000000000000' &&
    discovery.getContractValue<string>('TacitBlocksV2', 'tacToken') ===
      discovery.getContractValue<string>('TacitBlocksV2', 'TAC') &&
    !discovery.getContractValue<boolean>('TacitBlocksV2', 'frozen'),
  'The chain must be neither retired nor frozen, and TAC not switched',
)
assert(
  discovery.getContractValue<number>('TacitBlocksV2', 'WINDOW') === 1200 &&
    discovery.getContractValue<number>('TacitBlocksV2', 'FORCE_DELAY') ===
      3600 &&
    discovery.getContractValue<number>('TacitSeatsV2', 'HOUSE_SEATS') === 10 &&
    discovery.getContractValue<number>('TacitSeatsV2', 'EXIT_DELAY') ===
      7 * UnixTime.DAY &&
    discovery.getContractValue<string>('TacitSeatsV2', 'SEAT') ===
      '1000000000000000000000',
  'The texts state a 20 minute leader window, a 1 hour forced delay, 10 house seats and 1,000 TAC per seat',
)

export const tacitStarfish: BaseProject = {
  id: ProjectId('tacit-starfish'),
  slug: 'tacit-starfish',
  name: 'Tacit Starfish',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-12-17')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  statuses: {
    yellowWarning:
      'Starfish is a capped beta. It went live on 16 December 2026, six days after a first deployment that it replaced, and no security firm has audited it.',
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'A shielded ledger for ETH, TAC, DAI and wstETH that batches private spends into blocks, each proven on Ethereum by two proof systems.',
    detailedDescription: readProjectMarkdown(
      'tacit-starfish',
      'detailedDescription',
    ),
    links: {
      websites: ['https://tacit.finance/starfish/'],
      documentation: ['https://tacit.finance/starfish/docs/'],
      repositories: [TACIT_REPOSITORY],
    },
    badges: [],
  },
  milestones: [
    {
      // Commit 8db7ccc13 (2026-12-16 23:26 UTC) put the wallet page on main,
      // tacit.finance served it on 2026-12-17.
      title: 'Starfish wallet released',
      url: `${TACIT_REPOSITORY}/commit/8db7ccc13`,
      date: '2026-12-17T00:00:00Z',
      description:
        'tacit.finance serves a browser wallet for the beta chain, open to everyone.',
      type: 'general',
    },
    {
      // TacitBlocksV2 0x…0252a282 deployed in block 26645808. Commit
      // 58afa1ea8 holds the source as deployed.
      title: 'Starfish beta chain deployed',
      url: `${TACIT_REPOSITORY}/commit/58afa1ea8`,
      date: '2026-12-16T00:00:00Z',
      description:
        'A second chain contract with changed exit rules replaces the first deployment.',
      type: 'general',
    },
    {
      // TacitBlocksV2 0x…5e22d83 deployed in block 26599069, first block
      // landed in 26601064 at 16:41 UTC.
      title: 'First Starfish chain (alpha) on Ethereum',
      url: 'https://etherscan.io/address/0x0000000000000c9e1d42cbd694a1dd3715e22d83',
      date: '2026-12-10T00:00:00Z',
      description:
        'The first deployment lands blocks with both proofs, used only by its operator.',
      type: 'general',
    },
  ],
  escrows: [
    {
      address: ChainSpecificAddress.address(CHAIN.address),
      chain: ChainSpecificAddress.longChain(CHAIN.address),
      sinceTimestamp: SINCE_TIMESTAMP,
      tokens: ['ETH', 'DAI', 'wstETH'],
    },
  ],
  tvsInfo: {
    associatedTokens: [],
    warnings: [],
  },
  zkCatalogInfo: {
    creator: 'Tacit',
    techStack: {
      zkVM: [
        ZK_CATALOG_TAGS.STARK.Ziren,
        ZK_CATALOG_TAGS.STARK.Plonky3,
        ZK_CATALOG_TAGS.Field.KoalaBear,
      ],
      finalWrap: [
        ZK_CATALOG_TAGS.Groth16.SP1_v6_1_0,
        ZK_CATALOG_TAGS.curve.BN254,
      ],
    },
    proofSystemInfo: '',
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.SP1_v6_1_0,
        ...TRUSTED_SETUPS.TacitPraxis,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('tacit-starfish'),
        sinceTimestamp: SINCE_TIMESTAMP,
      },
    ],
    verifierHashes: [
      {
        hash: PRAXIS_VERIFIER_HASH,
        name: 'SP1 Hypercube Groth16 v6.1.0, Praxis key',
        sourceLink: `${TACIT_REPOSITORY}/tree/${TACIT_COMMIT}/ceremony-phase2/final`,
        proofSystem: ZK_CATALOG_TAGS.Groth16.SP1_v6_1_0,
        knownDeployments: [{ address: SP1_VERIFIER.address }],
        verificationStatus: 'notVerified',
        description:
          "The hash equals the SHA-256 of the verifying key the ceremony published. The chain of contributions behind that key was not replayed, and the block program's key was not rebuilt.",
      },
      {
        hash: discovery.getContractValue<string>(
          'ZirenBlockVerifier',
          'SHRINK_CODEHASH',
        ),
        name: 'Ziren shrink verifier of the Starfish block program',
        sourceLink: `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/contracts/starfish/programs/pins.json`,
        proofSystem: ZK_CATALOG_TAGS.STARK.Ziren,
        knownDeployments: [{ address: ZIREN_VERIFIER.address }],
        verificationStatus: 'notVerified',
        description:
          "The hash is the code hash of the generated verifier, which fixes the block program's key. It equals the value in the repository's pins. The verifier was not regenerated.",
      },
    ],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: REFERENCE_APP,
    trackedOn: ['ethereum'],
    // TAC, the most used asset, has no entry in the token list yet.
    tokens: [
      getPrivacyToken(ETH, 1),
      getPrivacyToken('0x6B175474E89094C44Da98b954EedeAC495271d0F', 3),
      getPrivacyToken('0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0', 4),
    ],
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.delay(OPS_DELAY),
          description: `The ops multisig can replace TAC inside the chain with a new token ${formatSeconds(OPS_DELAY, { fullUnit: true })} after 2 of its 5 owners sign. ETH, DAI and wstETH leave only by a proven block or the exodus.`,
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.none,
          description:
            'tacit.finance serves the app at each visit and can change it at once, and the page keeps the wallet key for 7 days.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "Tacit's RPC gateway alone resolves the .wei name a private send pays, and the app shows only the resolved address.",
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          "Blocks need both provers, which only Tacit's leader runs, and the released app cannot finish the exodus payout.",
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.partial,
      description:
        "The served app equals the public source, and its WebAssembly core rebuilds byte for byte. The two block programs behind the verifiers' keys and the generated Ziren verifier were not rebuilt, and two code contracts of that verifier have no verified source.",
    },
    attributes: [
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: tacitStarfishAdversaries,
    riskSummary: tacitStarfishRiskSummary,
    upgradesAndGovernance: {
      content: readProjectMarkdown('tacit-starfish', 'upgradesAndGovernance'),
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
    zkVerifiers: [ZIREN_VERIFIER.address, SP1_VERIFIER.address],
  },
}

// One bucket per asset: a withdrawal names its asset, so it hides only among
// that asset's depositors.
function getPrivacyToken(address: string, asset: number): ProjectPrivacyToken {
  const token = getTokenByAddress(address)
  const minimumAmounts = PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS[token.symbol]
  assert(minimumAmounts, 'Missing anonymity set thresholds', {
    symbol: token.symbol,
  })
  return {
    token: {
      address: EthereumAddress(address),
      iconUrl: token.iconUrl,
      symbol: token.symbol,
      decimals: token.decimals,
      priceId: token.coingeckoId,
      sinceTimestamp: SINCE_TIMESTAMP,
    },
    buckets: [
      {
        id: `tacit-starfish-${token.symbol}`,
        type: 'pool',
        label: token.symbol,
        address: CHAIN.address,
        sinceTimestamp: SINCE_TIMESTAMP,
        anonymitySet: { minimumAmounts },
        deposit: {
          event: DEPOSITED_EVENT,
          extractor: 'starfishDeposit',
          params: { asset },
        },
        withdrawal: {
          event: PUBLISHED_EVENT,
          extractor: 'starfishWithdrawal',
          params: { asset },
        },
      },
    ],
  }
}
