import { curvePower, defineParties } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const REFERENCE_APP = {
  name: 'Privacy Pools release bundle',
  url: 'https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.9.1',
  since: '2026-11-18',
  version: '1.9.1',
  delivery: {
    type: 'pinned',
    pin: {
      type: 'ipfs',
      cid: 'bafybeieh6rzy7ey7yeh34dedcbeyisorgx2cpbqzcgbayllod36l53jbpa',
    },
    rebuild:
      'https://github.com/0xbow-io/privacy-pools-website-v2/blob/3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34/docs/static-releases.md',
  },
  source: {
    repository: 'https://github.com/0xbow-io/privacy-pools-website-v2',
    commit: '3a8dd5d548ff88b8ad2282d5f42bd8b29272ea34',
  },
  checkedApps: [
    {
      name: 'Casberi',
      finding:
        "When you open the send screen, the Mac app names your account to 0xbow's relayer in a fee quote. The same relayer then gets the recipient.",
      fix: 'Quote fees without naming an account until the recipient is set, as the release bundle does.',
      source:
        'https://github.com/alexanderchopan/casberi/blob/095e43840070f5c4fcb0264d1c701ba68111c9db/Casberi/Casberi/Model/PrivateMove.swift#L367-L372',
    },
  ],
} satisfies ProjectPrivacyReferenceApp
const WEBSITE = `${REFERENCE_APP.source.repository}/blob/${REFERENCE_APP.source.commit}/`
export const MONOREPO_REPOSITORY =
  'https://github.com/0xbow-io/privacy-pools-v2-monorepo'
export const MONOREPO_COMMIT = '61fac03acd1fc306164ddc234f7fac4147d04493'
/** Source of SDK 1.2.0, the version in the release bundle. */
const SDK = `${MONOREPO_REPOSITORY}/blob/c06c4b984da848cf517ee4a3e9b933d3188c06e0/`

const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/'

const RELEASE = {
  section: 'reference-app',
  title: 'Release hash and rebuild',
} as const

export function privacyPoolsV2Parties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum. After approval withdraw 0.1 ETH to a fresh address through the relayer. The ratings exclude payments, claim links and swaps.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'About 180 addresses have deposited enough for the same 0.1 ETH withdrawal. 0xbow reports 13 deposits on Ethereum as declined and 2 as undecided, which give no cover.',
        improvement: {
          to: 'good',
          text: 'Reach 1,000 approved depositors of at least 0.1 ETH.',
        },
        sources: [
          {
            title: 'Depositors by asset to block 26,696,515',
            checked: '2026-12-24',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
          },
          {
            title: "0xbow's feed of declined deposits",
            url: 'https://api-v2.0xbow.io/labels/rejected?chainId=1',
            checked: '2026-12-25',
          },
          {
            title: "0xbow's feed of undecided deposits",
            url: 'https://api-v2.0xbow.io/labels/poi-required?chainId=1',
            checked: '2026-12-25',
          },
        ],
      },
    },
    app: {
      who: '0xbow, which publishes the app',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. Its publisher cannot change your copy.',
        sources: [RELEASE],
      },
      safety: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. The page at privacypools.com can change at any visit, which leaves your copy unchanged.',
        sources: [RELEASE],
      },
    },
    servers: {
      who: "0xbow's relayer and data feeds, public RPC endpoints",
      privacy: {
        sentiment: 'bad',
        text: 'Each request to 0xbow names the release bundle, which had five downloads on GitHub by 24 December 2026. 0xbow can match your deposit session to your withdrawal session, even with a hidden IP address.',
        improvement: {
          to: 'good',
          text: 'Send every request through the built-in Nym client from the first load. Ship that client in the bundle, since its download names the bundle to other servers.',
        },
        sources: [
          {
            title: 'App markers in requests',
            checked: '2026-12-24',
            url:
              VERIFICATION +
              'verificationSteps-network.md#app-markers-in-requests',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "0xbow publishes the approval list that every private withdrawal needs and runs the only relayer in the app. Ethereum stores only the list's root and IPFS address. On IPFS we found it only at the hosting company Pinata.",

        improvement: {
          to: 'warning',
          text: 'Publish every change to the approval list on Ethereum and let the app read it there.',
        },
        sources: [
          {
            title: 'Hosts of the approval list',
            checked: '2026-12-24',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#hosts-of-the-approval-list',
          },
          {
            title: 'The app knows one relayer',
            url: WEBSITE + 'config/prod-deployments.ts#L42-L55',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your proof fixes recipient, amount and fee.',
        sources: [
          {
            contract: 'PoolVault',
            title: 'transact binds the proof to amount and payout data',
          },
          {
            contract: 'PPRouterETH',
            title: 'Recipient and fee come from the bound data',
          },
        ],
      },
    },
    keyholders: {
      who: `One key of 0xbow, the ${multisig} multisig, Aave governance and its guardian`,
      privacy: {
        sentiment: 'bad',
        text: `0xbow can publish an approval list with only your deposit and decoys that look real to the app. Your next withdrawal then reveals your deposit. The ${multisig} multisig can change the vault at once to the same effect.`,

        improvement: {
          to: 'warning',
          text: `Let the app refuse an approval list that drops more than 10 entries of the list shipped with its release. Delay every change by the ${multisig} multisig by 7 days.`,
        },
        sources: [
          {
            contract: 'ASPRegistry',
            title: 'updateASPRoot: a new list applies at once',
          },
          {
            contract: 'PoolVault',
            title: 'transact accepts only the latest list',
          },
          { section: 'privacy-approved-list' },
          { section: 'upgrades-and-governance' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `0xbow can keep your deposit off the approval list. The ${multisig} multisig can pause withdrawals at once and block the public exit (ragequit) by upgrading the vault. Aave's guardian can stop you from redeeming your Aave shares for ETH.`,
        improvement: {
          to: 'warning',
          text: `Accept each approval list for 7 days after a newer one and let a pause stop only deposits. Delay every other change by the ${multisig} multisig by 7 days. Let the app deposit plain ETH instead of Aave shares.`,
        },
        sources: [
          {
            contract: 'PoolVault',
            title: 'transact needs the latest list and stops during a pause',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${multisig} multisig can replace the vault at once and take the pooled funds. Aave voters can take the ETH behind the shares after at least 5 days.`,
        improvement: {
          to: 'warning',
          text: `Delay every change by the ${multisig} multisig by 7 days. Let the app deposit plain ETH instead of Aave shares.`,
        },
        sources: [
          { contract: 'PoolVault', title: 'Upgradeable by the multisig' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'Breaking elliptic curves opens the notes of every registered account and links its withdrawals to its deposits.',
        improvement: {
          to: 'warning',
          text: "Encrypt a user's own notes with a symmetric key from a random account secret. Encrypt deposit data to a post-quantum key of 0xbow. Reach 50 depositors who use both.",
        },
        sources: [
          {
            contract: 'Keystore',
            title: 'viewingKeys: one X25519 public key per account',
          },
          {
            title: 'Change notes are encrypted to your own viewing key',
            url:
              SDK +
              'packages/core-sdk/src/services/poolSessions/TransactOrchestrator.ts#L458-L482',
          },
          {
            title: 'Account keys come from a wallet signature',
            url:
              SDK + 'packages/evm-sdk/src/services/CryptoService.ts#L119-L154',
          },
        ],
      },
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the vault.',
      ),
    },
  })
}

export const privacyPoolsV2Advice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Set up ${toolLink('ipfsDesktop')} as its entry says and use Import CAR on \`site.car\` from the [v${REFERENCE_APP.version} release](${REFERENCE_APP.url}). The app is then at \`http://localhost:8080/ipfs/${REFERENCE_APP.delivery.pin.cid}\`. A [rebuild](${REFERENCE_APP.delivery.rebuild}) from the reviewed source gives the same hash.`,
    outside: true,
  },
  {
    name: 'Hide your IP',
    text: `Send all traffic through ${toolLink('nymVpn')} with the Random profile before you open the app. 0xbow's relayer refuses most Tor exits.`,
    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Sign in with a wallet, since a passkey account cannot export its key. Deposit one of the suggested amounts of ETH on Ethereum and ignore the outdated notice that Aave deposits are paused. Save the key that "Export account key" shows.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Once 0xbow has approved your deposit, reconnect ${toolLink('nymVpn')} and open the app in a private window. Sign in with the account key and withdraw a common amount such as 0.1 ETH. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'If the app marks your deposit "Rejected", choose "Exit" in its menu, the public exit (ragequit). Do so only if you never spent from it.',
  },
]
