import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { formatEther } from 'ethers/lib/utils'
import {
  CONTRACTS,
  DA_BRIDGES,
  DA_LAYERS,
  DA_MODES,
  EXITS,
  FRONTRUNNING_RISK,
  RISK_VIEW,
  TECHNOLOGY_DATA_AVAILABILITY,
} from '../../common'
import { BADGES } from '../../common/badges'
import { PROGRAM_HASHES } from '../../common/programHashes'
import { getRollupStage } from '../../common/stages/getRollupStage'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import {
  generateDiscoveryDrivenContracts,
  generateDiscoveryDrivenPermissions,
} from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const discovery = new ProjectDiscovery('morph')
const chainStart = UnixTime(1729490400) // morph block 0

const rollupDelayPeriod = discovery.getContractValue<number>(
  'Rollup',
  'rollupDelayPeriod',
)

const challengeWindow = discovery.getContractValue<number>(
  'Rollup',
  'finalizationPeriodSeconds',
)

// The Rollup reads the challenge deposit and slashes submitter stakes through
// the Submitter contract it points to; L1Staking only manages the L2 sequencer set.
assert(
  discovery.getContractValue<ChainSpecificAddress>(
    'Rollup',
    'submitterContract',
  ) === discovery.getContract('Submitter').address,
  'Rollup does not point to the Submitter contract, update morph.ts',
)

const challengeBond = discovery.getContractValue<number>(
  'Submitter',
  'challengeDeposit',
)

const upgradeDelay = 0

const minimumStake = discovery.getContractValue<string>(
  'Submitter',
  'minimumStake',
)
const stakingValue = Number(formatEther(minimumStake))

const rewardPercentage = discovery.getContractValue<number>(
  'Submitter',
  'rewardPercentage',
)

const proofWindow = discovery.getContractValue<number>('Rollup', 'proofWindow')

const submitters = discovery.getContractValue<ChainSpecificAddress[]>(
  'Submitter',
  'submitters',
)

const ethRateLimiter = discovery.getContractValue<{
  isEnabled: boolean
  capacity: string
  rate: string | number
}>('L1CrossDomainMessenger', 'currentETHRateLimiterState')
assert(
  ethRateLimiter.isEnabled,
  'The ETH rate limit is disabled, update the exit mechanism in morph.ts',
)
const ethRateLimitCapacity = Number(formatEther(ethRateLimiter.capacity))
const ethRateLimitPerDay = Math.round(
  Number(formatEther(BigInt(ethRateLimiter.rate) * 86400n)),
)

export const morph: ScalingProject = {
  type: 'layer2',
  id: ProjectId('morph'),
  capability: 'universal',
  addedAt: UnixTime(1702295992), // 2023-12-11T11:59:52Z
  badges: [BADGES.VM.EVM, BADGES.DA.EthereumBlobs],
  proofSystem: {
    type: 'Optimistic',
    name: 'SP1 Hypercube',
    zkCatalogIds: [ProjectId('sp1hypercube')],
    challengeProtocol: 'Single-step',
  },
  display: {
    name: 'Morph',
    slug: 'morph',
    warning:
      'The current rollup version loses liveness if bad/random data is posted to blobs using `commitBatch()`', // introduced in the upgrade that made reuse of blobs mandatory after a revert
    description:
      'Morph is an EVM compatible rollup. It operates as an optimistic rollup with ZK fault proofs and has plans for decentralizing the Sequencer. Their mission is to build the first blockchain for consumers, where user-friendly applications integrate seamlessly into everyday life, becoming indispensable utilities.',
    purposes: ['Universal'],
    links: {
      websites: ['https://morphl2.io'],
      bridges: ['https://bridge.morphl2.io/'],
      documentation: ['https://docs.morphl2.io'],
      explorers: ['https://explorer.morphl2.io'],
      repositories: ['https://github.com/morph-l2'],
      socialMedia: [
        'https://x.com/MorphLayer',
        'https://t.me/MorphL2official',
        'https://blog.morphl2.io/',
        'https://medium.com/@morphlayer2',
        'https://discord.com/invite/morphnetwork',
        'https://youtube.com/@morphofficiall2',
      ],
    },
  },
  stage: getRollupStage(
    {
      stage0: {
        callsItselfRollup: true,
        stateRootsPostedToL1: true,
        dataAvailabilityOnL1: true,
        rollupNodeSourceAvailable: true,
        stateVerificationOnL1: true,
        fraudProofSystemAtLeast5Outsiders: true,
      },
      stage1: {
        principle: false,
        usersHave7DaysToExit: false,
        usersCanExitWithoutCooperation: false,
        securityCouncilProperlySetUp: false,
        noRedTrustedSetups: true,
        programHashesReproducible: true,
        proverSourcePublished: true,
        verifierContractsReproducible: false,
      },
      stage2: {
        proofSystemOverriddenOnlyInCaseOfABug: false,
        fraudProofSystemIsPermissionless: false,
        delayWith30DExitWindow: false,
      },
    },
    {
      rollupNodeLink: 'https://github.com/morph-l2/run-morph-node', // https://docs.morphl2.io/docs/build-on-morph/developer-resources/node-operation/full-node/run-in-docker
    },
  ),
  config: {
    activityConfig: {
      type: 'block',
      startBlock: 1,
    },
    escrows: [
      {
        address: EthereumAddress('0xDc71366EFFA760804DCFC3EDF87fa2A6f1623304'),
        sinceTimestamp: UnixTime(1729307111),
        tokens: ['ETH'],
        chain: 'ethereum',
      },
      {
        address: EthereumAddress('0x44c28f61A5C2Dd24Fc71D7Df8E85e18af4ab2Bd8'),
        sinceTimestamp: UnixTime(1729307651),
        tokens: '*',
        chain: 'ethereum',
      },
      {
        address: EthereumAddress('0xA534BAdd09b4C62B7B1C32C41dF310AA17b52ef1'),
        sinceTimestamp: UnixTime(1729307783),
        tokens: '*',
        chain: 'ethereum',
      },
      {
        address: EthereumAddress('0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535'),
        sinceTimestamp: UnixTime(1729308239),
        tokens: ['USDC'],
        chain: 'ethereum',
      },
      {
        address: EthereumAddress('0x2C8314f5AADa5D7a9D32eeFebFc43aCCAbe1b289'),
        sinceTimestamp: UnixTime(1729308239),
        tokens: ['USDC'],
        chain: 'ethereum',
      },
    ],
    daTracking: [
      {
        type: 'ethereum',
        daLayer: ProjectId('ethereum'),
        sinceBlock: 21013218, // first batch
        untilBlock: 22744283, // last batch of the original staker set, before it shrank
        inbox: EthereumAddress('0x759894Ced0e6af42c26668076Ffa84d02E3CeF60'),
        sequencers: [
          EthereumAddress('0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796'),
          EthereumAddress('0x61F2945d4bc9E40B66a6376d1094a50438f613e2'),
          EthereumAddress('0x6aB0E960911b50f6d14f249782ac12EC3E7584A0'),
          EthereumAddress('0xa59B26DB10C5Ca26a97AA2Fd2E74CB8DA9D1EB65'),
          EthereumAddress('0xb6cF39ee72e0127E6Ea6059e38B8C197227a6ac7'),
          EthereumAddress('0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80'),
          EthereumAddress('0xf834ffbeb6bB3F4841afc6b5FB40B94cd580fa23'),
        ],
      },
      {
        type: 'ethereum',
        daLayer: ProjectId('ethereum'),
        sinceBlock: 22744284, // first block after the original staker set shrank
        untilBlock: 26031669, // Rollup cutover to Submitter authorization (initialize4 in the upgrade tx)
        inbox: EthereumAddress('0x759894Ced0e6af42c26668076Ffa84d02E3CeF60'),
        // frozen L1Staking active staker set that authorized batch submission before the cutover
        sequencers: [
          EthereumAddress('0x6aB0E960911b50f6d14f249782ac12EC3E7584A0'),
          EthereumAddress('0xBBA36CdF020788f0D08D5688c0Bee3fb30ce1C80'),
          EthereumAddress('0x34E387B37d3ADEAa6D5B92cE30dE3af3DCa39796'),
          EthereumAddress('0xf0e11a8EA095Cc915f5a7e420928d396ed1Bb7e4'),
          EthereumAddress('0x76F91869161dC4348230D5F60883Dd17462035f4'),
        ],
      },
      {
        type: 'ethereum',
        daLayer: ProjectId('ethereum'),
        sinceBlock: 26031669, // Rollup cutover to Submitter authorization
        inbox: EthereumAddress('0x759894Ced0e6af42c26668076Ffa84d02E3CeF60'),
        // registered submitters (batch committers)
        sequencers: submitters.map((s) => ChainSpecificAddress.address(s)),
      },
    ],
  },
  dataAvailability: {
    layer: DA_LAYERS.ETH_BLOBS_OR_CALLDATA,
    bridge: DA_BRIDGES.ENSHRINED,
    mode: DA_MODES.TRANSACTION_DATA_COMPRESSED, // TODO: check
  },
  riskView: {
    stateValidation: {
      ...RISK_VIEW.STATE_FP_1R_ZK,
      description:
        RISK_VIEW.STATE_FP_1R_ZK.description +
        ' The system currently operates with at least 5 whitelisted challengers external to the team.',
      sentiment: 'warning',
      challengeDelay: challengeWindow,
      executionDelay: 0,
      initialBond: {
        value: formatEther(minimumStake),
      },
      permissioned: true,
      defenderAdvantage: 'not-applicable',
    },
    dataAvailability: RISK_VIEW.DATA_ON_CHAIN,
    exitWindow: RISK_VIEW.EXIT_WINDOW(upgradeDelay, 0),
    sequencerFailure: {
      ...RISK_VIEW.SEQUENCER_FORCE_VIA_L1(rollupDelayPeriod),
      description: `Users can force the sequencer to include a transaction by submitting a request through L1. If the sequencer censors or is down for ${formatSeconds(rollupDelayPeriod)}, new L1 batches must include at least 1 transaction from the queue.`,
    },
    proposerFailure: {
      ...RISK_VIEW.PROPOSER_SELF_PROPOSE_WHITELIST_DROPPED(rollupDelayPeriod),
      description:
        RISK_VIEW.PROPOSER_SELF_PROPOSE_WHITELIST_DROPPED(rollupDelayPeriod)
          .description +
        ' This requires using the source-available prover to submit a zk proof of validity for the proposal.',
    },
  },
  chainConfig: {
    name: 'morph',
    chainId: 2818,
    // explorerUrl: 'https://explorer.morphl2.io/', // needed?
    coingeckoPlatform: 'morph-l2',
    sinceTimestamp: chainStart,
    gasTokens: ['ETH'],
    multicallContracts: [
      {
        address: EthereumAddress('0xcA11bde05977b3631167028862bE2a173976CA11'),
        batchSize: 150,
        sinceBlock: 3654913,
        version: '3',
      },
    ],
    apis: [
      {
        type: 'rpc',
        url: 'https://rpc-quicknode.morph.network',
        callsPerMinute: 300,
      },
    ],
  },
  ossificationHistory: discovery.getOssificationHistory(chainStart),
  stateValidation: {
    categories: [
      {
        title: 'Fraud proofs',
        description: readProjectMarkdown(
          'morph',
          'stateValidationFraudProofs',
          {
            challengeWindow: formatSeconds(challengeWindow),
            challengeBond,
            proofWindow: formatSeconds(proofWindow),
            stakingValue,
            rewardPercentage,
          },
        ),
        references: [
          {
            title: 'Whitelisted Challengers - Morph Docs',
            url: 'https://docs.morphl2.io/docs/how-morph-works/optimistic-zkevm/#challenger-address-list',
          },
          {
            title:
              'Rollup.sol - Etherscan source code, commitBatch(), challengeState(), proveState() functions',
            url: 'https://etherscan.io/address/0x213CE22b487B71Ac68a1B5b12d2b93D1AF30Ea1d#code',
          },
          {
            title:
              'Submitter.sol - Etherscan source code, isActive(), stake(), slash() functions',
            url: 'https://etherscan.io/address/0x3c5C88F69B190a1c497996AfEDb1a6591b0dF576#code',
          },
        ],
        risks: [
          {
            category: 'Funds can be stolen if',
            text: 'no whitelisted challenger posts a challenge for an incorrect state root.',
          },
        ],
      },
    ],
  },
  technology: {
    dataAvailability: {
      ...TECHNOLOGY_DATA_AVAILABILITY.ON_CHAIN_BLOB_OR_CALLDATA,
      references: [
        {
          title:
            'Rollup.sol - Etherscan source code commitBatch() and commitBatchWithBlobProof() functions',
          url: 'https://etherscan.io/address/0x759894Ced0e6af42c26668076Ffa84d02E3CeF60#code',
        },
      ],
    },
    operator: {
      name: 'The system has a centralized operator',
      description: `Batches and state roots can only be committed to L1 by submitters whitelisted by the Morph multisig in the Submitter contract, each staking at least ${stakingValue} ETH. No sequencer signatures are verified onchain, and the L2 block-producing sequencer set is managed separately through the L1Staking contract. Sequencing is centralized and permissioned to the listed submitters in practice.`,
      references: [
        {
          title:
            'Rollup.sol - Etherscan source code, onlyActiveSubmitter modifier',
          url: 'https://etherscan.io/address/0x213CE22b487B71Ac68a1B5b12d2b93D1AF30Ea1d#code',
        },
        {
          title: 'Submitter.sol - Etherscan source code, addSubmitter()',
          url: 'https://etherscan.io/address/0x3c5C88F69B190a1c497996AfEDb1a6591b0dF576#code',
        },
      ],
      risks: [FRONTRUNNING_RISK],
    },
    forceTransactions: {
      name: 'Users can force transactions',
      description: `Users can force the sequencer to include a transaction by submitting a request through L1. If the sequencer censors such a request or is down for ${formatSeconds(rollupDelayPeriod)}, any new proposal must include at least 1 transaction from the queue. Proposing is permissionless under these conditions if proven immediately.`,
      risks: [],
      references: [
        {
          title: 'EnforcedTxGateway proxy - PAUSED - Etherscan source code',
          url: 'https://etherscan.io/address//0xc5Fa3b8968c7FAbEeA2B530a20b88d0C2eD8abb7#readProxyContract#F7',
        },
        {
          title: 'EnforcedTxGateway.sol implementation - Etherscan source code',
          url: 'https://etherscan.io/address/0xCb13746Fc891fC2e7D824870D00a26F43fE6123e#code',
        },
      ],
    },
    exitMechanisms: [
      {
        ...EXITS.REGULAR_MESSAGING('optimistic', challengeWindow),
        description:
          EXITS.REGULAR_MESSAGING('optimistic', challengeWindow).description +
          ` ETH withdrawals are rate limited on L1. All of them share one allowance of ${ethRateLimitCapacity} ETH, which refills at ${ethRateLimitPerDay} ETH per day. A withdrawal waits on L1 until the allowance covers it. A single withdrawal above ${ethRateLimitCapacity} ETH cannot be finalized.`,
        risks: [
          {
            category: 'Funds can be frozen if',
            text: 'the rate limit admin lowers the ETH rate limit to zero, which blocks all ETH withdrawals.',
          },
        ],
        references: [
          {
            title:
              'L1ETHGateway.sol - Etherscan source code, finalizeWithdrawETH function',
            url: 'https://etherscan.io/address/0x63eeCb6bE6087B094c2CBAA34f2902593eAE979c#code',
          },
          {
            title:
              'L1CrossDomainMessenger.sol - Etherscan source code, proveAndRelayMessage() and setETHRateLimiterConfig() functions',
            url: 'https://etherscan.io/address/0xEF79553fcB2bCDDD1B16C44cB3EE163d06479F1B#code',
          },
        ],
      },
    ],
  },
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [CONTRACTS.UPGRADE_NO_DELAY_RISK],
    programHashes: getMorphVKeys().map((el) => PROGRAM_HASHES(el)),
    zkVerifiers: getVerifiers(),
  },
  permissions: generateDiscoveryDrivenPermissions([discovery]),
  discoveryInfo: getDiscoveryInfo([discovery]),
  milestones: [
    {
      title: 'ETH withdrawals are rate limited',
      url: 'https://etherscan.io/tx/0xa11511ed59457c703470791d81933949c5c7a8177832c58173ee2c77c61dbc22',
      date: '2026-12-03T00:00:00Z',
      description:
        'All ETH withdrawals share an allowance of 200 ETH that refills at 200 ETH per day.',
      type: 'general',
    },
    {
      title: 'Fully centralized sequencing',
      url: 'https://etherscan.io/tx/0xdeb5268cbec1b47c77ad46cb8dd29491833e45ae374d2905f94f4e0499e8110e',
      date: '2026-09-22T00:00:00Z',
      description:
        'Only submitters staked in the new Submitter contract can commit batches. BLS input removed.',
      type: 'general',
    },
  ],
}

function getMorphVKeys(): string[] {
  const vkeys: string[] = []
  const latestVerifier = discovery.getContractValue<
    { startBatchIndex: number; verifier: string }[]
  >('MultipleVersionRollupVerifier', 'latestVerifier')

  for (const { verifier } of latestVerifier) {
    const vkey = discovery.getContractValue<string>(verifier, 'programVkey')
    vkeys.push(vkey)
  }

  return vkeys
}

function getVerifiers(): ChainSpecificAddress[] {
  const latestVerifiers = discovery.getContractValue<
    { startBatchIndex: number; verifier: ChainSpecificAddress }[]
  >('MultipleVersionRollupVerifier', 'latestVerifier')
  return latestVerifiers.map((el) => el.verifier)
}
