import {
  ChainSpecificAddress,
  EthereumAddress,
  formatNumber,
  formatSeconds,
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
import {
  getTokenByAddress,
  getTokenBySymbol,
} from '../../tokens/getTokenByAddress'
import type { BaseProject, ProjectPrivacyToken } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import { railgunAdversaries } from './adversaries'
import { railgunCompliance } from './compliance'
import { railgunRiskSummary } from './riskSummary'

const discovery = new ProjectDiscovery('railgun')

const RAILGUN_DEPOSIT_EVENT =
  '0x3a5b9dc26075a3801a6ddccf95fec485bb7500a91b44cec1add984c21ee6db3b'
const RAILGUN_WITHDRAWAL_EVENT =
  '0xd93cf895c7d5b2cd7dc7a098b678b3089f37d91f48d9b83a0800a91cbdf05284'

interface TrackedToken {
  address: string
  symbol: string
}

const TRACKED_TOKENS: TrackedToken[] = [
  { address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', symbol: 'WETH' },
  { address: '0xdAC17F958D2ee523a2206206994597C13D831ec7', symbol: 'USDT' },
  { address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', symbol: 'USDC' },
  { address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', symbol: 'DAI' },
  { address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599', symbol: 'WBTC' },
  { address: '0x85F17Cf997934a597031b2E18a9aB6ebD4B9f6a4', symbol: 'NEAR' },
  { address: '0x6f40d4A6237C257fff2dB00FA0510DeEECd303eb', symbol: 'FLUID' },
  { address: '0xe76C6c83af64e4C60245D8C7dE953DF673a7A33D', symbol: 'RAIL' },
]

const RAIL_TOKEN = getTokenBySymbol('RAIL')

const railgunCore = discovery.getContract('RailgunSmartWallet')
const shieldFee = discovery.getContractValue<number>(
  'RailgunSmartWallet',
  'shieldFee',
)
const unshieldFee = discovery.getContractValue<number>(
  'RailgunSmartWallet',
  'unshieldFee',
)
const nftFee = discovery.getContractValue<number>(
  'RailgunSmartWallet',
  'nftFee',
)
const stakeLocktime = discovery.getContractValue<number>(
  'Staking',
  'STAKE_LOCKTIME',
)
const proposalSponsorThreshold = discovery.getContractValueBigInt(
  'Voting',
  'PROPOSAL_SPONSOR_THRESHOLD',
)
const sponsorWindow = discovery.getContractValue<number>(
  'Voting',
  'SPONSOR_WINDOW',
)
const votingStartOffset = discovery.getContractValue<number>(
  'Voting',
  'VOTING_START_OFFSET',
)
const votingYayEndOffset = discovery.getContractValue<number>(
  'Voting',
  'VOTING_YAY_END_OFFSET',
)
const votingNayEndOffset = discovery.getContractValue<number>(
  'Voting',
  'VOTING_NAY_END_OFFSET',
)
const executionStartOffset = discovery.getContractValue<number>(
  'Voting',
  'EXECUTION_START_OFFSET',
)
// Each key setter keeps a Delegator permission to set the pool's verification
// keys, which it can use only in COMMITTING (2). Only a vote enters that state,
// from any other one, so the vote's delay holds whether or not the owner froze
// the staged keys first (WAITING, 1).
const keySetterAuthorized = [
  'VerificationKeySetter_64DA',
  'VerificationKeySetter_9086',
].some((name) => discovery.getContractValue<number>(name, 'state') === 2)
const executionEndOffset = discovery.getContractValue<number>(
  'Voting',
  'EXECUTION_END_OFFSET',
)
const quorum = discovery.getContractValueBigInt('Voting', 'QUORUM')
const railTotalSupply = discovery.getContractValueBigInt(
  'Rail Token',
  'totalSupply',
)
const railTreasuryBalance = Number(
  discovery
    .getContractValue<string>('Treasury', 'RAILBalance')
    .replaceAll(',', ''),
)
const railStaked = Number(
  discovery
    .getContractValue<string>('Staking', 'RAILStaked')
    .replaceAll(',', ''),
)
const RAILGUN_SINCE_TIMESTAMP = UnixTime(railgunCore.sinceTimestamp ?? 0)

const privacyTokens: ProjectPrivacyToken[] = TRACKED_TOKENS.map((token) => {
  const resolved = getTokenByAddress(token.address)
  const minimumAmounts = PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS[resolved.symbol]

  return {
    token: {
      address: EthereumAddress(token.address),
      iconUrl: resolved.iconUrl,
      symbol: resolved.symbol,
      decimals: resolved.decimals,
      priceId: resolved.coingeckoId,
      sinceTimestamp: resolved.coingeckoListingTimestamp,
    },
    buckets: [
      {
        id: `railgun-${resolved.symbol}`,
        type: 'pool',
        label: resolved.symbol,
        address: railgunCore.address,
        sinceTimestamp: Math.max(
          railgunCore.sinceTimestamp ?? 0,
          resolved.coingeckoListingTimestamp,
        ),
        anonymitySet:
          minimumAmounts === undefined ? undefined : { minimumAmounts },
        deposit: {
          event: RAILGUN_DEPOSIT_EVENT,
          extractor: 'railgunShield',
          params: {
            tokenAddress: EthereumAddress(token.address),
          },
        },
        withdrawal: {
          event: RAILGUN_WITHDRAWAL_EVENT,
          extractor: 'railgunUnshield',
          params: {
            tokenAddress: EthereumAddress(token.address),
          },
        },
      },
    ],
  }
})

export const railgun: BaseProject = {
  id: ProjectId('railgun'),
  slug: 'railgun',
  name: 'Railgun',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-05-12')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  ossificationHistory: discovery.getOssificationHistory(),
  statuses: {
    yellowWarning: `${BN254_ADVISORY} The pool checks every Groth16 transaction proof on BN254. RAIL stakers can upgrade the pool and its verifiers by a vote, which waits ${formatSeconds(executionStartOffset, { fullUnit: true })} before it can execute.`,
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
        "The pool's proxy is unpaused with the RailgunLogic implementation.",
      type: 'general',
    },
  ],
  escrows: TRACKED_TOKENS.map((token) => ({
    address: ChainSpecificAddress.address(railgunCore.address),
    chain: ChainSpecificAddress.longChain(railgunCore.address),
    sinceTimestamp: railgunCore.sinceTimestamp ?? 0,
    tokens: [token.symbol],
  })),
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
      delivery: {
        type: 'pinned',
        pin: {
          type: 'sha256',
          file: 'RailOxide-v0.3.0-rc.4-x86_64.flatpak',
          hash: '1c13603036889fc67dea0ea1029d4b140ec4360d2c182c612fb7a1144a82d725',
        },
        rebuild:
          'https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/.github/workflows/flatpak-release.yml',
      },
      version: '0.3.0-rc.4',
      source: {
        repository: 'https://github.com/triamazikamno/railoxide',
        commit: '07e644780d065f32dc9fb8cd891f7941955379a6',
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
            "Asks Anon's server for every stealth account's balance in one burst per chain, so Anon can link them to each other and to the user's IP.",
          fix: "Read stealth account balances from the user's RPC only.",
          source:
            'https://chromewebstore.google.com/detail/anon-wallet-private-evm-w/gnkbgepgknkbhnnbaihklcfkjhbclajk',
          checked: '2026-12-21',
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
        {
          name: 'kohaku-cli',
          icon: 'kohaku-cli',
          finding:
            'Unshields only through its own paymaster contract, which marks each unshield onchain as made with this app, among few others.',
          fix: 'Offer the public broadcasters as an unshield path, as RailOxide does.',
          source:
            'https://github.com/kassandraoftroy/kohaku-cli/blob/f5acc2be48ac21ca3720903477e706c32c57770b/src/utils/plugins.ts#L342-L358',
        },
      ],
    },
    trackedOn: ['ethereum'],
    // Chains RailOxide v0.3.0-rc.4 serves (railgun-rust crates/core/src/deployment.rs).
    runsOn: [
      ProjectId('arbitrum'),
      ProjectId('base'),
      ProjectId('polygon-pos'),
    ],
    tokens: privacyTokens,
    relayerTracking: {
      type: 'railgunWaku',
      chainId: 1,
      // Sampling observes the current network state, so there is no history
      // to backfill before the first deployment of the sampler.
      sinceTimestamp: UnixTime(1788134400), // 2026-08-31T00:00:00Z
    },
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: keySetterAuthorized
          ? {
              ...PRIVACY_EXIT_WINDOW.none,
              description:
                'A vote has authorized a key setter, whose owner can install its staged verification keys at once.',
            }
          : {
              ...PRIVACY_EXIT_WINDOW.delay(executionStartOffset),
              description: `RAIL stakers can upgrade the pool or authorize a key setter by a vote, which waits ${formatSeconds(executionStartOffset, { fullUnit: true })} from its call before it can execute.`,
            },
        app: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'RailOxide rebuilds from public source, and masking its updates in Flatpak keeps the reviewed release.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "A swap through NEAR Intents pays a deposit address that only 1Click's signed quote vouches for, and 1Click holds the funds until it delivers.",
        },
      },
      walkawayTest: { passed: true },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.full,
      description:
        "The contracts, circuits, and supporting software needed to participate in the protocol are publicly available and can be run locally. RailOxide's release rebuilds from its tag.",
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
    riskSummary: railgunRiskSummary({
      executionDelay: formatSeconds(executionStartOffset, { fullUnit: true }),
    }),
    compliance: railgunCompliance,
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
                description: `Wait until ${formatSeconds(executionStartOffset)} after the vote was called`,
                isWait: true,
              },
              {
                description: `Permissionless execution through the Delegator within ${formatSeconds(executionEndOffset)}`,
              },
            ],
          },
          'Exit window': `**${formatSeconds(executionStartOffset)}** — counted from the vote call to the earliest execution, giving users time to unshield funds.`,
        },
        tokenGovernance: {
          'Governance token': `\`RAIL\` 1 token = 1 vote, delegated. Total supply: **${formatNumber(Number(railTotalSupply / 10n ** 18n))} RAIL**, DAO-owned treasury (unavailable for voting): **${formatNumber(railTreasuryBalance)} RAIL**, staked for voting: **${formatNumber(railStaked)} RAIL**, the rest is circulating supply.`,
          'Stake lock': `Unstaking has **${formatSeconds(stakeLocktime)}** delay.`,
          'Voting venue':
            '[Voting contract](https://etherscan.io/address/0xc480F68A3dcC3EdD82134FAB45C14A0FcF1dA3CC) on Ethereum, used through the community-run [stakerail.fi](https://stakerail.fi/) or [railstaker.io](https://railstaker.io/) portals. Proposal text is distributed over IPFS, its CID is available as a parameter of `createPropsal()` call on the voting contract.',
          'Proposal threshold': `**No threshold to create a proposal.** A proposal must receive sponsorship from **${formatNumber(Number(proposalSponsorThreshold / 10n ** 18n))} RAIL** stake within ${formatSeconds(sponsorWindow)}.`,
          Quorum: `**${formatNumber(Number(quorum / 10n ** 18n))} RAIL**, with a simple majority required for acceptance.`,
          'Execution model': `**Onchain calldata · Permissionless execution through the Delegator.** Anyone can execute a passed proposal through the [Delegator contract](https://etherscan.io/address/0xB6d513f6222Ee92Fff975E901bd792E2513fB53B) between ${formatSeconds(executionStartOffset)} and ${formatSeconds(executionEndOffset)} after the vote is called.`,
        },
      },
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
    zkVerifiers: [discovery.getContract('RailgunSmartWallet').address],
  },
}
