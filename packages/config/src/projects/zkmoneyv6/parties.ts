import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/'
const OXIDE =
  'https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/'
const AZTEC_NODE =
  'https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/'
const HANDSHAKE_REGISTRY =
  AZTEC_NODE +
  'noir-projects/noir-contracts/contracts/standard/handshake_registry_contract/src/main.nr#L75-L94'

export const zkmoneyv6Parties = defineParties({
  scope:
    'Use Desktop to deposit DAI, pay privately on Aztec v6, move funds into sUSDS savings and withdraw to Ethereum. The ratings exclude ETH holdings.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: "A withdrawal hides among its own portal's depositors.",
      improvement: {
        to: 'good',
        text: 'Reach 1,000 independent depositors per portal.',
      },
      sources: [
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
      ],
    },
  },
  app: {
    privacy: {
      sentiment: 'good',
      text: 'The Desktop release rebuilds from public source.',
      sources: [
        {
          section: 'reference-app',
          title: 'Desktop release and build instructions',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'Desktop has no automatic updater. You choose when to install a new release.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
  },
  servers: {
    privacy: {
      sentiment: 'warning',
      text: "Aztec Labs' default node and Alchemy tie deposits and withdrawals per session. Own nodes for both chains avoid it.",
      improvement: {
        to: 'good',
        text: 'Use a new session through a built-in IP-hiding route for every deposit and withdrawal.',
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
          url: `${ZKMONEY_REPO}packages/web-wallet/src/platform/xmtp/WebXmtpClient.ts#L413-L414`,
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
    liveness: {
      sentiment: 'warning',
      text: 'Desktop blocks withdrawals if the recipient check fails. Without Aztec Labs’ services, you need your own nodes, contract lists and a client that pays fees directly.',
      improvement: {
        to: 'good',
        text: 'Let Desktop pay fees from the account, ship its contract lists and offer nodes of several operators. Let users withdraw to a recipient that the check refuses.',
      },
      sources: [
        { contract: 'OxidePortal' },
        {
          title: 'Screening and fee sponsorship before the withdrawal starts',
          url:
            ZKMONEY_REPO +
            'packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L754-L788',
        },
        {
          title:
            'The client needs a proven withdrawal and an enclave signature',
          url:
            ZKMONEY_REPO +
            'packages/sdk/src/oxide/withdrawal/withdrawFinalizationCall.ts#L133-L187',
        },
        {
          title: 'Local passkey support, direct fee payment and settlement',
          url: 'https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Aztec Labs can redirect new deposits by changing the unsigned lists that supply the portal and deposit factory.',
      improvement: {
        to: 'good',
        text: 'Ship the portal and deposit factory addresses with each release.',
      },
      sources: [
        {
          title: 'Portal and deposit factory selection',
          url: ZKMONEY_REPO + 'packages/core/src/oxide/index.ts#L565-L574',
        },
        {
          title: 'Checks on fetched addresses',
          url: ZKMONEY_REPO + 'packages/core/src/oxide/index.ts#L129-L174',
        },
      ],
    },
  },
  keyholders: {
    privacy: {
      sentiment: 'warning',
      text: 'Enclaves decrypt the operations they sign. Keeping that data from the host depends on AWS Nitro isolating the code the registry accepts. The image is reproducible.',
      improvement: {
        to: 'good',
        text: 'Settle withdrawals without showing an enclave the operation.',
      },
      sources: [
        { contract: 'TeeRegistry' },
        { section: 'upgrades-and-governance' },
        {
          title: 'Reproduce the image',
          url: 'https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image',
        },
        {
          title: 'Wallets accept only enclaves whose keys the registry holds',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L165-L191`,
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'If all registered signers disappear, withdrawals stop until someone registers a new enclave. Anyone with an AWS account can, but AWS can refuse them. Aztec’s escape hatch requires a bond, selection and a block proof.',
      improvement: {
        to: 'good',
        text: 'Let withdrawals settle without an enclave signature after a fixed wait, and let users force Aztec transactions without a bond.',
      },
      sources: [
        {
          contract: 'TeeRegistry',
          title: 'Registration requires an attestation for the approved image',
        },
        {
          title: 'Anyone can register an enclave that runs on AWS',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/enclave/register.md?plain=1#L3-L9',
        },
        {
          title: 'AWS may end any account with 30 days’ notice',
          url: 'https://aws.amazon.com/agreement/',
          checked: '2026-12-23',
        },
        {
          contract: 'OxidePortal',
          title: 'Withdrawals require a registered signer',
        },
        {
          title: 'Aztec’s bonded escape hatch',
          url: 'https://github.com/l2beat/l2beat/blob/2fdfb735f35d3ca1562723ce81893cc4afb9f5f6/packages/config/src/projects/aztecnetworkv6/censorshipResistance.md#blanket-censorship',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Even a refund requires a registered signature. If all signers disappear, the portal keeps your funds until someone registers a new enclave on AWS.',
      improvement: {
        to: 'good',
        text: 'Let users withdraw or claim a refund without an enclave signature after a fixed wait.',
      },
      sources: [
        {
          contract: 'OxidePortal',
          title: 'Signature checks on all three refund paths',
        },
        {
          contract: 'TeeRegistry',
          title: 'Registration of replacement signers',
        },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'An elliptic-curve break opens notes sent to published Aztec addresses. Encrypted sweeps and withdrawals then link both ends.',
      improvement: {
        to: 'warning',
        text: 'Encrypt notes, sweeps and withdrawal records with a post-quantum key exchange.',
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
          url: `${ZKMONEY_REPO}packages/sdk/src/services/sipa/sipaIntents.ts#L423-L444`,
        },
      ],
    },
    safety: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      'The proofs rely on the Aztec Ignition ceremony. The portal also requires a registered enclave signature.',
    ),
  },
})

export const zkMoneyV6Advice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Set your own ${toolLink('ethereumNode')} as the L1 endpoint. Send all traffic through ${toolLink('nymVpn')} with the Random profile, an IP-hiding route that carries UDP, under which contacts and payment requests fail. A system on Tor with UDP blocked, like ${toolLink('torSystems', 'Whonix')}, keeps them but must reach your node.`,

    outside: true,
  },
  {
    name: 'Run a node',
    text: `Set your own ${toolLink('aztecNode')} in the endpoint settings.`,

    outside: true,
  },
  {
    name: 'Register',
    text: 'Claim your name from a wallet without a public link to you.',
  },
  {
    name: 'Deposit',
    text: 'Fund each deposit address once and let it be swept. Give outside payers a deposit address your wallet created.',
  },
  {
    name: 'Wait',
    text: A.wait,

    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `${A.commonAmounts} ${A.freshAddress}`,
  },
]
