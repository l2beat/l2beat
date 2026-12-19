import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/00e54087526d6d89f1755958eb027e077184cd9a/'
const OXIDE = `${ZKMONEY_REPO}vendor/oxide/`
// Desktop v0.13.0, a release that refunds.
const ZKMONEY_RELEASE =
  'https://github.com/aztec-labs-eng/zkmoney-public/blob/516d90660400aee97166376ba69c5b61ce82a7e4/'
const HANDSHAKE_REGISTRY =
  'https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/noir-projects/noir-contracts/contracts/standard/handshake_registry_contract/src/main.nr#L82-L96'

export const zkmoneyParties = defineParties({
  scope:
    'Desktop 0.5.0 handled DAI payments and sUSDS savings on Aztec v5. We assess recovery through 0.13.0, either to Ethereum or to Aztec v6.',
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
      text: 'Aztec Labs distributed the Desktop wallet that reads your private notes. We could not verify the bundle against its published source.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
    take: {
      sentiment: 'bad',
      text: 'Desktop chooses which payout contract your passkey authorizes. A malicious build could send the refund elsewhere.',
      sources: [
        {
          title: 'Refund authorization',
          url:
            ZKMONEY_RELEASE +
            'vendor/oxide/noir-projects/frozen_notes_refund/src/main.nr#L28-L137',
        },
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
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
      sentiment: 'UnderReview',
      text: 'Desktop 0.13.0 needs historical Aztec data to build a refund proof. The Ethereum portals store the root. We have not verified recovery without Aztec Labs’ copy of the data.',
      sources: [
        {
          title: 'The v5 client selects the block each portal froze at',
          url:
            ZKMONEY_RELEASE +
            'packages/generation-v5/adapter/index.ts#L344-L367',
        },
        {
          title: 'Checking the frozen state against both Ethereum portals',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md',
        },
        {
          contract: 'ZkMoneyPortal',
          title: 'refundFrozenNotes checks the proof against the frozen root',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    take: {
      sentiment: 'warning',
      text: 'The recovery client takes the payout contract from an unsigned list. Aztec Labs can substitute the contract you authorize for either destination.',
      sources: [
        {
          title: 'Choice between migration and Ethereum payout',
          url:
            ZKMONEY_RELEASE +
            'packages/sdk/src/services/migration/sourceGenerationRuntime.ts#L49-L72',
        },
        {
          title: 'The v5 client selects the executor from the deployment list',
          url:
            ZKMONEY_RELEASE +
            'packages/generation-v5/adapter/index.ts#L884-L930',
        },
        {
          title: 'On mainnet the list is checked only for its format',
          url: `${ZKMONEY_RELEASE}packages/core/src/oxide/index.ts#L108-L145`,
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
      text: 'sUSDS refunds depend on existing signers while the approved image is unavailable. For DAI, you can run the published image on AWS Nitro and register your own enclave.',
      sources: [
        {
          title: 'The image list has no download for the sUSDS image',
          url: 'https://docs.zk.money/docs/run-an-enclave',
        },
      ],
    },
    take: {
      sentiment: 'bad',
      verdict: 'Can block exits',
      text: 'Without a registered signature, the portal keeps your funds. The missing sUSDS image prevents holders from registering their own replacement.',
      sources: [
        { contract: 'ZkMoneyPortal_sUSDS', title: 'Refund signature check' },
        { contract: 'ZkMoneyPortal' },
        { section: 'upgrades-and-governance' },
      ],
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
      'The proofs rely on the Aztec Ignition ceremony. The portal also requires a registered enclave signature.',
    ),
  },
})
