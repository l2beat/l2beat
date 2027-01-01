import { formatSeconds } from '@l2beat/shared-pure'
import {
  curvePower,
  defineParties,
  futureBreak,
  noticeSentiment,
} from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

const RAILOXIDE =
  'https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/'
const RAILGUN_RUST =
  'https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/'
const ANONYMITY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-anonymity.md'
const RELEASE_PAGE =
  'https://github.com/triamazikamno/railoxide/releases/tag/v0.3.0-rc.5'

export function railgunParties(v: {
  keySetterAuthorized: boolean
  upgradeDelay: number
}) {
  const notice = formatSeconds(v.upgradeDelay, { fullUnit: true })
  const sentiment = noticeSentiment(v.upgradeDelay)
  const LONGER_NOTICE = {
    to: 'good',
    text: 'Let every vote take effect 30 days after its call. This takes a new Voting contract, since the current one fixes 7 days.',
  } as const
  return defineParties({
    scope:
      'Shield ETH, pay another Railgun user and unshield ETH to a fresh address on Ethereum with RailOxide for Linux.',
    start: { party: 'servers', property: 'liveness' },
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'Each unshield names the note tree it spends from. In tree 5, opened on 9 December 2026, about 580 addresses have shielded at least 0.1 ETH and not taken it back. About 295 of them used the format that RailOxide shares with Railway. Earlier trees have 2,300 to 6,000.',
        improvement: {
          to: 'good',
          text: 'Let RailOxide hold an unshield from a growing note tree until 1,000 addresses have shielded that amount in its format and not taken it back. Let it move your notes from a full tree with fewer than 1,000 of them into a growing one.',
        },
        sources: [
          {
            title: 'Count of depositors per note tree',
            url: ANONYMITY,
            checked: '2027-01-01',
          },
        ],
      },
    },
    app: {
      who: 'triamazikamno, the pseudonymous developer of RailOxide',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. With manual updates, its publisher cannot change your copy.',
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
            url: RAILOXIDE + 'docs/flatpak.md?plain=1#L33-L56',
          },
        ],
      },
    },
    servers: {
      who: 'Broadcasters, the PPoI list service and public RPC providers',
      privacy: {
        sentiment: 'warning',
        text: 'The operator of the screening list (PPoI) can enter your deposit twice and recognise it when you next pay or unshield. The signed public list shows no such entry up to 1 January 2027. The steps send a PPoI each time, and we rate yellow because you can leave from the command line without one.',
        improvement: {
          to: 'good',
          text: "Prove with a note's first entry in the list and only against the signed public copy. Hold a payment until 1,000 depositors share its note tree and its part of the list.",
        },
        sources: [
          {
            title: 'RailOxide moves a note to its latest entry',
            url: RAILGUN_RUST + 'poi/src/cache.rs#L783-L790',
          },
          {
            title: 'Search of the list for repeated entries',
            url: ANONYMITY + '#parts-of-the-screening-list',
            checked: '2027-01-01',
          },
          {
            title: 'Requests in the recommended setup',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-network.md#requests-in-the-recommended-setup',
            checked: '2026-12-31',
          },
          {
            title: 'Script that leaves without the list',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-recovery.md#withdraw-from-the-command-line',
            checked: '2026-12-31',
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: "RailOxide spends a note only with a proof that one fixed screening list accepted its origin (PPoI). The contracts do not ask for it. Without the list, you can pay and withdraw from the command line with Railgun's released library.",
        improvement: {
          to: 'good',
          text: 'Let users send and unshield without a PPoI when they submit the transaction themselves. Broadcasters can keep asking for one.',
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
            title: 'Script and withdrawal on a fork without the list',
            checked: '2026-12-31',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/railgun/verificationSteps-recovery.md#withdraw-from-the-command-line',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your proof fixes recipient, amount and fee. RailOxide refuses a fee above the maximum you approve.',
        sources: [
          {
            contract: 'RailgunSmartWallet',
            title: 'The proof binds outputs and transaction data',
          },
          {
            title: 'The review shows the maximum fee',
            url:
              RAILOXIDE +
              'bins/wallet/src/root/private_action/generation.rs#L144-L172',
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
        text: `RAIL voters can pause every withdrawal ${notice} after calling a vote. You can unshield at any moment before.`,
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
            text: `RAIL voters can replace the pool's code and take the pooled funds ${notice} after calling a vote. If the vote installs new verification keys, one account can swap them without an event until the vote takes effect. You can unshield before that.`,
            improvement: LONGER_NOTICE,
            sources: [{ section: 'upgrades-and-governance' }],
          },
    },
    codebreaker: {
      privacy: futureBreak({
        text: 'Keys on Curve25519 encrypt the notes. Breaking elliptic curves opens every note and links past payments.',
        improvement:
          'Let RailOxide draw a random key for each shield and each note and stop writing viewing keys onchain in any form. Reach 1,000 depositors who use it in one note tree.',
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
      }),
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
    name: 'Set up',
    text: `At the first start, tick "I understand the risks". On the page Connection choose "Edit in Settings…", switch on "Mimic Railway by default" and save. Your shields then look like those of the Railway wallet.`,
    outside: true,
  },
  {
    name: 'Use your node',
    text: `On the page Chains open "Connect your own node" and pick Ethereum. Enter the address of a ${toolLink('ethereumNode', 'local Ethereum node')} and choose Done.`,
    outside: true,
  },
  {
    name: 'Shield',
    text: 'Set a vault password, choose "Generate new wallet" and write down the recovery phrase. Then shield ETH.',
  },
  {
    name: 'Watch',
    text: 'Until you unshield, open Governance in RailOxide twice a week. Unshield before a vote takes effect if you disagree with it or if it changes the verification keys.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Note tree',
    text: 'The unshield form names your note tree and counts its deposits that are large enough for the exit. In tree 5, wait if it shows fewer than 100, since each new deposit adds to your crowd.',
  },
  {
    name: 'Pay',
    text: 'Pay in ETH on Ethereum.',
  },
  {
    name: 'Amounts',
    text: A.commonAmounts,
  },
  {
    name: 'Unshield',
    text: `Choose ETH as the output. ${A.relayer('broadcaster')} ${A.freshAddress}`,
  },
  {
    name: 'Leave sooner',
    text: 'If you hold notes in trees 0 to 4, you can leave without the random wait, since the crowds there are larger.',
  },
]
