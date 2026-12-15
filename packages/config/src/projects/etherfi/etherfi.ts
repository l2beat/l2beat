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

const discovery = new ProjectDiscovery('etherfi')

const value = (contract: string, key: string): string =>
  String(discovery.getContractValue<string | number>(contract, key))

// basis points (1e4) -> percent string
const bps = (contract: string, key: string): string =>
  `${Number(discovery.getContractValue<number>(contract, key)) / 100}%`

// Two OZ TimelockControllers share the name "EtherFiTimelock"; read by address.
const UPGRADE_TIMELOCK = 'eth:0x9f26d4C958fD811A1F59B01B86Be7dFFc9d20761'
const OPERATING_TIMELOCK = 'eth:0xcD425f44758a08BaAB3C4908f3e3dE5776e45d7a'
const upgradeDelay = formatSeconds(
  discovery.getContractValue<number>(UPGRADE_TIMELOCK, 'getMinDelay'),
  { fullUnit: true },
)
const operatingDelay = formatSeconds(
  discovery.getContractValue<number>(OPERATING_TIMELOCK, 'getMinDelay'),
  { fullUnit: true },
)

const oracleQuorum = value('EtherFiOracle', 'quorumSize')
const oracleMembers = value('EtherFiOracle', 'numActiveCommitteeMembers')
const acceptableRebaseApr = bps('EtherFiAdmin', 'acceptableRebaseAprInBps')
const maxPositiveRebase = bps('LiquidityPool', 'MAX_POSITIVE_REBASE_BPS')
const maxExitFee = bps('EtherFiRedemptionManager', 'maxExitFeeInBps')
// Total ETH (1 ETH initial deposit + top-up) each new validator is funded with.
const validatorSize = `${Number(
  discovery.getContractValueBigInt('LiquidityPool', 'validatorSizeWei') /
    10n ** 18n,
)} ETH`
// Reports wait postReportWaitTimeInSlots slots (12s each) past consensus before
// EtherFiAdmin can execute; the operating multisig can unpublish them until then.
const reportWaitDelay = formatSeconds(
  discovery.getContractValue<number>(
    'EtherFiAdmin',
    'postReportWaitTimeInSlots',
  ) * 12,
  { fullUnit: true },
)

// 18-decimals wei string -> whole ETH with thousands separators.
const wholeEth = (contract: string, key: string): string =>
  (
    BigInt(discovery.getContractValue<string>(contract, key)) /
    10n ** 18n
  ).toLocaleString('en-US')
const pooled = BigInt(value('LiquidityPool', 'getTotalPooledEther'))
const inLp = BigInt(value('LiquidityPool', 'totalValueInLp'))
const bufferShare = (Number(inLp) / Number(pooled)) * 100
// Below 0.01%, two significant digits, so a small buffer does not read as 0.00%.
const bufferPercent = `${bufferShare < 0.01 ? bufferShare.toPrecision(2) : bufferShare.toFixed(2)}%`
const stethSharePercent = `${(
  Number(
    (BigInt(value('EtherFiRestaker', 'getTotalPooledEther')) * 10000n) / pooled,
  ) / 100
).toFixed(1)}%`
const OPERATIONS_SAFE = 'eth:0x2aCA71020De61bb532008049e1Bd41E451aE8AdC'
const operationsSafe = discovery.getMultisigStats(OPERATIONS_SAFE)
const reportPeriodSeconds =
  discovery.getContractValue<number>('EtherFiOracle', 'reportPeriodSlot') * 12
const maxNegativeRebaseBps = value(
  'EtherFiAdmin',
  'effectiveMaxNegativeRebaseBps',
)
const staleOracleWindow = formatSeconds(
  discovery.getContractValue<number>(
    'EtherFiAdmin',
    'staleOracleReportBlockWindow',
  ) * 12,
  { fullUnit: true },
)
const maxFinalizedPerDay = wholeEth(
  'EtherFiAdmin',
  'maxFinalizedWithdrawalAmountPerDay',
)
const upgradeDelayDays =
  discovery.getContractValue<number>(UPGRADE_TIMELOCK, 'getMinDelay') / 86400
const operatingDelayDays =
  discovery.getContractValue<number>(OPERATING_TIMELOCK, 'getMinDelay') / 86400
const upgradeProposers = discovery.getContractValue<string[]>(
  UPGRADE_TIMELOCK,
  'proposers',
)
const upgradeSafe = upgradeProposers[0]
assert(
  upgradeProposers.length === 1 && upgradeSafe !== undefined,
  'etherfi: the upgrade timelock should have one proposer',
)
const upgradeThreshold = discovery.getContractValue<number>(
  upgradeSafe,
  '$threshold',
)
const upgradeSigners = discovery.getContractValue<string[]>(
  upgradeSafe,
  '$members',
).length

export const etherfi: BaseProject = {
  id: ProjectId('etherfi'),
  slug: 'etherfi',
  name: 'ether.fi',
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
    description: `ether.fi is a liquid staking protocol. Deposit ETH for ${value('eETH', 'symbol')} (rebasing) or its wrapper ${value('weETH', 'symbol')}, and the pool stakes it both through ether.fi's own permissioned operators, whose validators withdraw to their node's EigenLayer pod or, for a node without one, the node itself, and through third-party liquid staking tokens it accepts. A ${oracleQuorum}-of-${oracleMembers} committee sets the exchange rate under hard caps of at most ${maxPositiveRebase} per report. To exit, holders burn ${value('eETH', 'symbol')} for a withdrawal NFT the oracle must finalize, or swap instantly through a buffer for a fee up to ${maxExitFee}, though only a small buffer is instantly liquid, so large exits wait for validators to unwind. Upgrades and roles sit behind a ${upgradeDelay} timelock, with multisigs for day-to-day pausing and parameters.`,
    detailedDescription: readProjectMarkdown('etherfi', 'detailedDescription', {
      eethSymbol: value('eETH', 'symbol'),
      weethSymbol: value('weETH', 'symbol'),
      oracleQuorum,
      oracleMembers,
      maxPositiveRebase,
      acceptableRebaseApr,
      maxExitFee,
      validatorSize,
      reportWaitDelay,
      upgradeDelay,
      operatingDelay,
    }),
    links: {
      websites: ['https://ether.fi/'],
      documentation: ['https://etherfi.gitbook.io/etherfi'],
      repositories: ['https://github.com/etherfi-protocol/smart-contracts'],
      socialMedia: ['https://x.com/ether_fi'],
    },
    references: [
      {
        title: 'Deployed Contracts — ether.fi docs',
        url: 'https://etherfi.gitbook.io/etherfi/developers/contracts-and-integrations/deployed-contracts',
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
        'eETH',
        'Rebasing receipt for pooled ETH: balances follow the oracle report.',
      ),
      discoveredDefiToken(
        discovery,
        'weETH',
        'Non-rebasing wrapper of eETH: a fixed amount whose ETH value rises with rewards.',
      ),
    ],
  },
  liquidStaking: {
    tracking: {
      contracts: {
        type: 'etherfi',
        weETH: discovery.getContract('weETH').address,
        withdrawRequestNft: discovery.getContract('WithdrawRequestNFT').address,
        redemptionManager: discovery.getContract('EtherFiRedemptionManager')
          .address,
      },
      // Liquidity moved between these over the period.
      marketQuotes: [
        {
          type: 'fluid',
          pool: ChainSpecificAddress(
            'eth:0x86f874212335Af27C41cDb855C2255543d1499cE',
          ),
          swap0to1: true,
        },
        {
          type: 'curve',
          pool: ChainSpecificAddress(
            'eth:0xDB74dfDD3BB46bE8Ce6C33dC9D82777BCFc3dEd5',
          ),
          i: 1,
          j: 0,
        },
        {
          type: 'curve',
          pool: ChainSpecificAddress(
            'eth:0x13947303F63b363876868D070F14dc865C36463b',
          ),
          i: 0,
          j: 1,
        },
        { type: 'uniswapV3', fee: 100 },
        { type: 'uniswapV3', fee: 500 },
      ],
    },
    risks: {
      minting: {
        value: 'Permissionless',
        secondLine: 'gated by ether.fi ops',
        sentiment: 'good',
        description: `Anyone can deposit ETH for ${value('eETH', 'symbol')} with no cap or fee; ${value('weETH', 'symbol')} wraps it. Only ether.fi's operations team can send that ETH to validators, which withdraw to protocol EigenPods.`,
      },
      operators: {
        value: 'Whitelisted',
        secondLine: 'no bond',
        sentiment: 'warning',
        description: `Operators are whitelisted by the ${operationsSafe} Safe and post no bond. Holders share slashing losses, up to ${maxNegativeRebaseBps} bps per report. Validators can withdraw through EigenLayer pods, so the stake can be restaked there, where operator slashing can cut principal.`,
      },
      backing: {
        value: 'EigenPods, stETH',
        secondLine: 'creds: EigenPod',
        sentiment: 'warning',
        description: `Validators withdraw to EigenPods, so most ETH sits in EigenLayer, which its own governance can upgrade. ${stethSharePercent} of backing is stETH and ${bufferPercent} is a liquid buffer.`,
      },
      oracle: {
        value: `${oracleQuorum} of ${oracleMembers}`,
        secondLine: `~${formatSeconds(reportPeriodSeconds)} · ≤${maxPositiveRebase}`,
        sentiment: 'warning',
        description: `All ${oracleMembers} oracle members must agree on each report, every ${formatSeconds(reportPeriodSeconds, { fullUnit: true })}. A report can raise the rate by at most ${maxPositiveRebase}. After ${staleOracleWindow} without a report, anyone can finalize queued withdrawals in order, as far as the pool's ETH covers them, but the rate does not change.`,
      },
      exit: {
        value: 'Oracle-gated',
        secondLine: `every ${formatSeconds(reportPeriodSeconds)} · pausable`,
        sentiment: 'warning',
        description: `Withdrawal requests are finalized with oracle reports, at most ${maxFinalizedPerDay} ETH a day. When the liquid buffer cannot cover the queue, requests wait for validators to exit through EigenLayer, which adds its own withdrawal delay. Instant redemption from the buffer costs up to ${maxExitFee}. The ${operationsSafe} Safe can pause all exits.`,
      },
      upgrades: {
        value: `${upgradeThreshold}/${upgradeSigners} Safe`,
        secondLine: `${upgradeDelayDays}d · no veto`,
        sentiment: 'warning',
        description: `A ${upgradeThreshold}-of-${upgradeSigners} Safe can change the code after a ${upgradeDelayDays}-day timelock. A separate ${operatingDelayDays}-day timelock changes parameters: it can change the oracle committee and stop deposits and exits. Holders have no veto.`,
      },
    },
  },
  milestones: [
    {
      title: 'eETH launch',
      url: 'https://x.com/ether_fi/status/1723398430150783210',
      date: '2023-11-11T00:00:00Z',
      description:
        'eETH goes live on mainnet, with minting open to whitelisted users first.',
      type: 'general',
    },
  ],
  externalDependencies: [
    {
      type: 'not-tracked',
      name: 'EigenLayer',
      icon: 'eigenlayer',
      description:
        "Holds the native stake of EigenPod-backed nodes: their validators' withdrawal credentials point at an EigenLayer EigenPod, so that ETH sits inside EigenLayer contracts. The pods and EigenLayer's DelegationManager, EigenPodManager and StrategyManager are upgradeable by EigenLayer governance, in some cases without delay, and since the slashing release an AVS can slash delegated stake, but only stake an operator has allocated to it. Exits from these pods also wait out EigenLayer's withdrawal delay. A node created without a pod is itself its validators' withdrawal address and requests exits directly through the EIP-7002 system contract, outside EigenLayer.",
    },
    {
      type: 'tracked',
      projectId: ProjectId('lido'),
      description: `${stethSharePercent} of the backing is stETH taken through the Liquifier and held by EtherFiRestaker rather than native ETH. A stETH depeg or a Lido failure directly impairs that share of eETH.`,
    },
    {
      type: 'not-tracked',
      name: 'LayerZero',
      icon: 'layerzero',
      description: `weETH crosses chains as a LayerZero OFT. The mainnet lock-box holds the weETH that backs every bridged token, and an L1 sync pool anticipatorily mints weETH against a dummy placeholder when a LayerZero message reports an L2 deposit, before the bridged ETH arrives; when that ETH falls short, the pool owes the lock-box the difference. A compromise of the LayerZero endpoint or its verifiers could forge inbound messages to unlock real weETH from the lock-box or mint against shared backing, and a messaging halt would strand cross-chain holders. Cross-chain integrity depends on LayerZero, bounded by the lock-box balance and the dummy token's Liquifier cap.`,
    },
  ],
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
  },
}
