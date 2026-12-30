import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  formatSeconds,
  ProjectId,
  UnixTime,
} from '@l2beat/shared-pure'
import { DA_BRIDGES, DA_LAYERS, DA_MODES, RISK_VIEW } from '../../common'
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
  REFERENCE_PAGE,
  TACIT_REPOSITORY,
  tacitStarfishAdversaries,
} from './adversaries'
import { tacitStarfishCompliance } from './compliance'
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
const OPS_NAME = 'Tacit Operations Multisig'
const OPS = discovery.getContract(OPS_NAME)
const HOUSE_NAME = 'Tacit EOA'
assert(
  discovery.getContractValue<string>('TacitSeatsV2', 'house') ===
    discovery.getEOA(HOUSE_NAME).address,
  'The house of the seats must be the Tacit EOA',
)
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
const OPS_DELAY = discovery.getContractValue<number>(OPS_NAME, 'delay')
assert(
  OPS_DELAY === 3600 &&
    discovery.getContractValue<number>(OPS_NAME, '$threshold') === 2 &&
    discovery.getContractValue<string[]>(OPS_NAME, '$members').length === 5 &&
    discovery.getContractValue<boolean>(
      'TimelockExecutor',
      'opsForwardEnabled',
    ),
  'The ops multisig must run a call 1 hour after 2 of 5 owners sign, or immediately with all 5',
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
    discovery.getContractValue<number>('TacitSeatsV2', 'houseGoneFrom') === 0 &&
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

// The ratings assume this page. A new name target needs a new review.
assert(
  discovery.getContractValue<string>('TacitV2Page8244', 'tacitWeiTarget') ===
    REFERENCE_PAGE,
  'tacit.wei must resolve to the reviewed page',
)
// The governance text and the app channel of the exit window rest on these.
for (const [contract, field] of [
  ['TacitV2Page8244', 'steward'],
  ['TacitV2Page8244', 'tacitWeiOwner'],
  ['TacitPayRegistry', 'owner'],
] as const) {
  assert(
    discovery.getContractValue<string>(contract, field) === OPS.address,
    'The multisig must hold every app role',
    { contract, field },
  )
}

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
const OPS_THRESHOLD = discovery.getContractValue<number>(OPS_NAME, '$threshold')
const OPS_OWNERS = discovery.getContractValue<string[]>(
  OPS_NAME,
  '$members',
).length

const duration = (seconds: number) => formatSeconds(seconds, { fullUnit: true })
const leaderWindow = duration(WINDOW)
const forceDelay = duration(FORCE_DELAY)
const forceOpenDelay = duration(FORCE_DELAY + WINDOW)
const skipAfter = duration(SKIP_AFTER)
const reclaimAfter = duration(RECLAIM_AFTER)
const seatExitDelay = duration(EXIT_DELAY)
const seatStake = SEAT_STAKE.toLocaleString('en-US')
const opsApproval = `${duration(OPS_DELAY)} after ${OPS_THRESHOLD} of its ${OPS_OWNERS} owners sign, or immediately if all ${OPS_OWNERS} sign`
const UPGRADES_AND_GOVERNANCE = readProjectMarkdown(
  'tacit-starfish',
  'upgradesAndGovernance',
  { opsApproval, HOUSE_STANDING_SEATS },
)

// The commit whose block programs rebuild to the keys in the onchain verifiers.
const TACIT_TREE = `${TACIT_REPOSITORY}/tree/5eba2ab2f3754b82d1200a87baf2e55701ed9f78`
const TACIT_BLOB = `${TACIT_REPOSITORY}/blob/5eba2ab2f3754b82d1200a87baf2e55701ed9f78`
// The least forced-spend payment. The most, 0.01 ETH, is an internal constant.
const forceFee =
  discovery.getContractValue<number>('TacitBlocksV2', 'FORCE_FEE') / 1e18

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
    headerWarning: `The privacy ratings rest on the design and ignore the small number of users, since the chain launched on 2026-12-16. Amount and timing can reveal a withdrawal's deposit among fewer than 1,000 ETH depositors, and fewer than 50 in DAI or wstETH. The risk assessment and Stage 2 rating exclude the TAC pool. The ${OPS_NAME} can replace TAC inside the chain with a new token ${opsApproval}. TAC already deposited then stays locked. It cannot move ETH, DAI or wstETH.`,
    description:
      'A shielded ledger for ETH, TAC, DAI and wstETH that batches private spends into blocks, each verified on Ethereum with two proofs.',
    purposes: ['Payments', 'Privacy'],
    links: {
      websites: ['https://tacit.finance/starfish/', 'https://tacit.wei.limo'],
      documentation: ['https://tacit.finance/starfish/docs/'],
      repositories: [TACIT_REPOSITORY],
    },
    liveness: {
      explanation:
        'Tacit Starfish is a ZK rollup that posts state diffs to Ethereum. A block is final when Ethereum accepts the transaction that posts it. That transaction checks the SP1 proof. The Ziren proof is larger, so it is checked in earlier transactions.',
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
        'Every block needs two validity proofs. Ziren makes a STARK, which uses only hashes and needs no trusted setup. SP1 makes a STARK wrapped in a SNARK, which needs a trusted setup and uses BN254, a curve that the Ethereum Foundation advises treating as insecure.',
      executionDelay: 0,
    },
    dataAvailability: {
      ...RISK_VIEW.DATA_ON_CHAIN_STATE_DIFFS,
      description:
        'All data needed to rebuild the state is posted to Ethereum with every block: new notes, their encrypted memos, nullifiers, deposits and exits.',
    },
    exitWindow: {
      ...RISK_VIEW.EXIT_WINDOW_NON_UPGRADABLE,
      description: `Nobody can upgrade the contracts, so no upgrade can stop users from exiting ETH, DAI and wstETH. If blocks stop, an exit without a prover takes at least 30 days. TAC is excluded from this assessment: the ${OPS_NAME} can replace it inside the chain with a new token ${opsApproval}.`,
    },
    sequencerFailure: {
      ...RISK_VIEW.SEQUENCER_FORCE_VIA_L1(FORCE_DELAY),
      description: `If the leader leaves a spend out, a user can force it through Ethereum. Blocks must take it in queue order after ${forceDelay}, and after ${forceOpenDelay} anyone with both provers can submit a block that does. If no block lands for ${skipAfter}, the next one may skip it and the user must post it again. A freeze, which opens exits without a prover, takes 30 days, about 81 after repeated skips, or up to 365 behind a flooded queue.`,
    },
    proposerFailure: {
      ...RISK_VIEW.PROPOSER_SELF_PROPOSE_WHITELIST_DROPPED(WINDOW),
      description: `Anyone may submit a block if ${leaderWindow} have passed since the last one. A block needs a Ziren and an SP1 proof, and the code of both provers is published. If blocks stop, users can force a spend through Ethereum. After it has been overdue for 30 days, anyone can freeze the chain, and users withdraw with Merkle proofs.`,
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
        principle: true,
        usersCanExitWithoutCooperation: true,
        // ETH, DAI and wstETH have no upgrade path. TAC is excluded from the
        // risk assessment (noted in headerWarning).
        usersHave7DaysToExit: null,
        securityCouncilProperlySetUp: null,
        // The Tacit Praxis ceremony behind the SP1 verifier is yellow, and
        // Ziren requires no trusted setup.
        noRedTrustedSetups: true,
        // Both block programs rebuild to the keys in the onchain verifiers, and
        // the Ziren verifier rebuilds from public source and a published proof.
        // The SP1 verifier rebuilds from the last file of its ceremony.
        proverSourcePublished: true,
        verifierContractsReproducible: true,
        programHashesReproducible: true,
      },
      stage2: {
        proofSystemOverriddenOnlyInCaseOfABug: null,
        fraudProofSystemIsPermissionless: null,
        delayWith30DExitWindow: {
          satisfied: true,
          message:
            'The core contracts for ETH, DAI and wstETH cannot be upgraded. Governance can remove one of the two verifiers after a 7d delay: SP1 at any time, or Ziren only if the chain is retired and a forced spend has waited 8d with no block. At least one validity verifier always remains. TAC is excluded from this assessment.',
          mode: 'replace',
        },
      },
    },
    {
      rollupNodeLink: `${TACIT_TREE}/contracts/starfish/node`,
      additionalConsiderations: {
        short:
          'Tacit Starfish is a shielded ledger supporting private transfers and exits for ETH, DAI, wstETH and TAC. Arbitrary smart contracts are not supported.',
        long: 'Tacit Starfish is a shielded ledger supporting private transfers and exits for ETH, DAI, wstETH and TAC. Arbitrary smart contracts are not supported.',
      },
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
      description: `Leaders are drawn at random from seats. The leader of a turn is the only one who may submit a block in the first ${leaderWindow} after the last one. Then, or once a forced spend has waited ${forceOpenDelay}, anyone may submit one. Anyone can take a seat by locking ${seatStake} TAC, which comes back ${seatExitDelay} after leaving. The ${HOUSE_NAME} has ${HOUSE_SEATS} of the ${TOTAL_SEATS} seats, ${HOUSE_STANDING_SEATS} of them without a stake. Tacit has submitted most blocks so far.`,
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
      description: `Anyone can post a spend to a queue on Ethereum. The minimum payment follows the gas price, between ${forceFee} and 0.01 ETH, and goes to whoever submits the block that takes the spend. Blocks must take queued spends in order after they have waited ${forceDelay}, and after ${forceOpenDelay} anyone running both provers can submit a block including them. If no block lands for ${skipAfter}, the next block may skip overdue spends without reading them. Each further skip in a row needs twice the stall, 14 and then 28 days. A fourth would need 56 days, so the 30-day freeze opens first. The user can post a skipped spend again, but the payment is not returned.`,
      references: [
        {
          title: 'TacitBlocksV2.sol on Etherscan',
          url: etherscan(CHAIN.address),
        },
      ],
      risks: [
        {
          category: 'Users can be censored if',
          text: `the leaders leave out their spends and no one else submits blocks. Forced spends can then be skipped after ${skipAfter} without a block, then after 14 and 28, until the 30-day freeze opens.`,
        },
      ],
    },
    exitMechanisms: [
      {
        name: 'Regular and forced exits',
        description:
          'A user sends the leader a spend that names an Ethereum address, an asset and an amount. The contract pays that address when the block lands. An exit leaves 0.1% of its value to the other holders of the asset and usually pays the leader a tip. If the leader leaves the spend out, the user can force it through Ethereum.',
        references: [
          {
            title: 'TacitBlocksV2.sol on Etherscan',
            url: etherscan(CHAIN.address),
          },
        ],
        risks: [],
      },
      {
        name: 'Exit without a prover and threat-model scenarios',
        description: `Anyone can permanently freeze the chain when a forced spend goes unserved past its deadline. After a freeze, each user registers an exit, which can also be done beforehand, and waits 1 hour. They then reveal two keys, wait 1 day and prove each unspent note with hashes alone. The keys cannot spend the notes, but they link all of that user's past spends on Ethereum. Deposits that no block has included can be reclaimed after ${reclaimAfter}, or immediately after a freeze.\n\nHow long an exit takes depends on who fails:\n\n- **The user can run both provers:** they can submit a block once ${leaderWindow} pass without one, or ${forceOpenDelay} after their forced spend, plus proving time. No freeze is needed. A block takes a server with powerful hardware and about 19 million gas.\n- **One operator is honest:** the forced spend lands about ${forceDelay} after posting, plus the queue ahead of it. The user pays gas for about 120 KiB of calldata.\n- **All operators are offline:** the freeze opens after 30 days and ${forceDelay}.\n- **All operators censor:** the freeze opens after about 80 days. Operators can skip a forced spend three times, and the user must post it again within 30 days of each skip.\n- **The queue is flooded:** the freeze opens after up to 365 days, or about 438 if the operators collude. A maximum flood takes 64.3 to 643.2 ETH in payments, which go to whoever submits the blocks.\n- **A proof system breaks and the multisig does not remove it:** the freeze opens after 30 days and ${forceDelay}.`,
        references: [
          {
            title: 'TacitBlocksV2.sol on Etherscan',
            url: etherscan(CHAIN.address),
          },
          {
            title: 'TacitV2Hasher.sol on Etherscan',
            url: etherscan(HASHER.address),
          },
          {
            title: 'Prover setup and mainnet landing gas in Tacit repository',
            url: `${TACIT_REPOSITORY}/blob/790f5b4d0d82c6d8f857af620489d047c96bc11b/contracts/starfish/e2e/README.md`,
          },
          {
            title: 'Ziren one-spend proof benchmark in Tacit repository',
            url: `${TACIT_REPOSITORY}/blob/790f5b4d0d82c6d8f857af620489d047c96bc11b/contracts/starfish/programs/ziren-beta-proof/README.md`,
          },
        ],
        risks: [
          {
            category: 'Funds can be frozen if',
            text: 'blocks stop or operators skip or flood forced spends. Users wait at least 30 days, and up to about 81 days with skips or 365 days under queue flooding, before they can exit without a prover, and only after one of them has forced a spend.',
          },
        ],
      },
    ],
  },
  stateValidation: {
    categories: [
      {
        title: 'Validity proofs',
        description: `Ethereum accepts a block only if two proofs are valid. Ziren makes a STARK that uses only hashes. It is too large for one transaction, so the Ziren verifier checks it over several earlier transactions. SP1 makes a Groth16 proof over the BN254 curve. ${BN254_ADVISORY}\n\nBoth prove the same block program, compiled for two virtual machines. One broken proof system does not let an invalid block through, but a broken block program does. The ${OPS_NAME} can remove one of the two verifiers under the conditions in Upgrades & Governance. One broken proof system then lets an invalid block through.`,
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
            url: `${TACIT_TREE}/contracts/starfish`,
          },
        ],
        risks: [
          {
            category: 'Funds can be stolen if',
            text: 'the block program or the spend program has a bug.',
          },
          {
            category: 'Funds can be stolen if',
            text: 'both proof systems are broken, or one is broken after the verifier of the other is removed. The SP1 proof relies on BN254, which the Ethereum Foundation advises treating as insecure.',
          },
        ],
      },
      {
        title: 'Verification Keys Generation',
        description:
          'The keys of the block program are fixed in the onchain verifiers and cannot change. The program rebuilds from public source to both keys. The Ziren verifier contract rebuilds from public source and a proof that Tacit published. The SP1 verifier checks the final Groth16 proof with a key from the Tacit Praxis ceremony, which rebuilds from the final ceremony file. The ZK Catalog describes the ceremony.',
        references: [
          {
            title: 'Program pins on GitHub',
            url: `${TACIT_BLOB}/contracts/starfish/programs/pins.json`,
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
    content: UPGRADES_AND_GOVERNANCE,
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
      getPrivacyToken('0x6B175474E89094C44Da98b954EedeAC495271d0F', 3),
      getPrivacyToken('0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0', 4),
    ],
    exitWindow: definePrivacyExitWindow({
      channels: {
        onchain: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description: `No one can upgrade the contracts, and the ${OPS_NAME} can neither move ETH, DAI or wstETH nor stop their exits.`,
        },
        app: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description: `The page in the pinned contract cannot change, while the ${OPS_NAME} can point the name tacit.wei at another page.`,
        },
        servers: {
          ...PRIVACY_EXIT_WINDOW.infinite,
          description:
            "A leader can change neither recipient nor amount, which the user's proof binds, and a pasted address needs no lookup.",
        },
      },
      walkawayTest: { passed: true },
    }),
    reproducibility: {
      ...PRIVACY_REPRODUCIBILITY.full,
      description:
        'Both block programs, both verifiers and the app rebuild from public source to the deployed versions.',
    },
    attributes: [
      PRIVACY_ATTRIBUTES.zk,
      PRIVACY_ATTRIBUTES.transfers,
      PRIVACY_ATTRIBUTES.anyAmount,
    ],
    adversaries: tacitStarfishAdversaries,
    riskSummary: tacitStarfishRiskSummary,
    compliance: tacitStarfishCompliance,
    upgradesAndGovernance: {
      content: UPGRADES_AND_GOVERNANCE,
    },
  },
  contracts: {
    addresses: generateDiscoveryDrivenContracts([discovery]),
    risks: [
      {
        category: 'Funds can be lost if',
        text: `the ${OPS_NAME} replaces TAC inside the chain with a new token. It can do so ${opsApproval}. TAC already deposited then stays locked, and TAC holders are paid in the new token.`,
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
      // TacitV2Page8244 0x…2E4Abb, generation 3 of the tacit.wei page, deployed
      // in block 26690865 at 04:59 UTC.
      title: 'Starfish app stored on Ethereum',
      url: 'https://etherscan.io/tx/0x6f66c60131d02912003b3e0e7e5dc1aa5fced4fac25ecf10710c56a71e13ea1e',
      date: '2026-12-23T00:00:00Z',
      description:
        'The tacit.wei page becomes contract code that no one can change.',
      type: 'general',
    },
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
      // 58afa1ea8 holds the source as deployed. Spend proofs are Plonky3 with
      // FRI. Of the block proofs, Ziren is hash-based and SP1 ends in Groth16.
      title: 'Starfish beta chain deployed',
      url: `${TACIT_REPOSITORY}/commit/58afa1ea8`,
      date: '2026-12-16T00:00:00Z',
      description:
        'Replaces the alpha. Spend proofs and one of two required block proofs are post-quantum.',
      type: 'general',
    },
    {
      // TacitBlocksV2 0x…5e22d83 deployed in block 26599069, first block
      // landed in 26601064 at 16:41 UTC.
      title: 'First Starfish chain (alpha) on Ethereum',
      url: 'https://etherscan.io/tx/0xd22bcd04d4e1e05f2fa1543203d34bdb15a863f14fb6b27e047dc5c6a35dd04d',
      date: '2026-12-10T00:00:00Z',
      description:
        'The first deployment lands blocks with both proofs, used mostly by its operator.',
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
