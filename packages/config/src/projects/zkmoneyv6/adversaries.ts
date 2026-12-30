import {
  ADVICE_SNIPPETS as A,
  definePrivacyAdversaries,
  toolLink,
} from '../../common/privacyAdversaries'
import type { PrivacyExposureMap } from '../../types'

// zk.money Desktop v0.1.36, the reference client. Its vendor/oxide submodule
// is Oxide 5204144. The approved enclave image builds from Oxide 3b5e1f7c8
// (zkmoney-public f90b3f2). The cited Oxide lines are the same in both.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/b5026bd637c002af7764aae11018dca734703061/'
const OXIDE =
  'https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/'
// v6.0.0
const AZTEC_NODE =
  'https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/'
const HANDSHAKE_REGISTRY =
  AZTEC_NODE +
  'noir-projects/noir-contracts/contracts/standard/handshake_registry_contract/src/main.nr#L75-L94'

const INTERIOR: PrivacyExposureMap = {
  sender: 'private',
  recipient: {
    verdict: 'exposed',
    note: 'Revealed by the first payment to each new contact.',
  },
  amount: 'private',
  asset: {
    verdict: 'exposed',
    note: 'DAI, sUSDS and ETH use separate portals and token contracts.',
  },
  linkage: 'private',
}

export const zkMoneyV6Adversaries = definePrivacyAdversaries({
  promise: {
    protects: 'linkage',
    text: 'Hides senders, amounts and the link between deposits and withdrawals inside the ledger. Names, deposits and withdrawals are public.',
  },
  cells: {
    publicObserver: {
      sentiment: 'good',
      exposureShort: 'Private payments publish encrypted notes.',
      exposureContinued:
        'Claiming a name ties it, its Aztec address and its registration deposit address to the wallet that funds the claim. A withdrawal to another chain publishes the account that owns the name next to the recipient and amount. The first payment to a new contact reveals the recipient through a handshake. L2 logs mark every transaction of the shared token contract.',
      interior: {
        ...INTERIOR,
        linkage: {
          verdict: 'atRisk',
          note: 'Exposed for withdrawals to another chain.',
        },
      },
      sources: [
        {
          title:
            "Withdrawals to other chains name the user's account for refunds",
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/bridgeOut.ts#L99-L122`,
        },
        {
          title: 'Fixed log tags on every token transaction',
          url: `${OXIDE}noir-projects/oxide_lib/src/constants.nr#L78-L82`,
        },
        {
          title:
            'Handshake announcements are tagged with the recipient address',
          url: HANDSHAKE_REGISTRY,
        },
        {
          contract: 'NameRegistry',
          title: 'Name claims publish the claiming account',
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
      ],
    },
    chainAnalyst: {
      sentiment: 'warning',
      exposureShort:
        'A withdrawal hides only among the depositors of the same asset, since DAI, sUSDS and ETH each have their own portal.',
      exposureContinued:
        "Each payment shows the payee the payer's Aztec address, and with it any name the payer claimed. The anonymity set is small.",
      interior: {
        ...INTERIOR,
        amount: {
          verdict: 'atRisk',
          note: 'Inferable when a payment sits between a matching public deposit and withdrawal.',
        },
        linkage: {
          verdict: 'atRisk',
          note: 'Registration deposits and withdrawals to another chain are publicly tied to their name.',
        },
      },
      sources: [
        {
          contract: 'OxidePortal',
          title:
            '371 depositors to 2026-11-10: 110 traced funders and 261 v5 migrations',
        },
        { contract: 'RegistrationSIPA' },
        {
          title: "Each payment's Transfer event names the payer to the payee",
          url: `${OXIDE}noir-projects/oxide_token_contract/src/main.nr#L155-L157`,
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
      ],
    },
    networkObserver: {
      sentiment: 'warning',
      exposureShort:
        "Alchemy, called under Aztec Labs' key, sees an account's deposit addresses and withdrawals in one session unless the user sets their own Ethereum node.",
      exposureContinued:
        "PublicNode receives each recipient entered on the Withdraw page, and Across each withdrawal to another chain, through endpoints the settings do not replace. Desktop has no Tor setting, and Chrome's WalletConnect traffic uses UDP, which bypasses a Tor route unless UDP is blocked.",
      interior: {
        ...INTERIOR,
        sender: {
          verdict: 'atRisk',
          note: 'XMTP shows who asks whom for payment.',
        },
        linkage: {
          verdict: 'atRisk',
          note: "Private only with the user's own Ethereum node and all traffic through an IP-hiding route.",
        },
      },
      sources: [
        {
          title:
            'Endpoint settings: Aztec node, old-network node, L1 RPC and enclave',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/config/endpointOverrides.ts#L18`,
        },
        {
          title: 'Every L1 client reads the configured L1 RPC',
          url: `${ZKMONEY_REPO}packages/front-core/src/engine/page/pageChain.ts#L128-L131`,
        },
        {
          title: 'Withdrawal recipients are checked on a fixed Optimism RPC',
          url: `${ZKMONEY_REPO}packages/front-core/src/engine/withdrawals/etherfiClients.ts#L14-L45`,
        },
        {
          title: 'XMTP identity is the account bootstrap address',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/platform/xmtp/WebXmtpClient.ts#L92-L106`,
        },
      ],
    },
    privilegedInsider: {
      sentiment: 'warning',
      exposureShort:
        'An AWS Nitro enclave reads payments, withdrawals and deposit claims, and wallets accept only one registered with an attestation of the approved image.',
      exposureContinued:
        "Aztec Labs' unsigned contract lists name the portal, and a new portal can approve another image. Aztec Labs' default Aztec nodes, like Alchemy under its key, see an account's deposit addresses and withdrawals in one session. The resolver operator, Aztec Labs, derives each deposit address paid through a name, so it knows the recipient.",
      interior: {
        ...INTERIOR,
        sender: {
          verdict: 'atRisk',
          note: 'Private only while the attested enclave keeps what it reads.',
        },
        amount: {
          verdict: 'atRisk',
          note: 'Private only while the attested enclave keeps what it reads.',
        },
        linkage: {
          verdict: 'atRisk',
          note: "Private only with the user's own Aztec node, and while the attested enclave keeps what it reads.",
        },
      },
      sources: [
        {
          title: 'Wallets accept only enclaves whose keys the registry holds',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L165-L191`,
        },
        {
          contract: 'TeeRegistry',
          title: 'One approved image for all portals',
        },
        {
          title: "Deposit claims ask the Aztec node for the deposit's message",
          url: `${ZKMONEY_REPO}packages/front-core/src/oxide/sipaClaim.ts#L144`,
        },
        {
          title: 'The resolver derives addresses paid through a name',
          url: `${ZKMONEY_REPO}packages/front-core/src/oxide/resolverPayments.ts#L258-L259`,
        },
      ],
    },
    futureAdversary: {
      sentiment: 'bad',
      exposureShort:
        "An elliptic-curve break decrypts the notes and events sent to any known Aztec address, since each address is its owner's encryption key.",
      exposureContinued:
        "The name registry publishes named accounts' addresses, and each decrypted payment names both sides. Each withdrawal and each sweep of a deposit address publishes a record encrypted to the account, so all its deposits and withdrawals link.",
      interior: {
        sender: 'exposed',
        recipient: 'exposed',
        amount: 'exposed',
        asset: 'exposed',
        linkage: 'exposed',
      },
      sources: [
        {
          title: "Messages are encrypted to the recipient's address",
          url:
            AZTEC_NODE +
            'noir-projects/aztec-nr/aztec/src/messages/encryption/aes128.nr#L235-L266',
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
        {
          title: 'Each withdrawal emits a recovery record to its account',
          url: `${OXIDE}noir-projects/oxide_token_contract/src/main.nr#L317-L330`,
        },
        {
          title: "Each sweep announces the deposit's secret to its recipient",
          url: `${ZKMONEY_REPO}packages/sdk/src/services/sipa/sipaIntents.ts#L330-L350`,
        },
      ],
    },
  },
  advice: [
    {
      name: 'Set up',
      text: `Set your own ${toolLink('ethereumNode')} as the L1 endpoint. Send all traffic through ${toolLink('nymVpn')} with the Random profile, an IP-hiding route that carries UDP, under which contacts and payment requests fail. A system on Tor with UDP blocked, like ${toolLink('torSystems', 'Whonix')}, keeps them but must reach your node.`,
      against: ['networkObserver', 'privilegedInsider'],
      outside: true,
    },
    {
      name: 'Run a node',
      text: `Set your own ${toolLink('aztecNode')} in the endpoint settings.`,
      against: ['privilegedInsider'],
      outside: true,
    },
    {
      name: 'Register',
      text: 'Claim your name from a wallet without a public link to you.',
      against: ['publicObserver'],
    },
    {
      name: 'Deposit',
      text: 'Fund each deposit address once and let it be swept. Give outside payers a deposit address your wallet created.',
      against: ['publicObserver', 'privilegedInsider'],
    },
    {
      name: 'Wait',
      text: A.wait,
      against: ['chainAnalyst'],
      randomWait: true,
    },
    {
      name: 'Withdraw',
      text: `Withdraw to Ethereum, since a withdrawal to another chain publishes your account. ${A.commonAmounts} ${A.freshAddress}`,
      against: ['publicObserver', 'chainAnalyst'],
    },
  ],
})
