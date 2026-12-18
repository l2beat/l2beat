import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import {
  CROP_NOTES,
  DA_BRIDGES,
  DA_LAYERS,
  DA_MODES,
  RISK_VIEW,
} from '../../common'
import { BADGES } from '../../common/badges'
import { BN254_ADVISORY } from '../../common/bn254Advisory'
import { PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS } from '../../common/privacyAnonymitySets'
import { PRIVACY_ATTRIBUTES } from '../../common/privacyAttributes'
import { PRIVACY_CATEGORIES } from '../../common/privacyCategories'
import {
  definePrivacyExitWindow,
  PRIVACY_EXIT_WINDOW,
  PRIVACY_REPRODUCIBILITY,
} from '../../common/privacySummaryValues'
import { PROGRAM_HASHES } from '../../common/programHashes'
import { getRollupStage } from '../../common/stages/getRollupStage'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { ScalingProject } from '../../internalTypes'
import { generateDiscoveryDrivenContracts } from '../../templates/generateDiscoveryDrivenSections'
import { getDiscoveryInfo } from '../../templates/getDiscoveryInfo'
import { getTokenByAddress } from '../../tokens/getTokenByAddress'
import type { ProjectPrivacyToken } from '../../types'
import { readProjectMarkdown } from '../../utils/readMarkdown'
import {
  REFERENCE_APP,
  TACIT_REPOSITORY,
  tacitStarfishAdversaries,
} from './adversaries'
import { tacitStarfishRiskSummary } from './riskSummary'

const discovery = new ProjectDiscovery('tacit-starfish')

// TacitBlocksV2's events: one Deposited per deposit, one Published per block
// with the block's lists.
const DEPOSITED_EVENT =
  '0x6d416aa11f7b944874fb73a05959b85779562f9bec1bcfe93dfa8ad5ad743c37'
const PUBLISHED_EVENT =
  '0x48e8ae899223da1e5ce9475cb52ee864ebe68cc2f92e86ed0c97fe7af17be6e4'
const ETH = '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE'

const CHAIN = discovery.getContract('TacitBlocksV2')
const TAC_ADDRESS = discovery.getContractValue<ChainSpecificAddress>(
  'TacitBlocksV2',
  'TAC',
)
const SEATS = discovery.getContract('TacitSeatsV2')
const HASHER = discovery.getContract('TacitV2Hasher')
const ZIREN_LEG = discovery.getContract('ZirenBlockVerifier')
const ZIREN_VERIFIER = discovery.getContract('ZirenShrinkVerifier')
const SP1_LEG = discovery.getContract('SP1BlockVerifier')
const SP1_VERIFIER = discovery.getContract('SP1VerifierPraxis')
const OPS = discovery.getContract('Multisig')
assert(
  CHAIN.sinceTimestamp !== undefined,
  'The chain must have a sinceTimestamp',
)
const SINCE_TIMESTAMP = UnixTime(CHAIN.sinceTimestamp)

// The exit window, the governance text and the risk summary rest on the
// values below.
assert(
  discovery.getContractValue<string>('TacitBlocksV2', 'GOVERNANCE') ===
    OPS.address,
  'The ops multisig must be the governance of the chain',
)
const OPS_DELAY = discovery.getContractValue<number>('Multisig', 'delay')
assert(
  OPS_DELAY === 3600 &&
    discovery.getContractValue<number>('Multisig', '$threshold') === 2 &&
    discovery.getContractValue<string[]>('Multisig', '$members').length === 5 &&
    discovery.getContractValue<boolean>(
      'TimelockExecutor',
      'opsForwardEnabled',
    ),
  'The ops multisig must run a call 1 hour after 2 of 5 owners sign, or at once with all 5',
)
const VERIFIERS = discovery.getContractValue<string[]>(
  'TacitBlocksV2',
  'verifierAt',
)
assert(
  discovery.getContractValue<number>('TacitBlocksV2', 'VERIFIER_COUNT') === 2 &&
    VERIFIERS[0] === ZIREN_LEG.address &&
    VERIFIERS[1] === SP1_LEG.address &&
    discovery.getContractValue<number>('TacitBlocksV2', 'disabled') === 0 &&
    discovery.getContractValue<number>('TacitBlocksV2', 'dropping') === 0,
  'Every block must need the Ziren and the SP1 proof, with no drop scheduled',
)
assert(
  discovery.getContractValue<string>('ZirenBlockVerifier', 'SHRINK') ===
    ZIREN_VERIFIER.address &&
    discovery.getContractValue<string>('SP1BlockVerifier', 'SP1') ===
      SP1_VERIFIER.address,
  'The two legs must check with the discovered verifiers',
)
assert(
  discovery.getContractValue<string>('TacitBlocksV2', 'successor') ===
    'eth:0x0000000000000000000000000000000000000000' &&
    discovery.getContractValue<string>('TacitBlocksV2', 'tacToken') ===
      TAC_ADDRESS &&
    !discovery.getContractValue<boolean>('TacitBlocksV2', 'frozen'),
  'The chain must be neither retired nor frozen, and TAC not switched',
)
assert(
  discovery.getContractValue<number>('TacitBlocksV2', 'WINDOW') === 1200 &&
    discovery.getContractValue<number>('TacitBlocksV2', 'FORCE_DELAY') ===
      3600 &&
    discovery.getContractValue<number>('TacitSeatsV2', 'HOUSE_SEATS') === 10 &&
    discovery.getContractValue<number>('TacitSeatsV2', 'EXIT_DELAY') ===
      7 * UnixTime.DAY &&
    discovery.getContractValue<string>('TacitSeatsV2', 'SEAT') ===
      '1000000000000000000000',
  'The texts state a 20 minute leader window, a 1 hour forced delay, 10 house seats and 1,000 TAC per seat',
)
assert(
  discovery.getContractValue<string>('TacitBlocksV2', 'HASHER') ===
    HASHER.address &&
    discovery.getContractValue<string>('TacitBlocksV2', 'TURNS') ===
      SEATS.address,
  'The chain must use the discovered hasher and seats',
)

const WINDOW = discovery.getContractValue<number>('TacitBlocksV2', 'WINDOW')
const FORCE_DELAY = discovery.getContractValue<number>(
  'TacitBlocksV2',
  'FORCE_DELAY',
)
const SKIP_AFTER = discovery.getContractValue<number>(
  'TacitBlocksV2',
  'SKIP_AFTER',
)
const RECLAIM_AFTER = discovery.getContractValue<number>(
  'TacitBlocksV2',
  'RECLAIM_AFTER',
)
const SEAT_STAKE =
  BigInt(discovery.getContractValue<string>('TacitSeatsV2', 'SEAT')) /
  10n ** 18n
const HOUSE_STANDING_SEATS = discovery.getContractValue<number>(
  'TacitSeatsV2',
  'HOUSE_SEATS',
)
const HOUSE_SEATS =
  HOUSE_STANDING_SEATS +
  discovery.getContractValue<number>('TacitSeatsV2', 'houseStakedSeats')
const TOTAL_SEATS = discovery.getContractValue<number>('TacitSeatsV2', 'draw')
const EXIT_DELAY = discovery.getContractValue<number>(
  'TacitSeatsV2',
  'EXIT_DELAY',
)
const OPS_THRESHOLD = discovery.getContractValue<number>(
  'Multisig',
  '$threshold',
)
const OPS_OWNERS = discovery.getContractValue<string[]>(
  'Multisig',
  '$members',
).length

// Four 64-bit caps in units of 1e-8, from the high bits down: ETH, TAC, DAI,
// wstETH.
const CAPS = BigInt(discovery.getContractValue<string>('TacitBlocksV2', 'caps'))
const formatCap = (shift: bigint) =>
  (Number((CAPS >> shift) & 0xffffffffffffffffn) / 1e8).toLocaleString('en-US')
const caps = `${formatCap(192n)} ETH, ${formatCap(128n)} TAC, ${formatCap(64n)} DAI and ${formatCap(0n)} wstETH`

const duration = (seconds: number) => formatSeconds(seconds, { fullUnit: true })
const leaderWindow = duration(WINDOW)
const forceDelay = duration(FORCE_DELAY)
const skipAfter = duration(SKIP_AFTER)
const reclaimAfter = duration(RECLAIM_AFTER)
const seatExitDelay = duration(EXIT_DELAY)
const seatStake = SEAT_STAKE.toLocaleString('en-US')
const opsApproval = `${duration(OPS_DELAY)} after ${OPS_THRESHOLD} of its ${OPS_OWNERS} owners sign, or at once if all ${OPS_OWNERS} sign`

const etherscan = (address: ChainSpecificAddress) =>
  `https://etherscan.io/address/${ChainSpecificAddress.address(address)}#code`

const CHAIN_ADDRESS = ChainSpecificAddress.address(CHAIN.address)
const ZIREN_VERIFIER_ADDRESS = ChainSpecificAddress.address(
  ZIREN_VERIFIER.address,
)

export const tacitStarfish: ScalingProject = {
  type: 'layer2',
  id: ProjectId('tacit-starfish'),
  capability: 'appchain',
  addedAt: UnixTime.fromDate(new Date('2026-12-17')),
  ossificationHistory: discovery.getOssificationHistory(SINCE_TIMESTAMP),
  badges: [
    BADGES.VM.AppChain,
    BADGES.DA.EthereumCalldata,
    BADGES.Other.Privacy,
  ],
  display: {
    name: 'Tacit Starfish',
    slug: 'tacit-starfish',
    headerWarning: `Starfish is a capped beta. It went live on 16 December 2026, six days after a first deployment that it replaced, and no security firm has audited it. ${BN254_ADVISORY} One of the two proofs of every block uses BN254. The other one, made with Ziren, uses only hashes.`,
    description:
      'A shielded ledger for ETH, TAC, DAI and wstETH that batches private spends into blocks, each proven on Ethereum by two proof systems.',
    purposes: ['Payments', 'Privacy'],
    links: {
      websites: ['https://tacit.finance/starfish/'],
      documentation: ['https://tacit.finance/starfish/docs/'],
      repositories: [TACIT_REPOSITORY],
    },
    liveness: {
      explanation:
        'Tacit Starfish is a ZK rollup that posts state diffs to Ethereum. A block is final once Ethereum accepts the transaction that posts it. The same transaction checks both validity proofs. The larger one is sent and checked in earlier transactions.',
    },
  },
  proofSystem: {
    type: 'Validity',
    zkCatalogIds: [ProjectId('starfishprover')],
  },
  dataAvailability: {
    layer: DA_LAYERS.ETH_CALLDATA,
    bridge: DA_BRIDGES.ENSHRINED,
    mode: DA_MODES.STATE_DIFFS,
  },
  config: {
    associatedTokens: ['TAC'],
    escrows: [
      discovery.getEscrowDetails({
        address: CHAIN.address,
        sinceTimestamp: SINCE_TIMESTAMP,
        tokens: ['ETH', 'TAC', 'DAI', 'wstETH'],
      }),
    ],
    trackedTxs: [
      {
        uses: [
          { type: 'liveness', subtype: 'stateUpdates' },
          { type: 'l2costs', subtype: 'stateUpdates' },
        ],
        query: {
          formula: 'functionCall',
          address: CHAIN_ADDRESS,
          selector: '0x37755a56',
          functionSignature:
            'function land(bytes publicValues, bytes[] proofs, tuple(bytes leaves, bytes memos, bytes32[] nullifiers, bytes32[] anchors, bytes deposits, bytes exits, address[] refunds, bytes migrations, bytes migrationTotals) lists)',
          sinceTimestamp: SINCE_TIMESTAMP,
        },
      },
      {
        uses: [{ type: 'l2costs', subtype: 'proofSubmissions' }],
        query: {
          formula: 'functionCall',
          address: ZIREN_VERIFIER_ADDRESS,
          selector: '0x75f9411b',
          functionSignature:
            'function begin(bytes wire, bytes32 outputDigest, bytes chunk) returns (bytes recorded)',
          sinceTimestamp: SINCE_TIMESTAMP,
        },
      },
      {
        uses: [{ type: 'l2costs', subtype: 'proofSubmissions' }],
        query: {
          formula: 'functionCall',
          address: ZIREN_VERIFIER_ADDRESS,
          selector: '0xe8281a1a',
          functionSignature:
            'function step(uint256 index, bytes state, bytes chunk) returns (bytes next)',
          sinceTimestamp: SINCE_TIMESTAMP,
        },
      },
    ],
    liveness: {
      duplicateData: {
        from: 'stateUpdates',
        to: 'batchSubmissions',
      },
    },
  },
  riskView: {
    stateValidation: {
      ...RISK_VIEW.STATE_ZKP_ST,
      value: 'Validity proofs (ST, SN)',
      description:
        'Every block needs two validity proofs. Ziren makes a STARK, which uses only hashes and needs no trusted setup. SP1 makes a STARK wrapped in a SNARK, which needs a trusted setup and uses BN254, a curve that the Ethereum Foundation advises treating as insecure. Both prove the same block program, so an error in that program would pass both.',
      executionDelay: 0,
    },
    dataAvailability: {
      ...RISK_VIEW.DATA_ON_CHAIN_STATE_DIFFS,
      description:
        'All data needed to rebuild the state is posted to Ethereum with every block: new notes, their encrypted memos, nullifiers, deposits and exits.',
    },
    exitWindow: {
      ...RISK_VIEW.EXIT_WINDOW(0, 0),
      description: `ETH, DAI and wstETH need no exit window, because nobody can upgrade the contracts. TAC has none: a multisig can replace it inside the chain with a new token, ${opsApproval}.`,
    },
    sequencerFailure: {
      ...RISK_VIEW.SEQUENCER_FORCE_VIA_L1(FORCE_DELAY),
      description: `A user can post a spend on Ethereum if the leader leaves it out. It is then public. Blocks must take it once it has waited ${forceDelay}. After ${skipAfter} without any block, the next block may skip it, and the user can post it again.`,
    },
    proposerFailure: {
      ...RISK_VIEW.PROPOSER_SELF_PROPOSE_WHITELIST_DROPPED(WINDOW),
      description: `Anyone may submit a block once the leader has not submitted one for ${leaderWindow}. A block needs a Ziren and an SP1 proof, and the code of both provers is published. If blocks stop anyway, a user posts a spend on Ethereum. Once it has been overdue for 30 days, anyone can freeze the chain, and users withdraw with Merkle proofs.`,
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
        usersCanExitWithoutCooperation: true,
        // The multisig can replace TAC without a 7 day window. The other
        // assets have no upgrade path.
        usersHave7DaysToExit: false,
        securityCouncilProperlySetUp: null,
        // The Tacit Praxis ceremony behind the SP1 verifier is red.
        noRedTrustedSetups: false,
        // Both block programs rebuild to the keys in the onchain verifiers, and
        // the Ziren verifier rebuilds from public source and a published proof.
        proverSourcePublished: true,
        verifierContractsReproducible: true,
        programHashesReproducible: true,
      },
      stage2: {
        proofSystemOverriddenOnlyInCaseOfABug: null,
        fraudProofSystemIsPermissionless: null,
        delayWith30DExitWindow: false,
      },
    },
    {
      rollupNodeLink: `${TACIT_REPOSITORY}/tree/main/contracts/starfish/node`,
    },
  ),
  technology: {
    dataAvailability: {
      name: 'All data is posted to Ethereum',
      description:
        'Every block posts its new note commitments, encrypted memos, nullifiers, deposits and exits to Ethereum as calldata. Anyone can rebuild the note tree and the nullifier tree from Ethereum alone.',
      references: [
        {
          title: 'TacitBlocksV2.sol on Etherscan',
          url: etherscan(CHAIN.address),
        },
      ],
      risks: [],
    },
    operator: {
      name: 'Seat holders take turns, then anyone may submit',
      description: `Leaders are drawn at random from seats. The leader of a turn is the only one who may submit a block in the first ${leaderWindow} after the last one. Then, or when a forced spend is overdue, anyone may submit one. Anyone can take a seat by locking ${seatStake} TAC, which comes back ${seatExitDelay} after leaving. An address of Tacit has ${HOUSE_SEATS} of the ${TOTAL_SEATS} seats, ${HOUSE_STANDING_SEATS} of them without a stake. In practice Tacit is the only operator. The code of both provers is published.`,
      references: [
        {
          title: 'TacitSeatsV2.sol on Etherscan',
          url: etherscan(SEATS.address),
        },
      ],
      risks: [],
    },
    forceTransactions: {
      name: 'Users can force spends through Ethereum',
      description: `Anyone can post a spend to a queue on Ethereum. The minimum payment follows the gas price, between 0.001 and 0.01 ETH, and goes to whoever submits the block that takes the spend. Blocks must take queued spends in order once they have waited ${forceDelay}. If no block lands for ${skipAfter}, the next block may skip overdue spends without reading them. Each further skip in a row needs twice as long without a block. The user can post a skipped spend again, but the payment is not returned. A forced spend is public, with the address that posted it.`,
      references: [
        {
          title: 'TacitBlocksV2.sol on Etherscan',
          url: etherscan(CHAIN.address),
        },
      ],
      risks: [
        {
          category: 'Users can be censored if',
          text: 'the leader leaves out their spends, and no block lands for long enough to skip the ones they force.',
        },
      ],
    },
    exitMechanisms: [
      {
        name: 'Regular and forced exits',
        description:
          'A user sends the leader a spend that names an Ethereum address, an asset and an amount. The contract pays that address when the block lands. An exit leaves 0.1% of its value in the asset pool and usually pays the leader a tip. If the leader leaves the spend out, the user can force it through Ethereum.',
        references: [
          {
            title: 'TacitBlocksV2.sol on Etherscan',
            url: etherscan(CHAIN.address),
          },
        ],
        risks: [],
      },
      {
        name: 'Exit without a prover',
        description: `Anyone can freeze the chain for good once a forced spend has been overdue for 30 days and blocks have stopped for 8 days or keep skipping spends. If blocks still land but serve the queue too slowly, the wait grows by 7.5 minutes for each spend queued ahead, up to 335 more days. A chain with no forced spend never freezes. Once it is frozen, each user reveals two keys that identify their notes, waits 1 day, and proves each note with Merkle proofs to get paid. The user must register this exit 1 hour before revealing the keys, and can do so before the freeze. The keys cannot spend the notes, but they link all past spends of that user. A deposit that no block has taken can be returned after ${reclaimAfter}, or at once after a freeze.`,
        references: [
          {
            title: 'TacitBlocksV2.sol on Etherscan',
            url: etherscan(CHAIN.address),
          },
          {
            title: 'TacitV2Hasher.sol on Etherscan',
            url: etherscan(HASHER.address),
          },
        ],
        risks: [
          {
            category: 'Funds can be frozen if',
            text: 'blocks stop. Users wait at least 30 days before they can exit without a prover, and only after one of them has forced a spend.',
          },
        ],
      },
    ],
  },
  stateValidation: {
    categories: [
      {
        title: 'Validity proofs',
        description: `Ethereum accepts a block only if two proofs are valid. Ziren makes a STARK that uses only hashes. It is too large for one transaction, so the contract checks it in steps before the block lands. SP1 makes a Groth16 proof over the BN254 curve. ${BN254_ADVISORY} If BN254 breaks, only the Ziren proof keeps invalid blocks out.\n\nBoth prove the same block program, compiled for two virtual machines, so an error in that program passes both. The multisig can drop the SP1 proof with 7 days of notice. It can drop the Ziren proof only after it has retired the chain and blocks have stopped. One proof always stays, and none can be added.`,
        references: [
          {
            title: 'ZirenBlockVerifier.sol on Etherscan',
            url: etherscan(ZIREN_LEG.address),
          },
          {
            title: 'SP1BlockVerifier.sol on Etherscan',
            url: etherscan(SP1_LEG.address),
          },
          {
            title: 'Block and spend programs on GitHub',
            url: `${TACIT_REPOSITORY}/tree/main/contracts/starfish`,
          },
        ],
        risks: [
          {
            category: 'Funds can be stolen if',
            text: 'the block program or the spend proof has an error, because both proofs rely on the same code.',
          },
          {
            category: 'Funds can be stolen if',
            text: 'both proof systems are broken, or one is broken after the other was dropped. The SP1 proof relies on BN254, a curve to treat as insecure.',
          },
        ],
      },
      {
        title: 'Verification Keys Generation',
        description:
          'The keys in both verifiers cannot change after deployment. ETHBEAT rebuilt both block programs from public source and got the keys that the two verifiers use. ETHBEAT also regenerated the Ziren verifier contract from public source and a proof that Tacit published. The SP1 verifier uses a key from a ceremony run by Tacit, described in the ZK Catalog.',
        references: [
          {
            title: 'Program pins on GitHub',
            url: `${TACIT_REPOSITORY}/blob/main/contracts/starfish/programs/pins.json`,
          },
          {
            title: 'Reproduction guide on GitHub',
            url: `${TACIT_REPOSITORY}/blob/9f78cac5322710d0b896d764cec8005bb0f30778/docs/REPRODUCE-BETA.md`,
          },
        ],
      },
    ],
  },
  upgradesAndGovernance: {
    content: readProjectMarkdown(
      'tacit-starfish',
      'scalingUpgradesAndGovernance',
      { opsApproval, seatStake, seatExitDelay, HOUSE_STANDING_SEATS },
    ),
  },
  privacyInfo: {
    category: PRIVACY_CATEGORIES.shieldedLedger,
    referenceApp: REFERENCE_APP,
    trackedOn: ['ethereum'],
    detailedDescription: readProjectMarkdown(
      'tacit-starfish',
      'detailedDescription',
    ),
    zkCatalogId: ProjectId('starfishprover'),
    tokens: [
      getPrivacyToken(ETH, 1),
      getPrivacyToken(ChainSpecificAddress.address(TAC_ADDRESS), 2),
      getPrivacyToken('0x6B175474E89094C44Da98b954EedeAC495271d0F', 3),
      getPrivacyToken('0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0', 4),
    ],
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.none,
          description: `All 5 ops multisig owners can replace TAC inside the chain with a new token at once, or 2 of them after ${formatSeconds(OPS_DELAY, { fullUnit: true })}. ETH, DAI and wstETH leave only by a proven block or the exodus.`,
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.none,
          description:
            'tacit.finance serves the app at each visit and can change it at once, and the page keeps the wallet key for 7 days.',
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.noneOnAction,
          description:
            "Tacit's RPC gateway alone resolves the .wei name a private send pays, and the app shows only the resolved address.",
        },
      },
      walkawayTest: {
        passed: false,
        reason:
          "Blocks need both provers, which only Tacit's leader runs, and the released app cannot finish the exodus payout.",
      },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.partial,
      description:
        "Both block programs rebuild from public source to the verifiers' keys, and the generated Ziren verifier rebuilds from public source and a published proof. The served app equals the public source, and its WebAssembly core rebuilds byte for byte. The app is not a pinned build, so a user cannot check the code a later visit serves.",
    },
    attributes: [
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: tacitStarfishAdversaries,
    riskSummary: tacitStarfishRiskSummary,
    upgradesAndGovernance: {
      content: readProjectMarkdown('tacit-starfish', 'upgradesAndGovernance'),
    },
  },
  crops: {
    censorshipResistance: {
      sentiment: 'warning',
      points: [
        CROP_NOTES.immutableCore,
        `Users can force a spend through Ethereum after ${forceDelay}.`,
        'If blocks stop, users can exit with Merkle proofs and no prover.',
      ],
      missing: [
        'Does not pass the walkaway test: the app cannot finish the exit from a frozen chain, and nobody but Tacit makes blocks today.',
        `After ${skipAfter} without a block, the next block may skip forced spends.`,
        `An address of Tacit has ${HOUSE_SEATS} of the ${TOTAL_SEATS} leader seats.`,
      ],
    },
    openSource: {
      sentiment: 'good',
      license: 'MIT',
      points: [
        'The contracts, the block and spend programs, both provers, the node, the leader and the app are published.',
        'The code of every contract is verified, and the app rebuilds from its source.',
        'Both block programs rebuild from public source to the keys in the onchain verifiers, and the Ziren verifier contract rebuilds from public source and a proof that Tacit published.',
      ],
      additionalConsiderations: [
        'The Ziren verifier uses helper contracts generated in Yul, which are verified on Sourcify but not on Etherscan. One more helper holds only the addresses of the others and has no code.',
      ],
    },
    privacy: {
      sentiment: 'warning',
      points: [
        'Sender, recipient and amount are hidden inside the chain, and an exit does not show which deposit paid for it.',
        "Spends are proven on the user's device.",
      ],
      missing: [
        `Few users have deposited so far, and deposits are capped at ${caps}.`,
        'Amounts are free, so an unusual amount or a quick exit can link a deposit to an exit.',
        'A block pays its leader a tip in each asset spent, so a block with a single spend shows its asset.',
        "The provider behind the user's wallet sees the deposit address online before an exit.",
        "Tacit's servers see the payee of a private send when they resolve its name, and can tie a deposit and a withdrawal made from one network on the same day.",
        'All keys come from one wallet signature, so an attacker who breaks elliptic curves can open the notes of every user whose sign-in wallet has sent a transaction.',
        'A forced spend is public, and leaving a frozen chain links all past spends of the user.',
      ],
    },
    security: {
      sentiment: 'bad',
      points: [
        'Every block needs two validity proofs from different proof systems.',
        'The contracts cannot be upgraded.',
      ],
      missing: [
        'No audit report for Starfish is published. The project mentions outside reviews without naming the reviewers.',
        'Both proofs rely on the same block program, so one error in it passes both.',
        'The SP1 proof uses the BN254 curve, which the Ethereum Foundation advised in December 2026 to treat as insecure. If the curve breaks, only the Ziren proof is left.',
        'The SP1 proof also depends on a trusted setup where most contributors are known only by an Ethereum address.',
        `A multisig can replace TAC inside the chain with a new token, ${opsApproval}.`,
      ],
    },
  },
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [
      {
        category: 'Funds can be lost if',
        text: `the multisig replaces TAC inside the chain with a new token. It can do so once, ${opsApproval}. TAC already deposited then stays locked, and TAC holders are paid in the new token.`,
      },
    ],
    programHashes: [
      PROGRAM_HASHES(
        discovery.getContractValue<string>('SP1BlockVerifier', 'PROGRAM_VKEY'),
      ),
      // Pinned in Tacit's repository. Onchain it is only split into constants in
      // the code of the first helper contract of ZirenShrinkVerifier.
      PROGRAM_HASHES(
        '0x00f874bec98d06bcadc18db0b98f7f82fc618cab7302705a6b830fe8fc903b28',
      ),
    ],
    zkVerifiers: [ZIREN_VERIFIER.address, SP1_VERIFIER.address],
  },
  permissions: discovery.getDiscoveredPermissions(),
  milestones: [
    {
      // Commit 8db7ccc13 (2026-12-16 23:26 UTC) put the wallet page on main,
      // tacit.finance served it on 2026-12-17.
      title: 'Starfish wallet released',
      url: `${TACIT_REPOSITORY}/commit/8db7ccc13`,
      date: '2026-12-17T00:00:00Z',
      description:
        'tacit.finance serves a browser wallet for the beta chain, open to everyone.',
      type: 'general',
    },
    {
      // TacitBlocksV2 0x…0252a282 deployed in block 26645808. Commit
      // 58afa1ea8 holds the source as deployed.
      title: 'Starfish beta chain deployed',
      url: `${TACIT_REPOSITORY}/commit/58afa1ea8`,
      date: '2026-12-16T00:00:00Z',
      description:
        'A second chain contract with changed exit rules replaces the first deployment.',
      type: 'general',
    },
    {
      // TacitBlocksV2 0x…5e22d83 deployed in block 26599069, first block
      // landed in 26601064 at 16:41 UTC.
      title: 'First Starfish chain (alpha) on Ethereum',
      url: 'https://etherscan.io/tx/0xd22bcd04d4e1e05f2fa1543203d34bdb15a863f14fb6b27e047dc5c6a35dd04d',
      date: '2026-12-10T00:00:00Z',
      description:
        'The first deployment lands blocks with both proofs, used only by its operator.',
      type: 'general',
    },
  ],
  discoveryInfo: getDiscoveryInfo([discovery]),
}

// One bucket per asset: a withdrawal names its asset, so it hides only among
// that asset's depositors.
function getPrivacyToken(address: string, asset: number): ProjectPrivacyToken {
  const token = getTokenByAddress(address)
  const minimumAmounts = PRIVACY_ANONYMITY_SET_MINIMUM_AMOUNTS[token.symbol]
  assert(minimumAmounts, 'Missing anonymity set thresholds', {
    symbol: token.symbol,
  })
  return {
    token: {
      address: EthereumAddress(address),
      iconUrl: token.iconUrl,
      symbol: token.symbol,
      decimals: token.decimals,
      priceId: token.coingeckoId,
      sinceTimestamp: SINCE_TIMESTAMP,
    },
    buckets: [
      {
        id: `tacit-starfish-${token.symbol}`,
        type: 'pool',
        label: token.symbol,
        address: CHAIN.address,
        sinceTimestamp: SINCE_TIMESTAMP,
        anonymitySet: { minimumAmounts },
        deposit: {
          event: DEPOSITED_EVENT,
          extractor: 'starfishDeposit',
          params: { asset },
        },
        withdrawal: {
          event: PUBLISHED_EVENT,
          extractor: 'starfishWithdrawal',
          params: { asset },
        },
      },
    ],
  }
}
