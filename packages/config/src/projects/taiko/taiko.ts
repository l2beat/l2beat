import type { ContractValue } from '@l2beat/discovery'
import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
  // formatSeconds,
} from '@l2beat/shared-pure'
import { formatUnits } from 'ethers/lib/utils'
import {
  CONTRACTS,
  DA_BRIDGES,
  DA_LAYERS,
  DA_MODES,
  DATA_ON_CHAIN,
  FORCE_TRANSACTIONS,
  FRONTRUNNING_RISK,
  RISK_VIEW,
} from '../../common'
import { BADGES } from '../../common/badges'
import { PROGRAM_HASHES } from '../../common/programHashes'
import { getRollupStage } from '../../common/stages/getRollupStage'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { getRisc0Verifiers, getSP1Verifiers } from '../../templates/opStack'
import { readProjectMarkdown } from '../../utils/readMarkdown'

const discovery = new ProjectDiscovery('taiko')

for (const bridge of [
  'eth:0xd60247c6848B7Ca29eDdF63AA924E53dB6Ddd8EC',
  'taiko:0x1670000000000000000000000000000000000001',
]) {
  assert(
    !discovery.getContractValue<boolean>(
      ChainSpecificAddress(bridge),
      'recallEnabled',
    ),
    'Taiko bridge recalls are enabled: update the exit description.',
  )
}

const mainnetInboxAddress = ChainSpecificAddress.address(
  discovery.getContract('MainnetInbox').address,
)
const preShastaInboxAddress = EthereumAddress(
  '0x06a9Ab27c7e2255df1815E6CC0168d7755Feb19a',
)
const mainnetInboxActivationTimestamp = UnixTime(
  discovery.getContractValue<number>('MainnetInbox', 'activationTimestamp'),
)
const mainnetInboxSourceUrl =
  'https://etherscan.io/address/0x6f21C543a4aF5189eBdb0723827577e1EF57ef1f#code'
const proverWhitelistSourceUrl =
  'https://etherscan.io/address/0xEa798547d97e345395dA071a0D7ED8144CD612Ae#code'

interface MainnetInboxConfig extends Record<string, ContractValue> {
  minBond: number
  livenessBond: number
  provingWindow: number
  forcedInclusionDelay: number
  forcedInclusionFeeInGwei: number
  forcedInclusionFeeDoubleThreshold: number
  permissionlessInclusionMultiplier: number
}

interface MultisigConfig extends Record<string, ContractValue> {
  destinationProposalDuration: number
}

interface OptimisticGovernanceConfig extends Record<string, ContractValue> {
  timelockPeriod: number
}

const mainnetInboxConfig = discovery.getContractValue<MainnetInboxConfig>(
  'MainnetInbox',
  'getConfig',
)
const forcedInclusionDelay = formatSeconds(
  mainnetInboxConfig.forcedInclusionDelay,
)
const forcedInclusionBaseFee = `${formatUnits(
  mainnetInboxConfig.forcedInclusionFeeInGwei,
  'gwei',
)} ETH`
const configuredPermissionlessInclusionDelay = formatSeconds(
  mainnetInboxConfig.forcedInclusionDelay *
    mainnetInboxConfig.permissionlessInclusionMultiplier,
  { preventRoundingUp: true },
)

const whitelistedOperatorsCount = discovery.getContractValue<number>(
  'PreconfWhitelist',
  'operatorCount',
)
const whitelistedProverCount = discovery.getContractValue<number>(
  'ProverWhitelist',
  'proverCount',
)

const chainId = 167000
const chainStart = UnixTime(1716620627)

const proverPlural = whitelistedProverCount === 1 ? '' : 's'
const taikoMultisigStats = discovery.getMultisigStats('Taiko Multisig')
const risc0TimelockProposers = discovery.getContractValue<
  ChainSpecificAddress[]
>('eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711', 'Proposer')
assert(
  risc0TimelockProposers.length === 1 &&
    discovery.isEOA(risc0TimelockProposers[0]),
  'RISC Zero timelock proposer changed, update the governance research.',
)
// GHSA-q269-jqj2-29mg: v3.1.0 (0xe71e6620) accepts forged receipts until RISC Zero stops it,
// v3.2.0 (0x2f34b762) is the fixed route. Every earlier Groth16 route is estopped.
const risc0Router = discovery.getContract('RiscZeroVerifierRouter')
const liveRisc0Routes = Object.entries(risc0Router.values ?? {})
  .filter(([key]) => key.startsWith('verifier_'))
  .filter(
    ([, estop]) =>
      !discovery.getContractValue<boolean>(estop as string, 'paused'),
  )
  .map(([key]) => key)
assert(
  liveRisc0Routes.sort().join() === 'verifier_2f34b762,verifier_e71e6620',
  'Live RISC0 routes changed, update the state validation research.',
)
assert(
  discovery.getContractValue<ChainSpecificAddress>(
    'RiscZeroVerifierRouter',
    'verifier_e71e6620',
  ) === 'eth:0x5144A37e65fd032F628663Cb21E16490378a8630',
  'RISC0 route 0xe71e6620 changed, update the state validation research.',
)
assert(
  discovery.getContractValue<ChainSpecificAddress>(
    'RiscZeroVerifierRouter',
    'verifier_2f34b762',
  ) === 'eth:0x67eC624D32D58Ae15E867411204a2D1D7Cec2069',
  'RISC0 route 0x2f34b762 changed, update the state validation research.',
)
const risc0TimelockDelay = formatSeconds(
  discovery.getContractValue<number>(
    'eth:0x0b144E07A0826182B6b59788c34b32Bfa86Fb711',
    'getMinDelay',
  ),
)
const securityCouncilMembersCount = discovery.getContractValue<number>(
  'SignerList (Security Council)',
  'addresslistLength',
)
const securityCouncilMembers = discovery.getContractValue<
  ChainSpecificAddress[]
>('SignerList (Security Council)', 'multisigSigners')
assert(
  securityCouncilMembers.length === securityCouncilMembersCount,
  'Taiko Security Council member count mismatch, update the governance research.',
)
const securityCouncilMemberNames = securityCouncilMembers.map((member) =>
  discovery.getName(member),
)
assert(
  securityCouncilMemberNames.every((name) => !name.startsWith('EOA ')),
  'Unnamed Taiko Security Council member, add its name to globalConfig.jsonc (see security-council-profiles.json).',
)
const securityCouncilEoaMemberNames = securityCouncilMembers
  .filter((member) => discovery.isEOA(member))
  .map((member) => discovery.getName(member))
const securityCouncilEoaNote =
  securityCouncilEoaMemberNames.length > 0
    ? ` ${securityCouncilEoaMemberNames.join(' and ')} sign as plain EOAs rather than multisigs.`
    : ''
// Taiko-affiliated members referenced in the Composition text
const taikoLabsSafe = 'eth:0xb47fE76aC588101BFBdA9E68F66433bA51E8029a'
const taikoCoFounderEoa = 'eth:0xF74F2bBaEd41e3e4AbAcbA24563a5Ce5aB071C8A'
assert(
  [taikoLabsSafe, taikoCoFounderEoa].every((affiliated) =>
    securityCouncilMembers.some(
      (member) => member.toLowerCase() === affiliated.toLowerCase(),
    ),
  ),
  'Taiko-affiliated Security Council members changed, update the Composition text.',
)
const standardProposalThreshold = discovery.getContractValue<number>(
  'Multisig',
  'minApprovals',
)
const standardProposalDurationSeconds =
  discovery.getContractValue<MultisigConfig>(
    'Multisig',
    'multisigSettings',
  ).destinationProposalDuration
const timelockPeriodSeconds =
  discovery.getContractValue<OptimisticGovernanceConfig>(
    'OptimisticTokenVotingPlugin',
    'governanceSettings',
  ).timelockPeriod
const standardProposalDuration = formatSeconds(standardProposalDurationSeconds)
const timelockPeriod = formatSeconds(timelockPeriodSeconds)
const standardUpgradeDelay = formatSeconds(
  standardProposalDurationSeconds + timelockPeriodSeconds,
)
const minVetoPercent = discovery.getContractValue<number>(
  'OptimisticTokenVotingPlugin',
  'minVetoPercent',
)
const emergencyProposalThreshold = discovery.getContractValue<number>(
  'EmergencyMultisig',
  'minApprovals',
)
const securityCouncilStats = `${emergencyProposalThreshold}/${securityCouncilMembersCount}`
const taikoTotalSupply = Number(
  formatUnits(
    discovery.getContractValue<string>('Taiko Token', 'totalSupply'),
    discovery.getContractValue<number>('Taiko Token', 'decimals'),
  ),
).toLocaleString('en-US')

export const taiko: ScalingProject = {
  id: ProjectId('taiko'),
  capability: 'universal',
  addedAt: UnixTime(1680768480), // 2023-04-06T08:08:00Z
  dataAvailability: {
    layer: DA_LAYERS.ETH_BLOBS_OR_CALLDATA,
    bridge: DA_BRIDGES.ENSHRINED,
    mode: DA_MODES.TRANSACTION_DATA,
  },
  badges: [
    BADGES.VM.EVM,
    BADGES.DA.EthereumBlobs,
    // BADGES.Other.BasedSequencing, // NOTE: add this back when preconfs whitelist is removed
  ],
  proofSystem: {
    type: 'Validity',
    zkCatalogIds: [ProjectId('sp1hypercube'), ProjectId('risc0')],
  },
  display: {
    name: 'Taiko Alethia',
    slug: 'taiko',
    headerWarning:
      "RISC Zero's [advisory](https://github.com/risc0/risc0-ethereum/security/advisories/GHSA-q269-jqj2-29mg) states that its v3.1.0 verifier, still routed for Taiko's RISC0 proofs, accepts forged receipts. Until RISC Zero stops it, one SGX or SP1 proof from a whitelisted prover can finalize a range.",
    stacks: ['Taiko'],
    description:
      'Taiko Alethia is an Ethereum-equivalent rollup on the Ethereum network. Taiko combines a preconfirmation-based sequencing mechanism with a multi-proof system using SP1, RISC0 and TEEs.',
    purposes: ['Universal'],
    links: {
      websites: ['https://taiko.xyz'],
      bridges: ['https://bridge.taiko.xyz/'],
      documentation: ['https://docs.taiko.xyz/'],
      explorers: ['https://taikoscan.io', 'https://taikoscan.network/'],
      repositories: ['https://github.com/taikoxyz'],
      socialMedia: [
        'https://twitter.com/taikoxyz',
        'https://discord.gg/taiko-984015101017346058',
        'https://taiko.mirror.xyz',
        'https://community.taiko.xyz',
        'https://youtube.com/@taikoxyz',
      ],
      other: [
        'https://rollup.codes/taiko',
        'https://growthepie.com/chains/taiko',
      ],
    },
    liveness: {
      explanation:
        'Taiko posts proposals containing one or more L2 blocks to Ethereum using blobs. For a transaction to be considered final, the proposal containing it has to be proven on L1. State updates happen in two steps: proposals are submitted to MainnetInbox and later proven on L1.',
    },
  },
  config: {
    associatedTokens: ['TAIKO'],
    escrows: [
      {
        // Shared ETH bridge
        address: EthereumAddress('0xd60247c6848B7Ca29eDdF63AA924E53dB6Ddd8EC'),
        sinceTimestamp: UnixTime(1714550603),
        tokens: ['ETH'],
        chain: 'ethereum',
      },
      {
        // Shared ERC20 vault
        address: EthereumAddress('0x996282cA11E5DEb6B5D122CC3B9A1FcAAD4415Ab'),
        sinceTimestamp: UnixTime(1714550603),
        tokens: '*',
        chain: 'ethereum',
      },
    ],
    activityConfig: {
      type: 'block',
      startBlock: 1,
    },
    daTracking: [
      {
        type: 'ethereum',
        daLayer: ProjectId('ethereum'),
        sinceBlock: 19945276, // first proposeBlock on the pre-Shasta inbox
        untilBlock: 24792175, // Shasta MainnetInbox activation, last BatchProposed @ 24792119
        inbox: preShastaInboxAddress,
        sequencers: [],
        topics: [
          '0xefe9c6c0b5cbd9c0eed2d1e9c00cfc1a010d6f1aff50f7facd665a639b622b26', // BlockProposedV2
          '0x9eb7fc80523943f28950bbb71ed6d584effe3e1e02ca4ddc8c86e5ee1558c096', // BatchProposed
        ],
      },
      {
        type: 'ethereum',
        daLayer: ProjectId('ethereum'),
        sinceBlock: 24792175, // first Proposed on the Shasta MainnetInbox
        inbox: mainnetInboxAddress,
        sequencers: [],
        topics: [
          '0x7c4c4523e17533e451df15762a093e0693a2cd8b279fe54c6cd3777ed5771213', // Proposed
        ],
      },
    ],
    trackedTxs: [
      {
        uses: [
          { type: 'liveness', subtype: 'batchSubmissions' },
          { type: 'l2costs', subtype: 'batchSubmissions' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0xef16e845',
          functionSignature:
            'function proposeBlock(bytes _params, bytes _txList) payable returns (tuple(bytes32 l1Hash, bytes32 difficulty, bytes32 blobHash, bytes32 extraData, bytes32 depositsHash, address coinbase, uint64 id, uint32 gasLimit, uint64 timestamp, uint64 l1Height, uint16 minTier, bool blobUsed, bytes32 parentMetaHash, address sender) meta_, tuple(address recipient, uint96 amount, uint64 id)[] deposits_)',
          sinceTimestamp: UnixTime(1716620627),
          untilTimestamp: UnixTime(1747823664), // last propose block
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'batchSubmissions' },
          { type: 'l2costs', subtype: 'batchSubmissions' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0x648885fb',
          functionSignature:
            'function proposeBlockV2(bytes _params, bytes _txList) returns (tuple meta_)',
          sinceTimestamp: UnixTime(1730602883),
          untilTimestamp: UnixTime(1747823664),
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'batchSubmissions' },
          { type: 'l2costs', subtype: 'batchSubmissions' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0x0c8f4a10',
          functionSignature:
            'function proposeBlocksV2(bytes[] _paramsArr, bytes[] _txListArr) returns (tuple[] metaArr_)',
          sinceTimestamp: UnixTime(1730602883),
          untilTimestamp: UnixTime(1747823664),
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'batchSubmissions' },
          { type: 'l2costs', subtype: 'batchSubmissions' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0x47faad14',
          functionSignature:
            'function proposeBatch(bytes _params, bytes _txList) returns (tuple(bytes32 txsHash, tuple(uint16 numTransactions, uint8 timeShift, bytes32[] signalSlots)[] blocks, bytes32[] blobHashes, bytes32 extraData, address coinbase, uint64 proposedIn, uint64 blobCreatedIn, uint32 blobByteOffset, uint32 blobByteSize, uint32 gasLimit, uint64 lastBlockId, uint64 lastBlockTimestamp, uint64 anchorBlockId, bytes32 anchorBlockHash, tuple(uint8 adjustmentQuotient, uint8 sharingPctg, uint32 gasIssuancePerSecond, uint64 minGasExcess, uint32 maxGasIssuancePerBlock) baseFeeConfig) info_, tuple(bytes32 infoHash, address proposer, uint64 batchId, uint64 proposedAt) meta_)',
          topics: [
            '0x9eb7fc80523943f28950bbb71ed6d584effe3e1e02ca4ddc8c86e5ee1558c096', //BatchProposed
          ],
          sinceTimestamp: UnixTime(1747823664),
          untilTimestamp: mainnetInboxActivationTimestamp,
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'batchSubmissions' },
          { type: 'l2costs', subtype: 'batchSubmissions' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0xc939ac47',
          functionSignature:
            'function proposeBatchWithExpectedLastBlockId(bytes _params, bytes _txList, uint96 _expectedLastBlockId) returns (tuple(bytes32 infoHash, address proposer, uint64 batchId, uint64 proposedAt) meta_, uint64 lastBlockId_)',
          topics: [
            '0x9eb7fc80523943f28950bbb71ed6d584effe3e1e02ca4ddc8c86e5ee1558c096', //BatchProposed
          ],
          sinceTimestamp: UnixTime(1756244927),
          untilTimestamp: mainnetInboxActivationTimestamp,
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'batchSubmissions' },
          { type: 'l2costs', subtype: 'batchSubmissions' },
        ],
        query: {
          formula: 'functionCall',
          address: mainnetInboxAddress,
          selector: '0x9791e644',
          functionSignature: 'function propose(bytes _lookahead, bytes _data)',
          topics: [
            '0x7c4c4523e17533e451df15762a093e0693a2cd8b279fe54c6cd3777ed5771213', // Proposed
          ],
          sinceTimestamp: mainnetInboxActivationTimestamp,
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'stateUpdates' },
          { type: 'l2costs', subtype: 'stateUpdates' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0x10d008bd',
          functionSignature:
            'function proveBlock(uint64 _blockId, bytes _input)',
          sinceTimestamp: UnixTime(1716620627),
          untilTimestamp: UnixTime(1747815696), // last prove block
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'stateUpdates' },
          { type: 'l2costs', subtype: 'stateUpdates' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0x440b6e18',
          functionSignature:
            'function proveBlocks(uint64[] _blockIds, bytes[] _inputs, bytes _batchProof)',
          sinceTimestamp: UnixTime(1730602883),
          untilTimestamp: UnixTime(1747815696),
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'stateUpdates' },
          { type: 'l2costs', subtype: 'stateUpdates' },
        ],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0xc9cc2843',
          functionSignature:
            'function proveBatches(bytes _params, bytes _proof)',
          topics: [
            '0xc99f03c7db71a9e8c78654b1d2f77378b413cc979a02fa22dc9d39702afa92bc', //BatchesProved
          ],
          sinceTimestamp: UnixTime(1747815696),
          untilTimestamp: mainnetInboxActivationTimestamp,
        },
      },
      {
        uses: [{ type: 'l2costs', subtype: 'stateUpdates' }],
        query: {
          formula: 'functionCall',
          address: preShastaInboxAddress,
          selector: '0x0cc62b42',
          functionSignature: 'function verifyBatches(uint64 _length)',
          sinceTimestamp: UnixTime(1747823664),
          untilTimestamp: mainnetInboxActivationTimestamp,
        },
      },
      {
        uses: [
          { type: 'liveness', subtype: 'stateUpdates' },
          { type: 'l2costs', subtype: 'stateUpdates' },
        ],
        query: {
          formula: 'functionCall',
          address: mainnetInboxAddress,
          selector: '0xea191743',
          functionSignature: 'function prove(bytes _data, bytes _proof)',
          topics: [
            '0xa274dcaff3629ec7d69d144038e97732516ff306fcbf8a2bc9423d106779a2f0', // Proved
          ],
          sinceTimestamp: mainnetInboxActivationTimestamp,
        },
      },
    ],
  },
  chainConfig: {
    name: 'taiko',
    chainId,
    explorerUrl: 'https://taikoscan.io',
    sinceTimestamp: chainStart,
    gasTokens: ['ETH'],
    apis: [
      {
        type: 'rpc',
        url: 'https://rpc.mainnet.taiko.xyz',
        callsPerMinute: 120,
      },
      { type: 'etherscan', chainId },
    ],
  },
  ossificationHistory: discovery.getOssificationHistory(chainStart, {
    // Shasta TaikoSP1Verifier deployed with the SP1VerifierGateway as its
    // immutable verifier (tx 0xe29fb424); earlier SP1 verifiers called
    // SP1Verifier instances directly
    'shared-sp1': UnixTime(1772638115),
  }),
  type: 'layer2',
  riskView: {
    stateValidation: {
      ...RISK_VIEW.STATE_ZKP_ST_SN_WRAP,
      description: `Every proposal range is verified by exactly two proofs chosen from SGX (Geth), SGX (Reth), SP1 and RISC0, with at least one SP1 or RISC0 proof required. Proof submission is gated by ProverWhitelist, which has ${whitelistedProverCount} whitelisted prover${proverPlural}. This can affect liveness but does not allow finalizing invalid state.`,
      value: 'Validity proofs',
      executionDelay: 0,
    },
    dataAvailability: {
      ...DATA_ON_CHAIN,
    },
    exitWindow: {
      description:
        'There is no window for users to exit in case of an unwanted upgrade since contracts are instantly upgradable.',
      sentiment: 'bad',
      value: 'None',
    },
    sequencerFailure: {
      ...RISK_VIEW.SEQUENCER_ENQUEUE_VIA('L1'),
      description:
        RISK_VIEW.SEQUENCER_ENQUEUE_VIA('L1').description +
        ` An inclusion becomes due after ${forcedInclusionDelay}. From then on, a whitelisted proposer cannot publish another proposal without processing up to ten due inclusions.`,
    },
    proposerFailure: {
      ...RISK_VIEW.PROPOSER_CANNOT_WITHDRAW,
      description:
        RISK_VIEW.PROPOSER_CANNOT_WITHDRAW.description +
        ' Proposing is gated by PreconfWhitelist, which selects a single active operator for the current epoch and has no permissionless fallback.',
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
        fraudProofSystemAtLeast5Outsiders: null,
      },
      stage1: {
        principle: false,
        usersHave7DaysToExit: false,
        usersCanExitWithoutCooperation: false,
        securityCouncilProperlySetUp: false,
        // both live RISC0 routes (v3.1.0, v3.2.0) use Groth16 setups with a single phase 2 contribution
        noRedTrustedSetups: false,
        programHashesReproducible: false,
        proverSourcePublished: true,
        verifierContractsReproducible: null,
      },
      stage2: {
        proofSystemOverriddenOnlyInCaseOfABug: false,
        fraudProofSystemIsPermissionless: null,
        delayWith30DExitWindow: false,
      },
    },
    {
      rollupNodeLink: 'https://github.com/taikoxyz/simple-taiko-node',
    },
  ),
  stateValidation: {
    categories: [
      {
        title: 'Validity proofs',
        description: readProjectMarkdown(
          'taiko',
          'stateValidationValidityProofs',
          {
            provingWindow: formatSeconds(mainnetInboxConfig.provingWindow),
            whitelistedProverCount,
            proverPlural,
            minBond: mainnetInboxConfig.minBond,
            livenessBond: mainnetInboxConfig.livenessBond,
          },
        ),
        references: [
          {
            title:
              'MainnetInbox.sol - Etherscan source code, getConfig function',
            url: mainnetInboxSourceUrl,
          },
          {
            title: 'MainnetInbox.sol - Etherscan source code, prove function',
            url: mainnetInboxSourceUrl,
          },
          {
            title: 'ProverWhitelist.sol - Etherscan source code',
            url: proverWhitelistSourceUrl,
          },
          {
            title: 'ZkRequiredVerifier.sol - Etherscan source code',
            url: 'https://etherscan.io/address/0x7284aaC05555Ae6559bdAd8B4221eC9584254Eec#code',
          },
          {
            title:
              'GHSA-q269-jqj2-29mg - RISC Zero advisory, routed Groth16 verifiers',
            url: 'https://github.com/risc0/risc0-ethereum/security/advisories/GHSA-q269-jqj2-29mg',
          },
        ],
        risks: [],
      },
    ],
  },
  upgradesAndGovernance: {
    content: readProjectMarkdown('taiko', 'upgradesAndGovernance', {
      securityCouncilStats,
      taikoMultisigStats,
      risc0TimelockDelay,
      standardProposalThreshold,
      standardProposalDuration,
      timelockPeriod,
      minVetoPercent,
      emergencyProposalThreshold,
    }),
    governanceInfo: {
      securityCouncil: {
        Composition: `**${standardProposalThreshold}/${securityCouncilMembersCount} standard · ${emergencyProposalThreshold}/${securityCouncilMembersCount} emergency** — ${securityCouncilMembersCount}-member signer set shared by custom Aragon OSx standard and emergency multisig plugins. Members were appointed by the Taiko team rather than elected and include the Taiko Labs multisig and a Taiko co-founder. Members can appoint EOA agents to act for them.`,
        'Members public': `**Mapped** — Taiko publishes a [member wallet-to-entity mapping](https://github.com/taikoxyz/dao-ui-mono/blob/main/packages/ui/src/data/security-council-profiles.json). The ${securityCouncilMembersCount} current onchain members are ${securityCouncilMemberNames.join(', ')}.${securityCouncilEoaNote} Each member wallet is mapped to its voting agent onchain.`,
        Charter:
          '**No public charter** — the [DAO values](https://dao-docs.taiko.xyz/understanding-the-dao/taiko-dao-values/) define the council’s security mission and principles, while the [proposal guidelines](https://dao-docs.taiko.xyz/understanding-the-dao/proposal-guidelines/) restrict emergency proposals to protocol-security and integrity matters. Council selection, terms, conflicts, and accountability are not defined in a public charter.',
        'Can bypass DAO?': `**Yes, for emergencies** — ${emergencyProposalThreshold} Security Council approvals execute an encrypted proposal immediately, with no TAIKO-holder veto or delay. Standard proposals require ${standardProposalThreshold} approvals and remain vetoable. The council controls most core upgrades but no longer has permissions over Treasury funds.`,
        'DAO can override SC?': `**No** — ${minVetoPercent}% of eligible TAIKO can block a standard proposal but never an emergency one. Token holders cannot create proposals, approve payloads, remove council members, or block emergency proposals; changing the signer list requires another council-approved proposal.`,
      },
      upgrades: {
        'Normal upgrade path': {
          steps: [
            {
              description:
                'Security Council member creates a public executable payload',
            },
            { description: `${standardProposalThreshold} council approvals` },
            {
              description: `**${standardProposalDuration} token-holder veto period**`,
              isWait: true,
            },
            {
              description: `If less than ${minVetoPercent}% of eligible TAIKO vetoes, **${timelockPeriod} timelock**`,
              isWait: true,
            },
            {
              description:
                'Permissionless execution of the approved onchain actions',
            },
          ],
        },
        'Emergency upgrade path': `**${emergencyProposalThreshold} Security Council approvals, instant** — proposal metadata and actions stay encrypted while approvals are collected. A council member decrypts the payload, which is integrity-checked against the approved ciphertext and executed without a token-holder veto or timelock; its contents become public upon execution or expiry.`,
        'Exit window': `**${standardUpgradeDelay} standard · 0 emergency** — the standard path provides ${standardProposalDuration} of public vetoing followed by a ${timelockPeriod} timelock. Emergency proposals bypass both.`,
      },
      tokenGovernance: {
        'Governance token': `\`TAIKO\` on Ethereum — ${taikoTotalSupply} total supply, all minted at initialization; the current implementation has no further mint function. One delegated TAIKO equals one veto vote, snapshotted when the proposal is created. The Foundation treasury, DAO controller, canonical ERC20 vault, and zero address are excluded from eligible supply.`,
        'Voting venue':
          '[Taiko DAO](https://dao.taiko.xyz/) for onchain vetoes; proposals and temperature checks are discussed on the [Taiko forum](https://community.taiko.xyz/c/formal-governance-proposals-including-temperature-checks-drafts-and-proposals-for-on-chain-voting/9).',
        'Proposal threshold':
          '**No TAIKO threshold** — only a Security Council member can create an onchain proposal. Community members can submit forum proposals, but a council member must sponsor the idea and supply the executable payload.',
        Quorum: `**No approval quorum; ${minVetoPercent}% veto threshold.** Standard proposals pass optimistically unless at least ${minVetoPercent}% of eligible TAIKO at the proposal snapshot vetoes. Unused, undelegated and renounced votes still count in the denominator.`,
        'Execution model': `**Council-gated optimistic veto + permissionless execution.** The Security Council approves the exact onchain actions. Token holders can only veto; if the threshold is not reached and the ${timelockPeriod} timelock expires, anyone can call \`execute()\`. Emergency proposals skip the veto and delay.`,
      },
    },
  },
  technology: {
    dataAvailability: {
      name: 'All data required for proofs is published on chain',
      description:
        'All the data that is used to construct the system state is published on chain in the form of blobs. This ensures that it will be available for enough time.',
      references: [],
      risks: [],
    },
    operator: {
      name: 'The system uses whitelist-based sequencing and proving',
      description: readProjectMarkdown('taiko', 'technologyOperator', {
        whitelistedOperatorsCount,
        whitelistedProverCount,
        proverPlural,
        minBond: mainnetInboxConfig.minBond,
        livenessBond: mainnetInboxConfig.livenessBond,
      }),
      references: [
        {
          title: 'MainnetInbox.sol - Etherscan source code, propose function',
          url: mainnetInboxSourceUrl,
        },
        {
          title: 'MainnetInbox.sol - Etherscan source code, prove function',
          url: mainnetInboxSourceUrl,
        },
        {
          title: 'PreconfWhitelist.sol - Etherscan source code',
          url: 'https://etherscan.io/address/0xDBae46E35C18719E6c78aaBF9c8869c4eC84c149#code',
        },
        {
          title: 'ProverWhitelist.sol - Etherscan source code',
          url: proverWhitelistSourceUrl,
        },
      ],
      risks: [FRONTRUNNING_RISK],
    },
    forceTransactions: {
      ...FORCE_TRANSACTIONS.ENQUEUE,
      description: readProjectMarkdown('taiko', 'technologyForceTransactions', {
        forcedInclusionDelay,
        forcedInclusionBaseFee,
        forcedInclusionFeeDoubleThreshold:
          mainnetInboxConfig.forcedInclusionFeeDoubleThreshold,
        configuredPermissionlessInclusionDelay,
      }),
      references: [
        {
          title:
            'MainnetInbox.sol - Etherscan source code, saveForcedInclusion function',
          url: mainnetInboxSourceUrl,
        },
        {
          title: 'MainnetInbox.sol - Etherscan source code, propose function',
          url: mainnetInboxSourceUrl,
        },
      ],
    },
    exitMechanisms: [
      {
        name: 'Regular exit',
        description:
          'Users initiate withdrawals on Taiko and claim them on Ethereum with a Merkle proof after state finalization. ETH and ERC20 releases consume configured withdrawal quotas. Failed deliveries remain retryable, but source-chain refunds are disabled on both bridges.',
        risks: [
          {
            category: 'Funds can be frozen if',
            text: 'a bridge message cannot be delivered successfully, because failed-message refunds are disabled.',
          },
        ],
        references: [
          {
            title:
              'Bridge - processMessage, retryMessage and whenRecallEnabled',
            url: 'https://etherscan.io/address/0x56438dC221456De95fBFAe0161AADF0384690882#code',
          },
          {
            title: 'ERC20Vault - onMessageInvocation',
            url: 'https://etherscan.io/address/0x035D3Ae28fE53e064775F1BBb46be716b8D09C8D#code',
          },
        ],
      },
    ],
  },
  contracts: {
    addresses: discovery.getDiscoveredContracts(),
    risks: [CONTRACTS.UPGRADE_NO_DELAY_RISK],
    programHashes: getTaikoVKeys().map((el) => PROGRAM_HASHES(el)),
    zkVerifiers: getVerifiers(),
  },
  permissions: discovery.getDiscoveredPermissions(),
  milestones: [
    {
      title: 'Bridge recalls disabled',
      // Verified Bridge code and recallEnabled=false on both upgraded proxies.
      url: 'https://etherscan.io/tx/0x935e4a93cf26e7bef2ac3c445815e253496d82d51e4205e7073a3d511a9111f4',
      date: '2026-10-12T00:00:00Z',
      description:
        'Failed bridge messages must be retried successfully, with no source-chain refund path.',
      type: 'general',
    },
    {
      title: 'Unzen upgrade: validity rollup',
      url: 'https://etherscan.io/tx/0x64875b5b84b41b520551854696c0ce408fb3e0aa2ede604cc95a5919b6140ea7',
      date: '2026-08-03T00:00:00Z',
      description:
        'Every proven proposal range now requires at least one SP1 or RISC0 validity proof.',
      type: 'general',
    },
    {
      title: 'Proof system exploit',
      url: 'https://x.com/taikoxyz/status/2068857506718515320',
      date: '2026-06-22T00:00:00.00Z',
      description:
        'An attacker exploits a vulnerability in the SGX proof system and steals USD ~1.7M.',
      type: 'incident',
    },
    {
      title: 'Preconfs introduction',
      url: 'https://taiko.mirror.xyz/rbgD_KM06QkDe1t0Gw1wI_MLvwobTS1PqEIfstZRo48',
      date: '2025-08-11T00:00:00.00Z',
      description:
        'Taiko implements preconfs - whitelisted actors provide fast soft confirmations for L2 txs.',
      type: 'general',
    },
    {
      title: 'Plonky3 vulnerability patch',
      url: 'https://x.com/SuccinctLabs/status/1929773028034204121',
      date: '2025-06-04T00:00:00.00Z',
      description:
        'SP1 verifier is patched to fix critical vulnerability in Plonky3 proof system (SP1 dependency).',
      type: 'incident',
    },
    {
      title: 'Taiko Pacaya Hardfork',
      url: 'https://taiko.mirror.xyz/pIchmo0E-DfSySCzL52BFbus54Z3XJEO0k0Ptqqpm_I',
      date: '2025-05-21T00:00:00.00Z',
      description:
        'Taiko Pacaya hardfork replaces the contestable rollup design with a batch based protocol.',
      type: 'general',
    },
    {
      title: 'TAIKO Token Airdrop',
      url: 'https://taiko.mirror.xyz/VSOtILX2DQsc_6IMt5hBT1fEYSH8243pZ8IA_pBfHks',
      date: '2024-06-05T00:00:00.00Z',
      description: 'TAIKO token launches.',
      type: 'general',
    },
    {
      title: 'Mainnet Launch',
      url: 'https://taiko.mirror.xyz/Pizjv30FvjsZUwEG-Da7Gs6F8qeDLc4CKKEBqy3pTt8',
      date: '2024-05-27T00:00:00.00Z',
      description: 'Taiko is deployed on Ethereum mainnet.',
      type: 'general',
    },
    {
      title: 'Taiko Based Sequencing Upgrade',
      url: 'https://taiko.mirror.xyz/_oKlnpzKSOxGILyy4WlvpUmYEqD7BFxzmRo3XETlJqE',
      date: '2024-06-06T00:00:00.00Z',
      description: 'Proposing blocks on Taiko is now permissionless.',
      type: 'general',
    },
    {
      title: 'Taiko enabled SP1 and Risc0 proving',
      url: 'https://etherscan.io/tx/0x13ea4d044a313cf667d16514465e6b96227ef7198bda7b19c70eefee44e9bccd',
      date: '2024-11-01T00:00:00.00Z',
      description:
        'TaikoL1 smart contract upgraded to verify SP1 and Risc0 proofs of Taiko L2 blocks.',
      type: 'general',
    },
  ],
  discoveryInfo: getDiscoveryInfo([discovery]),
}

function getTaikoVKeys(): string[] {
  const sp1Programs = discovery.getContractValue<string[]>(
    'TaikoSP1Verifier',
    'trustedPrograms',
  )
  return sp1Programs.concat(
    discovery.getContractValue<string[]>('TaikoRisc0Verifier', 'trustedImages'),
  )
}

function getVerifiers(): ChainSpecificAddress[] {
  const result: ChainSpecificAddress[] = getSP1Verifiers(discovery)
  result.push(...getRisc0Verifiers(discovery))
  return result
}
