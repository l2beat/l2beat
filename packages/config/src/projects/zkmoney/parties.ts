import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

// Desktop v0.1.33, whose recovery client refunds v5 balances.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/'
const OXIDE =
  'https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/'

export const zkmoneyParties = defineParties({
  scope:
    'Refund DAI that froze on Aztec v5 to Ethereum with Desktop 0.1.33. The ratings exclude sUSDS.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'About 60 addresses could have made the same 200 DAI withdrawal. A refund also publishes its amount, which can match a single deposit.',
      sources: [
        {
          title: '60 depositors of at least 200 DAI to block 26,696,515',
          url: `${VERIFICATION}verificationSteps-anonymity.md`,
          checked: '2026-12-24',
        },
        {
          contract: 'ZkMoneyPortal',
          title: 'Each refund shows recipient and amount',
        },
      ],
    },
  },
  app: {
    who: 'Aztec Labs, which builds Desktop',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. Desktop does not update itself.',
      sources: [
        { section: 'reference-app', title: 'Release and rebuild' },
        {
          title: 'The v5 recovery client rebuilds from source',
          url: `${VERIFICATION}verificationSteps-recovery.md#rebuild-the-recovery-client`,
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. A new release runs only after you install it.',
      sources: [{ section: 'reference-app', title: 'Release and rebuild' }],
    },
  },
  servers: {
    who: "Aztec Labs' archive node, relay, account service and recipient check, and Alchemy",
    privacy: {
      sentiment: 'warning',
      text: "The default archive node sees the hashes and nullifiers of the notes you refund. Your own copy of the archive and an IP-hiding route close that link. Aztec Labs still receives your account's key ID and, separately, the refund's recipient.",
      sources: [
        {
          title: 'Requests of the v5 recovery client',
          url: `${VERIFICATION}verificationSteps-recovery.md#check-the-recovery-client`,
          checked: '2026-12-24',
        },
        {
          title: 'Endpoints you can replace, the old-network node included',
          url: `${ZKMONEY_REPO}packages/web-wallet/src/config/endpointOverrides.ts#L18`,
        },
        {
          title: "Recipient checks go to Aztec Labs' wallet host",
          url: `${ZKMONEY_REPO}packages/web-wallet-desktop/scripts/compose-config.js#L19`,
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Desktop stops a refund when the recipient check refuses it or fails. Without Aztec Labs you need the v5 archive, a saved contract list and a custom client. You can submit the refund from your own Ethereum wallet.',
      sources: [
        {
          title: 'Direct refund, local archive and settlement, reproduced',
          url: `${VERIFICATION}verificationSteps-recovery.md`,
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: "Aztec Labs' unsigned list supplies the payout contract. A changed list can redirect a refund you sign while it is live.",
      sources: [
        {
          title: 'On mainnet the list is checked only for its format',
          url: `${ZKMONEY_REPO}packages/core/src/oxide/index.ts#L129-L174`,
        },
        {
          title: 'A refund pays the contract the list names',
          url: `${ZKMONEY_REPO}packages/generation-v5/adapter/index.ts#L915-L932`,
        },
      ],
    },
  },
  keyholders: {
    who: 'Registered enclave signers. The DAI portal has no owner.',
    privacy: {
      sentiment: 'warning',
      text: 'The enclave reads every refund it signs. Anyone can rebuild the only image it may run. AWS Nitro keeps the contents from the host.',
      sources: [
        {
          contract: 'ZkMoneyPortal',
          title: 'Registration needs an attestation of the approved image',
        },
        {
          title: 'Rebuild the image',
          url: `${VERIFICATION}verificationSteps-enclave.md`,
          checked: '2026-12-24',
        },
        {
          title: 'The wallet encrypts only to a registered enclave key',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L165-L191`,
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: "Every refund needs a registered enclave's signature. If all signers stop, anyone whom AWS accepts as a customer can run the published image and register another.",
      sources: [
        {
          contract: 'ZkMoneyPortal',
          title: 'Signature check on refunds, open registration',
        },
        {
          title: 'Published image of the DAI portal',
          url: 'https://cdn.oxide.zk.money/enclaves/f583969184257d4556ed52974847c7a427e593427fb2784763918b4734055979/measurements.json',
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: "No key can change the portal or take its DAI. A refund needs a proof of your notes and your passkey's signature.",
      sources: [
        { contract: 'ZkMoneyPortal', title: 'Immutable, ownership renounced' },
        {
          title: 'The proof checks the signature over the payout',
          url: `${OXIDE}noir-projects/frozen_notes_refund/src/main.nr#L28-L137`,
        },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'Breaking elliptic curves opens every note sent to a published Aztec address and links past payments. Each zk.money name publishes one.',
      sources: [
        {
          title: "Messages are encrypted to the recipient's address",
          url: 'https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/noir-projects/aztec-nr/aztec/src/messages/encryption/aes128.nr#L221-L245',
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
      ],
    },
    safety: setupPower(
      TRUSTED_SETUPS.AztecIgnition,
      `All ${TRUSTED_SETUPS.AztecIgnition.participantCount} contributors to the setup would have to collude to forge refunds. A forged one also needs a registered enclave's signature.`,
    ),
  },
})
