import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  PRIVACY_ADVERSARY_SNIPPETS as S,
  toolLink,
} from '../../common/privacyAdversaries'
import type { PrivacyExposureMap } from '../../types'

// Railgun names no reference wallet. The cells are rated with RailOxide, the
// most private released open-source client we found.
const RAILOXIDE =
  'https://github.com/triamazikamno/railoxide/blob/d9e244c059d01fb52c21b878cb596971f8c1208c/'
// The Railgun library the pinned RailOxide release builds on.
const RAILGUN_RUST =
  'https://github.com/triamazikamno/railgun-rust/blob/95e05b0cc06bb6ee6d0d44d5112540b26da947c3/crates/'

const INTERIOR: PrivacyExposureMap = {
  sender: 'private',
  recipient: 'private',
  amount: { verdict: 'atRisk', note: 'Public in DeFi bundles.' },
  asset: { verdict: 'atRisk', note: 'Public in DeFi bundles.' },
  linkage: 'private',
}

/** @param upgradeDelay formatted DAO execution delay, from discovery */
export function railgunAdversaries(upgradeDelay: string) {
  return definePrivacyAdversaries({
    promise: {
      protects: 'linkage',
      text: 'Hides everything inside the pool, including which shield funds which unshield. Shields and unshields are public.',
    },
    cells: {
      publicObserver: {
        sentiment: 'good',
        exposureShort:
          'Everything inside the pool is hidden, including which shield funds which unshield.',
        exposureContinued: `${S.entryExitPublic('Shields and unshields')} DeFi bundles unshield to an adapter in cleartext. Each transaction shows which of its new notes return to the sender.`,
        interior: INTERIOR,
        sources: [
          { contract: 'RailgunSmartWallet', title: 'Shield and unshield' },
          { contract: 'RelayAdapt', title: 'DeFi bundles' },
          { contract: 'RelayAdapt7702_1F74', title: 'Swap accounts' },
          {
            title: "A note to the sender's own address carries two equal keys",
            url: `${RAILGUN_RUST}railgun-wallet/src/keys.rs#L286-L302`,
          },
        ],
      },
      chainAnalyst: {
        sentiment: 'good',
        exposureShort:
          'The candidates for an unshield are the shields of the same token.',
        exposureContinued:
          'In-pool transfers break a one-to-one match, while timing and exact amounts narrow it.',
        interior: INTERIOR,
        sources: [
          {
            title: 'A Tattered Cloak of Invisibility (arXiv:2606.25926)',
            url: 'https://arxiv.org/abs/2606.25926',
          },
          {
            title: 'The Anonymity Gap (arXiv:2608.22987)',
            url: 'https://arxiv.org/abs/2608.22987',
          },
        ],
      },
      networkObserver: {
        sentiment: 'good',
        exposureShort:
          'With a local node as direct endpoint for reads, RailOxide keeps Ethereum reads local and sends the rest over built-in Tor.',
        exposureContinued:
          'By default public RPCs get the reads that name the user, each over its own Tor circuit, so only timing ties them.',
        interior: {
          ...INTERIOR,
          linkage: {
            verdict: 'atRisk',
            note: 'Private only with a local node as the direct endpoint for reads.',
          },
        },
        sources: [
          {
            title: 'An endpoint can bypass Tor',
            url: `${RAILOXIDE}crates/wallet-ops/src/rpc_broker/model.rs#L800-L808`,
          },
          {
            title: 'Each request goes only to endpoints whose roles allow it',
            url: `${RAILOXIDE}crates/wallet-ops/src/rpc_broker/model.rs#L830-L869`,
          },
          {
            title: 'Sensitive reads go over their own isolated route',
            url: `${RAILOXIDE}crates/wallet-ops/src/public_wallet/balances.rs#L158-L166`,
          },
          {
            title: 'An isolated route never shares a Tor circuit',
            url: `${RAILOXIDE}crates/wallet-ops/src/http.rs#L844-L857`,
          },
          {
            title: 'A custom RPC list replaces the public pool',
            url: `${RAILOXIDE}crates/wallet-ops/src/settings/effective.rs#L267-L278`,
          },
        ],
      },
      privilegedInsider: {
        sentiment: 'good',
        exposureShort: `Only the user holds viewing keys, and DAO upgrades wait ${upgradeDelay}.`,
        exposureContinued:
          "PPoI list providers can refuse a shield, which leaves a self-broadcast exit. RailOxide builds PPoIs from a local copy of the lists. After each transaction it sends the PPoI node only that transaction's new notes with their proofs.",
        interior: {
          ...INTERIOR,
          linkage: {
            verdict: 'atRisk',
            note: 'Private only with a wallet that builds PPoIs locally, like RailOxide.',
          },
        },
        sources: [
          { section: 'upgrades-and-governance' },
          {
            title: 'RailOxide builds PPoIs locally',
            url: `${RAILOXIDE}crates/wallet-ops/src/poi_contexts.rs#L116-L152`,
          },
        ],
      },
      futureAdversary: {
        sentiment: 'bad',
        exposureShort:
          "Whoever breaks elliptic-curve cryptography recovers every user's viewing key from onchain data and decrypts all their notes.",
        exposureContinued:
          "Each shield publishes the recipient's viewing public key, encrypted under a key derived from the depositing wallet's key. Each transfer note publishes both parties' viewing public keys, blinded by one factor, so a recovered key unblinds its counterparties' keys.",
        interior: {
          sender: 'exposed',
          recipient: 'exposed',
          amount: 'exposed',
          asset: 'exposed',
          linkage: 'exposed',
        },
        sources: [
          {
            title: 'The shield key is a hash of a wallet signature',
            url: `${RAILGUN_RUST}core/src/contracts/shield.rs#L179-L200`,
          },
          {
            title:
              "A shield stores the recipient's viewing key under the shield key",
            url: `${RAILGUN_RUST}core/src/contracts/shield.rs#L202-L242`,
          },
          {
            title: 'One scalar blinds both viewing keys of a note',
            url: `${RAILGUN_RUST}railgun-wallet/src/keys.rs#L286-L302`,
          },
          {
            title: "The sender's viewing key opens sent notes too",
            url: `${RAILGUN_RUST}railgun-wallet/src/notes.rs#L118-L131`,
          },
        ],
      },
    },
    advice: [
      {
        name: 'Set up',
        text: `Run \`flatpak mask --user io.github.triamazikamno.RailOxide\`, so the reviewed release stays until you pick an update. Before unlocking RailOxide, set a ${toolLink('ethereumNode', 'local Ethereum node')} as the direct endpoint for reads, and keep one public endpoint for submissions.`,
        against: ['networkObserver'],
        outside: true,
      },
      {
        name: 'Shield',
        text: 'Shield a token many others shield, since an unshield hides only among shields of the same token.',
        against: ['chainAnalyst'],
      },
      {
        name: 'Wait',
        text: A.wait,
        against: ['chainAnalyst'],
        randomWait: true,
      },
      {
        name: 'Unshield',
        text: `${A.relayer('broadcaster')} ${A.commonAmounts} ${A.freshAddress}`,
        against: ['publicObserver', 'chainAnalyst'],
      },
      {
        name: 'Watch',
        text: 'Watch governance proposals, and unshield before an upgrade you reject executes.',
        against: ['privilegedInsider'],
      },
    ],
  })
}
