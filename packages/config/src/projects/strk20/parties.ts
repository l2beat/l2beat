import { defineParties, futureBreak } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const SNP =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/'
const BRAMBLE =
  'https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/'
const ANONYMITY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-anonymity.md'
const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-recovery.md'
const FORCED_INCLUSION = {
  title: 'Starknet has no forced transactions',
  url: 'https://ethbeat.org/layer2s/projects/starknet#force-transactions',
  checked: '2026-12-31',
} as const

export const strk20Parties = defineParties({
  scope:
    'Deposit STRK from a Starknet address, pay an existing contact and withdraw STRK to a fresh address with Bramble.',
  start: { party: 'public', property: 'privacy' },
  public: {
    privacy: {
      sentiment: 'bad',
      text: 'Only 5 addresses could have made the same withdrawal of 3,000 STRK, worth about 220 dollars. The paymaster adds a public mark that shows which app sent the payment. Without the mark 102 addresses would fit.',
      improvement: {
        to: 'warning',
        text: 'Let AVNU give the payments of every wallet the same paymaster mark.',
      },
      sources: [
        {
          title: 'Count of depositors at Starknet block 20,339,145',
          url: ANONYMITY,
          checked: '2026-12-31',
        },
      ],
    },
  },
  app: {
    who: 'Starknet Holdings, which publishes Bramble',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. Its publisher cannot change your copy.',
      sources: [
        { section: 'reference-app', title: 'Release hash and build recipe' },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. Chrome does not update an extension that you load unpacked.',
      sources: [
        { section: 'reference-app', title: 'Release hash and build recipe' },
        {
          title: 'The unpacked copy does not update itself',
          url: BRAMBLE + 'README.md?plain=1#L185-L189',
        },
      ],
    },
  },
  servers: {
    who: "Starknet Holdings' gateway, the discovery service behind it and AVNU's paymaster",
    privacy: {
      sentiment: 'bad',
      text: "Starknet Holdings' gateway receives your viewing key, which opens your whole history. Your own discovery service and prover do not prevent that, since every deposit goes through the gateway's prover.",
      improvement: {
        to: 'warning',
        text: 'Let wallets ask the screener for its signature directly. It covers only the address and the time.',
      },
      sources: [
        {
          title:
            'Default routes go through the gateway, other endpoints can be set',
          url: BRAMBLE + 'docs/STRK20_PRIVACY.md?plain=1#L27-L77',
        },
        {
          title: 'Each proving request carries the viewing key',
          url: SNP + 'sdk/src/internal/proof-invocation-factory.ts#L132-L136',
        },
        {
          title: 'For deposits a prover needs a key from the screener',
          url: SNP + 'proof-interceptor/README.md?plain=1#L64-L75',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Only provers that the screener has registered can prove a deposit. If Starknet Holdings refuses to prove yours, Bramble cannot deposit. Without Starknet Holdings you can pay and withdraw only with your own prover, discovery service and wallet software. We ran the first two on a strong PC, but no whole payment.',
      improvement: {
        to: 'good',
        text: "Find notes and prove on the user's computer. Let wallets ask the screener for its signature directly and send payments from a separate account without the paymaster.",
      },
      sources: [
        {
          title: 'The screening service refuses provers it has not registered',
          url: SNP + 'elliptic-proxy/src/auth.ts#L32-L57',
        },
        {
          title: 'For deposits a prover needs a key from the screener',
          url: SNP + 'proof-interceptor/README.md?plain=1#L64-L75',
        },
        {
          title: 'Prover and discovery service run on a PC',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md',
          checked: '2026-12-31',
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'Your signature fixes recipient, amount and fee, but never expires. If Starknet Holdings answers that its prover is busy, Bramble signs the payment again, up to three tries in total. If it also changes the list of your notes, each try spends different notes. It can then execute all three.',
      improvement: {
        to: 'good',
        text: "Let every retry, including the app's own, spend the same notes as the first try.",
      },
      sources: [
        {
          title: 'The signed message holds the calls and no expiry',
          url: SNP + 'packages/privacy/src/snip12.cairo#L100-L140',
        },
        {
          title: 'Bramble signs again when the prover is busy',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md#a-busy-prover',
          checked: '2026-12-31',
        },
        {
          title: 'Each try spends the largest notes the service reports',
          url: SNP + 'sdk/src/internal/compiler.ts#L711-L720',
        },
      ],
    },
  },
  keyholders: {
    who: "7/12, 3/4 and 2/4 multisigs, the auditor, the screener, StarkWare's sequencers, Starknet's 9/12 council on Ethereum",
    privacy: {
      sentiment: 'bad',
      text: "The auditor key opens every user's viewing key and history. Starknet's blog says that Financial Privacy Inc holds it in an enclave and two multisigs keep backups.",
      improvement: {
        to: 'warning',
        text: 'Encrypt to no auditor, or to a new key that never leaves an enclave anyone can rebuild and opens only payments made at least 7 days after a public notice. Let users replace viewing keys and let only a security council of at least 8 named members, 75% of whom must sign, change the pool or the auditor key.',
      },
      sources: [
        {
          title: 'Each viewing key is stored encrypted to the auditor key',
          url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
        },
        {
          title: "Starknet's blog post on the auditor key",
          url: 'https://www.starknet.io/blog/compliance-layer-onchain-privacy-strk20/',
          checked: '2026-12-31',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    liveness: {
      sentiment: 'bad',
      verdict: 'lock funds',
      text: "StarkWare's sequencers can leave out your withdrawal and Starknet offers no way to force it. The screener can refuse your deposit. The 7/12 and the 2/4 multisig can each stop all withdrawals at once, for example by an unlimited fee.",
      improvement: {
        to: 'warning',
        text: "Let users force transactions, keep their proofs valid until forcing ends and let anyone post proven Starknet blocks to Ethereum. Let only a security council of at least 8 named members, 75% of whom must sign, change the pool, any of its settings, Starknet's core contract and its proof verifier.",
      },
      sources: [
        {
          title: 'No path on Ethereum releases funds without the operators',
          url: RECOVERY,
          checked: '2026-12-31',
        },
        FORCED_INCLUSION,
        {
          title: "Each deposit needs the screener's fresh signature",
          url: SNP + 'packages/privacy/src/privacy.cairo#L858-L943',
        },
        {
          title: 'The fee has no upper limit',
          url: SNP + 'packages/privacy/src/privacy.cairo#L1161-L1168',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: "StarkWare's sequencers can accept a false payment proof and take the pooled funds, since Ethereum does not check it. Two multisigs can take them by upgrading the pool, the 7/12 at once and the 2/4 after one day. A third, Starknet's 9/12 council on Ethereum, can take them at once by changing the chain.",
      improvement: {
        to: 'warning',
        text: "Let the proof of Starknet that Ethereum checks also cover the proof of each payment. Let only a security council of at least 8 named members, 75% of whom must sign, change the pool, the STRK bridge on Ethereum, Starknet's core contract and its proof verifier.",
      },
      sources: [
        {
          title:
            "Starknet's program on Ethereum checks only the header of a payment proof",
          url: 'https://github.com/starkware-libs/sequencer/blob/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/apollo_starknet_os_program/src/cairo/starkware/starknet/core/os/execution/execution_constraints.cairo#L36-L87',
          checked: '2026-12-31',
        },
        {
          title: 'The pool trusts the proof facts that the sequencer passes on',
          url: SNP + 'packages/privacy/src/privacy.cairo#L808-L843',
        },
        {
          title: 'Who can upgrade Starknet',
          url: 'https://ethbeat.org/layer2s/projects/starknet#permissions',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: "Breaking the elliptic curve of Starknet's keys (STARK curve) opens every note and links past payments.",
      improvement:
        'Stop publishing viewing keys and user addresses under elliptic curves and use post-quantum keys that do not come from a wallet signature. Reach 1,000 depositors who use them.',
      sources: [
        {
          title: 'The pool stores a public viewing key for each address',
          url: SNP + 'packages/privacy/src/privacy.cairo#L315-L357',
        },
        {
          title: 'The viewing key derives every channel key',
          url: SNP + 'packages/privacy/src/hashes.cairo#L119-L148',
        },
      ],
    }),
    safety: {
      sentiment: 'good',
      text: "Each payment carries a STARK proof, which rests on hashes and needs no trusted setup. Starknet's state also rests on the STARK curve, which no known attack breaks today.",
      sources: [
        {
          title: 'The prover makes a STARK proof for each transaction',
          url: 'https://github.com/starkware-libs/sequencer/blob/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/starknet_transaction_prover/README.md?plain=1#L3-L4',
        },
        {
          title: 'Sequencers verify the proof of each transaction',
          url: 'https://github.com/starkware-libs/sequencer/blob/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/apollo_transaction_converter/src/transaction_converter.rs#L414-L443',
        },
        {
          title: "Starknet's state tree uses a hash on the STARK curve",
          url: 'https://github.com/starkware-libs/sequencer/blob/2601eb9e4b122e9263332a0bdc236e83cd2df91d/crates/starknet_committer/src/hash_function/hash.rs#L27-L56',
        },
      ],
    },
  },
})

export const strk20Advice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `${A.ipHidingRoute('Bramble')} Check the [release zip](https://github.com/starknet-innovation/bramble/releases/tag/v0.10.13) against the hash under [Reference app](#reference-app) and extract it. On Chrome's extensions page turn on Developer mode, choose Load unpacked and pick the folder.`,
    outside: true,
  },
  {
    name: 'Create an account',
    text: 'Create a new account in Bramble and write down its recovery phrase. Under Settings, Network, Advanced endpoints, open Product analytics and untick "Share pseudonymous gateway usage", which marks all your requests to its gateway with one ID. Send STRK to the account. The first Shield deploys it and asks you to confirm "Activate private balances".',
  },
  {
    name: 'Deposit',
    text: 'Choose Shield again to move STRK into your own private balance and leave some public for fees. Do not pay a new contact straight from the public balance, since that transaction names you both.',
  },
  {
    name: 'Pay',
    text: 'In Send, pick the contact first. On the next page turn on Private beside both From and To, since both start off. A side you leave off is public, and so is the amount. Your first payment to a contact names them, although the page "Review send" calls the recipient confidential.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: 'Split your total into [round amounts](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-anonymity.md#round-amounts-of-withdrawals) such as 500 STRK. In Send, enter a fresh address and turn on Private beside From only, since Unshield pays the account you deposited from. Spend from each address with a separate wallet.',
  },
]
