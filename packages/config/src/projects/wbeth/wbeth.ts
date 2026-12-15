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

const discovery = new ProjectDiscovery('wbeth')

const value = (contract: string, key: string): string =>
  String(discovery.getContractValue<string | number>(contract, key))

// Durations are read raw so the page can spell the unit out; the template
// keeps its own short-form copy.
const duration = (contract: string, key: string): string =>
  formatSeconds(discovery.getContractValue<number>(contract, key), {
    fullUnit: true,
  })

// The oracle contract's rate limit: each change of the exchange rate, up or
// down, spends from the caller's allowance of `amount` (1e18 scale), which
// refills linearly over `interval`. So one update moves the rate by at most
// `amount`, and an interval by at most twice that. Rendered as a percentage
// of one ETH.
const callerLimits = discovery.getContractValue<
  { caller: string; amount: string; interval: number }[]
>('ExchangeRateUpdater', 'callerLimits')
const rateCap = callerLimits[0]
// The oracle risk says a single Binance key writes the rate.
assert(
  rateCap !== undefined && callerLimits.length === 1,
  'wbeth: ExchangeRateUpdater has more than one caller, update the oracle risk',
)
const percentOfEth = (wei: bigint) =>
  `${Number.parseFloat((Number(wei) / 1e16).toFixed(4))}%`
const rateCapPercent = percentOfEth(BigInt(rateCap.amount))
const rateCapPerIntervalPercent = percentOfEth(2n * BigInt(rateCap.amount))
const rateCapInterval = formatSeconds(rateCap.interval, { fullUnit: true })
const symbol = value('wBETH', 'symbol')
const lockTimeDays =
  discovery.getContractValue<number>('UnwrapTokenV1ETH', 'lockTimeSeconds') /
  86400

export const wbeth: BaseProject = {
  id: ProjectId('wbeth'),
  slug: 'wbeth',
  name: 'Binance Wrapped Beacon ETH',
  shortName: 'wBETH',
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
    description: `Binance Wrapped Beacon ETH (${value('wBETH', 'symbol')}) is a liquid staking token for ETH issued by Binance. Users can mint by depositing ETH onchain, while Binance also mints it against BETH balances held on its exchange. Binance controls the exchange rate and custody, must fund queued redemptions (currently delayed by ${duration('UnwrapTokenV1ETH', 'lockTimeSeconds')}), and can mint, pause, blacklist or upgrade without delay.`,
    detailedDescription: readProjectMarkdown('wbeth', 'detailedDescription', {
      symbol: value('wBETH', 'symbol'),
      rateCapPercent,
      rateCapInterval,
      lockTime: duration('UnwrapTokenV1ETH', 'lockTimeSeconds'),
      minLockTime: duration('UnwrapTokenV1ETH', 'MIN_LOCK_TIME'),
    }),
    links: {
      websites: ['https://www.binance.com/en/wbeth'],
      documentation: [
        'https://www.binance.com/en/support/faq/what-is-wbeth-e252366155174ba6887f6b32e3798273',
      ],
      repositories: [],
      socialMedia: ['https://x.com/binance'],
    },
    references: [
      {
        title: 'PeckShield audit of wBETH v1 (March 2023)',
        url: 'https://github.com/peckshield/publications/blob/master/audit_reports/PeckShield-Audit-Report-wBETH-v1.0.pdf',
      },
      {
        title:
          'PeckShield audit of wBETH v2 and the unwrap contract (September 2023)',
        url: 'https://github.com/peckshield/publications/blob/master/audit_reports/PeckShield-Audit-Report-wBETHV2-v1.0.pdf',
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
        'wBETH',
        "Appreciating wrapper of BETH, Binance's exchange balance for staked ETH; the rate is set by a Binance key.",
      ),
    ],
  },
  liquidStaking: {
    tracking: {
      contracts: {
        type: 'wbeth',
        wBETH: discovery.getContract('wBETH').address,
        unwrapToken: discovery.getContract('UnwrapTokenV1ETH').address,
      },
      // Its pools were never deep: each holds a few ETH. Binance redeems
      // off-chain.
      marketQuotes: [
        { type: 'pancakeV3', fee: 500 },
        {
          type: 'curve',
          pool: ChainSpecificAddress(
            'eth:0xBfAb6FA95E0091ed66058ad493189D2cB29385E6',
          ),
          i: 1,
          j: 0,
        },
      ],
    },
    risks: {
      minting: {
        value: 'Permissionless',
        secondLine: 'swept by Binance',
        sentiment: 'bad',
        warning: {
          value: `About 99% of ${symbol} was minted by Binance against exchange balances, with no ETH deposited onchain.`,
          sentiment: 'bad',
        },
        description: `Anyone can deposit ETH for ${symbol}, but about 99% of supply was minted by Binance against exchange balances, with no ETH deposited onchain. A Binance key can move deposited ETH to Binance at will.`,
      },
      operators: {
        value: 'Binance',
        secondLine: 'no bond',
        sentiment: 'bad',
        description: `No contract tracks validators, balances or slashing. Binance says its validators back ${symbol}; whether losses pass to holders is Binance's policy, not code.`,
      },
      backing: {
        value: 'Offchain custody',
        secondLine: 'creds: Binance',
        sentiment: 'bad',
        description:
          'Deposited ETH moves to a Binance wallet. The token contract holds about 0.04% of the ETH its supply represents; the rest is an exchange balance that cannot be checked onchain.',
      },
      oracle: {
        value: '1 of 1',
        secondLine: `daily · ≤${rateCapPercent}`,
        sentiment: 'bad',
        description: `One Binance key writes the rate. Each change, up or down, spends from an allowance of ${rateCapPercent} that refills over ${rateCapInterval}, so one update can move the rate by up to ${rateCapPercent}, and by up to ${rateCapPerIntervalPercent} over ${rateCapInterval}. The owner can switch the oracle and set any rate at once.`,
      },
      exit: {
        value: 'Binance-funded',
        secondLine: `${lockTimeDays} days · pausable`,
        sentiment: 'bad',
        description: `Burned ${symbol} is paid after a ${lockTimeDays}-day lock, only once Binance funds the queue. Binance keys can pause withdrawals or blacklist holders.`,
      },
      upgrades: {
        value: 'Single EOA',
        secondLine: 'no delay · no veto',
        sentiment: 'bad',
        description:
          'A single key can replace the code of both contracts instantly. There is no multisig, timelock or governance.',
      },
    },
  },
  // The contracts call no bridge, price feed or other protocol; they only call
  // each other. Binance's off-chain custody and validator operation are trust
  // assumptions covered in the permissions and description above.
  milestones: [
    {
      title: 'wBETH launch',
      url: 'https://www.binance.com/en/support/announcement/binance-introduces-wrapped-beacon-eth-wbeth-on-eth-staking-a1197f34d832445db41654ad01f56b4d',
      date: '2023-04-27T00:00:00Z',
      description:
        'Binance opens wBETH wrapping and minting on Ethereum and BNB Smart Chain.',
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
