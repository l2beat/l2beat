import { defineParties, NO_TRUSTED_SETUP } from '../../common/parties'

import { adviceLink, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const UMBRA =
  'https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/'
const ANALYSIS = 'https://arxiv.org/html/2308.01703v2'

export const umbraParties = defineParties({
  public: {
    see: {
      sentiment: 'good',
      text: 'Any registered recipient could be behind a stealth address.',
      sources: [
        {
          contract: 'Umbra',
          title: 'Announcement and TokenWithdrawal publish the fund path',
        },
        {
          contract: 'StealthKeyRegistry',
          title: 'StealthKeyChanged publishes recipients and key changes',
        },
        {
          title:
            'Matching decrypts the secret with the viewing key and checks the stealth address',
          url: UMBRA + 'umbra-js/src/classes/Umbra.ts#L701-L715',
        },
        {
          contract: 'StealthKeyRegistry',
          title: 'Each registration is public with its block',
        },
        {
          title:
            'Kovács and Seres: reuse heuristics and their reach on mainnet (sections 6 and 7)',
          url: ANALYSIS + '#S6',
        },
        {
          title:
            'The app warns about registered, named and sender destinations, and lets the user proceed',
          url: UMBRA + 'frontend/src/utils/address.ts#L146-L234',
        },
      ],
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'ScopeLift, or whoever controls its Netlify site, serves the app at each visit and can change it.',
    },
    take: {
      sentiment: 'bad',
      text: 'The served app signs withdrawals with keys it derives, without a wallet prompt.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: 'The hosted indexer can link scans to withdrawals. Avoiding it takes a local build, your own node and an IP-hiding route.',
      sources: [
        {
          title:
            "Sending checks the recipient against a sanctions list through the app's mainnet RPC",
          url: UMBRA + 'umbra-js/src/classes/Umbra.ts#L219-L227',
        },
        {
          title: 'Connecting checks the wallet address through the same RPC',
          url: UMBRA + 'frontend/src/store/wallet.ts#L335',
        },
        {
          title: 'Withdrawing checks the destination through the same RPC',
          url: UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L788',
        },
        {
          title:
            'Matched stealth addresses go to the wallet RPC in one balance call',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L658-L677',
        },
        {
          title: 'The wallet library sends the wallet address to Reown',
          url: 'https://app.umbra.cash',
          checked: '2026-12-02',
        },
        {
          title:
            "Each scan first asks the indexer for the connected wallet's registration",
          url: UMBRA + 'umbra-js/src/utils/utils.ts#L336-L349',
        },
        {
          title: "Every withdrawal sends the destination to the operator's API",
          url: UMBRA + 'frontend/src/utils/address.ts#L195-L207',
        },
        {
          title: 'Token withdrawals send the stealth address to the relayer',
          url:
            UMBRA + 'frontend/src/components/AccountReceiveTable.vue#L819-L820',
        },
      ],
    },
    stop: {
      sentiment: 'warning',
      text: 'If ScopeLift refuses a token withdrawal, you can export the stealth key. Fund gas from an unrelated wallet or the payment can be traced back to you.',
    },
    take: {
      sentiment: 'warning',
      text: 'The payer’s RPC can substitute the recipient’s stealth keys and redirect that payment.',
      sources: [
        {
          title:
            'The registry read stores no block, so the lookup repeats on every scan',
          url: UMBRA + 'frontend/src/store/wallet.ts#L642-L652',
        },
      ],
    },
  },
  keyholders: {
    see: {
      sentiment: 'good',
      text: 'Only you hold your viewing key, and the contracts are immutable.',
    },
    stop: {
      sentiment: 'bad',
      text: 'The owner can raise the toll enough to stop new payments. Existing funds can still leave.',
    },
    take: {
      sentiment: 'good',
      text: 'The owner sets only the toll.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break decrypts each announcement and matches past payments to their recipients from public data alone.',
      sources: [
        {
          contract: 'Umbra',
          title: 'Announcement archives the one-time key and ciphertext',
        },
        {
          contract: 'StealthKeyRegistry',
          title: 'Historical public viewing and spending keys',
        },
        {
          title: 'A shared secret from elliptic-curve keys encrypts the secret',
          url: UMBRA + 'umbra-js/src/classes/KeyPair.ts#L121-L157',
        },
        {
          title:
            'The standard public key option takes the key from a transaction the recipient sent',
          url: UMBRA + 'umbra-js/src/utils/utils.ts#L328-L333',
        },
      ],
    },
    take: NO_TRUSTED_SETUP,
  },
})

export const umbraAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Build the app from the reviewed source and run it locally instead of the hosted website. Leave its indexer URL empty, point all RPC URLs and your wallet at your own ${toolLink('ethereumNode')}, and block walletconnect.org and web3modal.org with ${toolLink('ublockOrigin')}. Send all traffic through an ${adviceLink('IP-hiding route', 'routes')}, so neither the relayer nor the node's peers see your IP.`,

    outside: true,
  },
  {
    name: 'Register',
    text: 'Register long before anyone pays you.',
  },
  {
    name: 'Withdraw',
    text: 'Withdraw each payment to its own fresh address that is not registered and has no public link to you. For tokens, use the relayer, so no wallet of yours pays gas for the receiving address.',
  },
]
