import { isBurnAddress } from '@l2beat/discovery'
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

const discovery = new ProjectDiscovery('stakewise')

const value = (contract: string, key: string): string =>
  String(discovery.getContractValue<string | number>(contract, key))

const number = (contract: string, key: string): number =>
  Number(discovery.getContractValue<string | number>(contract, key))

const duration = (seconds: number): string =>
  formatSeconds(seconds, { fullUnit: true })

const safe = (name: string): string => `${discovery.getMultisigStats(name)}`

// Percent strings from the two on-chain scales: basis points (10000 = 100%)
// and wad (1e18 = 100%).
const percent = (fraction: number, digits = 2): string =>
  `${Number.parseFloat((fraction * 100).toFixed(digits))}%`
const bps = (contract: string, key: string): string =>
  percent(number(contract, key) / 10_000)
const wad = (raw: string | number): number => Number(BigInt(raw)) / 1e18

const SECONDS_PER_YEAR = 365 * 24 * 60 * 60

const osETH = value('osETH', 'symbol')

// Oracle committee: the Keeper's thresholds and the registered oracle set
// must agree, otherwise the page would describe a quorum that cannot form.
const oracleCount = discovery.getContractValue<string[]>(
  'Keeper',
  'oracles',
).length
if (oracleCount !== number('Keeper', 'totalOracles')) {
  throw new Error('stakewise: oracle set and totalOracles disagree')
}
const rewardsMinOracles = number('Keeper', 'rewardsMinOracles')
const validatorThreshold = number('Keeper', 'validatorsMinOracles')
const oracleThreshold = `${rewardsMinOracles} of ${oracleCount}`

// Reward-rate ceiling: an immutable of the Keeper, read from its constructor.
// avgRewardPerSecond is a fraction of total assets per second (1e18 = 100%).
const rewardsDelaySeconds = number('Keeper', 'rewardsDelay')
const rewardsInterval = duration(rewardsDelaySeconds)
const keeperArgs = discovery.getContractValue<{
  maxAvgRewardPerSecond: string | number
}>('Keeper', 'constructorArgs')
const maxRatePerYear = wad(keeperArgs.maxAvgRewardPerSecond) * SECONDS_PER_YEAR
const rateCapYear = percent(maxRatePerYear)
const rateCapInterval = percent(
  (maxRatePerYear * rewardsDelaySeconds) / SECONDS_PER_YEAR,
  3,
)

const osFee = bps('OsTokenVaultController', 'feePercent')

// Collateral rules: the default and the per-vault overrides the DAO has set.
type OsTokenConfig = {
  vault?: string
  ltvPercent: string | number
  liqThresholdPercent: string | number
  liqBonusPercent: string | number
}
const defaultConfig = discovery.getContractValue<OsTokenConfig>(
  'OsTokenConfig',
  'defaultConfig',
)
const defaultLtv = percent(wad(defaultConfig.ltvPercent))
const defaultLiqThreshold = percent(wad(defaultConfig.liqThresholdPercent))
const LIQUIDATIONS_DISABLED = 2n ** 64n - 1n
const noLiqVaults = discovery
  .getContractValue<OsTokenConfig[]>('OsTokenConfig', 'vaultConfigs')
  .filter(
    (c) =>
      c.vault !== '0x0000000000000000000000000000000000000000' &&
      BigInt(c.liqThresholdPercent) === LIQUIDATIONS_DISABLED,
  )
const noLiqVaultCount = noLiqVaults.length
const maxLtv = percent(
  Math.max(
    wad(defaultConfig.ltvPercent),
    ...noLiqVaults.map((c) => wad(c.ltvPercent)),
  ),
)

const approvedImplCount = discovery.getContractValue<string[]>(
  'VaultsRegistry',
  'vaultImpls',
).length

const redeemInterval = duration(
  number('OsTokenRedeemer', 'exitQueueUpdateDelay'),
)

const opsSafe = safe('StakeWise Operations Multisig')

// DAO: a Safe that no one can sign for, so it acts only through its SafeSnap
// (Reality) module, which executes a token vote after the question timeout and
// the cooldown. A signer or another module would make the page's text wrong.
const daoSigners = discovery
  .getContractValue<ChainSpecificAddress[]>(
    'StakeWise DAO Multisig',
    '$members',
  )
  .filter((owner) => !isBurnAddress(owner))
const daoModules = discovery.getContractValue<string[]>(
  'StakeWise DAO Multisig',
  'GnosisSafe_modules',
)
const daoSafeAddress = discovery
  .getContract('StakeWise DAO Multisig')
  .address.toLowerCase()
const realityModuleAddress = discovery
  .getContract('StakeWise DAO RealityModule')
  .address.toLowerCase()
const realityModuleTarget = value(
  'StakeWise DAO RealityModule',
  'ZodiacModule_target',
).toLowerCase()
const realityModuleGuard = ChainSpecificAddress(
  value('StakeWise DAO RealityModule', 'ZodiacModule_guard'),
)
if (
  daoSigners.length > 0 ||
  daoModules.length !== 1 ||
  daoModules[0]?.toLowerCase() !== realityModuleAddress ||
  realityModuleTarget !== daoSafeAddress ||
  realityModuleGuard !== ChainSpecificAddress.ZERO('ethereum')
) {
  throw new Error(
    'stakewise: the DAO no longer acts only through Reality.eth, update the text',
  )
}
// Applies to new proposals. Question 0xe65398d1b12908edd1e9b09792723f5e86c01e63bf7345259e96a2b969a4f594
// was asked before the timeout was raised and keeps 1 day. Once it is answered,
// drop the sentence about it from detailedDescription.md.
const questionTimeoutSeconds = number(
  'StakeWise DAO RealityModule',
  'questionTimeout',
)
const questionCooldownSeconds = number(
  'StakeWise DAO RealityModule',
  'questionCooldown',
)
const questionTimeout = duration(questionTimeoutSeconds)
const cooldown =
  questionCooldownSeconds === 0
    ? 'with no further cooldown'
    : `after a cooldown of ${duration(questionCooldownSeconds)}`
const bond = `${Math.round(
  wad(value('StakeWise DAO RealityModule', 'minimumBond')),
).toLocaleString('en-US')} SWISE`
// Only an arbitrator contract that calls the oracle's arbitration functions
// can rule. A Reality.eth instance never does, so with one as the arbitrator
// a dispute ends only when no one outbids the last bond.
const arbitrator = value(
  'StakeWise DAO RealityModule',
  'questionArbitrator',
).toLowerCase()
const arbitration = ['RealityETH', 'RealityETH_ERC20'].some(
  (name) => discovery.getContract(name).address.toLowerCase() === arbitrator,
)
  ? 'No arbitrator can rule on a dispute.'
  : 'An arbitrator contract can settle disputes.'

// osETH redemption fee, taken when a holder enters the queue.
const redeemFee = bps('OsTokenRedeemer', 'redemptionFeePercent')
const maxRedeemFee = bps('OsTokenRedeemer', 'maxRedemptionFeePercent')

export const stakewise: BaseProject = {
  id: ProjectId('stakewise'),
  slug: 'stakewise',
  name: 'StakeWise',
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
    description: `StakeWise is a marketplace of staking vaults with one liquid token, ${osETH}, minted against vault shares. Vaults are permissionless and hold their own ETH, but an oracle committee reports every vault's balance and the ${osETH} reward rate, and the SWISE DAO can change the collateral rules, the oracle set and the approved vault code, and register any contract as a vault, after a Reality.eth challenge period of ${questionTimeout}.`,
    detailedDescription: readProjectMarkdown(
      'stakewise',
      'detailedDescription',
      {
        osETH,
        oracleCount,
        oracleThreshold,
        validatorThreshold,
        rewardsInterval,
        rateCapYear,
        rateCapInterval,
        osFee,
        defaultLtv,
        defaultLiqThreshold,
        noLiqVaultCount,
        maxLtv,
        approvedImplCount,
        redeemInterval,
        redeemFee,
        maxRedeemFee,
        opsSafe,
        questionTimeout,
        cooldown,
        bond,
        arbitration,
      },
    ),
    links: {
      websites: ['https://app.stakewise.io/'],
      documentation: ['https://docs.stakewise.io/'],
      repositories: ['https://github.com/stakewise/v3-core'],
      socialMedia: ['https://x.com/stakewise_io'],
    },
    references: [
      {
        title:
          'StakeWise V3 audits (Halborn, Sigma Prime, Consensys Diligence, ABDK, Statemind)',
        url: 'https://docs.stakewise.io/contracts/audits',
      },
      {
        title: 'Statemind audit of v5 (April 2026)',
        url: 'https://github.com/stakewise/v3-core/blob/main/audits/2026-04-Statemind.pdf',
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
        'osETH',
        'Appreciating token minted against StakeWise vault shares. An oracle committee sets the rate.',
      ),
    ],
  },
  liquidStaking: {
    tracking: {
      contracts: {
        type: 'stakewise',
        osETH: discovery.getContract('osETH').address,
        vaultController: discovery.getContract('OsTokenVaultController')
          .address,
        redeemer: discovery.getContract('OsTokenRedeemer').address,
        previousRedeemer: discovery.getContract('RetiredOsTokenRedeemer')
          .address,
      },
      // Balancer's V2 pool was the ETH market until an exploit drained it on
      // 2025-11-03. Its V3 pool has quoted since 2024-12, and is the only quote
      // in the months Fluid's pool, opened in 2026-01, stood empty.
      marketQuotes: [
        {
          type: 'balancerV2',
          poolId:
            '0xdacf5fa19b1f720111609043ac67a9818262850c000000000000000000000635',
          // The exploit's block. The dust left in the pool quotes at a 99.99%
          // discount, which would stand as the price whenever no other pool
          // quotes.
          untilBlock: 23_717_397,
        },
        {
          type: 'balancerV3',
          pool: ChainSpecificAddress(
            'eth:0x57c23c58B1D8C3292c15BEcF07c62C5c52457A42',
          ),
          wrappedWeth: ChainSpecificAddress(
            'eth:0x0bfc9d54Fc184518A81162F8fB99c2eACa081202',
          ),
        },
        {
          type: 'fluid',
          pool: ChainSpecificAddress(
            'eth:0xC0652bdDcfF7739dadf0C9567584B35Ca63eB8E1',
          ),
          swap0to1: false,
        },
        // Curve's osETH/rETH pool is the other deep market. It quotes in the
        // hours Fluid's pool is out of range and Balancer can't pay its WETH.
        {
          type: 'via',
          token: ChainSpecificAddress(
            'eth:0xae78736Cd615f374D3085123A210448E74Fc6393',
          ),
          first: {
            type: 'curve',
            pool: ChainSpecificAddress(
              'eth:0xe080027Bd47353b5D1639772b4a75E9Ed3658A0d',
            ),
            i: 0,
            j: 1,
          },
          then: [
            { type: 'uniswapV3', fee: 100 },
            { type: 'uniswapV3', fee: 500 },
          ],
        },
      ],
    },
    risks: {
      minting: {
        value: 'Permissionless',
        secondLine:
          noLiqVaultCount > 0
            ? `${defaultLtv} LTV · ${maxLtv}`
            : `${defaultLtv} LTV`,
        sentiment: 'good',
        description: `Anyone can deposit ETH into a vault and mint ${osETH} against the shares, up to ${defaultLtv} of their value by default and ${maxLtv} in the ${noLiqVaultCount} vaults the DAO exempts from liquidation. The ETH stays in the vault until ${validatorThreshold} of ${oracleCount} oracles approve its staking keys.`,
      },
      operators: {
        value: 'Permissionless',
        secondLine: 'no bond',
        sentiment: 'warning',
        description: `Anyone can open a vault and choose who stakes for it, with no bond. A vault's losses fall on its own stakers. ${osETH} is exposed through the collateral rules: ${noLiqVaultCount} vaults mint up to ${maxLtv} with no liquidation.`,
      },
      backing: {
        value: 'Vault contracts',
        secondLine: 'creds: vault',
        sentiment: 'good',
        description: 'Validators a vault registers withdraw to that vault.',
      },
      oracle: {
        value: oracleThreshold,
        secondLine: `${formatSeconds(rewardsDelaySeconds)} · ≤${rateCapYear}/yr`,
        sentiment: 'warning',
        description: `${oracleThreshold} oracles report at most once every ${rewardsInterval}. The ${osETH} rate never falls and is capped at ${rateCapYear} a year unless the DAO replaces the Keeper, but each vault's reported balance has no cap. If the oracles stop, vault exit queues stop while the rate keeps growing.`,
      },
      exit: {
        value: 'Redemption queue',
        secondLine: `${formatSeconds(number('OsTokenRedeemer', 'exitQueueUpdateDelay'))} batches · no pause`,
        sentiment: 'warning',
        description: `${osETH} holders queue in the redeemer, paid in batches at least ${redeemInterval} apart by redeeming staker positions that a ${opsSafe} multisig selects. The queue moves only when positions are redeemed or someone buys queued ${osETH}. The DAO can set a fee of up to ${maxRedeemFee} and replace the redeemer.`,
      },
      upgrades: {
        value: 'SWISE DAO',
        secondLine: `${formatSeconds(questionTimeoutSeconds + questionCooldownSeconds)} · no veto`,
        sentiment: 'warning',
        description: `Core contracts cannot be upgraded, but the DAO can change oracles, collateral rules and approved vault code, and register any contract as a vault, after a Reality.eth challenge period of ${questionTimeout}. Holders have no veto.`,
      },
    },
  },
  milestones: [
    {
      title: 'StakeWise V3 launch',
      url: 'https://stakewise.medium.com/announcing-the-launch-of-stakewise-v3-55effc24dbe4',
      date: '2023-11-28T00:00:00Z',
      description:
        'StakeWise V3 vaults go live on mainnet, and stakers can mint osETH.',
      type: 'general',
    },
  ],
  externalDependencies: [
    {
      type: 'not-tracked',
      name: 'Reality.eth',
      icon: 'reality',
      description: `The DAO acts only through Reality.eth's bonded answer oracle: a yes answer backed by at least ${bond} that no one outbids for ${questionTimeout} can push any transaction through the DAO's Safe, ${cooldown}. Until then anyone can counter it by doubling the bond. ${arbitration}`,
    },
  ],
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [
      {
        category: 'Funds can be stolen if',
        text: `the oracle quorum reports false vault balances, or a proposal that no one outbids on Reality.eth changes the oracle set, replaces the Keeper or registers a contract as a vault that can mint unbacked ${osETH} and burn anyone's.`,
        isCritical: true,
      },
      {
        category: 'Funds can lose value if',
        text: `the oracles set the ${osETH} reward rate above the real yield, or a vault that mints up to ${maxLtv} without liquidation takes a loss.`,
      },
      {
        category: 'Funds can be frozen if',
        text: `the oracles stop signing, since vault exit queues only advance with their updates, or the ${opsSafe} multisig publishes no positions to redeem and nobody buys queued ${osETH}.`,
      },
    ],
  },
}
