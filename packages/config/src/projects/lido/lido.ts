import {
  assert,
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
import { lidoParties } from './parties'

const discovery = new ProjectDiscovery('lido')

// The consensus instances share one committee; read from the
// AccountingOracle's HashConsensus (referenced by address since the name is
// not unique across the instances).
const ACCOUNTING_HASH_CONSENSUS =
  'eth:0xD624B08C83bAECF0807Dd2c6880C3154a5F0B288'
const STETH = 'eth:0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84'
const WSTETH = 'eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0'

const oracleQuorum = discovery.getContractValue<number>(
  ACCOUNTING_HASH_CONSENSUS,
  'getQuorum',
)
const oracleMembers = discovery.getContractValue<{ addresses: string[] }>(
  ACCOUNTING_HASH_CONSENSUS,
  'getMembers',
).addresses.length
const dsmGuardianAddresses = discovery.getContractValue<string[]>(
  'DepositSecurityModule',
  'getGuardians',
)
const dsmGuardians = dsmGuardianAddresses.length
const stakingModules = discovery.getContractValue<number[]>(
  'StakingRouter',
  'getStakingModuleIds',
).length
assert(
  stakingModules === 5,
  'Lido staking module count changed, update the module list in detailedDescription.md',
)
const dsmQuorum = discovery.getContractValue<number>(
  'DepositSecurityModule',
  'getGuardianQuorum',
)
// Oracle seats and DSM guardian seats are held by Execution Delegation
// Framework DelegationContracts (getCooldown fails for any other holder).
const delegationSeats = [
  ...discovery.getContractValue<string[]>(ACCOUNTING_HASH_CONSENSUS, 'members'),
  ...dsmGuardianAddresses,
]
const delegationCooldowns = delegationSeats.map((address) =>
  discovery.getContractValue<number>(address, 'getCooldown'),
)
assert(
  delegationCooldowns.every((c) => c === delegationCooldowns[0]),
  'Lido DelegationContract cooldowns differ, update the description',
)
const delegationCooldownDays = delegationCooldowns[0] / 86400
const vaultShareCap =
  discovery.getContractValue<number>(
    'VaultHub',
    'MAX_RELATIVE_SHARE_LIMIT_BP',
  ) / 100
const externalRatioCap =
  discovery.getContractValue<number>(STETH, 'getMaxExternalRatioBP') / 100
const dgSubmitDays =
  discovery.getContractValue<number>(
    'EmergencyProtectedTimelock',
    'getAfterSubmitDelay',
  ) / 86400
const dgScheduleDays =
  discovery.getContractValue<number>(
    'EmergencyProtectedTimelock',
    'getAfterScheduleDelay',
  ) / 86400
const vetoPercent = Number(
  discovery.getContractValueBigInt(
    'ImmutableDualGovernanceConfigProvider',
    'FIRST_SEAL_RAGE_QUIT_SUPPORT',
  ) /
    10n ** 16n,
)
const rageQuitPercent = Number(
  discovery.getContractValueBigInt(
    'ImmutableDualGovernanceConfigProvider',
    'SECOND_SEAL_RAGE_QUIT_SUPPORT',
  ) /
    10n ** 16n,
)
const timelock = 'EmergencyProtectedTimelock'
const emergencyEnd = new Date(
  discovery.getContractValue<{ emergencyProtectionEndsAfter: number }>(
    timelock,
    'getEmergencyProtectionDetails',
  ).emergencyProtectionEndsAfter * 1000,
)
  .toISOString()
  .slice(0, 10)

function assertSameSigners(first: string, second: string) {
  const members = discovery.getContractValue<string[]>(first, '$members')
  const other = discovery.getContractValue<string[]>(second, '$members')
  assert(
    members.length === other.length &&
      members.every((signer) => other.includes(signer)),
    `Lido committees ${first} and ${second} no longer share all signers. Review governance.`,
  )
}

const activation = discovery.getContractValue<string>(
  timelock,
  'getEmergencyActivationCommittee',
)
const execution = discovery.getContractValue<string>(
  timelock,
  'getEmergencyExecutionCommittee',
)
assertSameSigners(activation, execution)

const days = (n: number) => `${n} day${n === 1 ? '' : 's'}`
const voteDays =
  discovery.getContractValue<number>('Voting', 'voteTime') / UnixTime.DAY
assert(Number.isInteger(voteDays), 'lido: vote length changed')
const upgradeDays = voteDays + dgSubmitDays + dgScheduleDays
const emergencyUpgradeDays = voteDays + dgSubmitDays
const upgradeTiming = `A DAO upgrade takes at least ${days(upgradeDays)} from the start of its vote, or ${days(emergencyUpgradeDays)} if the emergency committees skip the last wait.`
const stakeLimit = discovery.getContractValue<{
  maxStakeLimit: string
  maxStakeLimitGrowthBlocks: number
}>(STETH, 'getStakeLimitFullInfo')
const stakeLimitEth = (
  BigInt(stakeLimit.maxStakeLimit) /
  10n ** 18n
).toLocaleString('en-US')
// The limit drains with deposits and refills linearly over this many blocks.
const stakeLimitRefill = formatSeconds(
  stakeLimit.maxStakeLimitGrowthBlocks * 12,
  { fullUnit: true },
)
const oracleFrameDays =
  (discovery.getContractValue<{ epochsPerFrame: number }>(
    ACCOUNTING_HASH_CONSENSUS,
    'getFrameConfig',
  ).epochsPerFrame *
    32 *
    12) /
  86400
const oracleCadence =
  oracleFrameDays === 1 ? 'daily' : `every ${days(oracleFrameDays)}`
// 1e9-precision fraction -> percent
const maxPositiveRebasePercent =
  discovery.getContractValue<number>(
    'OracleReportSanityChecker',
    'getMaxPositiveTokenRebase',
  ) / 1e7
const stakingModuleDigests = discovery.getContractValue<
  {
    nodeOperatorsCount: number
    state: { name: string; stakeShareLimit: number }
  }[]
>('StakingRouter', 'getAllStakingModuleDigests')
const csm = stakingModuleDigests.find(
  (m) => m.state.name === 'Community Staking',
)
assert(csm, 'lido: Community Staking module not found')
const externalLivePercent = (
  Number(
    (discovery.getContractValueBigInt(STETH, 'getExternalEther') * 10000n) /
      discovery.getContractValueBigInt(STETH, 'getTotalPooledEther'),
  ) / 100
).toFixed(2)
const circuitBreakerPauseDays =
  discovery.getContractValue<number>('CircuitBreaker', 'pauseDuration') / 86400
const circuitBreakerCommittee = discovery.getMultisigStats(
  'CircuitBreakerCommittee',
)

const reseal = discovery.getContractValue<string>(
  'DualGovernance',
  'getResealCommittee',
)
assertSameSigners('CircuitBreakerCommittee', reseal)
const resealCommittee = discovery.getMultisigStats(reseal)
const pausers = discovery.getContractValue<Record<string, string>>(
  'CircuitBreaker',
  '$pausersByPausable',
)
assert(
  pausers[discovery.getContract('WithdrawalQueueERC721').address] ===
    discovery.getContract('CircuitBreakerCommittee').address,
  'lido: withdrawal queue pauser changed',
)
const pause = `With a live heartbeat, the Circuit Breaker Committee (${circuitBreakerCommittee}) can stop new withdrawals once for ${days(circuitBreakerPauseDays)}. The same signers form the Reseal Committee (${resealCommittee}). While ${vetoPercent}% of stETH objects to a proposal, they can make that pause permanent.`

export const lido: BaseProject = {
  id: ProjectId('lido'),
  slug: 'lido',
  name: 'Lido',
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
    description:
      'Stake ETH to receive stETH. Your balance changes with validator rewards and losses. Redeeming stETH through Lido requires an oracle committee to finalize your withdrawal.',
    detailedDescription: readProjectMarkdown('lido', 'detailedDescription', {
      oracleMembers,
      oracleQuorum,
      dsmGuardians,
      stakingModules,
      dsmQuorum,
      delegationCooldownDays,
      vaultShareCap,
      externalRatioCap,
      dgSubmitDays,
      voteDays,
      scheduleDelay: days(dgScheduleDays),
      vetoPercent,
      rageQuitPercent,
      emergencyEnd,
      activationThreshold: discovery.getMultisigStats(activation),
      executionThreshold: discovery.getMultisigStats(execution),
    }),
    links: {
      websites: ['https://lido.fi/'],
      documentation: ['https://docs.lido.fi/'],
      repositories: ['https://github.com/lidofinance/core'],
      socialMedia: ['https://x.com/LidoFinance'],
    },
    badges: [],
  },
  parties: lidoParties({
    upgradeDays,
    emergencyUpgradeDays,
    objectionPercent: vetoPercent,
    rageQuitPercent,
    oracleQuorum,
    oracleMembers,
    pauseDays: circuitBreakerPauseDays,
    circuitBreakerCommittee,
    resealCommittee,
  }),
  defiInfo: {
    category: 'Liquid Staking',
    tvl: { source: 'l2beat' },
    tokens: [
      discoveredDefiToken(
        discovery,
        STETH,
        'Rebasing receipt for pooled ETH: balances follow the daily oracle report.',
      ),
      discoveredDefiToken(
        discovery,
        WSTETH,
        'Non-rebasing wrapper of stETH: a fixed share count whose ETH value rises with rewards; immutable.',
      ),
    ],
  },
  liquidStaking: {
    tracking: {
      contracts: {
        type: 'lido',
        stETH: discovery.getContract(STETH).address,
        withdrawalQueue: discovery.getContract('WithdrawalQueueERC721').address,
      },
      // The stETH/ETH pool: the deepest for the whole period.
      marketQuotes: [
        {
          type: 'curve',
          pool: ChainSpecificAddress(
            'eth:0xDC24316b9AE028F1497c275EB9192a3Ea0f67022',
          ),
          i: 1,
          j: 0,
        },
      ],
    },
    risks: {
      minting: {
        value: 'Permissionless',
        secondLine: `gated by DSM ${dsmQuorum}/${dsmGuardians}`,
        sentiment: 'good',
        description: `Anyone can stake ETH for stETH, up to ${stakeLimitEth} ETH. Deposits use up that limit and it refills over ${stakeLimitRefill}. Sending pooled ETH to new validators needs ${dsmQuorum} of ${dsmGuardians} guardian signatures. Any guardian can pause these deposits.`,
      },
      operators: {
        value: 'Hybrid',
        secondLine: 'small or no bond; CSM bonded',
        sentiment: 'neutral',
        description: `Selected operators run most of the stake. They post no bond or a small one. All holders share larger slashing losses. ${csm.nodeOperatorsCount} permissionless operators in the Community Staking Module, capped at ${csm.state.stakeShareLimit / 100}% of stake, post a bond that covers their penalties.`,
      },
      backing: {
        value: 'Protocol vault',
        secondLine: 'creds: protocol',
        sentiment: 'good',
        description: `Validators withdraw to a Lido contract set by the protocol, not by operators. Vaults can also mint stETH against their own collateral, capped at ${externalRatioCap}% of supply (${externalLivePercent}% today).`,
      },
      oracle: {
        value: `${oracleQuorum} of ${oracleMembers}`,
        secondLine: `${oracleCadence} · ≤${maxPositiveRebasePercent}%`,
        sentiment: 'warning',
        description: `A ${oracleQuorum}-of-${oracleMembers} oracle committee reports balances ${oracleCadence}, and each report can raise the rate by at most ${maxPositiveRebasePercent}%. If the committee stops, the rate stops updating and new withdrawals cannot finalize.`,
      },
      exit: {
        value: 'Oracle-gated',
        secondLine: `${oracleCadence} batches · pausable`,
        sentiment: 'warning',
        description: `Requests settle at the lower of the request and finalization rates. A shortfall in available ETH can add days while validators exit. After mass slashing, finalization can wait until losses are known. ${pause}`,
      },
      upgrades: {
        value: 'Lido DAO',
        secondLine: `${upgradeDays}d with the vote · collective delay`,
        sentiment: 'neutral',
        description: `${upgradeTiming} Holders locking ${vetoPercent}% of stETH delay a change. At ${rageQuitPercent}% the group can exit before it applies. Holders below the threshold need others to join. Until ${emergencyEnd}, emergency committees can freeze execution.`,
      },
    },
  },
  milestones: [
    {
      title: 'Mainnet Launch',
      url: 'https://etherscan.io/tx/0xe4f4a779647229e935928abffe882bc7a943fd36a102bfe2b0b01f66afb863cd',
      linkLabel: 'First stETH mint',
      date: '2020-12-18T00:00:00Z',
      description:
        'Lido opens ETH staking on Ethereum and mints the first stETH.',
      type: 'general',
    },
  ],
  externalDependencies: [],
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [
      {
        category: 'Funds can be stolen if',
        text: `the DAO upgrades the contracts before holders lock enough stETH to delay execution (${vetoPercent}%) or trigger a group exit (${rageQuitPercent}%).`,
        isCritical: true,
      },
      {
        category: 'Funds can be stolen if',
        text: 'the emergency committees reset governance and an LDO majority passes an upgrade without giving stETH holders a chance to delay it.',
      },
      {
        category: 'Funds can be stolen if',
        text: 'a quorum of Deposit Security Module guardians colludes with a node operator to sign off a deposit batch that front-runs freshly-deposited ETH with attacker withdrawal credentials (bounded per block by the max deposits per block).',
      },
      {
        category: 'Funds can lose value if',
        text: 'the oracle committee misreports validator balances within the limits the OracleReportSanityChecker allows for each report.',
      },
      {
        category: 'Funds can be frozen if',
        text: 'the oracle committee stops reporting and governance fails to restore the quorum needed to finalize withdrawals.',
      },
      {
        category: 'Funds can lose value if',
        text: 'node operators go offline or are slashed; the loss is socialized to all stETH holders through a smaller rebase, pooled (NOR/SDVT) operators post no bond to absorb it, and correlated mass-slashing raises the per-validator penalty.',
      },
    ],
  },
}
