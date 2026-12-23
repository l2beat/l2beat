import { defineParties, setupPower } from '../../common/parties'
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
const DOCS = 'https://docs.privacypools.com/'

export function privacyPoolsV2Parties(multisig: string) {
  return defineParties({
    scope:
      'Deposit ETH or USDC on Ethereum, swap into the other asset and pay a registered user. The recipient redeems the yield shares. Both accounts use wallet signatures.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'The public relay fee reveals which asset you sent. A recipient can hash each note’s label and find the first approved list containing that hash.',
        improvement: {
          to: 'good',
          text: 'Hide which asset pays the relay fee, keep labels from recipients and reach 1,000 depositors per asset.',
        },
        sources: [
          { section: 'privacy-approved-list' },
          { contract: 'PoolVault' },
          {
            title: 'Transact circuit',
            url:
              MONOREPO + 'packages/circuits/circuits/templates/Transact.circom',
          },
          {
            title: 'Relayed transfers pay the fee as a public output',
            checked: '2026-10-30',
            url: DOCS + 'operations/transfer',
          },
          {
            title: 'Ragequit publishes the label and owner',
            checked: '2026-10-30',
            url: DOCS + 'operations/ragequit',
          },
          {
            title: 'Every output note inherits the label of an input',
            url:
              MONOREPO +
              'packages/circuits/circuits/templates/helpers/ValueConservation.circom',
          },
          {
            contract: 'ASPRegistry',
            title: 'Each root update links its list on IPFS',
          },
          {
            title: 'Share counts encode the exchange rate at deposit',
            checked: '2026-10-30',
            url: DOCS + 'concepts/yield-shares',
          },
          {
            title: 'Tutela (arXiv:2201.06811)',
            url: 'https://arxiv.org/abs/2201.06811',
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'good',
        text: 'Loading the verified release by its IPFS hash prevents 0xbow from replacing the page.',
        sources: [
          {
            section: 'reference-app',
            title: 'Release hash and reproducible build',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The release hash fixes the code that signs payments and the files that generate proofs.',
        sources: [
          {
            section: 'reference-app',
            title: 'Release bundle and build recipe',
          },
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'warning',
        text: '0xbow can substitute a viewing key and read the recipient’s note. After a reshield, its label alone cannot identify the original deposit.',
        improvement: {
          to: 'good',
          text: "Let the app check the recipient's viewing key against the Keystore contract.",
        },
        sources: [
          {
            title: 'Account reads come only from the local registry',
            url: WEBSITE + 'services/keystore-registry-reads.ts#L29-L33',
          },
          {
            title: 'Public node when the build has no Alchemy key',
            url: WEBSITE + 'config/prod-deployments.ts#L99-L105',
          },
          {
            title: "The deposit screen polls a connected wallet's balances",
            url: WEBSITE + 'components/home/action-hub.tsx#L2381-L2396',
          },
          {
            title: 'Viewing keys from the ASP feed are used unchecked',
            url: WEBSITE + 'services/viewing-key-cache.ts#L276-L312',
          },
          {
            title: 'What the relayer receives, the IP included',
            checked: '2026-10-30',
            url: DOCS + 'introduction/threat-model',
          },
        ],
      },
      liveness: {
        sentiment: 'warning',
        text: 'If 0xbow’s relayer or LI.FI stops, you need custom software, the approved list and the ASP’s current public key. Paying gas from linked addresses can expose the payment.',
        improvement: {
          to: 'good',
          text: "Let the app submit without a relayer, swap without LI.FI and read the approved list and the ASP's key from public sources.",
        },
        sources: [
          {
            title: 'The app needs the ASP’s public key for each deposit',
            url: WEBSITE + 'services/sdk-setup.ts#L599-L610',
          },
          {
            title: 'Ethereum transfers always use the relayer',
            url: WEBSITE + 'components/transfer-modal-provider.tsx#L552-L560',
          },
          {
            title: 'The withdrawal screen requests a binding fee quote',
            url: WEBSITE + 'components/withdraw-modal-provider.tsx#L4504-L4518',
          },
          {
            title: 'Swap and redeem both assets with simulated approvals',
            checked: '2026-12-19',
            url: 'https://github.com/l2beat/l2beat/blob/c9a1f4ccb1638d365b9d0e307c923d9c08e302de/packages/config/src/projects/privacy-pools-v2/verificationSteps-recovery.md',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'LI.FI supplies the swap instructions for a reshield. The app checks that they contain your deposit data, but LI.FI can redirect the output.',
        improvement: {
          to: 'good',
          text: "Let the app decode LI.FI's instructions and refuse any swap whose output does not reach the deposit.",
        },
        sources: [
          {
            title: 'Checks on the quoted transaction',
            url:
              MONOREPO +
              'packages/core-sdk/src/services/poolSessions/PoolSessionReshield.ts#L1120-L1144',
          },
          { contract: 'RelaySwaps' },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'bad',
        text: 'The ASP postman can link the next spend to a deposit by approving only that deposit alongside decoys.',
        improvement: {
          to: 'warning',
          text: 'Let the app refuse a list that approves fewer than 50 depositors of the asset, and delay vault upgrades by 7 days.',
        },
        sources: [
          { section: 'privacy-approved-list' },
          {
            contract: 'PoolVault',
            title: 'Spends must use the latest approved root',
          },
          {
            contract: 'ASPRegistry',
            title: 'updateASPRoot: the postman sets a new root with no delay',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'The ASP can reject either deposit, before or after the swap. Rejection or a vault pause leaves only a public exit. An Aave reserve freeze stops new deposits.',
        improvement: {
          to: 'warning',
          text: 'Approve deposits automatically after a fixed wait, and announce removals, pauses and upgrades 7 days ahead. Offer pools that hold the asset itself instead of Aave shares.',
        },
        sources: [
          { section: 'upgrades-and-governance' },
          {
            contract: 'PoolVault',
            title: 'transact: only the latest ASP root is accepted',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${multisig} Safe can upgrade the vault immediately. It can lower the tree limit, blocking ragequit once the tree fills. An Aave reserve pause blocks redemption of the shares you recover.`,
        improvement: {
          to: 'warning',
          text: "Put the Safe's powers behind a 7-day delay, and offer pools that hold the asset itself instead of Aave shares.",
        },
        sources: [
          {
            contract: 'PoolVault',
            title: 'ragequit checks the remaining tree capacity',
          },
          { contract: 'AccessRouter' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers viewing keys from the Keystore, revealing registered accounts’ notes and their deposit history.',
        improvement: {
          to: 'warning',
          text: "Encrypt notes and the ASP's deposit data with a post-quantum key exchange, using keys that do not come from a wallet signature.",
        },
        sources: [
          {
            contract: 'Keystore',
            title: 'viewingKeys: X25519 public key per account',
          },
          {
            title: 'Notes encrypted with X25519 ECDH and XChaCha20',
            url:
              MONOREPO +
              'packages/core-sdk/src/services/NoteComputationService.ts#L242-L260',
          },
          {
            title: "Change notes go to the sender's own viewing key",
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
          {
            title:
              "Each deposit encrypts its note data to the ASP's public key",
            url:
              MONOREPO +
              'packages/core-sdk/src/services/poolSessions/PoolSessionDeposit.ts#L656-L674',
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.PrivacyPoolsV2,
        'A compromised phase of the Groth16 setup could let someone forge withdrawal proofs.',
      ),
    },
  })
}

export const privacyPoolsV2Advice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Turn on ${toolLink('nymVpn')} with the Random profile, an IP-hiding route for all of the computer's traffic, and reconnect it before each session. 0xbow's relayer refuses Tor exits on the app's default settings.`,

    outside: true,
  },
  {
    name: 'Load',
    text: `Install ${toolLink('ipfsDesktop')}, set it up as its entry says, and use Import CAR on \`site.car\` from the [v${REFERENCE_APP.version} release](${REFERENCE_APP.url}). Open the app at \`http://localhost:8080/ipfs/${REFERENCE_APP.delivery.pin.cid}\`. A [rebuild](${REFERENCE_APP.delivery.rebuild}) from the reviewed source gives the same CID.`,

    outside: true,
  },
  {
    name: 'Deposit',
    text: "Deposit one of the suggested amounts into ppETH or ppUSDC, the pools with the most depositors. Pay with ETH or USDC on the pool's chain, since a conversion deposits an uncommon amount.",
  },
  {
    name: 'Pay',
    text: 'Reshield into another asset before paying someone who should not learn the deposit, since the reshield deposits the funds again under a new label.',
  },
  {
    name: 'Wait',
    text: A.wait,

    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Sign in with the account key in a private window instead of with a wallet, and withdraw common amounts rather than everything at once. ${A.relayer('relayer')} ${A.freshAddress}`,
  },
  {
    name: 'Ragequit',
    text: 'Ragequit only notes you deposited and never spent from.',
  },
]
