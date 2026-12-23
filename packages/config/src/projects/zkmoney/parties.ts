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
    'Desktop 0.5.0 handled DAI payments and sUSDS savings on Aztec v5. We assess Desktop 0.13.0 refunds to Ethereum or Aztec v6, including the alternative recovery tools in 0.1.33.',
  public: {
    privacy: {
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
    privacy: {
      sentiment: 'bad',
      text: 'Aztec Labs distributed the Desktop wallet that reads your private notes. We could not verify the bundle against its published source.',
      sources: [
        { section: 'reference-app', title: 'Reference app and build details' },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'Desktop does not show which payout contract your passkey authorizes. A malicious build could redirect the refund.',
      sources: [
        {
          title: 'Ethereum refund review shows the recipient and amounts',
          url:
            ZKMONEY_RELEASE +
            'packages/web-wallet/src/features/withdraw/OldVersionWithdrawScreen.tsx#L383-L446',
        },
        {
          title: 'Migration review shows balances and passkey confirmations',
          url:
            ZKMONEY_RELEASE +
            'packages/web-wallet/src/features/cutover/sheets.tsx#L26-L68',
        },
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
    privacy: {
      sentiment: 'warning',
      text: 'The v5 node sees the note hashes and nullifiers your wallet checks together for a refund. Your own archive keeps these queries local.',
      sources: [
        {
          title: 'Proof requests in the shipped v5 refund client',
          url: 'https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#check-the-recovery-client',
        },
        {
          title: 'Desktop lets you choose the old network node',
          url:
            ZKMONEY_RELEASE +
            'packages/web-wallet/src/ui/endpointsEditor.tsx#L45-L54',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'If Aztec Labs stops serving the wallet, you need the v5 archive, a trusted contract list and a custom client. You can submit the signed refund from your own Ethereum wallet.',
      sources: [
        {
          title: 'Desktop lets you choose a separate node for the old network',
          url:
            ZKMONEY_RELEASE + 'packages/web-wallet/src/config/env.ts#L417-L437',
        },
        {
          title: 'Direct refund, local archive and Ethereum settlement',
          url: 'https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoney/verificationSteps-recovery.md',
        },
        {
          contract: 'ZkMoneyPortal',
          title: 'refundFrozenNotes checks the proof against the frozen root',
        },
        { section: 'upgrades-and-governance' },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'The wallet sets the recipient but loads the payout contract from an unsigned list. Aztec Labs can substitute that contract before you sign.',
      sources: [
        {
          title: 'The migration list supplies the executor for the v6 portal',
          url:
            ZKMONEY_RELEASE +
            'packages/sdk/src/services/migration/FrozenRefundMigrationRuntime.ts#L691-L710',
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
    privacy: {
      sentiment: 'bad',
      text: 'Registered enclaves read the refunds they sign. The approved sUSDS image is unpublished, so its handling of plaintext cannot be checked.',
      sources: [
        {
          title: 'Wallets encrypt to the enclave key registered in the portal',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L172-L202`,
        },
      ],
    },
    liveness: {
      sentiment: 'bad',
      text: 'sUSDS refunds depend on existing signers while the approved image is unavailable. For DAI, you can run the published image on AWS Nitro and register your own enclave.',
      sources: [
        {
          title:
            'The v5 manifest lists a different image measurement (PCR0) for each portal',
          url: 'https://d1ylrbyes5g693.cloudfront.net/prod.v4.json',
          checked: '2026-12-19',
        },
        {
          title: 'The public archive lists two images',
          url: 'https://cdn.oxide.zk.money/enclaves/',
          checked: '2026-12-19',
        },
        {
          title: 'Image b47c1fc8 matches neither portal',
          url: 'https://cdn.oxide.zk.money/enclaves/b47c1fc8b5a169f961547e5e7e5542b9625662269c59ea3bd5523936b0ce14fb/measurements.json',
          checked: '2026-12-19',
        },
        {
          title: 'Image f5839691 matches only the DAI portal',
          url: 'https://cdn.oxide.zk.money/enclaves/f583969184257d4556ed52974847c7a427e593427fb2784763918b4734055979/measurements.json',
          checked: '2026-12-19',
        },
      ],
    },
    safety: {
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
    privacy: {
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
    safety: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      'The proofs rely on the Aztec Ignition ceremony. The portal also requires a registered enclave signature.',
    ),
  },
})
