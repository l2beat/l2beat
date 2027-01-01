import { BN254_ADVISORY_SOURCE } from '../../common/bn254Advisory'
import { defineParties, futureBreak } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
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

// v1.privacypools.com 2.18.0, which closed deposits.
const WEBSITE =
  'https://github.com/0xbow-io/privacy-pools-website/blob/4ffb99bf822142c1b49d99eb992e87294ba6fa06/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/'

// The pools take no new deposits, so the improvements name only what still
// helps the people who hold one.
const FREEZE_LIST =
  'Decide on the last pending deposits, post a final approved list and give up every role over the Entrypoint.'

const RELEASE = {
  section: 'reference-app',
  title: 'Release hash and rebuild',
} as const

export function privacyPoolsParties(multisig: string) {
  return defineParties({
    scope:
      'Withdraw 0.1 ETH of an approved deposit made in the Ambire extension on Ethereum to a fresh address through a relayer. New deposits ended on 31 December 2026.',
    start: { party: 'keyholders', property: 'privacy' },
    public: {
      privacy: {
        sentiment: 'good',
        text: 'About 1,370 users with an approved deposit could have made the same 0.1 ETH withdrawal. They hold about 1,440 addresses. At 1 ETH about 460 addresses remain.',
        sources: [
          {
            title: 'Depositors by amount to block 26,751,900',
            checked: '2026-12-31',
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
        text: "By default Ambire's RPC sees your depositing account and your recipient. Each relayer you ask sees recipient and amount. The steps keep them apart with a second browser profile and an IP-hiding route for the whole computer.",
        improvement: {
          to: 'good',
          text: 'Send the requests of each private account through its own Tor or Nym route inside Ambire. Give the check of which depositors use Ambire another route.',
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
        text: "Every private withdrawal needs 0xbow's approved list, which we found only at 0xbow and the hosting company Pinata. Ambire submits the withdrawal only through a relayer or the company Pimlico. The public exit (ragequit) takes none of them.",

        improvement: {
          to: 'warning',
          text: 'Post the final approved list on Ethereum.',
        },
        sources: [
          {
            title: 'Hosts of the approved list',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#hosts-of-the-approved-list',
            checked: '2026-12-31',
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
          text: FREEZE_LIST,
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
        text: `0xbow can drop your deposit from the approved list at any time. The ${multisig} multisig can stop all private withdrawals at once. You can then only take the deposit back publicly to the depositing address (ragequit).`,
        improvement: {
          to: 'good',
          text: FREEZE_LIST,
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
        text: `The ${multisig} multisig can replace the Entrypoint at once and take one relayed withdrawal before you notice. It cannot touch funds that sit in a pool.`,
        improvement: {
          to: 'good',
          text: 'Give up every role over the Entrypoint.',
        },
        sources: [
          {
            contract: 'PrivacyPoolsEntrypoint',
            title: 'Relayed withdrawals pass through it',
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
      privacy: futureBreak({
        text: 'Breaking secp256k1, the curve of Ethereum wallets, opens accounts that the website derived from a wallet signature. Up to 750 of the 1,440 depositing addresses may have such an account and would no longer hide you.',
        improvement:
          'Let holders move their deposits to a version that draws account keys at random and puts nothing on Ethereum that a broken curve opens. Reach 1,000 depositors there.',
        sources: [
          {
            title: 'The website derives phrases from wallet signatures',
            url: WEBSITE + 'src/utils/walletSeed.ts#L35-L78',
          },
          {
            title: 'Depositors since wallet signatures',
            checked: '2026-12-31',
            url:
              VERIFICATION +
              'verificationSteps-anonymity.md#depositors-since-wallet-signatures',
          },
          {
            title: 'Your own notes come from a key that stays unpublished',
            url: AMBIRE_COMMON + 'src/consts/privacyPools.ts#L22-L37',
          },
        ],
      }),
      safety: {
        sentiment: 'bad',
        text: 'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pools.',
        improvement: {
          to: 'good',
          text: 'Let holders move their deposits to a version where every proof avoids BN254 or counts only with a second proof that does. The proof without BN254 must need no trusted setup, or one that our [framework for trusted setups](/publications/privacy-methodology#trusted-setup) rates green.',
        },
        sources: [BN254_ADVISORY_SOURCE, { section: 'trusted-setups' }],
      },
    },
  })
}

export const privacyPoolsAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Website deposits',
    text: `For a deposit made on v1.privacypools.com, follow only this step. If you use a wallet there, first choose "Download Recovery Phrase" in the menu. Then open the page in ${toolLink('torBrowser')}. Choose Connect, "Use a recovery phrase" and "Manually load an account". Paste the phrase, choose Load Account and withdraw to a fresh address without connecting a wallet. If the page shows "Key Migration Needed", first choose "Continue with Migration", wait for "Migration Successful" and sign in again on another day.`,
    outside: true,
  },
  {
    name: 'Load',
    text: 'Check `ambire-extension-v7.3.2-webkit.zip` from the [Ambire release](https://github.com/AmbireTech/extension/releases/tag/v7.3.2) against the hash under [Reference app](#reference-app) and extract it. Open a new browser profile. On its extensions page turn on Developer mode, choose Load unpacked and pick the folder, since the Chrome Web Store build updates itself.',
    outside: true,
  },
  {
    name: 'Separate',
    text: `${A.ipHidingRoute('Ambire')} On its first screen choose "Set up privacy first", then "Max privacy" and "Turn on max privacy".`,
    outside: true,
  },
  {
    name: 'Import',
    text: 'Import only the phrase of the private account and keep a copy, since every way out needs it. Under Accounts, Private, choose "Add a Privacy Pools account", then Add beside that phrase. If the phrase also belongs to your ordinary wallet, Ambire\'s RPC can tie the two together.',
  },
  {
    name: 'Check the crowd',
    text: 'In the private account choose Send and enter a common amount such as 0.1 ETH. Lower it if Ambire shows that fewer than 50 deposits cover you. Send nothing at zero, since the list may then hold only your deposit. Without new deposits the count for 0.1 ETH [falls below 50](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools/verificationSteps-anonymity.md#the-count-in-ambire) by 20 February 2027.',
  },
  {
    name: 'Withdraw',
    text: `${A.freshAddress} Withdraw the rest the same way on another day.`,
  },
  {
    name: 'Ragequit',
    text: 'If a deposit still shows "Being verified" after 7 days, open its token in the profile you deposited from. Choose "Rage quit" to take it back publicly. If you already withdrew a part, wait until 0xbow lists the deposit again, since a ragequit links your last withdrawal to it.',
  },
]
