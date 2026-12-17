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
  'https://github.com/triamazikamno/railoxide/blob/ef96f15b6d288c17643dc541179f44bf2cf6bb47/'
const RAILGUN_RUST =
  'https://github.com/triamazikamno/railgun-rust/blob/f5b18218b59f040b611ff6fe7bc14fd34423c412/crates/'

export function railgunParties(v: {
  keySetterAuthorized: boolean
  upgradeDelay: number
}) {
  const notice = formatSeconds(v.upgradeDelay, { fullUnit: true })
  const sentiment = noticeSentiment(v.upgradeDelay, 'holdings')
  return defineParties({
    public: {
      see: {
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
      see: {
        sentiment: 'good',
        text: 'RailOxide rebuilds from public source, and masking its updates keeps the reviewed release.',
        sources: [
          {
            title: 'RailOxide builds PPoIs locally',
            url: `${RAILOXIDE}crates/wallet-ops/src/poi_contexts.rs#L116-L152`,
          },
        ],
      },
      take: {
        sentiment: 'good',
        text: "The release-key holder's next update reaches you only when you install it.",
      },
    },
    servers: {
      see: {
        sentiment: 'good',
        text: 'With a local node for reads, no server ties shield to unshield. Tor carries the rest.',
        sources: [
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
            url: `${RAILOXIDE}crates/wallet-ops/src/settings/effective.rs#L274-L285`,
          },
        ],
      },
      stop: {
        sentiment: 'warning',
        text: 'Bypassing the PPoI list requires custom software. If broadcasters refuse, a block builder can sponsor gas on Ethereum. Without either, you need gas from a wallet unlinked to your deposit.',
        sources: [
          {
            title: 'RailOxide filters spendable notes by PPoI status',
            url: RAILOXIDE + 'crates/wallet-ops/src/utxos.rs#L90-L98',
          },
          {
            title: 'Builder endpoints for sponsored submissions',
            url:
              RAILOXIDE + 'crates/wallet-ops/src/settings/effective.rs#L12-L15',
          },
        ],
      },
      take: {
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
      see: {
        sentiment,
        text: `A vote can change what the pool requires users to reveal after ${notice}. Existing notes stay encrypted.`,
      },
      stop: {
        sentiment: 'bad',
        text: `RAIL voters can blocklist a token's shields ${notice} after a vote call.`,
      },
      take: v.keySetterAuthorized
        ? {
            sentiment: 'bad',
            text: 'A vote has already authorized a key setter. Its owner can install the staged verification keys immediately.',
            sources: [{ section: 'upgrades-and-governance' }],
          }
        : {
            sentiment,
            text: `RAIL stakers can upgrade or pause the pool, replace verification keys or raise exit fees ${notice} after calling a vote.`,
            sources: [{ section: 'upgrades-and-governance' }],
          },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers viewing keys from shields and transfers, exposing every user’s notes.',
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
      take: setupPower(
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
