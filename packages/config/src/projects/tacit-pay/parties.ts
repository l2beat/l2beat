import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { defineParties, setupPower } from '../../common/parties'
import {
  ADVICE_SNIPPETS as A,
  adviceLink,
  toolLink,
} from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const REFERENCE_PAGE = 'eth:0x0000000d42137547140b0812E1178F025e08bc49'
export const REFERENCE_APP = {
  name: 'anon.wei',
  url: `https://etherscan.io/address/${REFERENCE_PAGE.replace('eth:', '')}#readContract#F15`,
  since: '2026-11-09',
  delivery: {
    type: 'pinned',
    pin: { type: 'contract', address: ChainSpecificAddress(REFERENCE_PAGE) },
    rebuild:
      'https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/deploy/repin.sh',
  },
  source: {
    repository: 'https://github.com/ERC8244/dapps',
    commit: 'bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986',
  },
  checkedApps: [
    {
      name: 'tacit.finance',
      icon: 'tacit-finance',
      finding:
        "Sends ten of the user's deposit addresses per request to Tacit's relay at every sign-in, with no setting for the user's own node.",
      fix: 'Read each deposit address in its own request and offer an own-node setting, as anon.wei does.',
      source: 'https://tacit.finance/pay/eth/',
      checked: '2026-12-16',
    },
  ],
} satisfies ProjectPrivacyReferenceApp
const PAGE = `${REFERENCE_APP.source.repository}/blob/${REFERENCE_APP.source.commit}/tacit-pay/dapp/page.html`
export const TACIT_REPOSITORY = 'https://github.com/src-company/tacit'
export const TACIT_COMMIT = '389dd680cf18541eca1c0de922368fde2f5596f5'
const TACIT = `${TACIT_REPOSITORY}/blob/${TACIT_COMMIT}/`

export const tacitPayParties = defineParties({
  scope:
    'Deposit ETH, send a private payment and withdraw on Ethereum using a local copy of anon.wei.',
  public: {
    see: {
      sentiment: 'warning',
      text: 'The app’s unused outputs distinguish its withdrawals from other clients’ withdrawals, leaving about 50 possible depositors.',
      sources: [
        { contract: 'TacitEvmPool' },
        {
          title: 'Transact circuit',
          url: TACIT + 'dapp/circuits/evm-pool/transact.circom',
        },
        {
          title: 'What each action shows',
          url: TACIT + 'docs/EVM-POOL.md#what-each-action-shows',
        },
        {
          title: 'anon.wei fills an unused output with a zero-value note',
          url: PAGE + '#L2685-L2691',
        },
        {
          title:
            "anon.wei's sweep of a deposit address fills one output and leaves the other empty",
          url: PAGE + '#L3098-L3110',
        },
        {
          title:
            "Tacit's wallet library, which tacit.finance uses, leaves an unused output empty",
          url: TACIT + 'dapp/evm-pool-wallet.js#L933',
        },
        {
          title:
            'Two-output transactions: 188 of 1,101 withdrawals, and 115 of 1,154 deposits from 44 wallets. 27 sweeps of deposit addresses add 11 wallets',
          checked: '2026-12-16',
          url: 'https://etherscan.io/address/0x000000c2A20657CE25f2Ba99737933D031AFBEE9',
        },
        {
          title: 'Withdrawing well: amounts and timing',
          url: TACIT + 'docs/EVM-POOL.md#withdrawing-well',
        },
      ],
    },
  },
  app: {
    see: {
      sentiment: 'warning',
      text: 'The page in the pinned contract cannot change. Loading a saved copy with its hash checked takes command-line work.',
      sources: [
        {
          contract: 'TacitPay8244',
          title: 'html(): the page, fixed per version',
        },
      ],
    },
    take: {
      sentiment: 'good',
      text: 'The verified local copy fixes the signing code. Loading the page through a hosted gateway would let it replace that code.',
      sources: [
        { contract: 'TacitPay8244', title: 'html returns the fixed page' },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: 'Keeping deposit lookups and exits apart takes a local node in both wallets and a separate route that hides your IP.',
      sources: [
        {
          title: 'Deposit addresses read one per request from random nodes',
          url: PAGE + '#L4760-L4790',
        },
        {
          title: 'The recipient is checked for code at public nodes',
          url: PAGE + '#L8485-L8492',
        },
        {
          title: 'Own node and relay under Endpoints',
          url: PAGE + '#L1673-L1690',
        },
        {
          title: "Reads that name the wallet go to the wallet's own node",
          url: PAGE + '#L4317',
        },
        {
          title: 'What the relay sees',
          url: TACIT + 'docs/EVM-POOL.md#the-relay',
        },
      ],
    },
    stop: {
      sentiment: 'good',
      text: 'If the relay refuses, choose wallet submission on the same page. Pay gas from a wallet with no public link to your deposit.',
      sources: [
        { title: 'Switch to wallet submission', url: PAGE + '#L5564-L5575' },
        {
          title: 'Wallet submission skips the quote',
          url: PAGE + '#L2840-L2849',
        },
        {
          contract: 'TacitEvmPool',
          title:
            'The withdrawal proof binds the recipient independently of the sender',
        },
      ],
    },
    take: {
      sentiment: 'good',
      text: 'The relay cannot change recipient, amount or fee, which your spend signature binds.',
      sources: [
        {
          title: 'Registry entries go ahead of the built-in relay host',
          url: PAGE + '#L3135-L3139',
        },
      ],
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'The pool stores note hashes and encrypted memos. No administrator has a viewing key.',
      sources: [{ contract: 'TacitEvmPool' }],
    },
    stop: {
      sentiment: 'good',
      text: 'Anyone can submit a proof. The pool has no pause function.',
      sources: [{ contract: 'TacitEvmPool' }],
    },
    take: {
      sentiment: 'good',
      text: 'Pool, router and verifier are immutable.',
      sources: [{ section: 'upgrades-and-governance' }],
    },
  },
  codebreaker: {
    see: {
      sentiment: 'warning',
      text: 'An elliptic-curve break exposes notes derived from a wallet that has sent transactions. An independent secret avoids that link.',
      sources: [
        {
          title: 'The key is a hash of one wallet signature',
          url: TACIT + 'dapp/identity-message.js',
        },
        {
          title:
            'A Tacit address holds the public key of the signature-derived key',
          url: PAGE + '#L1479-L1485',
        },
        {
          title: 'Names publish a Tacit address in a text record',
          url: TACIT + 'docs/EVM-POOL.md#names',
        },
        {
          title: 'Sign-in also takes a 64-character key',
          url: PAGE + '#L4447-L4451',
        },
      ],
    },
    take: setupPower(
      TRUSTED_SETUPS.TacitPay,
      'The final contributions are anonymous. One party could control them all and retain the ability to forge spends.',
    ),
  },
})

export const tacitPayAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: 'Save the reviewed page version from your own node, check its hash and serve it from localhost, as the App section describes, not from anon.wei.limo.',

    outside: true,
  },
  {
    name: 'Sign in',
    text: `Set your own ${toolLink('ethereumNode')} under Endpoints and in your wallet before signing in. Send all other traffic through an ${adviceLink('IP-hiding route', 'routes')}, so the relay sees no IP of yours.`,

    outside: true,
  },
  {
    name: 'Key',
    text: 'Sign in with a random 64-character key of your own in place of the wallet signature. Keep your Tacit address out of name records and payment links.',

    outside: true,
  },
  {
    name: 'Shield',
    text: 'Shield your own funds from that wallet, not through a deposit address. Give each payer their own deposit address.',
  },
  {
    name: 'Wait',
    text: A.wait,

    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `${A.relayer('relay')} ${A.commonAmounts}`,
  },
]
