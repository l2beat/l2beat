import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/'
const OXIDE =
  'https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/'
const AZTEC_NODE =
  'https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/'
const HANDSHAKE_REGISTRY =
  AZTEC_NODE +
  'noir-projects/noir-contracts/contracts/standard/handshake_registry_contract/src/main.nr#L75-L94'

export const zkmoneyv6Parties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: "A withdrawal hides among its own portal's depositors.",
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
    see: {
      sentiment: 'good',
      text: 'The Desktop release rebuilds from public source.',
    },
    take: {
      sentiment: 'good',
      text: 'It has no updater, so its code changes only when you install another release.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: "Aztec Labs' default node and Alchemy tie deposits and withdrawals per session. Own nodes for both chains avoid it.",
      sources: [
        {
          title:
            'Endpoint settings: Aztec node, old-network node, L1 RPC and enclave',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/config/endpointOverrides.ts#L18`,
        },
        {
          title: 'Every L1 client reads the configured L1 RPC',
          url: `${ZKMONEY_REPO}packages/front-core/src/engine/page/pageChain.ts#L76-L79`,
        },
        {
          title: 'Withdrawal recipients are checked on a fixed Optimism RPC',
          url: `${ZKMONEY_REPO}packages/front-core/src/engine/withdrawals/etherfiClients.ts#L14-L45`,
        },
        {
          title: 'XMTP identity is the account bootstrap address',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/platform/xmtp/WebXmtpClient.ts#L88-L102`,
        },
        {
          title: "Deposit claims ask the Aztec node for the deposit's message",
          url: `${ZKMONEY_REPO}packages/front-core/src/oxide/sipaClaim.ts#L139`,
        },
        {
          title: 'The resolver derives addresses paid through a name',
          url: `${ZKMONEY_REPO}packages/front-core/src/oxide/resolverPayments.ts#L216-L217`,
        },
      ],
    },
    stop: {
      sentiment: 'warning',
      text: 'Submitting a withdrawal yourself bypasses screening. Pay gas from a wallet unlinked to your deposit. If Aztec Labs disappears, you also need your own nodes and a modified wallet to pay fees and load contract lists.',
    },
    take: {
      sentiment: 'warning',
      text: 'Aztec Labs can redirect new deposits by changing the unsigned lists that supply the portal and deposit factory.',
    },
  },
  keyholders: {
    see: {
      sentiment: 'warning',
      text: 'The registered enclave signers read every operation they co-sign. The registry admits only the attested image, which rebuilds.',
      sources: [
        {
          title: 'Wallets accept only enclaves whose keys the registry holds',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L165-L191`,
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'If all registered signers disappear, replacements need fresh AWS Nitro attestations. Without them, withdrawals stop. Bypassing a censoring Aztec committee also requires a bond, selection and a block proof.',
      sources: [
        {
          contract: 'TeeRegistry',
          title: 'Registration requires an attestation for the approved image',
        },
        {
          contract: 'OxidePortal',
          title: 'Withdrawals require a registered signer',
        },
        {
          title: 'Aztec’s bonded escape hatch',
          url: 'https://github.com/l2beat/l2beat/blob/d54316f0878141b6e825e38f96129530ad65a04a/packages/config/src/projects/aztecnetwork/aztecnetwork.ts#L637-L641',
        },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'Every refund also requires a registered signature. If you lack one and no signer remains or can register, your funds are stuck.',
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
    see: {
      sentiment: 'bad',
      text: 'An elliptic-curve break opens notes sent to published Aztec addresses. Encrypted sweeps and withdrawals then link both ends.',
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
          url: `${ZKMONEY_REPO}packages/sdk/src/services/sipa/sipaIntents.ts#L429-L449`,
        },
      ],
    },
    take: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      'The proofs rely on the public Aztec Ignition ceremony.',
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
