import { defineParties } from '../../common/parties'

import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const SNP =
  'https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/'
const BRAMBLE =
  'https://github.com/starknet-innovation/bramble/blob/829adb3ddbf090b158e4ce653a135eac1f6cedf2/'
const ANONYMITY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-anonymity.md'
const FORCED_INCLUSION = {
  title: 'Starknet has no forced transactions',
  url: 'https://ethbeat.org/layer2s/projects/starknet#force-transactions',
  checked: '2026-12-24',
} as const

export const strk20Parties = defineParties({
  scope:
    'Deposit STRK from a Starknet address, pay an existing contact and withdraw STRK to a fresh address with Bramble.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'About 75 addresses could have made the same withdrawal of 5,000 STRK, about 260 dollars. The count for 200 USDC is the same.',
      improvement: {
        to: 'good',
        text: 'Reach 1,000 depositors of at least 200 dollars. Deposits that return to their own address do not count.',
      },
      sources: [
        {
          title: 'Count of depositors at Starknet block 19,978,780',
          url: ANONYMITY,
          checked: '2026-12-24',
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
    who: "Starknet Holdings' gateway, StarkWare's discovery service and AVNU's paymaster",
    privacy: {
      sentiment: 'bad',
      text: "Starknet Holdings' gateway receives your viewing key, which opens your whole history. Payments and withdrawals can avoid that with your own discovery service and prover. Deposits cannot.",
      improvement: {
        to: 'warning',
        text: 'Let the screener sign deposits that users prove themselves.',
      },
      sources: [
        {
          title: 'Default routes go through the gateway',
          url: BRAMBLE + 'packages/features/privacy/src/config.ts#L106-L123',
        },
        {
          title: 'Each proving request carries the viewing key',
          url: SNP + 'sdk/src/internal/proof-invocation-factory.ts#L132-L136',
        },
        {
          title: 'Settings for your own discovery service and prover',
          url:
            BRAMBLE +
            'packages/presentation/wallet-ui/src/sidepanel/journeys/privacy/privacy-settings-view.ts#L19-L37',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Only provers that the screener has registered can prove a deposit. If Starknet Holdings refuses to prove yours, you cannot deposit. For payments and withdrawals you can run your own prover on a strong PC.',
      improvement: {
        to: 'good',
        text: 'Prove every transaction in the app. Let the screener sign deposits that users prove themselves.',
      },
      sources: [
        {
          title: 'The screening service refuses provers it has not registered',
          url: SNP + 'elliptic-proxy/src/auth.ts#L32-L57',
        },
        {
          title: 'A proof on a PC with 24 GB of memory',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/strk20/verificationSteps-prover.md',
          checked: '2026-12-25',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Your signature fixes recipient, amount and fee, but never expires. Starknet Holdings can report a payment as failed, hide the note it spends and still execute it. If you try again, you pay twice.',
      improvement: {
        to: 'good',
        text: 'Give each signed payment a short expiry. Let a second try cancel the first.',
      },
      sources: [
        {
          title: 'The signed message holds the calls and no expiry',
          url: SNP + 'packages/privacy/src/snip12.cairo#L131-L140',
        },
        {
          title: 'A second try spends the largest notes the service reports',
          url: SNP + 'sdk/src/internal/compiler.ts#L711-L720',
        },
      ],
    },
  },
  keyholders: {
    who: "7/12, 3/4 and 2/4 multisigs, the auditor, the screener, StarkWare's sequencers",
    privacy: {
      sentiment: 'bad',
      text: "The auditor key opens every user's viewing key and history. StarkWare says that Financial Privacy Inc holds it and two multisigs keep backups. The 7/12 multisig can also replace the key at once.",
      improvement: {
        to: 'warning',
        text: 'Stop encrypting viewing keys and user addresses to the auditor and let users replace their viewing key. Delay every multisig change by 7 days.',
      },
      sources: [
        {
          title: 'Each viewing key is stored encrypted to the auditor key',
          url: SNP + 'packages/privacy/src/objects.cairo#L43-L53',
        },
        {
          title: "StarkWare's description of the auditor",
          url: 'https://www.starknet.io/blog/compliance-layer-onchain-privacy-strk20/',
          checked: '2026-12-24',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: "StarkWare's sequencers can leave out your withdrawal and Starknet offers no way to force it. The screener can refuse your deposit. The 7/12 multisig can halt the pool with an upgrade at once, the 2/4 multisig after one day.",
      improvement: {
        to: 'warning',
        text: 'Let users force transactions on Starknet. Delay every multisig change by 7 days.',
      },
      sources: [
        FORCED_INCLUSION,
        {
          title: "Each deposit needs the screener's fresh signature",
          url: SNP + 'packages/privacy/src/privacy.cairo#L858-L943',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'The 7/12 multisig can upgrade the pool at once and take the pooled funds. Its threshold is below the 75% that Stage 1 asks of a security council. A 2/4 multisig can do the same after one day.',

      improvement: {
        to: 'warning',
        text: 'Delay every multisig change by 7 days. Let users force transactions on Starknet.',
      },
      sources: [{ section: 'upgrades-and-governance' }],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'Breaking elliptic curves opens every note and links past payments.',

      improvement: {
        to: 'warning',
        text: 'Stop publishing viewing keys under elliptic curves and use post-quantum keys that do not come from a wallet signature. Reach 50 depositors who use them.',
      },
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
    },
    safety: {
      sentiment: 'good',
      text: 'Starknet checks each payment with a STARK proof, which rests on hashes. It needs no trusted setup and no elliptic curve.',
      sources: [
        {
          title: 'The prover makes a STARK proof for each transaction',
          url: 'https://github.com/starkware-libs/sequencer/blob/f2d0c93a057675f6c9eab7292c2fcb13a6dea24d/crates/starknet_transaction_prover/README.md?plain=1#L3-L4',
        },
      ],
    },
  },
})

export const strk20Advice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Check the [release zip](https://github.com/starknet-innovation/bramble/releases/tag/v0.10.13) against the hash under [Reference app](#reference-app) and extract it. On Chrome's extensions page turn on Developer mode, choose Load unpacked and pick the folder. ${A.ipHidingRoute('Bramble')}`,
    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Deposit STRK in its own transaction. Pay a new contact only afterwards.',
  },
  {
    name: 'Pay',
    text: 'Pay from your shielded balance. The first payment to a new contact names the recipient, later ones hide it. DeFi actions are public.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Split your total into common amounts such as 5,000 STRK. ${A.freshAddress}`,
  },
]
