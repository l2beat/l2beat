import {
  adviceLink,
  definePrivacyAdversaries,
  toolLink,
} from '../../common/privacyAdversaries'

// app.umbra.cash serves this commit and shows it in its footer.
const UMBRA =
  'https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/'
const ANALYSIS = 'https://arxiv.org/html/2308.01703v2'

export function umbraAdversaries(registrants: number) {
  return definePrivacyAdversaries({
    promise: {
      protects: 'recipient',
      text: 'Hides which registered recipient a stealth payment is for. The payer knows; sender, asset, amount and where the funds go next are public.',
    },
    cells: {
      publicObserver: {
        sentiment: 'good',
        exposureShort:
          "Each payment goes to a fresh stealth address, and only the recipient's viewing key shows whose it is.",
        exposureContinued:
          'The registry lists every recipient who could be behind it, with their key history.',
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
        ],
      },
      chainAnalyst: {
        sentiment: 'good',
        exposureShort: `Any of the ${registrants.toLocaleString('en-US')} registered recipients could be behind a stealth address.`,
        exposureContinued:
          'Registrations are rare and public, so a payment that lands minutes after one points to that registrant. Several payments withdrawn to one address share a recipient.',
        sources: [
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
      networkObserver: {
        sentiment: 'warning',
        exposureShort:
          "The hosted app checks the payee's address with its Alchemy RPC seconds before each payment, so timing ties the payee to the payment.",
        exposureContinued:
          "The same RPC gets the payee's wallet on connect, the sender of every matched payment on each scan, and the withdrawal address. The wallet's own RPC receives the wallet address together with the matched stealth addresses. On connect, the wallet library also sends the wallet address to Reown.",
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
              UMBRA +
              'frontend/src/components/AccountReceiveTable.vue#L658-L677',
          },
          {
            title: 'The wallet library sends the wallet address to Reown',
            url: 'https://app.umbra.cash',
            checked: '2026-12-02',
          },
        ],
      },
      privilegedInsider: {
        sentiment: 'warning',
        exposureShort:
          "The hosted app gives the operator the user's wallet address on every scan and withdrawal address in the same session.",
        exposureContinued:
          'Token withdrawals also hand its relayer the stealth address. The operator serves the app and can change it at any time. The contracts are immutable, and only the user holds their viewing key.',
        sources: [
          {
            title:
              "Each scan first asks the indexer for the connected wallet's registration",
            url: UMBRA + 'umbra-js/src/utils/utils.ts#L336-L349',
          },
          {
            title:
              'The registry read stores no block, so the lookup repeats on every scan',
            url: UMBRA + 'frontend/src/store/wallet.ts#L642-L652',
          },
          {
            title:
              "Every withdrawal sends the destination to the operator's API",
            url: UMBRA + 'frontend/src/utils/address.ts#L195-L207',
          },
          {
            title: 'Token withdrawals send the stealth address to the relayer',
            url:
              UMBRA +
              'frontend/src/components/AccountReceiveTable.vue#L819-L820',
          },
        ],
      },
      futureAdversary: {
        sentiment: 'bad',
        exposureShort:
          'An elliptic-curve break matches every past payment to its recipient from chain data alone.',
        exposureContinued:
          "Each announcement's secret is encrypted to a viewing public key from the registry, or to the recipient's wallet key when the payer sends using the recipient's standard public key. A recovered viewing key decrypts it, which ties the payment's payer and withdrawal address to the recipient.",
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
            title:
              'A shared secret from elliptic-curve keys encrypts the secret',
            url: UMBRA + 'umbra-js/src/classes/KeyPair.ts#L121-L157',
          },
          {
            title:
              'The standard public key option takes the key from a transaction the recipient sent',
            url: UMBRA + 'umbra-js/src/utils/utils.ts#L328-L333',
          },
        ],
      },
    },
    advice: [
      {
        name: 'Set up',
        text: `Build the app from the reviewed source and run it locally instead of the hosted website. Leave its indexer URL empty, point all RPC URLs and your wallet at your own ${toolLink('ethereumNode')}, and block walletconnect.org and web3modal.org with ${toolLink('ublockOrigin')}. Send all traffic through an ${adviceLink('IP-hiding route', 'routes')}, so neither the relayer nor the node's peers see your IP.`,
        against: ['networkObserver', 'privilegedInsider'],
        outside: true,
      },
      {
        name: 'Register',
        text: 'Register long before anyone pays you.',
        against: ['chainAnalyst'],
      },
      {
        name: 'Withdraw',
        text: 'Withdraw each payment to its own fresh address that is not registered and has no public link to you. For tokens, use the relayer, so no wallet of yours pays gas for the receiving address.',
        against: ['publicObserver', 'chainAnalyst'],
      },
    ],
  })
}
