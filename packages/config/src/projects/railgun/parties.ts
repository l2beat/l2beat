import { formatSeconds } from '@l2beat/shared-pure'
import {
  defineParties,
  noticeSentiment,
  setupPower,
} from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const RAILOXIDE =
  'https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/'
const RAILGUN_RUST =
  'https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/'

export function railgunParties(v: {
  keySetterAuthorized: boolean
  upgradeDelay: number
}) {
  const notice = formatSeconds(v.upgradeDelay, { fullUnit: true })
  const sentiment = noticeSentiment(v.upgradeDelay, 'holdings')
  const updateOrigin = {
    title: 'Flatpak update origin',
    url: RAILOXIDE + 'scripts/package-wallet-flatpak-release#L199-L210',
  }
  const LONGER_NOTICE = {
    to: 'good',
    text: `Extend the notice before a vote takes effect from ${notice} to 30 days.`,
  } as const
  return defineParties({
    scope:
      'Shield a widely used token, pay in that token and withdraw on Ethereum. The ratings exclude swaps and bridges.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'An unshield hides among the shields of the same token.',
        sources: [
          { contract: 'RailgunSmartWallet', title: 'Shield and unshield' },
          {
            contract: 'RelayAdapt7702_1F74',
            title: 'DeFi bundles and swap accounts',
          },
          {
            title: "A note to the sender's own address carries two equal keys",
            url: `${RAILGUN_RUST}railgun-wallet/src/keys.rs#L286-L302`,
          },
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
    },
    app: {
      privacy: {
        sentiment: 'good',
        text: 'RailOxide rebuilds from public source. Masking automatic updates keeps the reviewed version installed.',
        sources: [
          {
            section: 'reference-app',
            title: 'Flatpak build recipe and release hash',
          },
          updateOrigin,
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'With automatic updates disabled, only a release you install can replace the signing code.',
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          updateOrigin,
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'good',
        text: 'The default RPC can correlate deposits and withdrawals by timing. A local node handles reads privately. RailOxide routes other requests through Tor.',
        sources: [
          {
            title: 'Local proof construction',
            url: RAILOXIDE + 'crates/wallet-ops/src/poi_contexts.rs#L116-L152',
          },
          {
            title: 'An endpoint can bypass Tor',
            url: `${RAILOXIDE}crates/wallet-ops/src/rpc_broker/model.rs#L831-L839`,
          },
          {
            title: 'Each request goes only to endpoints whose roles allow it',
            url: `${RAILOXIDE}crates/wallet-ops/src/rpc_broker/model.rs#L861-L900`,
          },
          {
            title: 'Sensitive reads go over their own isolated route',
            url: `${RAILOXIDE}crates/wallet-ops/src/public_wallet/balances.rs#L158-L166`,
          },
          {
            title: 'An isolated route never shares a Tor circuit',
            url: `${RAILOXIDE}crates/wallet-ops/src/http/context.rs#L197-L210`,
          },
          {
            title: 'A custom RPC list replaces the public pool',
            url: `${RAILOXIDE}crates/wallet-ops/src/settings/effective.rs#L295-L306`,
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'RailOxide requires a valid PPoI even if you pay for gas. Without the list service, both parties may need custom software to spend new notes.',
        improvement: {
          to: 'good',
          text: 'Let users spend notes in RailOxide without a PPoI.',
        },
        sources: [
          {
            title:
              'RailOxide excludes unverified notes before planning a spend',
            url: RAILOXIDE + 'crates/wallet-ops/src/utxos.rs#L178-L196',
          },
          {
            title: 'Missing list status makes a note ineligible',
            url: RAILGUN_RUST + 'core/src/utxo.rs#L110-L116',
          },
          {
            contract: 'RailgunSmartWallet',
            title: 'validateTransaction checks the spend proof without a PPoI',
          },
          {
            title:
              'Reproduce a private payment and unshield without a list service',
            checked: '2026-12-18',
            url: 'https://github.com/l2beat/l2beat/blob/e280f03e454c61ab738a84076caae9fb3bd9da29/packages/config/src/projects/railgun/verificationSteps-recovery.md',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'RailOxide builds the payment locally and limits the broadcaster fee. The broadcaster cannot change the signed payment.',
        sources: [
          {
            title: 'Broadcaster fee checks',
            url:
              RAILOXIDE +
              'crates/wallet-ops/src/desktop/public_broadcaster/fee_amounts.rs#L76-L90',
          },
          {
            contract: 'RailgunSmartWallet',
            title: 'Proof and bound transaction data',
          },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment,
        text: `RAIL voters can require new disclosures after ${notice}. Existing notes stay encrypted.`,
        improvement: LONGER_NOTICE,
        sources: [{ section: 'upgrades-and-governance' }],
      },
      liveness: {
        sentiment,
        text: `After ${notice}, RAIL voters can block shields and unshields of one token or pause the whole pool.`,
        improvement: LONGER_NOTICE,
        sources: [
          { section: 'upgrades-and-governance' },
          {
            contract: 'RailgunSmartWallet',
            title: 'The token blocklist applies to shields and unshields',
          },
        ],
      },
      safety: v.keySetterAuthorized
        ? {
            sentiment: 'bad',
            text: 'A vote has already authorized a key setter. Its owner can install the staged verification keys immediately.',
            improvement: {
              to: 'warning',
              text: 'Require a new vote before a key setter can install verification keys.',
            },
            sources: [{ section: 'upgrades-and-governance' }],
          }
        : {
            sentiment,
            text: `RAIL stakers can upgrade the pool, replace verification keys or raise exit fees ${notice} after calling a vote. The contract imposes no wait to unshield.`,
            improvement: LONGER_NOTICE,
            sources: [
              { section: 'upgrades-and-governance' },
              { contract: 'RailgunSmartWallet', title: 'Unshield in transact' },
            ],
          },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers viewing keys from shields and transfers, exposing every user’s notes.',
        improvement: {
          to: 'warning',
          text: 'Encrypt shields and transfers with a post-quantum key exchange.',
        },
        sources: [
          {
            title: 'The shield key is a hash of a wallet signature',
            url: `${RAILGUN_RUST}core/src/contracts/shield.rs#L182-L203`,
          },
          {
            title:
              "A shield stores the recipient's viewing key under the shield key",
            url: `${RAILGUN_RUST}core/src/contracts/shield.rs#L205-L245`,
          },
          {
            title: 'One scalar blinds both viewing keys of a note',
            url: `${RAILGUN_RUST}railgun-wallet/src/keys.rs#L286-L302`,
          },
          {
            title: "The sender's viewing key opens sent notes too",
            url: `${RAILGUN_RUST}railgun-wallet/src/notes.rs#L174-L187`,
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.Railgun,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}

export const railgunAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Run \`flatpak mask --user io.github.triamazikamno.RailOxide\`, so the reviewed release stays until you pick an update. Before unlocking RailOxide, set a ${toolLink('ethereumNode', 'local Ethereum node')} as the direct endpoint for reads, and keep one public endpoint for submissions.`,

    outside: true,
  },
  {
    name: 'Shield',
    text: 'Shield a token many others shield, since an unshield hides only among shields of the same token.',
  },
  {
    name: 'Wait',
    text: A.wait,

    randomWait: true,
  },
  {
    name: 'Pay',
    text: 'Stay on Ethereum and pay in the shielded token. A NEAR Intents swap gives 1Click custody of the swap amount until delivery.',
  },
  {
    name: 'Unshield',
    text: `${A.relayer('broadcaster')} ${A.commonAmounts} ${A.freshAddress}`,
  },
  {
    name: 'Watch',
    text: 'Watch governance proposals, and unshield before an upgrade you reject executes.',
  },
]
