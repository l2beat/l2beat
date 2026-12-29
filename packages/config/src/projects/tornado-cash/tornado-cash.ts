import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatNumber,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { utils } from 'ethers'
import { BN254_ADVISORY } from '../../common/bn254Advisory'
import { CROP_NOTES } from '../../common/crops'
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
import { RECIPE, tornadoCashAdversaries } from './adversaries'
import { tornadoCashCompliance } from './compliance'
import { tornadoCashRiskSummary } from './riskSummary'

const discovery = new ProjectDiscovery('tornado-cash')

const TORNADO_DEPOSIT_EVENT =
  '0xa945e51eec50ab98c161376f0db4cf2aeba3ec92755fe2fcd388bdbbb80ff196'
const TORNADO_WITHDRAWAL_EVENT =
  '0xe9e508bad6d4c3227e881ca19068f099da81b5164dd6d62b2eaf1e8bc6c34931'

// BabyJubjub prime-order subgroup order r used by Tornado Cash's Pedersen hash
// commitments (248-bit nullifier + 248-bit secret). Subtracting the withdrawal's
// nullifier point from a deposit commitment leaves a point that must lie in the
// image of the 2^248 Pedersen secret encodings (signed-digit windows across two
// bases). Breaking elliptic-curve DLP lets an attacker test membership. The
// encodings land on the r points like random throws and collide, so they cover
// a share 1 - e^(-2^248 / r) ≈ 0.152 of them. An unrelated deposit passes with
// that probability, below the bound 2^248 / r ≈ 0.165.
const BABYJUBJUB_SUBGROUP_ORDER =
  2736030358979909402780800718157159386076813972158567259200215660948447373041n
const ELLIPTIC_CURVE_BREAK_PASS_RATE =
  1 - Math.exp(-Number(2n ** 248n) / Number(BABYJUBJUB_SUBGROUP_ORDER))
const ELLIPTIC_CURVE_BREAK_PASS_PERCENT = `${Math.round(
  ELLIPTIC_CURVE_BREAK_PASS_RATE * 100,
)}%`

const proposalThreshold = discovery.getContractValueBigInt(
  'GovernanceProposalStateUpgrade',
  'PROPOSAL_THRESHOLD',
)
const quorumVotes = discovery.getContractValueBigInt(
  'GovernanceProposalStateUpgrade',
  'QUORUM_VOTES',
)
const closingPeriod = discovery.getContractValue<number>(
  'GovernanceProposalStateUpgrade',
  'CLOSING_PERIOD',
)
const executionDelay = discovery.getContractValue<number>(
  'GovernanceProposalStateUpgrade',
  'EXECUTION_DELAY',
)
const executionExpiration = discovery.getContractValue<number>(
  'GovernanceProposalStateUpgrade',
  'EXECUTION_EXPIRATION',
)
const voteExtendTime = discovery.getContractValue<number>(
  'GovernanceProposalStateUpgrade',
  'VOTE_EXTEND_TIME',
)
const votingDelay = discovery.getContractValue<number>(
  'GovernanceProposalStateUpgrade',
  'VOTING_DELAY',
)
const votingPeriod = discovery.getContractValue<number>(
  'GovernanceProposalStateUpgrade',
  'VOTING_PERIOD',
)
const tornTotalSupply = discovery.getContractValueBigInt('TORN', 'totalSupply')
const tornTreasury = discovery.getContractValueBigInt(
  'GovernanceProposalStateUpgrade',
  'TORNTreasury',
)
const tornStaked = discovery.getContractValueBigInt(
  'TornadoVault',
  'TORNStaked',
)

// From proposal to execution, the shortest time any governance change takes.
const governanceDelay = votingDelay + votingPeriod + executionDelay
const upgradeDelay = formatSeconds(governanceDelay, { fullUnit: true })

const stakeLockPeriod = formatSeconds(
  voteExtendTime + executionExpiration + executionDelay,
)

// The IPFS app pinned on tornadocash.eth by proposal 77. ETHBEAT rebuilt this
// CID from tornado-dao/classic-ui 1d258f8 with verificationSteps-app.md
// (the DAO's recipe with two download fixes) on 2026-12-28. A new pin fails
// this assert until verificationSteps-app.md rebuilds it and the
// reproducibility text is checked.
const REBUILT_APP_CID =
  'bafybeifmo6ycfkp7ddcno6gfn6b2myawk3arvzu5effwjmzh2o2y7nfzx4'
const appCid = contenthashToCid(
  discovery.getContractValue<string>(
    'GovernanceProposalStateUpgrade',
    'appContenthash',
  ),
)
assert(
  appCid === REBUILT_APP_CID,
  `tornadocash.eth pins ${appCid}, rebuild it and update REBUILT_APP_CID`,
)

/** ENS contenthash (ipfs-ns, 0xe301) to a base32 CIDv1. */
function contenthashToCid(contenthash: string): string {
  const bytes = Buffer.from(contenthash.replace(/^0x/, ''), 'hex')
  assert(bytes[0] === 0xe3 && bytes[1] === 0x01, 'not an IPFS contenthash')
  const alphabet = 'abcdefghijklmnopqrstuvwxyz234567'
  let bits = 0
  let value = 0
  let out = 'b'
  for (const byte of bytes.subarray(2)) {
    value = (value << 8) | byte
    bits += 8
    while (bits >= 5) {
      out += alphabet[(value >>> (bits - 5)) & 31]
      bits -= 5
    }
  }
  if (bits > 0) out += alphabet[(value << (5 - bits)) & 31]
  return out
}

function formatDenomination(amount: bigint, decimals: number): string {
  return utils.formatUnits(amount, decimals).replace(/\.?0+$/, '')
}

interface TornadoBucket {
  id: string
  address: ChainSpecificAddress
  tokenAddress: EthereumAddress
  tokenInfo: {
    symbol: string
    decimals: number
    priceId: string
    iconUrl: string | undefined
  }
  denomination: string
  denominationAmount: string
  sinceTimestamp: UnixTime
  depositEvent: string
  withdrawalEvent: string
}

// ETH pools with the classic pool code, deployed on 2026-10-15 by an EOA
// without a governance vote. The InstanceRegistry does not list them, so the
// router and the pinned app do not offer them.
const UNREGISTERED_POOLS = [
  'Pool_0.01_ETH',
  'Pool_0.03_ETH',
  'Pool_0.3_ETH',
  'Pool_3_ETH',
  'Pool_30_ETH',
]

const BUCKETS = getTornadoBuckets()
const TORNADO_CASH_SINCE_TIMESTAMP = UnixTime(
  Math.min(...BUCKETS.map((bucket) => bucket.sinceTimestamp)),
)

export const tornadoCash: BaseProject = {
  id: ProjectId('tornado-cash'),
  slug: 'tornado-cash',
  name: 'Tornado Cash',
  shortName: undefined,
  addedAt: UnixTime.fromDate(new Date('2026-04-15')),
  discoveryInfo: getDiscoveryInfo([discovery]),
  ossificationHistory: discovery.getOssificationHistory(),
  statuses: {
    yellowWarning: undefined,
    redWarning: {
      text: `${BN254_ADVISORY} The pools check Groth16 withdrawal proofs on BN254 and no one can change or pause them, so anyone who can break the curve can forge withdrawals.`,
    },
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description:
      'An unconditional privacy pool of fixed amounts with immutable contracts, and an app pinned on ENS by token governance.',
    detailedDescription: readProjectMarkdown(
      'tornado-cash',
      'detailedDescription',
      { appCid },
    ),
    links: {
      websites: ['https://app.ens.domains/tornadocash.eth?tab=records'],
      repositories: [
        'https://github.com/tornadocash/tornado-core',
        // the DAO's repository, linked at the pinned app's commit, which comes
        // from the proposal author's fork and is not on a branch here
        'https://github.com/tornado-dao/classic-ui/tree/1d258f8ecdbe0c5240207233086a1a81c1cd499b',
      ],
      socialMedia: ['https://t.me/TornadoCashOfficialDAO'],
    },
    badges: [],
  },
  milestones: [
    {
      // operator() on every pool reads zero from here on (1 ETH pool: block
      // 10,091,702), after the trusted setup ceremony ended on 2020-05-10.
      title: 'Pools become immutable',
      url: 'https://www.coindesk.com/tech/2020/05/18/developers-of-ethereum-privacy-tool-tornado-cash-smash-their-keys',
      date: '2020-05-18T00:00:00Z',
      description:
        'The developers set the operator of every pool to zero, so no one can change the pools.',
      type: 'general',
    },
    {
      title: 'Added to the OFAC sanctions list',
      url: 'https://home.treasury.gov/news/press-releases/jy0916',
      date: '2022-08-08T00:00:00Z',
      description:
        "OFAC adds Tornado Cash and the pools' addresses to its sanctions list.",
      type: 'incident',
    },
    {
      // Proposal 20, executed 2023-05-20 (tx 0x3274b609…), gave the attacker
      // 1.2M fake votes. Proposal 21, executed 2023-05-28 (tx 0xaac00510…),
      // reverted it. The pools were not affected.
      title: 'Governance taken over by a malicious proposal',
      url: 'https://www.theblock.co/post/231637/attacker-uses-malicious-proposal-to-take-over-tornado-cash-governance',
      date: '2023-05-20T00:00:00Z',
      description:
        'Proposal 20 hands the attacker control of governance until proposal 21 reverts it.',
      type: 'incident',
    },
    {
      // tornadocash.eth contenthash set by proposal 44 (tx 0xd0702bce…,
      // 2024-01-02) and replaced by proposal 52 (tx 0x4fb9cbe3…, 2024-03-14).
      // Reports date the leaking code to January 1 and its discovery to
      // 2024-02-26 (Gas404). Press calls the proposal 47.
      title: 'Pinned app leaks deposit notes',
      url: 'https://forklog.com/en/backdoor-discovered-in-ipfs-version-of-tornado-cash/',
      date: '2024-01-02T00:00:00Z',
      description:
        'The app pinned by proposal 44 sends deposit notes to an outside server until proposal 52.',
      type: 'incident',
    },
    {
      title: 'Developer convicted in the Netherlands',
      url: 'https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:RBOBR:2024:2069',
      date: '2024-05-14T00:00:00Z',
      description:
        'A Dutch court convicts a developer of habitual money laundering and imposes 64 months in prison.',
      type: 'general',
    },
    {
      title: 'Removed from the OFAC sanctions list',
      url: 'https://home.treasury.gov/news/press-releases/sb0057',
      date: '2025-03-21T00:00:00Z',
      description:
        "OFAC removes Tornado Cash and the pools' addresses from its sanctions list.",
      type: 'general',
    },
    {
      title: 'Developer convicted in the US',
      url: 'https://www.justice.gov/usao-sdny/pr/founder-tornado-cash-crypto-mixing-service-convicted-knowingly-transmitting-criminal',
      date: '2025-08-06T00:00:00Z',
      description:
        'A US jury convicts a developer of conspiracy to run an unlicensed money transmitting business.',
      type: 'general',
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
    creator: 'Tornado Cash',
    techStack: {
      zkVM: [ZK_CATALOG_TAGS.curve.BN254, ZK_CATALOG_TAGS.Groth16.websnark],
    },
    proofSystemInfo: '',
    trustedSetups: [
      {
        proofSystem: ZK_CATALOG_TAGS.Groth16.websnark,
        ...TRUSTED_SETUPS.TornadoCash,
      },
    ],
    projectsForTvs: [
      {
        projectId: ProjectId('tornado-cash'),
        sinceTimestamp: TORNADO_CASH_SINCE_TIMESTAMP,
      },
    ],
    verifierHashes: [
      {
        hash: 'Tornado Cash verifier 03.07.2026',
        name: 'Tornado Cash verifier v2.1',
        sourceLink:
          'https://github.com/tornadocash/tornado-core/tree/v2.1/circuits',
        proofSystem: ZK_CATALOG_TAGS.Groth16.websnark,
        knownDeployments: [
          {
            address: ChainSpecificAddress.fromLong(
              'ethereum',
              '0xce172ce1F20EC0B3728c9965470eaf994A03557A',
            ),
          },
        ],
        verificationStatus: 'successful',
        attesters: [ZK_CATALOG_ATTESTERS.L2BEAT],
        verificationSteps: readProjectMarkdown(
          'tornado-cash',
          'verificationSteps-03.07.2026',
        ),
      },
    ],
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.pool,
    anonymitySetEllipticCurveBreak: {
      passRate: ELLIPTIC_CURVE_BREAK_PASS_RATE,
      note: 'If elliptic-curve cryptography breaks, an attacker can rule out most unrelated deposits per withdrawal. The chart shows the expected remaining set for a random deposit withdrawn in isolation, before heuristics, note backups or matching across withdrawals narrow it further.',
    },
    referenceApp: {
      name: 'Tornado Cash classic app',
      url: 'https://explorer.ens.domains/tornadocash.eth/records',
      since: '2026-10-13',
      delivery: {
        type: 'pinned',
        pin: { type: 'ipfs', cid: appCid },
        rebuild: RECIPE,
      },
      source: {
        repository: 'https://github.com/tornado-dao/classic-ui',
        commit: '1d258f8ecdbe0c5240207233086a1a81c1cd499b',
      },
      checkedApps: [
        {
          name: 'Tornado CLI',
          icon: 'tornado-cash',
          // Also uses @tornado/websnark 0.0.4 in Node (cli.js#L553-L556), where
          // putBin() runs new Uint32Array(NodeCrypto.randomBytes(32)) and packs
          // one byte per 32-bit word (src/groth16.js#L307-L310,L546-L551).
          finding:
            "With Tor on, its fee checks reach the RPC directly, so the RPC sees the user's IP next to each deposit and withdrawal. Its Node prover also packs Groth16 blinding bytes one per 32-bit word, leaving 64-bit blinding scalars, so if elliptic-curve cryptography breaks, its withdrawals can be linked exactly.",
          fix: 'Send the fee checks through the Tor proxy and pass full 32-byte random words to the Groth16 prover.',
          source:
            'https://github.com/tornado-dao/tornado-cli/blob/dcfa120d172d2dce4b543f9febe49b6b1c807c03/cli.js#L1943',
        },
        {
          name: 'kohaku-cli',
          icon: 'kohaku-cli',
          finding:
            "With the user's own Ethereum node, everything else goes through built-in Tor, and it can withdraw through the classic app's relayers. By default it withdraws through its own paymaster contract, which marks each withdrawal onchain as made with this app.",
          fix: 'Make the registered relayers the default withdrawal path, as in the classic app.',
          source:
            'https://github.com/kassandraoftroy/kohaku-cli/blob/f5acc2be48ac21ca3720903477e706c32c57770b/src/utils/tornado-relayer.ts#L18',
        },
      ],
    },
    trackedOn: ['ethereum'],
    // Chains the pinned classic-ui serves (networkConfig.js).
    runsOn: [
      ProjectId('arbitrum'),
      ProjectId('gnosis'),
      ProjectId('optimism'),
      ProjectId('polygon-pos'),
    ],
    tokens: getPrivacyTokens(),
    relayerTracking: {
      type: 'onchainEvents',
      sources: BUCKETS.map((bucket) => ({
        address: bucket.address,
        sinceTimestamp: bucket.sinceTimestamp,
        extractor: 'tornadoCashWithdrawal',
      })),
    },
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.delayOnAction(governanceDelay),
          description: `TORN governance can upgrade the router's pool registry after ${upgradeDelay}, which then reaches only later deposits when approvals are capped.`,
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'The reviewed release loads by its IPFS hash, which governance cannot change, unlike the tornadocash.eth record.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            'Relayers cannot change recipient, relayer or fee, which the proof binds.',
        },
      },
      walkawayTest: { passed: true },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.full,
      description:
        'The circuits, contracts, app and relayer are open source. Each app release names its commit and a build recipe for its IPFS hash, and rebuilding the current release reproduces it.',
    },
    attributes: [PRIVACY_ATTRIBUTES.zk, PRIVACY_ATTRIBUTES.fixedAmounts],
    adversaries: tornadoCashAdversaries(
      upgradeDelay,
      REBUILT_APP_CID,
      ELLIPTIC_CURVE_BREAK_PASS_PERCENT,
    ),
    riskSummary: tornadoCashRiskSummary({
      upgradeDelay,
    }),
    compliance: tornadoCashCompliance,
    upgradesAndGovernance: {
      content: readProjectMarkdown('tornado-cash', 'upgradesAndGovernance'),
      governanceInfo: {
        upgrades: {
          'Normal upgrade path': {
            steps: [
              {
                description:
                  'Lock and optionally delegate TORN in the [Governance contract](https://etherscan.io/address/0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce)',
              },
              {
                description: `Submit a proposal with at least **${formatNumber(Number(proposalThreshold / 10n ** 18n))} TORN**`,
              },
              {
                description: `Wait ${formatSeconds(votingDelay)}`,
                isWait: true,
              },
              {
                description: `Vote for ${formatSeconds(votingPeriod)} (extended by ${formatSeconds(voteExtendTime)} if the outcome changes during the last ${formatSeconds(closingPeriod)})`,
              },
              {
                description: `Pass with a simple majority and **${formatNumber(Number(quorumVotes / 10n ** 18n))} TORN** quorum`,
              },
              {
                description: `Wait ${formatSeconds(executionDelay)}`,
                isWait: true,
              },
              {
                description: `Permissionless execution within ${formatSeconds(executionExpiration)}`,
              },
            ],
            note: 'The DAO controls protocol and periphery components, but cannot upgrade or modify existing pools.',
          },
          'Exit window': `**${formatSeconds(executionDelay)}** for DAO-controlled changes — an accepted proposal remains timelocked for this period before it can be executed. Existing Tornado Cash pools are immutable and cannot be upgraded by the DAO.`,
        },
        tokenGovernance: {
          'Governance token': `\`TORN\`, 1 token = 1 vote, delegated. Total supply: **${formatNumber(Number(tornTotalSupply / 10n ** 18n))} TORN**, DAO-owned TORN (unavailable for voting): **${formatNumber(Number(tornTreasury / 10n ** 18n))} TORN**, staked for voting: **${formatNumber(Number(tornStaked / 10n ** 18n))} TORN**, the rest is circulating supply.`,
          'Stake lock': `After voting or proposing, staked tokens are locked for **${stakeLockPeriod}** after proposal ends, preventing governance hopping.`,
          'Voting venue':
            '[Governance contract](https://etherscan.io/address/0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce) on Ethereum. Proposals are viewable on the [governance page](https://tornadocash.eth.limo/governance) of the app, see the App section above.',
          'Proposal threshold': `**${formatNumber(Number(proposalThreshold / 10n ** 18n))} TORN** locked in governance.`,
          Quorum: `**${formatNumber(Number(quorumVotes / 10n ** 18n))} TORN**, with a simple majority required for acceptance.`,
          'Execution model': `**Permissionless execution after an onchain vote and timelock.** An accepted proposal waits ${formatSeconds(executionDelay)} and can then be executed by anyone within ${formatSeconds(executionExpiration)}. Proposal executable payload is committed in the \`propose()\` transaction.`,
        },
      },
    },
  },
  crops: {
    censorshipResistance: {
      sentiment: 'good',
      points: [
        CROP_NOTES.immutableCore,
        'CR based on Ethereum L1 inclusion.',
        CROP_NOTES.passesWalkawayTest(),
        'Multiple active relayers; users can self-relay withdrawals.',
      ],
    },
    openSource: {
      sentiment: 'good',
      license: 'GPL-3.0',
      points: [
        'Reproducible from source: anyone can audit it and run it locally to participate.',
      ],
    },
    privacy: {
      sentiment: 'good',
      points: [
        'Unconditional privacy.',
        'Clearly defined anonymity set per fixed-denomination pool.',
      ],
    },
    security: {
      sentiment: 'warning',
      points: ['Simple design.'],
      missing: [
        'A withdrawal needs only a valid Groth16 proof over the BN254 curve, which the Ethereum Foundation advised in December 2026 to treat as insecure. Whoever breaks the curve can forge proofs and empty every pool, and nobody can pause the pools to stop it.',
        'Brittle onchain governance (token voting) controls the official frontend (ENS+IPFS).',
      ],
      notReviewed: ['Formal verification.'],
    },
  },
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
    zkVerifiers: [
      discovery.getContract('Verifier').address,
      discovery.getContract('BatchTreeUpdateVerifier').address,
      discovery.getContract('TreeUpdateVerifier').address,
      discovery.getContract('RewardVerifier').address,
      discovery.getContract('WithdrawVerifier').address,
    ],
  },
}

function getPrivacyTokens(): ProjectPrivacyToken[] {
  const grouped = new Map<string, ProjectPrivacyToken>()

  for (const bucket of BUCKETS) {
    let asset = grouped.get(bucket.tokenInfo.symbol)
    if (!asset) {
      asset = {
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
      grouped.set(bucket.tokenInfo.symbol, asset)
    }

    asset.token.sinceTimestamp = UnixTime(
      Math.min(
        asset.token.sinceTimestamp ?? Number.MAX_SAFE_INTEGER,
        bucket.sinceTimestamp,
      ),
    )

    asset.buckets.push({
      id: bucket.id,
      type: 'denomination',
      label: `${bucket.tokenInfo.symbol} ${bucket.denomination}`,
      address: bucket.address,
      sinceTimestamp: bucket.sinceTimestamp,
      denomination: bucket.denomination,
      anonymitySet: {
        minimumAmounts: [bucket.denominationAmount],
      },
      deposit: {
        event: bucket.depositEvent,
        extractor: 'fixedAmount',
        params: {
          amount: bucket.denominationAmount,
        },
      },
      withdrawal: {
        event: bucket.withdrawalEvent,
        extractor: 'fixedAmount',
        params: {
          amount: bucket.denominationAmount,
        },
      },
    })
  }

  return Array.from(grouped.values()).sort((a, b) =>
    a.token.symbol.localeCompare(b.token.symbol, undefined, {
      numeric: true,
    }),
  )
}

function getTornadoBuckets(): TornadoBucket[] {
  const poolAddresses = discovery.getContractValue<string[]>(
    'InstanceRegistry',
    'getAllInstanceAddresses',
  )
  const unregistered = UNREGISTERED_POOLS.map((name) =>
    discovery.getContract(name),
  )
  for (const pool of unregistered) {
    assert(
      !poolAddresses.includes(pool.address),
      `${pool.name} is in the InstanceRegistry now, recheck the texts that call it unregistered`,
    )
  }

  const pools = [
    ...poolAddresses.map((address) => discovery.getContract(address)),
    ...unregistered,
  ]

  return pools.map((pool) => {
    const token = pool.values?.token?.toString()
    const isNativeEth = token === undefined
    const tokenAddress = isNativeEth
      ? EthereumAddress('0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE')
      : EthereumAddress(
          ChainSpecificAddress.address(token as ChainSpecificAddress),
        )
    const resolved = getTokenByAddress(tokenAddress.toString())
    assert(resolved, `Unknown token ${token}`)

    const denominationAmount = BigInt(
      pool.values?.denomination?.toString() ?? 0,
    )
    const denomination = formatDenomination(
      denominationAmount,
      resolved.decimals,
    )

    return {
      id: `tornado-${resolved.symbol}-${denomination}`,
      address: pool.address,
      tokenAddress,
      tokenInfo: {
        symbol: resolved.symbol,
        decimals: resolved.decimals,
        priceId: resolved.coingeckoId,
        iconUrl: resolved.iconUrl,
      },
      denomination,
      denominationAmount: denominationAmount.toString(),
      sinceTimestamp: pool.sinceTimestamp ?? 0,
      depositEvent: TORNADO_DEPOSIT_EVENT,
      withdrawalEvent: TORNADO_WITHDRAWAL_EVENT,
    }
  })
}
