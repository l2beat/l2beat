import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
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
        "At every sign-in it sends Tacit's relay your deposit addresses, ten in one request. No setting lets you use your own node.",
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

const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tacit-pay/'
// The CID IPFS Desktop shows for html() of the reviewed page, saved as one file.
const PAGE_CID = 'bafkreib3ssvzqaywi4dvmnc525km2ijn3zlqm7qo7fo44fjr7sxm7xu4ba'

const REVIEWED_PAGE = {
  section: 'reference-app',
  title: 'Reviewed page and rebuild',
} as const

export const tacitPayParties = defineParties({
  scope:
    'Deposit ETH on Ethereum with a saved copy of anon.wei. Send it to a second account of yours and withdraw 0.1 ETH to a fresh address.',
  public: {
    privacy: {
      sentiment: 'bad',
      text: 'Only 12 addresses could have made the same 0.1 ETH withdrawal. Transactions from anon.wei look different onchain from those of other Tacit wallets. All wallets together have about 55 such depositors.',
      improvement: {
        to: 'warning',
        text: 'Let tacit.finance fill every unused output with an empty note, as anon.wei does.',
      },
      sources: [
        {
          title: 'Depositors by pattern to block 26,696,515',
          checked: '2026-12-24',
          url: VERIFICATION + 'verificationSteps-anonymity.md',
        },
        {
          title: 'anon.wei fills an unused output with an empty note',
          url: PAGE + '#L2685-L2691',
        },
        {
          title: 'The wallet code of tacit.finance leaves it empty',
          url: TACIT + 'dapp/evm-pool-wallet.js#L934',
        },
      ],
    },
  },
  app: {
    who: 'The Z DAO, which picks the version shown at anon.wei',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. The page is contract code that no one can change.',
      sources: [
        REVIEWED_PAGE,
        {
          title: 'Check the saved page by its hash',
          checked: '2026-12-24',
          url: VERIFICATION + 'verificationSteps-app.md',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. The Z DAO can point the name anon.wei at another page, which leaves your saved copy unchanged.',
      sources: [REVIEWED_PAGE, { section: 'upgrades-and-governance' }],
    },
  },
  servers: {
    who: "Tacit's relay and the public RPC endpoints in the page",
    privacy: {
      sentiment: 'warning',
      text: 'With one account the RPC endpoints see your deposit addresses and your recipient. Keeping them apart takes a second account from a key you make yourself, opened only in Tor Browser. Requests also show that they come from a saved copy, which few people run.',
      improvement: {
        to: 'good',
        text: 'Let users create an account from a random key in the app. Make requests from local copies look like those of the website.',
      },
      sources: [
        {
          title: 'RPC endpoints are asked for each deposit address',
          url: PAGE + '#L4760-L4790',
        },
        {
          title: 'RPC endpoints are asked about the recipient',
          url: PAGE + '#L8485-L8492',
        },
        {
          title: 'A second account in Tor Browser',
          checked: '2026-12-24',
          url:
            VERIFICATION +
            'verificationSteps-app.md#open-a-second-account-in-tor-browser',
        },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: 'If the relay refuses, you can send the withdrawal from a wallet that has no link to your deposit. Open the page from your own IPFS node for that. A wallet cannot connect to a file opened from disk.',
      sources: [
        { title: 'Switch to your own wallet', url: PAGE + '#L5564-L5575' },
        {
          title: 'Wallets on a saved file and on a local copy',
          url:
            VERIFICATION +
            'verificationSteps-app.md#why-not-a-second-wallet-account',
          checked: '2026-12-24',
        },
        {
          contract: 'TacitEvmPool',
          title: 'transact accepts a proof from any sender',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Your proof fixes recipient, amount and fee. After you confirm, the page accepts a relay fee up to 20% higher than shown.',
      improvement: {
        to: 'good',
        text: 'Ask the user again before the page accepts a higher fee.',
      },
      sources: [
        {
          title: 'The page accepts a higher fee by itself',
          url: PAGE + '#L2771-L2779',
        },
        {
          contract: 'TacitEvmPool',
          title: 'transact checks recipient, amount and fee against the proof',
        },
      ],
    },
  },
  keyholders: {
    who: 'No one, since the contracts have no owner',
    privacy: {
      sentiment: 'good',
      text: 'Only its owner can open a note. The pool has no administrator.',
      sources: [
        { contract: 'TacitEvmPool', title: 'No owner and no view key' },
      ],
    },
    liveness: {
      sentiment: 'good',
      text: 'No one can pause the pool.',
      sources: [{ contract: 'TacitEvmPool', title: 'No pause function' }],
    },
    safety: {
      sentiment: 'good',
      text: 'No key can change the contracts.',
      sources: [{ section: 'upgrades-and-governance' }],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'Breaking elliptic curves opens the notes of every account that comes from the signature of a used wallet. Accounts from a random key still hide among only 12 addresses.',

      improvement: {
        to: 'warning',
        text: 'Open new accounts only from a random key and let every wallet fill unused outputs. Reach 50 new depositors of at least 0.1 ETH.',
      },
      sources: [
        {
          title: 'The key is a hash of one wallet signature',
          url: TACIT + 'dapp/identity-message.js',
        },
        {
          title: 'Sign-in also takes a 64-character key',
          url: PAGE + '#L4447-L4451',
        },
      ],
    },
    safety: setupPower(
      TRUSTED_SETUPS.TacitPay,
      'One party could have made 175 of the 176 contributions to the second phase of the trusted setup. With the secret of the last contributor it can forge withdrawals.',
      { immutable: true },
    ),
  },
})

export const tacitPayAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Open [anon.wei](https://anon.wei.limo/) in ${toolLink('torBrowser')}, save it as "Web Page, HTML only" and import the file into ${toolLink('ipfsDesktop')}. The live page can change, a saved copy cannot. Its CID must be \`${PAGE_CID}\`.`,
    outside: true,
  },
  {
    name: 'Second account',
    text: `Make a random key of 64 characters from 0-9 and a-f, for example with \`openssl rand -hex 32\`. Open the saved file in ${toolLink('torBrowser')}, choose "Paste a key instead" and copy the account's Tacit address. Keep the key. If you lose it, the funds are lost.`,
    outside: true,
  },
  {
    name: 'Shield',
    text: `In your usual browser open \`http://127.0.0.1:8080/ipfs/${PAGE_CID}\` and sign in with your wallet. Shield ETH from that wallet and send it to the Tacit address of the second account.`,
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Open the saved file in ${toolLink('torBrowser')} again with the second key. Withdraw a common amount such as 0.1 ETH through the relay. ${A.freshAddress}`,
    outside: true,
  },
]
