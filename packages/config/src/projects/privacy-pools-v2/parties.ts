import { BN254_ADVISORY_SOURCE } from '../../common/bn254Advisory'
import { curvePower, defineParties, futureBreak } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const REFERENCE_APP = {
  name: 'Privacy Pools release bundle',
  url: 'https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.11.0',
  since: '2026-11-18',
  version: '1.11.0',
  delivery: {
    type: 'pinned',
    pin: {
      type: 'ipfs',
      cid: 'bafybeieot4wunpfp3zsw4ph3x3h3mjwk67ngtxciqq52chuprbvtc3peii',
    },
    rebuild:
      'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/privacy-pools-v2/verificationSteps-build.md',
  },
  source: {
    repository: 'https://github.com/0xbow-io/privacy-pools-website-v2',
    commit: 'ca2ebac2db9ccd799d7cc858e9488decbcbc71a5',
  },
  checkedApps: [
    {
      name: 'Casberi',
      finding:
        "When you open the send screen, the Mac app 3.0.36 names your account to 0xbow's relayer in a fee quote. The same relayer then gets the recipient.",
      fix: 'Ship the fix that Casberi for iPhone has had since December. Its fee quotes name no account.',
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

/** 0xbow on the BN254 warning, 31 December 2026. */
export const RISK_NOTICE =
  'https://0xbow.io/blog/pqai-update-privacy-pools-v1-deposits-frozen-v2-migration-live'

const RELEASE = {
  section: 'reference-app',
  title: 'Release hash and rebuild',
} as const

export function privacyPoolsV2Parties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH on Ethereum. After approval withdraw 0.1 ETH to a fresh address through the relayer. The ratings exclude payments, claim links and swaps.',
    start: { party: 'codebreaker', power: 'safety' },
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'About 230 addresses have deposited at least 0.1 ETH and not taken it back. The count can include some of the 16 deposits 0xbow declined and the 4 it has not decided. These give no cover.',
        improvement: {
          to: 'good',
          text: 'Reach 1,000 approved depositors of at least 0.1 ETH.',
        },
        sources: [
          {
            title: 'Depositors by asset to block 26,751,900',
            checked: '2026-12-31',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
          },
          {
            title: "0xbow's feed of declined deposits",
            url: 'https://api-v2.0xbow.io/labels/rejected?chainId=1',
            checked: '2026-12-31',
          },
          {
            title: "0xbow's feed of undecided deposits",
            url: 'https://api-v2.0xbow.io/labels/poi-required?chainId=1',
            checked: '2026-12-31',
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
        text: 'You run a fixed release that matches its public source. The page at privacypools.com can change at any visit. Your copy stays the same.',
        sources: [RELEASE],
      },
    },
    servers: {
      who: "0xbow's relayer and data feeds, public RPC endpoints",
      privacy: {
        sentiment: 'bad',
        text: 'Each request shows 0xbow which release you run from a local copy. By 1 January 2027 GitHub counted fewer than 50 downloads of the bundle across all releases, some of them ours. 0xbow can match your deposit session to your withdrawal session, even with a hidden IP address.',
        improvement: {
          to: 'warning',
          text: 'Let privacypools.com and the bundle send the same requests from a sandboxed frame. Every copy then shows 0xbow the same Origin header. Green takes the built-in Nym client, shipped with the app and on by default in both.',
        },
        sources: [
          {
            title: 'App markers in requests',
            checked: '2027-01-01',
            url:
              VERIFICATION +
              'verificationSteps-network.md#app-markers-in-requests',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Every private withdrawal needs 0xbow's approved list, which we found only at 0xbow and the hosting company Pinata. 0xbow also runs the only relayer in the app. The public exit (ragequit) needs neither.",

        improvement: {
          to: 'warning',
          text: 'Publish every change to the approved list on Ethereum and let the app read it there.',
        },
        sources: [
          {
            title: 'Hosts of the approved list',
            checked: '2026-12-31',
            url:
              VERIFICATION +
              'verificationSteps-recovery.md#hosts-of-the-approved-list',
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
        text: `0xbow can publish an approved list with only your deposit and decoys that look real to the app. Your next withdrawal then reveals your deposit. The ${multisig} multisig can change the vault at once to the same effect.`,

        improvement: {
          to: 'warning',
          text: `Let the app refuse an approved list that drops more than 10 entries of the list shipped with its release. Accept each approved list for 7 days after a newer one. Let a pause stop only deposits. Delay every other change by the ${multisig} multisig by 7 days.`,
        },
        sources: [
          {
            contract: 'ASPRegistry',
            title: 'updateASPRoot: a new list applies at once',
          },
          { section: 'privacy-approved-list' },
          { section: 'upgrades-and-governance' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        verdict: 'lock funds',
        text: `0xbow can drop your deposit from the approved list at any time. The ${multisig} multisig can pause withdrawals at once and close the public exit (ragequit) by upgrading the vault. Aave's guardian can stop you from redeeming your Aave shares for ETH.`,
        improvement: {
          to: 'warning',
          text: 'Accept each approved list for 7 days after a newer one, let a pause stop only deposits and delay every other change by 7 days. Offer plain ETH deposits in the app next to Aave shares and reach 50 depositors there.',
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
          text: `Delay every change by the ${multisig} multisig by 7 days. Offer plain ETH deposits in the app next to Aave shares and reach 50 depositors there.`,
        },
        sources: [
          { contract: 'PoolVault', title: 'Upgradeable by the multisig' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: futureBreak({
        text: 'Breaking Curve25519 opens the notes of every registered account and links its withdrawals to its deposits.',
        improvement:
          "Derive every account key from a random secret, the nullifying key included, and encrypt a user's own notes symmetrically. Encrypt deposit data to a post-quantum key of 0xbow and reach 1,000 depositors who use both.",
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
              SDK + 'packages/evm-sdk/src/services/CryptoService.ts#L119-L166',
          },
        ],
      }),
      safety: {
        ...curvePower(
          'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the vault. The second check that 0xbow announced is not live.',
        ),
        sources: [
          BN254_ADVISORY_SOURCE,
          {
            title: '0xbow: the same risk applies to funds in v2',
            url: RISK_NOTICE,
            checked: '2026-12-31',
          },
          { section: 'trusted-setups' },
        ],
        // The change 0xbow has announced. It earns yellow, as for refunds of zk.money v5.
        improvement: {
          to: 'warning',
          text: 'Release the second verifier, an enclave that checks every deposit, payment and payout without BN254 before the vault accepts it. Let anyone rebuild its code and run it for their own exit.',
        },
      },
    },
  })
}

export const privacyPoolsV2Advice: PrivacyAdviceStep[] = [
  {
    name: 'Load',
    text: `Set up ${toolLink('ipfsDesktop')} as its entry says and import \`site.car\` (1.3 GB) from the [v${REFERENCE_APP.version} release](${REFERENCE_APP.url}) under Files, Import, From CAR. The app is then at \`http://localhost:8080/ipfs/${REFERENCE_APP.delivery.pin.cid}\`. A [rebuild](${REFERENCE_APP.delivery.rebuild}) from the reviewed source gives the same hash.`,
    outside: true,
  },
  {
    name: 'Hide your IP',
    text: `Send all traffic through ${toolLink('nymVpn')} with the Random profile before you open the app. The relayer address that the app uses by default refuses most Tor exits.`,
    outside: true,
  },
  {
    name: 'Connect',
    text: 'Connect an ordinary wallet, since a smart contract wallet signs in with a passkey and gets no account key. Confirm the one-time registration. Open "Privacy & keys" in the account menu, choose "Export Keys" and save the "Account key".',
  },
  {
    name: 'Deposit',
    text: "Under Shield pick one of the suggested amounts of ETH on Ethereum. Take more than you plan to withdraw, since the withdrawal also pays the relayer's fee. Ignore the outdated notice that deposits of yield assets are paused.",
  },
  {
    name: 'Back up',
    text: `Open "Privacy & keys" and save the file from "Export Notes". With it and an RPC endpoint that serves old logs, a new browser can exit without 0xbow's servers. Repeat this after each deposit.`,
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Once 0xbow has approved your deposit, reconnect ${toolLink('nymVpn')} and open the app in a private window. Choose "Connect Wallet", then "Use an account key", and withdraw a common amount such as 0.1 ETH. ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'If the app marks your deposit "Rejected", connect the wallet you deposited from. Choose Exit in the menu of that deposit, the public exit (ragequit). Do so only if you never spent from it, since the exit shows the transaction that made the note.',
  },
]
