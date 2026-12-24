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
        "The Mac app names the user's account to 0xbow's relayer in a fee quote when the send screen opens, before the relay names the recipient.",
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
const MONOREPO = `${MONOREPO_REPOSITORY}/blob/${MONOREPO_COMMIT}/`

const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/'
const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/c9a1f4ccb1638d365b9d0e307c923d9c08e302de/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md'

const RELEASE = {
  section: 'reference-app',
  title: 'Release hash and rebuild',
} as const

export function privacyPoolsV2Parties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum. After approval withdraw 0.1 ETH to a fresh address through the relayer.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'About 180 addresses have deposited enough for the same 0.1 ETH withdrawal. Only approved deposits give cover. 0xbow reports 15 of 1,418 deposits as declined or undecided.',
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
          { section: 'privacy-approved-list' },
          {
            title: 'Transact circuit',
            url:
              MONOREPO + 'packages/circuits/circuits/templates/Transact.circom',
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
        text: 'You run a fixed release that matches its public source. It signs your withdrawals and holds the files that prove them.',
        sources: [RELEASE],
      },
    },
    servers: {
      who: "0xbow's relayer and data feeds, public RPC endpoints",
      privacy: {
        sentiment: 'bad',
        text: 'Every request tells 0xbow that you run the release bundle, which few people do. 0xbow can match your deposit session to your withdrawal session, even with a hidden IP address.',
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
        text: 'A private withdrawal needs the latest approval list (ASP). Only 0xbow can supply it, since Ethereum shows only its root. 0xbow also runs the only relayer in the app.',
        improvement: {
          to: 'warning',
          text: 'Publish every change to the approval list on Ethereum.',
        },
        sources: [
          {
            title: 'The withdrawal screen needs a quote from the relayer',
            url: WEBSITE + 'components/withdraw-modal-provider.tsx#L4504-L4518',
          },
          {
            title: 'Withdrawal without the relayer',
            checked: '2026-12-19',
            url: RECOVERY,
          },
          {
            title: 'Only 0xbow hosts the approval list',
            checked: '2026-12-24',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#who-keeps-the-approval-list',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'Your proof fixes recipient, amount and fee.',
        sources: [
          {
            title: 'What the payout contract accepts',
            checked: '2026-12-19',
            url: RECOVERY + '#check-what-the-router-accepts',
          },
        ],
      },
    },
    keyholders: {
      who: `One key of 0xbow, the ${multisig} multisig and Aave governance`,
      privacy: {
        sentiment: 'bad',
        text: `0xbow can publish an approval list (ASP) that holds your deposit and decoys the app cannot recognise. Your next withdrawal then reveals your deposit. The ${multisig} multisig can change the vault at once to the same effect.`,
        improvement: {
          to: 'warning',
          text: `Prove with each list that it covers at least 50 depositors of ETH and let the app refuse any other. Delay every change by the ${multisig} multisig by 7 days.`,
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
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `0xbow can keep your deposit off the approval list. The ${multisig} multisig can pause withdrawals at once, which leaves only the public exit (ragequit). Aave can block redeeming the shares that hold your ETH.`,
        improvement: {
          to: 'warning',
          text: `Let anyone post an approval list and let the app deposit plain ETH. Let each pause end by itself and delay every other change by the ${multisig} multisig by 7 days.`,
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
        text: `The ${multisig} multisig can replace the vault at once and take the pooled funds. Aave voters can take the ETH behind the shares after about 5 days.`,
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
              MONOREPO +
              'packages/core-sdk/src/services/poolSessions/TransactOrchestrator.ts#L439-L462',
          },
          {
            title: 'Account keys come from a wallet signature',
            url:
              MONOREPO +
              'packages/evm-sdk/src/services/CryptoService.ts#L119-L154',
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
    text: 'Deposit one of the suggested amounts of ETH on Ethereum. The ETH pool has the most depositors. Then save the key that "Export account key" shows.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Open the app in a private window and sign in with the account key instead of a wallet. Withdraw a common amount such as 0.1 ETH. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'Use the public exit (ragequit) only for a deposit you never spent from.',
  },
]
