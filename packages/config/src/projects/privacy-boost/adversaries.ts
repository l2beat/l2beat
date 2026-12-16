import {
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
} from '../../common/privacyAdversaries'
import type { PrivacyExposureMap } from '../../types'

const PROTOCOL =
  'https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/contracts/src/'
const SDK = 'https://www.npmjs.com/package/@sunnyside-io/privacy-boost/v/1.2.5'

const INTERIOR: PrivacyExposureMap = {
  sender: 'private',
  recipient: 'private',
  amount: { verdict: 'atRisk', note: 'Public in gateway DeFi legs.' },
  asset: { verdict: 'atRisk', note: 'Public in gateway DeFi legs.' },
  linkage: 'private',
}

export const privacyBoostAdversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides everything inside the ledger, including which deposits fund a withdrawal. Deposits and withdrawals are public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort: 'Transfers inside publish only encrypted notes.',
      exposureContinued: `${S.entryExitPublic()} Each epoch pairs every exit with the nullifiers and note shape of the transfer that funded it. Forced withdrawals publish the spent notes and the account, public gift exits the destination.`,
      interior: {
        ...INTERIOR,
        linkage: { verdict: 'atRisk', note: 'Exposed in a forced withdrawal.' },
      },
      sources: [
        { contract: 'PrivacyBoost' },
        {
          title: 'Epoch calldata: withdrawals, nullifiers and transfer shapes',
          url: `${PROTOCOL}interfaces/IPrivacyBoost.sol#L828-L852`,
        },
        {
          title: 'Forced withdrawal publishes account and notes',
          url: `${PROTOCOL}interfaces/IPrivacyBoost.sol#L582-L591`,
        },
        {
          title: 'Public gift exit names the destination',
          url: `${PROTOCOL}interfaces/IPrivacyBoost.sol#L707`,
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'bad',
      exposureShort: 'The anonymity set is very small.',
      exposureContinued:
        'Most pool activity is one address that keeps depositing and withdrawing 0.001 WETH, which an analyst can filter out.',
      interior: {
        sender: 'atRisk',
        recipient: 'atRisk',
        amount: {
          verdict: 'atRisk',
          note: 'Bounded by the public deposit and exit amounts.',
        },
        asset: 'atRisk',
        linkage: {
          verdict: 'exposed',
          note: 'The set is too small to hide in.',
        },
      },
      sources: [
        {
          title: 'Address behind 2,638 of 2,677 WETH deposits',
          checked: '2026-10-30',
          url: 'https://basescan.org/address/0xf977237b7d978dde922ee4909619740c73d8a49b',
        },
        {
          title:
            'Pool transfers: 54 other depositors since 2026-09-02, 25 in WETH and 26 in USDC',
          checked: '2026-10-30',
          url: 'https://basescan.org/address/0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40#tokentxns',
        },
      ],
    },
    networkObserver: {
      sentiment: 'bad',
      exposureShort:
        "Alchemy, under the operator's key, sees the signed-in wallet in the session that submits each withdrawal, so it can pair them by timing.",
      exposureContinued:
        "The hosted wallet works over Tor but has no RPC setting to leave Alchemy out. Its key core runs in an iframe without network access and reaches only the operator's server and Alchemy through the page. Other third parties get token ids or nothing.",
      interior: {
        ...INTERIOR,
        linkage: {
          verdict: 'atRisk',
          note: 'Private only on a busy pool, since Alchemy sees the wallet in each withdrawal session.',
        },
      },
      sources: [
        {
          title: 'Operator endpoint',
          url: 'https://base.privacyboost.io/api/v1/info',
        },
        { title: 'SDK 1.2.5, configured with one server URL', url: SDK },
        {
          title:
            'The compiled core builds and sends every request, its Rust source is unpublished',
          url: SDK + '?activeTab=code',
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'bad',
      exposureShort:
        "The operator's enclave holds every transfer in plaintext and a key to every note.",
      exposureContinued:
        "The SDK trusts the enclave key it fetches from the operator's endpoint. Auditors appointed by the admin can pull any account's history without consent.",
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: 'exposed',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        { contract: 'AuditGateway' },
        { section: 'permissions', title: 'Admin and operator multisigs' },
        { title: 'SDK fetches the enclave key from the endpoint', url: SDK },
        {
          title: 'Notes wrap a key for the enclave beside the receiver',
          url: `${PROTOCOL}interfaces/IStructs.sol#L36-L56`,
        },
      ],
    },
    futureAdversary: {
      sentiment: 'bad',
      exposureShort:
        "An elliptic-curve break recovers the enclave's long-lived key, which unwraps the key of every transfer and direct-deposit note.",
      exposureContinued:
        "Those notes name sender and recipient accounts, token and amount, while spends publish only nullifiers and portal deposits carry no ciphertext. Each registration by an EOA publishes its wallet's signature, and the recovered wallet key signs in to the operator, which serves the account's history and backup.",
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: 'exposed',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: 'Every output and deposit ciphertext carries an enclave key',
          url: `${PROTOCOL}interfaces/IStructs.sol#L36-L125`,
        },
        {
          title: "Registration carries the owner's wallet signature",
          url: `${PROTOCOL}interfaces/IAuthRegistry.sol#L300-L313`,
        },
        {
          title: 'One wallet signature signs in and reads the account',
          url: 'https://unpkg.com/@sunnyside-io/privacy-boost@1.2.5/dist/resources/Auth.js',
          checked: '2026-12-04',
        },
      ],
    },
  },
  advice: [
    {
      name: 'Withdraw',
      text: "Withdraw through the operator's relay, since a forced withdrawal publishes your account and the notes it spends.",
      against: ['publicObserver'],
    },
  ],
})
