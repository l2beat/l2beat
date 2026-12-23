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
      checked: '2026-12-21',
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
    privacy: {
      sentiment: 'warning',
      text: 'The pattern of unused outputs narrows the set to 56 possible funders. Excluding addresses that received at least 90% back leaves 49.',
      improvement: {
        to: 'good',
        text: 'Fill unused outputs the same way in every wallet, and reach 1,000 depositors who keep funds in the pool.',
      },
      sources: [
        { contract: 'TacitEvmPool' },
        {
          title:
            "Tacit's wallet library, which tacit.finance uses, leaves an unused output empty",
          url: TACIT + 'dapp/evm-pool-wallet.js#L933',
        },
        {
          title:
            'Deposit patterns, sweep funders and refunds at Ethereum block 26,670,654',
          url: 'https://github.com/l2beat/l2beat/blob/f97e06fa2764b82919dee81173671b06d8aa2314/packages/config/src/projects/tacit-pay/verificationSteps-anonymity.md',
        },
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'warning',
      text: 'The page in the pinned contract cannot change. Loading a saved copy with its hash checked takes command-line work.',
      improvement: {
        to: 'good',
        text: 'Publish the pinned page on IPFS as well, so users can load it by its hash without the command line.',
      },
      sources: [
        {
          contract: 'TacitPay8244',
          title: 'html(): the page, fixed per version',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'The verified local copy fixes the signing code. Loading the page through a hosted gateway would let it replace that code.',
      sources: [
        { contract: 'TacitPay8244', title: 'html returns the fixed page' },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'warning',
      text: 'Keeping deposit lookups and exits apart takes a local node in both wallets and a separate route that hides your IP.',
      improvement: {
        to: 'good',
        text: 'Look deposits up in bulk and drop the recipient check, so users need no node of their own.',
      },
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
    liveness: {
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
    safety: {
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
    privacy: {
      sentiment: 'good',
      text: 'The pool stores note hashes and encrypted memos. No administrator has a viewing key.',
      sources: [{ contract: 'TacitEvmPool' }],
    },
    liveness: {
      sentiment: 'good',
      text: 'Anyone can submit a proof. The pool has no pause function.',
      sources: [{ contract: 'TacitEvmPool' }],
    },
    safety: {
      sentiment: 'good',
      text: 'Pool, router and verifier are immutable.',
      sources: [{ section: 'upgrades-and-governance' }],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'warning',
      text: 'An elliptic-curve break exposes notes derived from a wallet that has sent transactions. An independent secret avoids that link.',
      improvement: {
        to: 'good',
        text: 'Create a random key at sign-in by default. This also needs the Public change above.',
      },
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
    safety: setupPower(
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
