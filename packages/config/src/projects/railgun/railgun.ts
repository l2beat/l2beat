import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatNumber,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { formatBasisPoints } from '../../common/formatBasisPoints'
import { PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS } from '../../common/privacyAnonymitySets'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import { ZK_CATALOG_ATTESTERS } from '../../common/zkCatalogAttesters'
import { ZK_CATALOG_TAGS } from '../../common/zkCatalogTags'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import {
  getTokenByAddress,
  getTokenBySymbol,
} from '../../tokens/getTokenByAddress'
import type { BaseProject, ProjectPrivacyToken } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { railgunAdversaries } from './adversaries'

const discovery = new ProjectDiscovery('railgun')

const RAILGUN_DEPOSIT_EVENT =
  '0x3a5b9dc26075a3801a6ddccf95fec485bb7500a91b44cec1add984c21ee6db3b'
const RAILGUN_WITHDRAWAL_EVENT =
  '0xd93cf895c7d5b2cd7dc7a098b678b3089f37d91f48d9b83a0800a91cbdf05284'

interface RailgunDeployment {
  chain: string
  chainId: number
  /**
   * Token addresses on the chain, for the assets the pool holds in
   * meaningful amounts (pool balances checked 2026-12-01).
   */
  tokens: string[]
}

// Ethereum is the primary chain: the assessment describes its deployment
// alone. The other deployments are tracked for their metrics only.
const DEPLOYMENTS: RailgunDeployment[] = [
  {
    chain: 'ethereum',
    chainId: 1,
    tokens: [
      '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', // WETH
      '0xdAC17F958D2ee523a2206206994597C13D831ec7', // USDT
      '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', // USDC
      '0x6B175474E89094C44Da98b954EedeAC495271d0F', // DAI
      '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', // WBTC
      '0x85F17Cf997934a597031b2E18a9aB6ebD4B9f6a4', // NEAR (Rainbow bridge)
      '0x6f40d4A6237C257fff2dB00FA0510DeEECd303eb', // FLUID
      '0xe76C6c83af64e4C60245D8C7dE953DF673a7A33D', // RAIL
    ],
  },
  {
    chain: 'arbitrum',
    chainId: 42161,
    tokens: [
      '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1', // WETH
      '0xaf88d065e77c8cC2239327C5EDb3A432268e5831', // USDC
      '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8', // USDC.e
      '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9', // USDT
      '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f', // wBTC
      '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1', // DAI
      '0x912CE59144191C1204E64559FE8253a0e49E6548', // ARB
    ],
  },
  {
    chain: 'bsc',
    chainId: 56,
    tokens: [
      '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c', // WBNB
      '0x55d398326f99059fF775485246999027B3197955', // USDT
      '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d', // USDC
      '0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56', // BUSD
    ],
  },
  {
    chain: 'polygonpos',
    chainId: 137,
    // Native USDC only. The pool's bridged USDC.e (about $20k) shares the
    // USDC symbol on this chain, so one escrow can't value them apart.
    tokens: [
      '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359', // USDC
      '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', // USDT0
      '0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270', // WPOL
      '0xdF7837DE1F2Fa4631D716CF2502f8b230F1dcc32', // TEL
      '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063', // DAI
      '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619', // WETH
    ],
  },
]

/**
 * Tokens that take the anonymity set thresholds of another symbol: the same
 * dollar amounts, so tiers stay comparable across chains.
 */
const THRESHOLD_SYMBOLS: Record<string, string> = {
  'USDC.e': 'USDC',
  USDT0: 'USDT',
}

const RAIL_TOKEN = getTokenBySymbol('RAIL')

/** The pool of each chain. Contract names repeat across chains. */
const pools = new Map(
  DEPLOYMENTS.map((deployment) => [
    deployment.chain,
    discovery.getContract('RailgunSmartWallet', deployment.chain),
  ]),
)
const getPool = (chain: string) => {
  const pool = pools.get(chain)
  assert(pool, 'Railgun pool not discovered', { chain })
  return pool
}
const ethereumContract = (name: string) =>
  discovery.getContract(name, 'ethereum').address

// Fees, delays and governance parameters describe the Ethereum deployment.
const railgunCore = getPool('ethereum')
const ethereumStaking = ethereumContract('Staking')
const ethereumVoting = ethereumContract('Voting')
const shieldFee = discovery.getContractValue<number>(
  railgunCore.address,
  'shieldFee',
)
const unshieldFee = discovery.getContractValue<number>(
  railgunCore.address,
  'unshieldFee',
)
const nftFee = discovery.getContractValue<number>(railgunCore.address, 'nftFee')
const stakeLocktime = discovery.getContractValue<number>(
  ethereumStaking,
  'STAKE_LOCKTIME',
)
const proposalSponsorThreshold = discovery.getContractValueBigInt(
  ethereumVoting,
  'PROPOSAL_SPONSOR_THRESHOLD',
)
const sponsorWindow = discovery.getContractValue<number>(
  ethereumVoting,
  'SPONSOR_WINDOW',
)
const votingStartOffset = discovery.getContractValue<number>(
  ethereumVoting,
  'VOTING_START_OFFSET',
)
const votingYayEndOffset = discovery.getContractValue<number>(
  ethereumVoting,
  'VOTING_YAY_END_OFFSET',
)
const votingNayEndOffset = discovery.getContractValue<number>(
  ethereumVoting,
  'VOTING_NAY_END_OFFSET',
)
const executionStartOffset = discovery.getContractValue<number>(
  ethereumVoting,
  'EXECUTION_START_OFFSET',
)
const executionEndOffset = discovery.getContractValue<number>(
  ethereumVoting,
  'EXECUTION_END_OFFSET',
)
const quorum = discovery.getContractValueBigInt(ethereumVoting, 'QUORUM')
const railTotalSupply = discovery.getContractValueBigInt(
  'Rail Token',
  'totalSupply',
)
const railTreasuryBalance = Number(
  discovery
    .getContractValue<string>(ethereumContract('Treasury'), 'RAILBalance')
    .replaceAll(',', ''),
)
const railStaked = Number(
  discovery
    .getContractValue<string>(ethereumStaking, 'RAILStaked')
    .replaceAll(',', ''),
)
const RAILGUN_SINCE_TIMESTAMP = UnixTime(railgunCore.sinceTimestamp ?? 0)

/**
 * The shared thresholds are in base units of the Ethereum token of that
 * symbol. The same token elsewhere can have more decimals (USDT and USDC on
 * BSC have 18), so the thresholds are rescaled to the chain's token.
 */
function getMinimumAmounts(
  symbol: string,
  decimals: number,
): string[] | undefined {
  const thresholdSymbol = THRESHOLD_SYMBOLS[symbol] ?? symbol
  const amounts = PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS[thresholdSymbol]
  if (amounts === undefined) return undefined
  const shift = decimals - getTokenBySymbol(thresholdSymbol).decimals
  assert(shift >= 0, 'Railgun token has fewer decimals than on Ethereum', {
    symbol,
  })
  return amounts.map((amount) => `${amount}${'0'.repeat(shift)}`)
}

const privacyTokens: ProjectPrivacyToken[] = DEPLOYMENTS.flatMap(
  (deployment) => {
    const pool = getPool(deployment.chain)
    return deployment.tokens.map((tokenAddress): ProjectPrivacyToken => {
      const resolved = getTokenByAddress(tokenAddress, deployment.chainId)
      const minimumAmounts = getMinimumAmounts(
        resolved.symbol,
        resolved.decimals,
      )
      // Ethereum ids predate the other chains and stay, so its data keeps.
      const bucketId =
        deployment.chain === 'ethereum'
          ? `railgun-${resolved.symbol}`
          : `railgun-${deployment.chain}-${resolved.symbol}`

      return {
        token: {
          address: EthereumAddress(tokenAddress),
          iconUrl: resolved.iconUrl,
          symbol: resolved.symbol,
          decimals: resolved.decimals,
          priceId: resolved.coingeckoId,
          sinceTimestamp: resolved.coingeckoListingTimestamp,
        },
        buckets: [
          {
            id: bucketId,
            type: 'pool',
            label: resolved.symbol,
            address: pool.address,
            sinceTimestamp: Math.max(
              pool.sinceTimestamp ?? 0,
              resolved.coingeckoListingTimestamp,
            ),
            anonymitySet:
              minimumAmounts === undefined ? undefined : { minimumAmounts },
            deposit: {
              event: RAILGUN_DEPOSIT_EVENT,
              extractor: 'railgunShield',
              params: {
                tokenAddress: EthereumAddress(tokenAddress),
              },
            },
            withdrawal: {
              event: RAILGUN_WITHDRAWAL_EVENT,
              extractor: 'railgunUnshield',
              params: {
                tokenAddress: EthereumAddress(tokenAddress),
              },
            },
          },
        ],
      }
    })
  },
)

export const railgun: BaseProject = {
  id: ProjectId('railgun'),
  slug: 'railgun',
  name: 'Railgun',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-05-12')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  ossificationHistory: discovery.getOssificationHistory(),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'A shielded ledger on Ethereum for ERC-20 tokens, with private transfers and DeFi calls, run by no operator and governed by RAIL stakers.',
    detailedDescription: readProjectMarkdown('railgun', 'detailedDescription', {
      shieldFee: formatBasisPoints(shieldFee),
      unshieldFee: formatBasisPoints(unshieldFee),
      nftFee,
      executionDelay: formatSeconds(executionStartOffset, { fullUnit: true }),
    }),
    links: {
      websites: ['https://railgun.org'],
    },
    badges: [],
  },
  milestones: [
    {
      // ProxyUpgrade and ProxyUnpause in tx 0x2bd98cd1…, implementation
      // RailgunLogic 0xbcfa4de7…
      title: 'Current pool goes live on Ethereum',
      url: 'https://etherscan.io/tx/0x2bd98cd135e2eaf7b7239bb4951a043f655629b5d0f0ca12334ce05718512361',
      date: '2022-05-08T00:00:00Z',
      description:
        "The proxy that holds today's pool is unpaused with the RailgunLogic implementation.",
      type: 'general',
    },
  ],
  // One escrow per pool and token, so each bucket's value can be read apart.
  escrows: DEPLOYMENTS.flatMap((deployment) => {
    const pool = getPool(deployment.chain)
    return deployment.tokens.map((tokenAddress) => ({
      address: ChainSpecificAddress.address(pool.address),
      chain: deployment.chain,
      sinceTimestamp: pool.sinceTimestamp ?? 0,
      tokens: [getTokenByAddress(tokenAddress, deployment.chainId).symbol],
    }))
  }),
  tvsInfo: {
    associatedTokens: [{ symbol: RAIL_TOKEN.symbol, icon: RAIL_TOKEN.iconUrl }],
    warnings: [],
  },
  zkCatalogInfo: {
    creator: 'Railgun',
    techStack: {
      zkVM: [ZK_CATALOG_TAGS.curve.BN254, ZK_CATALOG_TAGS.Groth16.Snarkjs],
    },
    proofSystemInfo: '',
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
        ...TRUSTED_SETUPS.Railgun,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('railgun'),
        sinceTimestamp: RAILGUN_SINCE_TIMESTAMP,
      },
    ],
    verifierHashes: [
      {
        hash: 'Railgun 91 circuit verifier 03.07.2026',
        name: 'Railgun verifier',
        sourceLink:
          'https://github.com/Railgun-Privacy/circuits-v2/tree/0aa2d13763a9fcfbb7b7ea9c02e004e71f1394bb/src/library',
        proofSystem: ZK_CATALOG_TAGS.Groth16.Snarkjs,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9',
            ),
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'railgun',
          'verificationSteps-03.07.2026',
        ),
      },
    ],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: {
      name: 'RailOxide',
      icon: 'railoxide',
      url: 'https://github.com/triamazikamno/railoxide',
      since: '2026-10-08',
      version: '0.2.0-beta.10',
      source: {
        repository: 'https://github.com/triamazikamno/railoxide',
        commit: '7981f35afe8fe5a198a450e0cad66d37f159556e',
      },
      checkedApps: [
        {
          name: 'Railway',
          icon: 'railway',
          finding:
            "Asks a PPoI node about the user's notes in batches without Tor, so the node can tie them together and to the user's IP.",
          fix: 'Build PPoI from a local copy of the lists, as RailOxide does.',
          source:
            'https://github.com/Railgun-Community/wallet/blob/5c9d04c844879b8377d91775052e88c836b48730/src/services/poi/wallet-poi-node-interface.ts#L140-L176',
        },
        {
          name: 'Anon Wallet',
          icon: 'anon-wallet',
          finding:
            "Sends the user's public and 0zk addresses to Anon's server at setup, even without a username, so Anon can link them.",
          fix: "Create wallets without registering the user's addresses with Anon's server.",
          source:
            'https://chromewebstore.google.com/detail/anon-wallet-private-evm-w/gnkbgepgknkbhnnbaihklcfkjhbclajk',
          checked: '2026-10-30',
        },
        {
          name: 'Terminal Wallet',
          icon: 'terminal-wallet',
          finding:
            "Asks a PPoI node about the user's notes in batches without Tor, so the node can tie them together and to the user's IP.",
          fix: 'Build PPoI from a local copy of the lists, as RailOxide does.',
          source:
            'https://github.com/Terminal-Wallet/terminal-wallet-cli/blob/503d322dda11da81b47178bbd514dc258825a2bc/src/railgun/engine/engine.ts#L144-L155',
        },
        {
          name: 'Faceless',
          icon: 'faceless',
          finding:
            "Asks a PPoI node about the user's notes in batches, so the node can tie them together.",
          fix: 'Build PPoI from a local copy of the lists, as RailOxide does.',
          source: 'https://facelessprivacy.eth.limo',
          checked: '2026-10-30',
        },
      ],
    },
    trackedOn: DEPLOYMENTS.map((deployment) => deployment.chain),
    // Chains RailOxide v0.2.0-beta.10 serves (railgun-rust crates/core/src/deployment.rs)
    // that are not tracked. Arbitrum and Polygon PoS come from trackedOn.
    runsOn: [ProjectId('base')],
    tokens: privacyTokens,
    relayerTracking: {
      type: 'railgunWaku',
      // A Waku broadcaster serves one chain id. Sampling observes the current
      // network state, so there is no history to backfill before each
      // sampler's first deployment.
      sources: [
        { chainId: 1, sinceTimestamp: UnixTime(1788134400) }, // 2026-08-31
        { chainId: 42161, sinceTimestamp: UnixTime(1796083200) }, // 2026-12-01
        { chainId: 56, sinceTimestamp: UnixTime(1796083200) }, // 2026-12-01
        { chainId: 137, sinceTimestamp: UnixTime(1796083200) }, // 2026-12-01
      ],
    },
    exitWindow: {
      value: formatSeconds(executionStartOffset),
      sentiment: 'warning',
      orderHint: executionStartOffset,
      description: `DAO-approved upgrades wait ${formatSeconds(executionStartOffset)} before execution, so users can unshield before a change they reject.`,
      walkawayTest: { passed: true },
    },
    reproducibility: {
      value: 'Reproducible',
      sentiment: 'good',
      description:
        'The contracts, circuits, and supporting software needed to participate in the protocol are publicly available and can be run locally.',
    },
    attributes: [
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.defi,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: railgunAdversaries(
      formatSeconds(executionStartOffset, { fullUnit: true }),
    ),
    riskSummary: readProjectMarkdown('railgun', 'riskSummary', {
      executionDelay: formatSeconds(executionStartOffset, { fullUnit: true }),
    }),
    upgradesAndGovernance: {
      content: readProjectMarkdown('railgun', 'upgradesAndGovernance'),
      governanceInfo: {
        upgrades: {
          'Normal upgrade path': {
            steps: [
              {
                description:
                  'Create a proposal with an IPFS link and onchain calldata in the [Voting contract](https://etherscan.io/address/0xc480F68A3dcC3EdD82134FAB45C14A0FcF1dA3CC)',
              },
              {
                description: `Collect **${formatNumber(Number(proposalSponsorThreshold / 10n ** 18n))} RAIL** sponsorship within ${formatSeconds(sponsorWindow)}`,
              },
              {
                description: `Wait ${formatSeconds(votingStartOffset)}`,
                isWait: true,
              },
              {
                description: `Cast Yay votes within ${formatSeconds(votingYayEndOffset)} and Nay votes within ${formatSeconds(votingNayEndOffset)}`,
              },
              {
                description: `Pass with a simple majority and **${formatNumber(Number(quorum / 10n ** 18n))} RAIL** quorum`,
              },
              {
                description: `Wait ${formatSeconds(executionStartOffset)}`,
                isWait: true,
              },
              {
                description: `Permissionless execution through the Delegator within ${formatSeconds(executionEndOffset)}`,
              },
            ],
          },
          'Exit window': `**${formatSeconds(executionStartOffset)}** — a passed proposal must wait this long before it can be executed, giving users time to unshield funds.`,
        },
        tokenGovernance: {
          'Governance token': `\`RAIL\` 1 token = 1 vote, delegated. Total supply: **${formatNumber(Number(railTotalSupply / 10n ** 18n))} RAIL**, DAO-owned treasury (unavailable for voting): **${formatNumber(railTreasuryBalance)} RAIL**, staked for voting: **${formatNumber(railStaked)} RAIL**, the rest is circulating supply.`,
          'Stake lock': `Unstaking has **${formatSeconds(stakeLocktime)}** delay.`,
          'Voting venue':
            '[Voting contract](https://etherscan.io/address/0xc480F68A3dcC3EdD82134FAB45C14A0FcF1dA3CC) on Ethereum, used through the community-run [stakerail.fi](https://stakerail.fi/) or [railstaker.io](https://railstaker.io/) portals. Proposal text is distributed over IPFS, its CID is available as a parameter of `createPropsal()` call on the voting contract.',
          'Proposal threshold': `**No threshold to create a proposal.** A proposal must receive sponsorship from **${formatNumber(Number(proposalSponsorThreshold / 10n ** 18n))} RAIL** stake within ${formatSeconds(sponsorWindow)}.`,
          Quorum: `**${formatNumber(Number(quorum / 10n ** 18n))} RAIL**, with a simple majority required for acceptance.`,
          'Execution model': `**Onchain calldata · Permissionless execution through the Delegator.** A passed proposal waits ${formatSeconds(executionStartOffset)}, after which anyone can execute it through the [Delegator contract](https://etherscan.io/address/0xB6d513f6222Ee92Fff975E901bd792E2513fB53B) within ${formatSeconds(executionEndOffset)}.`,
        },
      },
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
    zkVerifiers: [railgunCore.address],
  },
}
