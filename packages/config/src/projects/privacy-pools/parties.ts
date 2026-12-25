import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

// The ambire-common submodule of Ambire 7.3.2 (tag v7.3.2 at 0dad330), whose
// release zip a rebuild matches.
const AMBIRE =
  'https://github.com/AmbireTech/extension/blob/0dad3307d6e839bb04964b501e773e55bf723f4e/'
const AMBIRE_COMMON =
  'https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/'
// @kohaku-eth/privacy-pools 0.1.0-alpha.41, the SDK Ambire 7.3.2 bundles.
const KOHAKU =
  'https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/'

// v1.2.1, the circuits behind the verified verifiers.
const CIRCUITS =
  'https://github.com/0xbow-io/privacy-pools-core/blob/a80836a47451e662f127af17e11430ffa976c234/packages/circuits/circuits/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/'

const RELEASE = {
  section: 'reference-app',
  title: 'Release hash and rebuild',
} as const

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum in the Ambire extension. After approval withdraw 0.1 ETH to a fresh address through a relayer.',
    public: {
      privacy: {
        sentiment: 'good',
        text: 'About 1,440 addresses with an approved deposit could have made the same 0.1 ETH withdrawal. At 1 ETH about 460 remain.',
        sources: [
          {
            title: 'Depositors by amount to block 26,696,515',
            checked: '2026-12-24',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
          },
          { section: 'privacy-approved-list' },
        ],
      },
    },
    app: {
      who: 'Ambire, which publishes the extension',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. Its publisher cannot change your copy.',
        sources: [RELEASE],
      },
      safety: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. Chrome does not update an extension that you load unpacked.',
        sources: [
          RELEASE,
          {
            title: 'Chrome updates only packed extensions',
            url: 'https://github.com/chromium/chromium/blob/149.0.7827.95/extensions/common/manifest.h#L79-L91',
          },
        ],
      },
    },
    servers: {
      who: "Ambire's RPC, fatlabs' CDN, 0xbow's list feed, Fast Relay and Cloaked Relay",
      privacy: {
        sentiment: 'warning',
        text: "By default Ambire's RPC sees your depositing account and your recipient. Each relayer you ask sees recipient and amount. The steps keep deposit and recipient apart with a second browser profile and an IP-hiding route for the whole computer.",
        improvement: {
          to: 'good',
          text: 'Send the requests of each private account through its own Tor or Nym route inside Ambire. Ambire also checks which depositors are Ambire accounts. Give that check a route of its own.',
        },
        sources: [
          {
            title: 'Requests of both profiles',
            url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/verificationSteps-network.md#two-browser-profiles',
            checked: '2026-12-25',
          },
          {
            title: 'The RPC looks up the recipient as you type it',
            url:
              AMBIRE +
              'src/common/components/AddressBookContact/AddressBookContact.tsx#L83-L90',
          },
          {
            title: 'Every relayer gets recipient and amount with a quote',
            url: KOHAKU + 'state/thunks/quoteThunk.ts#L124-L135',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: '0xbow publishes the approved list that every private withdrawal needs. Ethereum stores only its root and its address on IPFS, where we found it only at the hosting company Pinata. Ambire submits a withdrawal only through a relayer or the company Pimlico.',

        improvement: {
          to: 'good',
          text: "Publish every change to the approved list on Ethereum. Let Ambire read it there and submit a withdrawal from the user's own wallet.",
        },
        sources: [
          {
            title: 'Hosts of the approved list',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#hosts-of-the-approved-list',
            checked: '2026-12-24',
          },
          {
            title: "Ambire knows two routes, relayers and Kohaku's paymaster",
            url: AMBIRE_COMMON + 'src/interfaces/privacyPools.ts#L342-L346',
          },
          {
            title: 'Kohaku withdrawals always go to Pimlico',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L188-L198',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your proof fixes recipient, amount and fee.',
        sources: [
          {
            title: 'Checks on the relayed withdrawal',
            url: AMBIRE_COMMON + 'src/libs/privacyPools/relayedWithdrawal.ts',
          },
          {
            contract: 'PrivacyPoolETH',
            title: 'The proof is bound to the withdrawal data',
          },
        ],
      },
    },
    keyholders: {
      who: `One key of 0xbow and the ${multisig} Privacy Pools multisig`,
      privacy: {
        sentiment: 'bad',
        text: `0xbow and the ${multisig} multisig can each publish an approved list that holds only your deposit. Your next withdrawal then reveals your deposit. Ambire shows how many recent deposits you hide among and sends even at zero.`,

        improvement: {
          to: 'good',
          text: 'Let Ambire refuse an approved list unless at least 1,000 earlier approved depositors remain on it. Count only deposits of at least 0.1 ETH.',
        },
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'updateRoot: a new list applies at once',
          },
          {
            title: 'A low count of covering deposits only shows a warning',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L268-L272',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `0xbow can drop your deposit from the approved list or never add it. The ${multisig} multisig can stop all private withdrawals at once. You can then only take the deposit back publicly to the depositing address (ragequit).`,
        improvement: {
          to: 'warning',
          text: `Upgrade the Entrypoint to accept each approved list for 7 days after a newer one. Delay every change by the ${multisig} multisig by 7 days.`,
        },
        sources: [
          {
            contract: 'PrivacyPoolETH',
            title: 'validWithdrawal accepts only the latest list',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: `The ${multisig} multisig can replace the Entrypoint at once and steal deposits and relayed withdrawals that pass through it. It cannot touch funds that sit in a pool.`,
        improvement: {
          to: 'good',
          text: `Delay every change by the ${multisig} multisig by 30 days.`,
        },
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'Deposits and relayed withdrawals pass through it',
          },
          {
            contract: 'PrivacyPoolETH',
            title: 'ragequit pays the depositor without the Entrypoint',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'good',
        text: 'Notes are hashes onchain, which a break of elliptic curves does not open. The note secrets come from a key apart from your Ethereum accounts.',
        sources: [
          { title: 'Commitment circuit', url: CIRCUITS + 'commitment.circom' },
          {
            title: 'The key behind the note secrets',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      },
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pools.',
        { immutable: true },
      ),
    },
  })
}

export const privacyPoolsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: "Check `ambire-extension-v7.3.2-webkit.zip` from the [Ambire release](https://github.com/AmbireTech/extension/releases/tag/v7.3.2) against the hash under [Reference app](#reference-app) and extract it. On Chrome's extensions page turn on Developer mode, choose Load unpacked and pick the folder.",
  },
  {
    name: 'Private account',
    text: 'Under Accounts, Private, choose "Add a Privacy Pools account", then "Create new recovery phrase for it". Back up that phrase.',
  },
  {
    name: 'Deposit',
    text: 'Open your usual account and choose Send. Pick ETH and, in the list of recipients, your private account.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Separate',
    text: `Once your deposit is approved, load the same extension in a new browser profile. ${A.ipHidingRoute('Ambire')} On the first screen choose "Set up privacy first", then "Max privacy" and "Turn on max privacy".`,
    outside: true,
  },
  {
    name: 'Import',
    text: 'Import only the phrase of the private account. Under Accounts, Private, choose "Add a Privacy Pools account", then Add beside that phrase.',
  },
  {
    name: 'Withdraw',
    text: `In the private account choose Send and keep 0xBow under "Send through", which uses a relayer. Withdraw a common amount such as 0.1 ETH. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'A declined or removed deposit still shows "Being verified". If that lasts longer than 7 days, open the token in the profile you deposited from and choose "Rage quit" to take it back publicly. If you already withdrew a part, wait until 0xbow lists the deposit again, since a ragequit links your last withdrawal to it.',
  },
]
