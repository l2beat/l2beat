import { formatSeconds } from '@l2beat/shared-pure'
import {
  curvePower,
  defineParties,
  noticeSentiment,
} from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const RAILOXIDE =
  'https://github.com/triamazikamno/railoxide/blob/07e644780d065f32dc9fb8cd891f7941955379a6/'
const RAILGUN_RUST =
  'https://github.com/triamazikamno/railgun-rust/blob/ef7cf63e977a26081003b88ea122365ec8da62b5/crates/'
const ANONYMITY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-anonymity.md'
const RELEASE_PAGE =
  'https://github.com/triamazikamno/railoxide/releases/tag/v0.3.0-rc.4'

export function railgunParties(v: {
  keySetterAuthorized: boolean
  upgradeDelay: number
}) {
  const notice = formatSeconds(v.upgradeDelay, { fullUnit: true })
  const sentiment = noticeSentiment(v.upgradeDelay)
  const LONGER_NOTICE = {
    to: 'good',
    text: 'Let every vote take effect 30 days after its call. Lock new verification keys in their staging contract (stateToWaiting) before the vote on them starts.',
  } as const
  return defineParties({
    scope:
      'Shield ETH, pay another Railgun user and unshield ETH to a fresh address on Ethereum with RailOxide for Linux.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'Each unshield names the note tree it spends from. New shields enter tree 5, opened on 9 December 2026, where at most 928 addresses could have made the same 0.1 ETH unshield. Earlier trees have 2,500 to 6,400.',
        improvement: {
          to: 'good',
          text: 'Hide which tree an unshield spends from. Or let RailOxide hold an unshield until its note tree has 1,000 depositors of that amount.',
        },
        sources: [
          {
            title: 'Count of depositors per note tree',
            url: ANONYMITY,
            checked: '2026-12-25',
          },
        ],
      },
    },
    app: {
      who: 'triamazikamno, the pseudonymous developer of RailOxide',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. Its publisher cannot change your copy.',
        sources: [
          {
            section: 'reference-app',
            title: 'Release hash and build recipe',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. With manual updates, a new version reaches you only when you install it.',
        sources: [
          {
            section: 'reference-app',
            title: 'Release hash and build recipe',
          },
          {
            title: 'The Flatpak sets up its update server',
            url: RAILOXIDE + 'docs/flatpak.md?plain=1#L33-L53',
          },
        ],
      },
    },
    servers: {
      who: 'Broadcasters, the PPoI list service and public RPC providers',
      privacy: {
        sentiment: 'good',
        text: 'With your own Ethereum node no server sees which addresses and balances you look up. The submission endpoint sees only your transaction. The broadcaster also sees its screening proof. Every request except those to your node goes through Tor.',
        sources: [
          {
            title: 'Your own endpoints replace the public ones',
            url:
              RAILOXIDE +
              'crates/wallet-ops/src/settings/effective.rs#L295-L359',
          },
          {
            title: 'Data a broadcaster receives',
            url:
              RAILOXIDE +
              'crates/wallet-ops/src/desktop/public_broadcaster_submit.rs#L211-L229',
          },
          {
            title: 'Tor carries the traffic by default',
            url: RAILOXIDE + 'docs/privacy-model.md?plain=1#L23',
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'RailOxide spends a note only with a proof that one fixed screening list accepted its origin (PPoI). The contracts do not ask for it. Without the list, you and the recipient need your own software to spend.',
        improvement: {
          to: 'good',
          text: 'Let users spend notes in RailOxide without a PPoI.',
        },
        sources: [
          {
            title: 'RailOxide leaves unaccepted notes out of a spend',
            url: RAILOXIDE + 'crates/wallet-ops/src/utxos.rs#L90-L98',
          },
          {
            title: 'The list is fixed in the code',
            url: RAILGUN_RUST + 'poi/src/poi.rs#L19-L34',
          },
          {
            title: 'Payment and unshield reproduced without the list',
            checked: '2026-12-18',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-recovery.md',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: "Your proof fixes recipient, amount and fee. The broadcaster's fee stays below the maximum you approve.",
        sources: [
          {
            contract: 'RailgunSmartWallet',
            title: 'The proof binds outputs and transaction data',
          },
          {
            title: 'The review shows the maximum fee',
            url:
              RAILOXIDE +
              'bins/wallet/src/root/private_action/generation.rs#L99-L122',
          },
        ],
      },
    },
    keyholders: {
      who: 'RAIL voters (nine can each reach the quorum) and two single keys',
      privacy: {
        sentiment,
        text: `RAIL voters can change the pool to make every unshield name the shield it came from. The change takes effect ${notice} after they call the vote.`,
        improvement: LONGER_NOTICE,
        sources: [{ section: 'upgrades-and-governance' }],
      },
      liveness: {
        sentiment,
        text: `RAIL voters can pause every withdrawal ${notice} after calling a vote.`,
        improvement: LONGER_NOTICE,
        sources: [{ section: 'upgrades-and-governance' }],
      },
      safety: v.keySetterAuthorized
        ? {
            sentiment: 'bad',
            text: 'A vote has authorized a key setter. Its owner can install new verification keys at once and take the pooled funds.',
            improvement: {
              to: 'warning',
              text: 'Delay upgrades by 7 days.',
            },
            sources: [{ section: 'upgrades-and-governance' }],
          }
        : {
            sentiment,
            text: `RAIL voters can replace the pool's code and take the pooled funds ${notice} after calling a vote. If a vote installs new verification keys, the account that uploads them can change them unnoticed until the vote takes effect. You can unshield before that.`,
            improvement: LONGER_NOTICE,
            sources: [{ section: 'upgrades-and-governance' }],
          },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'Breaking elliptic curves opens every note and links past payments.',

        improvement: {
          to: 'warning',
          text: 'Let RailOxide draw a random key for each shield and each note and stop writing viewing keys onchain in any form. Reach 50 depositors who use it.',
        },
        sources: [
          {
            title: 'A key exchange on viewing keys encrypts each note',
            url: `${RAILGUN_RUST}railgun-wallet/src/notes.rs#L49-L58`,
          },
          {
            title:
              'A wallet signature gives the key that encrypts your viewing key',
            url: `${RAILGUN_RUST}core/src/contracts/shield.rs#L178-L228`,
          },
        ],
      },
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pool. The trusted setup is weak too, with only 20 contributions to its second phase.',
      ),
    },
  })
}

export const railgunAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Install',
    text: `On Linux, download the [x86-64 Flatpak](${RELEASE_PAGE}) and check it against the hash under [Reference app](#reference-app). Set your software centre to manual updates and open the file with it.`,
    outside: true,
  },
  {
    name: 'Connect',
    text: `Before you unlock a wallet, add a ${toolLink('ethereumNode', 'local Ethereum node')} in RailOxide as the direct endpoint for reads. Keep one public endpoint and switch off everything on it except Submit.`,
    outside: true,
  },
  {
    name: 'Shield',
    text: 'Shield ETH, the asset with the most depositors.',
  },
  {
    name: 'Watch',
    text: 'Until you unshield, check [governance votes](https://stakerail.fi/) twice a week. Unshield before a vote takes effect if you disagree with it or if it changes the verification keys.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Note tree',
    text: 'Check in the Pool tab how full the tree with your notes is. If it is less than half full, wait longer. Earlier trees held 1,500 to 3,000 depositors of at least 0.1 ETH once half full.',
  },
  {
    name: 'Pay',
    text: 'Pay in ETH on Ethereum. Skip swaps through NEAR Intents, where the operator 1Click holds your funds until delivery.',
  },
  {
    name: 'Unshield',
    text: `${A.relayer('broadcaster')} ${A.commonAmounts} ${A.freshAddress}`,
  },
]
