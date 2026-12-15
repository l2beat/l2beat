import {
  ChainSpecificAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { discoveredDefiToken } from '../../templates/defiTokens'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const discovery = new ProjectDiscovery('rocketpool')

const value = (contract: string, key: string): string =>
  String(discovery.getContractValue<string | number>(contract, key))

// Fractions are stored on-chain with 18 decimals; read them raw from the
// settings contract that owns them and render them as a percentage.
const percent = (contract: string, key: string): string => {
  const raw = Number(discovery.getContractValue<string | number>(contract, key))
  return `${Number.parseFloat((raw / 1e16).toFixed(6))}%`
}

// Durations are read raw from the settings contract that owns them so the page
// can spell the unit out; the templates keep their own short-form copies.
const duration = (contract: string, key: string): string =>
  formatSeconds(discovery.getContractValue<number>(contract, key), {
    fullUnit: true,
  })

// One vote is one member, so the quorum in votes is the number of members that
// must agree. A proposal passes at "votes >= required", and the required figure
// is a fraction of the seat count, so a fractional requirement rounds up.
const membersNeeded = (contract: string): number =>
  Math.ceil(Number(value(contract, 'quorumVotes')))

const oracleSetSize = Number(value('RocketDAONodeTrusted', 'memberCount'))

// Registration of new node operators is a live protocol switch; render its
// state from discovery so the page never hardcodes it.
const registrationStatus = discovery.getContractValue<boolean>(
  'RocketDAOProtocolSettingsNode',
  'getRegistrationEnabled',
)
  ? 'enabled'
  : 'disabled'

// The council's seats are discovered from its membership register, and each
// seat's own signing threshold is read from whatever contract holds it, so no
// sibling is referenced by name.
const councilSeats = discovery.getContractValue<string[]>(
  'RocketDAOSecurity',
  'members',
)
const councilSeatThreshold = councilSeats
  .map((seat) => discovery.getContractValue<string>(seat, 'multisigThreshold'))
  .join(', ')

const rethSymbol = value('RocketTokenRETH', 'symbol')
const balanceCadence =
  discovery.getContractValue<number>(
    'RocketDAOProtocolSettingsNetwork',
    'getSubmitBalancesFrequency',
  ) === 86400
    ? 'daily'
    : `every ${duration('RocketDAOProtocolSettingsNetwork', 'getSubmitBalancesFrequency')}`
const voteDelaySeconds = discovery.getContractValue<number>(
  'RocketDAONodeTrustedSettingsProposals',
  'getVoteDelayTime',
)
const upgradeVetoSeconds = discovery.getContractValue<number>(
  'RocketDAOProtocolSettingsSecurity',
  'getUpgradeDelay',
)
const voteDelay = formatSeconds(voteDelaySeconds, { fullUnit: true })
const upgradeVetoWindow = formatSeconds(upgradeVetoSeconds, { fullUnit: true })
// Vote delay plus the post-vote veto window: today's path from an upgrade
// proposal to its execution, excluding the vote itself. Both are settings, so
// it is not a floor.
const upgradePathDays = (voteDelaySeconds + upgradeVetoSeconds) / 86400
const oracleQuorum = membersNeeded('RocketDAONodeTrusted')
const maxRethDelta = percent(
  'RocketDAOProtocolSettingsNetwork',
  'getMaxRethDelta',
)

export const rocketpool: BaseProject = {
  id: ProjectId('rocketpool'),
  slug: 'rocketpool',
  name: 'Rocket Pool',
  shortName: undefined,
  addedAt: UnixTime(0),
  discoveryInfo: getDiscoveryInfo([discovery]),
  statuses: {
    yellowWarning: undefined,
    redWarning: undefined,
    emergencyWarning: undefined,
    reviewStatus: undefined,
    unverifiedContracts: [],
  },
  display: {
    description: `Rocket Pool is an Ethereum liquid staking protocol. Users deposit ETH and receive ${value('RocketTokenRETH', 'symbol')}, a token whose value tracks the protocol's pooled ETH and staking rewards. Validators are run by registered node operators who combine their own ETH bond with ETH supplied by the pool. Withdrawal credentials point to protocol contracts, so operators cannot take user principal. The core trust surface is a ${membersNeeded('RocketDAONodeTrusted')}-of-${oracleSetSize} oracle set that reports the balances used to price ${value('RocketTokenRETH', 'symbol')}, with each report limited to a ${percent('RocketDAOProtocolSettingsNetwork', 'getMaxRethDelta')} price move and one report every ${duration('RocketDAOProtocolSettingsNetwork', 'getSubmitBalancesFrequency')}. The same oracle set can upgrade protocol contracts after a delay of ${duration('RocketDAOProtocolSettingsSecurity', 'getUpgradeDelay')}, subject to a veto by a ${councilSeatThreshold} security council Safe. On-chain redemptions cannot be paused, but depend on available protocol liquidity.`,
    detailedDescription: readProjectMarkdown(
      'rocketpool',
      'detailedDescription',
      {
        oracleSetSize,
        registrationStatus,
        votingStakeCap: percent(
          'RocketDAOProtocolSettingsNode',
          'getMaximumStakeForVotingPower',
        ),
        oracleSetQuorum: membersNeeded('RocketDAONodeTrusted'),
        oracleSetBond: value('RocketDAONodeTrusted', 'memberBond'),
        submitFrequency: duration(
          'RocketDAOProtocolSettingsNetwork',
          'getSubmitBalancesFrequency',
        ),
        maxRethDelta: percent(
          'RocketDAOProtocolSettingsNetwork',
          'getMaxRethDelta',
        ),
        upgradeDelay: duration(
          'RocketDAOProtocolSettingsSecurity',
          'getUpgradeDelay',
        ),
        minimumDeposit: value('RocketDepositPool', 'minimumDeposit'),
        maximumPoolSize: value('RocketDepositPool', 'maximumPoolSize'),
        depositFee: percent(
          'RocketDAOProtocolSettingsDeposit',
          'getDepositFee',
        ),
        targetCollateralRate: percent(
          'RocketDAOProtocolSettingsNetwork',
          'getTargetRethCollateralRate',
        ),
        unstakingPeriod: duration(
          'RocketDAOProtocolSettingsNode',
          'getUnstakingPeriod',
        ),
        megapoolPenaltyCap: value('RocketMegapoolPenalties', 'maximumPenalty'),
        megapoolPenaltyThreshold: percent(
          'RocketDAOProtocolSettingsMegapool',
          'getPenaltyThreshold',
        ),
        proposalBond: value('RocketDAOProtocolVerifier', 'proposalBond'),
        challengeBond: value('RocketDAOProtocolVerifier', 'challengeBond'),
        challengePeriod: duration(
          'RocketDAOProtocolSettingsProposals',
          'getChallengePeriod',
        ),
        oracleVoteDelay: duration(
          'RocketDAONodeTrustedSettingsProposals',
          'getVoteDelayTime',
        ),
        securityCouncilSeat: councilSeatThreshold,
      },
    ),
    links: {
      websites: ['https://rocketpool.net/'],
      documentation: ['https://docs.rocketpool.net/'],
      repositories: ['https://github.com/rocket-pool/rocketpool'],
      socialMedia: ['https://x.com/Rocket_Pool'],
    },
    references: [
      {
        title: 'RPIP-61: rETH exchange rate update bounds',
        url: 'https://rpips.rocketpool.net/RPIPs/RPIP-61',
      },
      {
        title: 'RPIP-33: Protocol DAO governance',
        url: 'https://rpips.rocketpool.net/RPIPs/RPIP-33',
      },
    ],
    badges: [],
  },
  defiInfo: {
    category: 'Liquid Staking',
    tvl: { source: 'l2beat' },
    tokens: [
      discoveredDefiToken(
        discovery,
        'RocketTokenRETH',
        'Appreciating token: its ETH rate, written by the oracle DAO, rises with rewards.',
      ),
    ],
  },
  liquidStaking: {
    tracking: {
      contracts: {
        type: 'rocketpool',
        rETH: discovery.getContract('RocketTokenRETH').address,
      },
      // Balancer's V2 pool was the deepest until it was drained in 2025-11;
      // the liquidity then moved to its V3 pool.
      marketQuotes: [
        {
          type: 'balancerV2',
          poolId:
            '0x1e19cf2d73a72ef1332c882f20534b6519be0276000200000000000000000112',
        },
        {
          type: 'balancerV3',
          pool: ChainSpecificAddress(
            'eth:0x1ea5870f7C037930CE1d5d8d9317c670e89e13E3',
          ),
          wrappedWeth: ChainSpecificAddress(
            'eth:0x0bfc9d54Fc184518A81162F8fB99c2eACa081202',
          ),
        },
        { type: 'uniswapV3', fee: 100 },
        { type: 'uniswapV3', fee: 500 },
      ],
    },
    risks: {
      minting: {
        value: 'Permissionless',
        secondLine: 'ungated FIFO queue',
        sentiment: 'good',
        description: `Anyone can deposit ETH (minimum ${value('RocketDepositPool', 'minimumDeposit')} ETH, ${percent('RocketDAOProtocolSettingsDeposit', 'getDepositFee')} fee) for ${rethSymbol}. Deposits go to queued validators in order. The ${councilSeatThreshold} security council or RPL governance can switch deposits off.`,
      },
      operators: {
        value: 'Permissionless',
        secondLine: 'ETH bond',
        sentiment: 'good',
        warning:
          registrationStatus === 'disabled'
            ? {
                value:
                  'Registration of new node operators is currently switched off.',
                sentiment: 'warning',
              }
            : undefined,
        description: `Anyone can register as an operator (currently ${registrationStatus}). Operators bond part of each validator's ETH, which absorbs losses before holders. The protocol cannot force an operator to exit.`,
      },
      backing: {
        value: 'Minipools',
        secondLine: 'creds: minipool',
        sentiment: 'good',
        description:
          'Each validator withdraws to its own Rocket Pool contract, fixed when it is funded. Returned ETH is split onchain between the operator and the pool, and the vault and token contracts cannot be upgraded.',
      },
      oracle: {
        value: `${oracleQuorum} of ${oracleSetSize}`,
        secondLine: `${balanceCadence} · ≤${maxRethDelta}`,
        sentiment: 'warning',
        description: `${oracleQuorum} of ${oracleSetSize} oracle DAO members report the rate ${balanceCadence}, moving it at most ${maxRethDelta} per report. If they stop, the last rate stays in force. The security council can switch reporting off.`,
      },
      exit: {
        value: 'Burn from buffer',
        secondLine: 'instant · no pause',
        sentiment: 'good',
        warning: {
          value:
            'Pays only from the liquid buffer and reverts when it is empty; there is no forced validator exit.',
          sentiment: 'warning',
        },
        description: `Anyone can burn ${rethSymbol} for ETH instantly, with no queue or pause. ETH comes only from a liquid buffer (target ${percent('RocketDAOProtocolSettingsNetwork', 'getTargetRethCollateralRate')} of backing); when it is empty, the burn fails.`,
      },
      upgrades: {
        value: `Oracle DAO (${oracleQuorum}/${oracleSetSize})`,
        secondLine: `${upgradePathDays}d · council veto`,
        sentiment: 'warning',
        description: `Only the oracle DAO (${oracleQuorum}-of-${oracleSetSize} majority) can change the code: ${voteDelay} before voting, then ${upgradeVetoWindow} in which the ${councilSeatThreshold} security council can veto. The vault and token contracts cannot be upgraded.`,
      },
    },
  },
  // Declared empty on purpose: the protocol has no bridge, no third-party price
  // feed, and no external contract it depends on. Its only outside contract is
  // the Ethereum beacon-chain deposit contract, which is part of the chain
  // rather than a dependency on another protocol. The section renders an
  // explicit "none" message instead of being omitted.
  milestones: [
    {
      title: 'Mainnet Launch',
      url: 'https://medium.com/rocket-pool/rocket-pool-staking-protocol-part-4-2635c44e4f7e',
      date: '2021-11-09T00:00:00Z',
      description:
        'Rocket Pool launches on mainnet, and stakers can deposit ETH for rETH.',
      type: 'general',
    },
  ],
  externalDependencies: [],
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
  },
}
