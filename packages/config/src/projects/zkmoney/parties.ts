import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/00e54087526d6d89f1755958eb027e077184cd9a/'
const OXIDE = `${ZKMONEY_REPO}vendor/oxide/`
// Desktop v0.13.0, a release that refunds.
const ZKMONEY_RELEASE =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/'
const HANDSHAKE_REGISTRY =
  'https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/noir-projects/noir-contracts/contracts/standard/handshake_registry_contract/src/main.nr#L82-L96'

export const zkmoneyParties = defineParties({
  public: {
    see: {
      sentiment: 'warning',
      text: 'Only zk.money users on Aztec v5 provide cover. Refunds publish amounts that can identify individual deposits.',
      sources: [
        {
          title: 'Fixed log tags on every token transaction',
          url: `${OXIDE}noir-projects/oxide_lib/src/constants.nr#L82-L86`,
        },
        {
          title: 'First delivery to a new contact opens a handshake',
          url: `${ZKMONEY_REPO}packages/sdk/src/feePaymentMethod/claimFpcGasModel.ts#L232-L237`,
        },
        {
          title: 'First sponsored transaction nullifies the L1 account',
          url: `${ZKMONEY_REPO}packages/contracts/contracts/fee_paying/claim_fpc/src/main.nr#L205-L217`,
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
        { contract: 'RegistrationSIPA' },
        {
          title: 'Resolver notifies the recipient of each deposit address',
          url: `${OXIDE}noir-projects/oxide_token_contract/src/main.nr#L236-L251`,
        },
        {
          title:
            'The notification and the sweep request share one Aztec transaction',
          url: `${ZKMONEY_REPO}packages/sdk/src/services/sipaIntents.ts#L174-L189`,
        },
        {
          title:
            'Handshake announcements are tagged with the recipient address',
          url: HANDSHAKE_REGISTRY,
        },
      ],
    },
  },
  app: {
    see: {
      sentiment: 'bad',
      text: 'Aztec Labs publishes the Desktop bundle, which nobody has rebuilt from its source.',
    },
    take: {
      sentiment: 'bad',
      text: 'That bundle holds your keys.',
    },
  },
  servers: {
    see: {
      sentiment: 'warning',
      text: "Alchemy, under Aztec Labs' key, sees deposit addresses and withdrawals in one session without your own node.",
      sources: [
        {
          title: 'Endpoint settings: Aztec node, L1 RPC and enclave only',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/config/endpointOverrides.ts#L1-L16`,
        },
        {
          title: 'XMTP identity is the account bootstrap address',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/platform/xmtp/WebXmtpClient.ts#L95-L109`,
        },
        {
          title: 'Saved endpoints replace the default Aztec node and L1 RPC',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/config/env.ts#L407-L412`,
        },
        {
          title: 'The resolver derives addresses paid through a name',
          url: `${ZKMONEY_REPO}packages/sdk/src/services/sipaStealth.ts#L88-L109`,
        },
      ],
    },
    stop: {
      sentiment: 'warning',
      text: 'Even with custom nodes, Desktop needs Aztec Labs’ contract lists. Replacing that service requires modifying the app.',
    },
    take: {
      sentiment: 'warning',
      text: "The rated Desktop release cannot refund. Later releases take the payout contract from Aztec Labs' unsigned list, so a changed list can redirect the refund you start.",
      sources: [
        {
          title: 'The payout contract comes from the fetched list',
          url: `${ZKMONEY_RELEASE}packages/sdk/src/services/migration/FrozenRefundMigrationRuntime.ts#L691-L708`,
        },
        {
          title: 'On mainnet the list is checked only for its format',
          url: `${ZKMONEY_RELEASE}packages/core/src/oxide/index.ts#L108-L113`,
        },
        {
          title: 'The passkey signs the payout contract with the refund',
          url: `${ZKMONEY_RELEASE}vendor/oxide/noir-projects/frozen_notes_refund/src/main.nr#L28-L137`,
        },
      ],
    },
  },
  keyholders: {
    see: {
      sentiment: 'bad',
      text: 'Registered enclaves read the refunds they sign. The approved sUSDS image is unpublished, so its handling of plaintext cannot be checked.',
      sources: [
        {
          title: 'Wallets encrypt to the enclave key registered in the portal',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L172-L202`,
        },
      ],
    },
    stop: {
      sentiment: 'bad',
      text: 'Only Aztec Labs can sign sUSDS refunds. For DAI, you can run the published image on AWS Nitro and register your own enclave.',
      sources: [
        {
          title: 'The image list has no download for the sUSDS image',
          url: 'https://docs.zk.money/docs/run-an-enclave',
        },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'Only Aztec Labs’ registered signers can authorize sUSDS refunds. Without them, the funds stay locked.',
    },
  },
  codebreaker: {
    see: {
      sentiment: 'bad',
      text: 'Whoever breaks elliptic curves decrypts the notes and payment events published to Ethereum.',
      sources: [
        {
          contract: 'AccountMetadataRegistry',
          title: 'Registered Aztec addresses',
        },
        {
          title: 'Addresses paid through a name use secp256k1 key exchange',
          url: `${ZKMONEY_REPO}packages/sdk/src/services/sipaStealth.ts#L88-L109`,
        },
        {
          title: 'Enclave channel uses P-256 HPKE',
          url: `${OXIDE}yarn-project/oxide-lib/src/encryption.ts#L1-L5`,
        },
      ],
    },
    take: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      'The proofs rely on the public Aztec Ignition ceremony.',
    ),
  },
})

export const zkMoneyAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: `Run Desktop on a system that sends all traffic through Tor and blocks UDP, such as ${toolLink('torSystems', 'Whonix')}. Set your own ${toolLink('aztecNode')} and ${toolLink('ethereumNode')} in the endpoint settings.`,

    outside: true,
  },
  {
    name: 'Register',
    text: 'Claim your name from a wallet without a public link to you, then make the first transaction after registration a deposit from that wallet.',
  },
  {
    name: 'Deposit',
    text: 'Fund each deposit address once and let it be swept. Give outside payers a deposit address your wallet created, and keep funds out of savings.',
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
