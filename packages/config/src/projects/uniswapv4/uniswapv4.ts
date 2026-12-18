import { formatSeconds, ProjectId, UnixTime } from '@l2beat/shared-pure'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import type { BaseProject } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const discovery = new ProjectDiscovery('uniswapv4')

// Protocol fees are in hundredths of a basis point (pips) per swap direction,
// hard-capped by pool-manager code at 1000 pips = 0.1%.
const MAX_PROTOCOL_FEE_PIPS = 1000
const formatPips = (pips: number): string => `${pips / 10000}%`

// 18-decimals wei string -> whole UNI with thousands separators.
const formatUni = (amount: string): string =>
  (BigInt(amount) / 10n ** 18n).toLocaleString('en-US')

// The V4FeePolicy delegates each hook's protocol fee to the ruleset
// governance assigned to it; address(0) keys hookless pools and address(1)
// hooked pools with a static LP fee and no custom accounting.
const rulesets = discovery.getContractValue<Record<string, string>>(
  'V4FeePolicy',
  'rulesets',
)
const ZERO_ADDRESS = 'eth:0x0000000000000000000000000000000000000000'
const NATIVE_MATH_POOL_SENTINEL =
  'eth:0x0000000000000000000000000000000000000001'
const hookRulesetCount = Object.entries(rulesets).filter(
  ([hook, ruleset]) =>
    hook !== ZERO_ADDRESS &&
    hook !== NATIVE_MATH_POOL_SENTINEL &&
    ruleset !== ZERO_ADDRESS,
).length

// The prose describes hookless pools as priced on the static curve.
if (
  rulesets[ZERO_ADDRESS] !==
  discovery.getContract('V4StaticCurveRuleset').address
) {
  throw new Error('Hookless pools use another ruleset: update the description')
}

// Piecewise-linear schedule for hookless pools: buckets ascend by LP-fee
// floor; within a bucket the per-direction fee is
// alphaPips + betaPips * (lpFee - lpFeeFloor) / 1e6.
type FeeBucket = { lpFeeFloor: number; alphaPips: number; betaPips: number }
const feeBuckets = discovery.getContractValue<FeeBucket[]>(
  'V4StaticCurveRuleset',
  'feeBucket',
)
const bucketFee = (lpFee: number): number => {
  const bucket = feeBuckets.filter((b) => b.lpFeeFloor <= lpFee).at(-1)
  if (bucket === undefined) {
    throw new Error(`No fee bucket covers LP fee ${lpFee}`)
  }
  const fee =
    bucket.alphaPips + (bucket.betaPips * (lpFee - bucket.lpFeeFloor)) / 1e6
  return Math.min(Math.floor(fee), MAX_PROTOCOL_FEE_PIPS)
}
// LP fee (pips) from which the schedule saturates at the 0.1% cap. The prose
// assumes a saturating schedule; fail loudly if governance flattens it.
const saturationBucket = feeBuckets.find(
  (b) => b.alphaPips >= MAX_PROTOCOL_FEE_PIPS,
)
if (saturationBucket === undefined) {
  throw new Error('Fee schedule no longer saturates: update the description')
}

// The prose claims hooked pools without a ruleset pay no protocol fee unless
// their hook declares one. That holds only while the default fee is zero and
// no ruleset covers native-math hooked pools; fail loudly rather than
// misdescribe.
const defaultFee = discovery.getContractValue<number>(
  'V4FeePolicy',
  'defaultFee',
)
const nativeMathRuleset = rulesets[NATIVE_MATH_POOL_SENTINEL] ?? ZERO_ADDRESS
if (defaultFee !== 0 || nativeMathRuleset !== ZERO_ADDRESS) {
  throw new Error(
    'Hooked pools are no longer fee-free by default: update the description',
  )
}

const timelockDelayDays =
  discovery.getContractValue<number>('Timelock', 'delay') / 86400

export const uniswapv4: BaseProject = {
  id: ProjectId('uniswapv4'),
  slug: 'uniswapv4',
  name: 'Uniswap V4',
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
    description: `Uniswap v4 is a concentrated-liquidity AMM where all pools live inside a single immutable contract and anyone can create a pool for any token pair with any fee, optionally attaching a hook: an external contract that customizes the pool's behavior. Hookless pools have no admin, no pause switch, and no upgrade path; hooked pools additionally trust their hook's code and controller. UNI tokenholder governance, acting through a ${timelockDelayDays}-day timelock, holds one bounded power over pools: a protocol fee on swaps hard-capped at 0.1% per direction. Under the current UNIfication configuration, collected protocol fees are exchanged by the Firepit for UNI sent permanently to 0xdead; governance can change this disposal path after the timelock.`,
    detailedDescription: readProjectMarkdown(
      'uniswapv4',
      'detailedDescription',
      {
        timelockDelayDays,
        votingDelayBlocks: discovery
          .getContractValue<number>('GovernorBravo', 'votingDelay')
          .toLocaleString('en-US'),
        votingPeriodBlocks: discovery
          .getContractValue<number>('GovernorBravo', 'votingPeriod')
          .toLocaleString('en-US'),
        proposalThreshold: formatUni(
          discovery.getContractValue<string>(
            'GovernorBravo',
            'proposalThreshold',
          ),
        ),
        quorumVotes: formatUni(
          discovery.getContractValue<string>('GovernorBravo', 'quorumVotes'),
        ),
        uniMintCap: discovery.getContractValue<number>('UNIToken', 'mintCap'),
        uniMintInterval: formatSeconds(
          discovery.getContractValue<number>(
            'UNIToken',
            'minimumTimeBetweenMints',
          ),
          { fullUnit: true },
        ),
        feeExample005: formatPips(bucketFee(500)),
        feeExample03: formatPips(bucketFee(3000)),
        feeSaturationTier: formatPips(saturationBucket.lpFeeFloor),
        hookRulesetCount: hookRulesetCount.toLocaleString('en-US'),
        hookedPoolFee: 'no protocol fee',
      },
    ),
    links: {
      websites: ['https://app.uniswap.org/'],
      documentation: ['https://docs.uniswap.org/contracts/v4/overview'],
      repositories: ['https://github.com/Uniswap/v4-core'],
      socialMedia: ['https://x.com/Uniswap'],
    },
    references: [
      {
        title: 'Uniswap v4 Core Whitepaper',
        url: 'https://app.uniswap.org/whitepaper-v4.pdf',
      },
      {
        title: 'UNIfication proposal (protocol fees & UNI burn)',
        url: 'https://vote.uniswapfoundation.org/proposals/93',
      },
    ],
    badges: [],
  },
  defiInfo: {
    category: 'DEX',
    tvl: {
      source: 'defillama',
      protocolSlug: 'uniswap-v4',
      sinceTimestamp: UnixTime(1738108800),
      chains: [{ chain: 'ethereum', providerChain: 'Ethereum' }],
    },
  },
  // Declared empty on purpose: the v4 core has no oracle, no bridge, no
  // external contract its operation depends on. Hooks are per-pool opt-ins
  // chosen by pool creators, not protocol-level dependencies. The section
  // renders an explicit "none" message instead of being omitted.
  externalDependencies: [],
  permissions: discovery.getDiscoveredPermissions(),
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [],
  },
}
