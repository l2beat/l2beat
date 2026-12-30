/**
 * The walkthroughs, which also seed the builder. Research's copy, following
 * EIP-8141 at the commit `EIP_8141_SPEC` pins. Prose is Markdown.
 */
import { eip8141 } from '../../article/content/sources'
import type { FrameSpec } from '../frames'

export const EXAMPLES_INTRO =
  'Each example lists its frames in run order. Shaded rows belong to the **validation prefix** (running until payment is approved), plain rows run during **execution**, and each card notes whether the public mempool relays it.'

export const BUILDER_INTRO =
  'Start from any example below, then reorder frames, change modes, or toggle flags to test EIP-8141’s validity rules against the stricter public mempool rules.'

export interface ExampleFrame extends FrameSpec {
  /** Names the target where the generic name says too little. */
  label?: string
  data: string
}

export interface FrameExample {
  id: string
  title: string
  /** The example's name as a builder preset. */
  short: string
  frames: ExampleFrame[]
  /** What the frames do, in a sentence or two. */
  explanation: string
  /** Whether the public mempool relays it. */
  mempool: string
}

const SIGNATURE_PROOF: ExampleFrame = {
  mode: 'PROOF',
  target: 'secp256k1',
  data: '66-byte claim + 65-byte signature',
}

const PQ_PROOF: ExampleFrame = {
  mode: 'PROOF',
  target: 'leanSphincs',
  data: '82-byte claim + 6,772-byte signature',
}

const SENDER_APPROVES: ExampleFrame = {
  mode: 'VERIFY',
  target: 'sender',
  scope: 'both',
  data: '',
}

const SEND_ETH: ExampleFrame = {
  mode: 'SENDER',
  target: 'contract',
  label: 'Recipient',
  value: true,
  data: '',
}

/** The first walkthrough, shown and loaded into the builder at first. */
export const EOA_TRANSFER: FrameExample = {
  id: 'eoa-transfer',
  title: 'Send ETH from a standard EOA',
  short: 'EOA transfer',
  frames: [SIGNATURE_PROOF, SENDER_APPROVES, SEND_ETH],
  explanation:
    'When an account has no contract code (or delegates to `DEFAULT_ACCOUNT` at `0x8141` with a post-quantum key stored in state), Ethereum runs built-in **default code** that checks its key’s claim and executes `APPROVE`. This lets EOAs use frame transactions immediately, and migrate to a post-quantum key in one transaction via `SET_KEY_SELECTOR` without deploying a wallet contract.',
  mempool: 'Relayed.',
}

/** The walkthroughs by group, as their picker shows them. */
export const EXAMPLE_GROUPS: { label: string; examples: FrameExample[] }[] = [
  {
    label: 'Basics',
    examples: [
      EOA_TRANSFER,
      {
        id: 'pq-transfer',
        title: 'Send ETH from a post-quantum account',
        short: 'Post-quantum transfer',
        frames: [PQ_PROOF, SENDER_APPROVES, SEND_ETH],
        explanation:
          'Frame 0 verifies the 6,772-byte leanSPHINCS signature natively. In frame 1, the account’s code checks that verified claim and executes `APPROVE`, allowing frame 2 to transfer ETH. The account is only truly post-quantum once no old secp256k1 key can act for it.',
        mempool: 'Relayed.',
      },
    ],
  },
  {
    label: 'Smart accounts',
    examples: [
      {
        id: 'deploy',
        title: 'First transaction from a new smart account',
        short: 'New account',
        frames: [
          {
            mode: 'PROOF',
            target: 'secp256k1',
            label: 'A verifier',
            data: 'The owner’s signature',
          },
          {
            mode: 'DEFAULT',
            target: 'factory',
            data: '32-byte salt + initcode',
          },
          SENDER_APPROVES,
          SEND_ETH,
        ],
        explanation:
          'Frame 1 calls the EIP-7997 deterministic factory to deploy the smart account at the sender’s counterfactual address right before frame 2 asks that newly deployed code to approve the transaction. Because anyone watching the mempool could front-run frame 1 and bump `tx.sender`’s nonce to 1, invalidating the nonce-0 transaction, the initcode must produce the same safe account regardless of caller, and wallets should resubmit without the deploy frame if front-run.',
        mempool:
          'Relayed for minimal delegating accounts: the public mempool admits one EIP-7997 deploy frame (`flags == 0`, `nonce == 0`, empty sender code) right before the sender’s `VERIFY` frame, within the 100,000-gas execution and 500,000-gas state caps. That state limit keeps large contract deployments out, so wallets should delegate to already-deployed code. EIP-8141 estimates a keyed leanSPHINCS account needs about 64,000 execution gas and 231,030 state gas for the full prefix.',
      },
      {
        id: 'batch',
        title: 'Approve and swap, all or nothing',
        short: 'Batch',
        frames: [
          SIGNATURE_PROOF,
          SENDER_APPROVES,
          {
            mode: 'SENDER',
            target: 'contract',
            label: 'Token',
            batch: true,
            data: '`approve(DEX, amount)`',
          },
          {
            mode: 'SENDER',
            target: 'contract',
            label: 'DEX',
            data: '`swap(...)`',
          },
        ],
        explanation:
          'Setting the **Atomic batch** flag on frame 2 ties it to frame 3: if the DEX swap reverts, the token approval is rolled back as well. One caveat for indexers and wallets: the receipt still marks frame 2 as succeeded (with empty logs), so a batch’s frame statuses must be read together.',
        mempool: 'Relayed.',
      },
      {
        id: 'sponsor',
        title: 'Pay gas in a token through a sponsor',
        short: 'Sponsor',
        frames: [
          SIGNATURE_PROOF,
          { mode: 'VERIFY', target: 'sender', scope: 'execution', data: '' },
          {
            mode: 'VERIFY',
            target: 'paymaster',
            label: 'Sponsor',
            scope: 'payment',
            data: 'Sponsor data',
          },
          {
            mode: 'SENDER',
            target: 'contract',
            label: 'Token',
            data: '`transfer(sponsor, fee)`',
          },
          {
            mode: 'SENDER',
            target: 'contract',
            label: 'Any contract',
            data: 'The call',
          },
          {
            mode: 'DEFAULT',
            target: 'contract',
            label: 'Sponsor',
            data: 'Refund, optional',
          },
        ],
        explanation:
          'Validation splits into two steps: the sender approves execution in frame 1, then the sponsor inspects frame 3 to verify that it pays enough tokens and approves gas payment in frame 2. Because the sender could still drain its token balance before frame 3 runs, the sponsor bears that risk.',
        mempool:
          'Not relayed: sponsored transactions where a paymaster approves payment are excluded from the public mempool. Still valid onchain through a private mempool.',
      },
    ],
  },
  {
    label: 'Advanced',
    examples: [
      {
        id: 'pay-after',
        title: 'Withdraw to a new address and pay gas from it',
        short: 'Pay after withdrawing',
        frames: [
          SIGNATURE_PROOF,
          { mode: 'VERIFY', target: 'sender', scope: 'execution', data: '' },
          {
            mode: 'SENDER',
            target: 'contract',
            label: 'Privacy pool',
            data: 'Withdrawal to the sender, with its proof',
          },
          { mode: 'VERIFY', target: 'sender', scope: 'payment', data: '' },
        ],
        explanation:
          'Payment approval does not have to happen before the first `SENDER` frame, only execution approval does. Here, a brand-new address with zero ETH withdraws funds from a privacy pool in frame 2, then uses that freshly received ETH to approve gas payment in frame 3. If frame 3 fails, the entire transaction (including the withdrawal) is invalid.',
        mempool:
          'Not relayed: frame 2 runs before anyone has paid for gas, outside the self-paying public mempool prefix. Still valid onchain through a private mempool.',
      },
      {
        id: 'app-proof',
        title: 'Call an app with a STARK proof',
        short: 'STARK proof',
        frames: [
          PQ_PROOF,
          {
            mode: 'PROOF',
            target: 'stark',
            data: 'Program, input hash, STARK',
          },
          SENDER_APPROVES,
          {
            mode: 'SENDER',
            target: 'contract',
            label: 'Application',
            data: 'The call',
          },
        ],
        explanation:
          'Proof frames are not limited to account signatures. Frame 1 verifies an application-level STARK proof for a program and input hash. During execution, the application checks that verified claim via `HASCLAIM` without touching the raw STARK bytes.',
        mempool:
          'Not relayed: the public mempool only relays protocol verifiers, not contract STARK verifiers (which also exceed the 100,000-gas cap). Still valid onchain through a private mempool.',
      },
    ],
  },
]

export const EXAMPLES = EXAMPLE_GROUPS.flatMap((group) => group.examples)

export const EXAMPLE_SOURCES = [eip8141('examples', 'examples')]
