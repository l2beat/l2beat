import { defineParties, getForgingCost, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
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
        text: 'About 180 addresses have deposited enough for the same 0.1 ETH withdrawal. 0xbow reports 15 of 1,418 deposits as declined or undecided, which give no cover.',
        improvement: {
          to: 'good',
          text: 'Reach 1,000 approved depositors of at least 0.1 ETH. Publish a proof of their number with each approval list.',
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
        ],
      },
    },
    app: {
      who: '0xbow, which publishes the app',
      privacy: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. The page at privacypools.com can change at any visit.',
        sources: [RELEASE],
      },
      safety: {
        sentiment: 'good',
        text: 'You run a fixed release that matches its public source. It holds the key that authorises your withdrawals and the files that prove them.',
        sources: [RELEASE],
      },
    },
    servers: {
      who: "0xbow's relayer and data feeds, public RPC endpoints",
      privacy: {
        sentiment: 'bad',
        text: 'Requests to 0xbow name the release bundle, which few people run. 0xbow can match your deposit session to your withdrawal session, even with a hidden IP address.',
        improvement: {
          to: 'good',
          text: 'Send every request through the built-in Nym client from the first load. Make requests from local copies look like those of the website.',
        },
        sources: [
          {
            title: 'What each request says about the app',
            checked: '2026-12-24',
            url:
              VERIFICATION +
              'verificationSteps-network.md#what-each-request-says-about-the-app',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "0xbow publishes the approval list (ASP) that every private withdrawal needs and runs the only relayer in the app. Ethereum stores only the list's root and IPFS address. On IPFS we found only 0xbow's copy.",

        improvement: {
          to: 'warning',
          text: 'Publish every change to the approval list on Ethereum and let the app read it there.',
        },
        sources: [
          {
            title: 'Who serves the approval list',
            checked: '2026-12-24',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#who-keeps-the-approval-list',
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
        text: `0xbow can publish an approval list (ASP) that holds your deposit and decoys the app cannot recognise. Your next withdrawal then reveals your deposit. The ${multisig} multisig can change the vault at once to the same effect.`,

        improvement: {
          to: 'warning',
          text: 'Prove with each list that it keeps at least 50 earlier approved depositors of 0.1 ETH or more. Let the app refuse any other list and delay every change by the 2/4 multisig by 7 days.',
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
        text: `0xbow can keep your deposit off the approval list. The ${multisig} multisig can pause withdrawals at once, which leaves only the public exit (ragequit). Aave's guardian can block redeeming the shares that hold your ETH.`,
        improvement: {
          to: 'warning',
          text: `Let withdrawals also accept approval lists from other publishers and let the app deposit plain ETH. Let each pause end by itself and delay every other change by the ${multisig} multisig by 7 days.`,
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
          text: 'Encrypt notes and deposit data to post-quantum keys that do not come from a wallet signature. Reach 50 depositors who use them.',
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
      safety: setupPower(
        TRUSTED_SETUPS.PrivacyPoolsV2,
        getForgingCost(TRUSTED_SETUPS.PrivacyPoolsV2, 'withdrawals'),
      ),
    },
  })
}

export const privacyPoolsV2Advice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Set up ${toolLink('ipfsDesktop')} as its entry says and use Import CAR on \`site.car\` from the [v${REFERENCE_APP.version} release](${REFERENCE_APP.url}). The app is then at \`http://localhost:8080/ipfs/${REFERENCE_APP.delivery.pin.cid}\`. A [rebuild](${REFERENCE_APP.delivery.rebuild}) from the reviewed source gives the same CID.`,
    outside: true,
  },
  {
    name: 'Hide your IP',
    text: `Send all traffic through ${toolLink('nymVpn')} with the Random profile before you open the app. Reconnect before you withdraw. 0xbow's relayer refuses most Tor exits.`,
    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Sign in with a wallet, since a passkey account cannot export its key. Deposit one of the suggested amounts of ETH on Ethereum. Save the key that "Export account key" shows.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Once 0xbow has approved your deposit, open the app in a private window and sign in with the account key. Withdraw a common amount such as 0.1 ETH. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'If 0xbow declines your deposit, take it back through the public exit (ragequit). Do so only if you never spent from it.',
  },
]
