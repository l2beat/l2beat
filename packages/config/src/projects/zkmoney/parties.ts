import { BN254_ADVISORY_SOURCE } from '../../common/bn254Advisory'
import { defineParties, futureBreak } from '../../common/parties'
import { toolLink } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep } from '../../types'

// Desktop v0.1.37, whose recovery client refunds v5 balances.
const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/'

export const zkmoneyParties = defineParties({
  scope:
    'Refund DAI that froze on Aztec v5 to Ethereum with Desktop 0.1.37. The ratings exclude sUSDS.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'About 50 users (49 to 52) could have made the same 200 DAI refund. Each further refund can lower that. A refund pays out your whole balance. Without private payments before it, the amount can match your deposit alone.',
      sources: [
        {
          title:
            'Depositors of at least 200 DAI without visible refunds, block 26,754,032',
          url: `${VERIFICATION}verificationSteps-anonymity.md`,
          checked: '2027-01-01',
        },
        {
          contract: 'ZkMoneyPortal',
          title: 'Each refund event shows its amount',
        },
      ],
    },
  },
  app: {
    who: 'Aztec Labs, which builds Desktop',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. An update reaches you only when you install it.',
      sources: [
        { section: 'reference-app', title: 'Release and rebuild' },
        {
          title: 'The v5 recovery client rebuilds from source',
          url: `${VERIFICATION}verificationSteps-recovery.md#rebuild-the-recovery-client`,
          checked: '2026-12-24',
        },
        {
          title: 'Desktop guide: the app does not update itself',
          url: `${ZKMONEY_REPO}packages/docs/content/desktop.md?plain=1#L55`,
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. An update reaches you only when you install it.',
      sources: [
        { section: 'reference-app', title: 'Release and rebuild' },
        {
          title: 'Desktop guide: you install each update yourself',
          url: `${ZKMONEY_REPO}packages/docs/content/desktop.md?plain=1#L55`,
        },
      ],
    },
  },
  servers: {
    who: "Aztec Labs' services, Predicate, Alchemy and XMTP",
    privacy: {
      sentiment: 'bad',
      text: 'Aztec Labs can make Desktop send it your notes and refund address. Desktop asks a contract which key belongs to an enclave. Aztec Labs names that contract in an unsigned list. Desktop has no switch to keep that list fixed. You would have to host a configuration of your own.',
      sources: [
        {
          title: 'Desktop loads the v5 list at every start',
          url: `${ZKMONEY_REPO}packages/config-client/src/walletProfile.ts#L183-L207`,
        },
        {
          title: 'The listed portal decides which enclave key counts',
          url: `${ZKMONEY_REPO}packages/generation-v5/adapter/index.ts#L886-L894`,
        },
        {
          title:
            'Lists carry no signature and the shipped copy fixes only the v6 list',
          url: `${ZKMONEY_REPO}packages/web-wallet-desktop/src/config.js#L36-L54`,
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Aztec Labs can stop a refund in Desktop, which waits for its server and the screening company Predicate to clear the recipient. Without them you need the v5 archive, a trusted list of the contract addresses and a custom client. You can submit the refund from your own Ethereum wallet.',
      sources: [
        {
          title:
            'Direct refund simulated, archive rebuilt, past settlement replayed',
          url: `${VERIFICATION}verificationSteps-recovery.md`,
          checked: '2026-12-24',
        },
        {
          title: 'A refused or failed screening stops the withdrawal',
          url: `${ZKMONEY_REPO}packages/docs/content/address-screening.md?plain=1#L7-L16`,
        },
      ],
    },
    safety: {
      sentiment: 'bad',
      text: 'Aztec Labs can redirect your whole v5 balance, which Desktop refunds in one run. Its unsigned list names the contract that pays each refund.',
      sources: [
        {
          title: 'On mainnet the list is checked only for its format',
          url: `${ZKMONEY_REPO}packages/core/src/oxide/index.ts#L115-L182`,
        },
        {
          title: 'A refund pays the contract the list names',
          url: `${ZKMONEY_REPO}packages/generation-v5/adapter/index.ts#L915-L932`,
        },
        {
          title: 'Desktop refunds in batches until none is left',
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/frozenExitRun.ts#L69-L121`,
        },
      ],
    },
  },
  keyholders: {
    who: 'Registered enclave signers. The DAI portal has no owner.',
    privacy: {
      sentiment: 'warning',
      text: 'The enclave reads every refund it signs. Anyone can rebuild the only image the portal accepts. AWS Nitro keeps the contents from the host.',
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
          url: 'https://github.com/aztec-labs-eng/oxide/blob/20fcd809361ad16497f28f5fe922351cb21318be/yarn-project/oxide-client/src/fleet_signer.ts#L172-L202',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: "Every refund needs a registered enclave's signature. If all signers stop, any AWS customer can build the approved image and register another.",
      sources: [
        {
          contract: 'ZkMoneyPortal',
          title: 'Signature check on refunds, open registration',
        },
        {
          title: 'Rebuild of the approved image',
          url: `${VERIFICATION}verificationSteps-enclave.md`,
          checked: '2026-12-24',
        },
      ],
    },
    safety: {
      sentiment: 'good',
      text: "No key can change the portal or take its DAI. A registered enclave cannot pay out without a proof that carries your passkey's signature.",
      sources: [
        { contract: 'ZkMoneyPortal', title: 'Immutable, ownership renounced' },
        {
          title: 'The proof checks the signature over the payout',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/a534df2ff35b22d11bf38ed06c0c22ed6b3a2cd9/noir-projects/frozen_notes_refund/src/main.nr#L44-L154',
        },
        {
          title: 'That signature comes from the passkey of the account',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/a534df2ff35b22d11bf38ed06c0c22ed6b3a2cd9/noir-projects/refund_lib/src/authorization.nr#L44-L72',
        },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: 'Breaking the Grumpkin curve opens every note sent to a published Aztec address and links its deposits, payments and withdrawals. Each zk.money name publishes such an address.',
      sources: [
        {
          title: 'An Aztec address is a point on Grumpkin',
          url: 'https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/noir-projects/noir-protocol-circuits/crates/types/src/address/aztec_address.nr#L94-L102',
        },
        {
          title: "Messages are encrypted to the recipient's address",
          url: 'https://github.com/AztecProtocol/aztec-packages/blob/49a592109ec4f18d79212b43d621891aaf36f7b6/noir-projects/aztec-nr/aztec/src/messages/encryption/aes128.nr#L221-L245',
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
      ],
    }),
    safety: {
      sentiment: 'warning',
      text: "The proofs rest on the insecure BN254 curve. A forged refund still needs a registered enclave, which checks the notes against Aztec's record frozen in October 2026. Anyone can rebuild its code.",
      sources: [
        BN254_ADVISORY_SOURCE,
        { section: 'trusted-setups' },
        {
          title:
            'Proof and enclave each check the notes, the portal needs both',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/a534df2ff35b22d11bf38ed06c0c22ed6b3a2cd9/engineering-design-docs/oxide.md?plain=1#L617-L634',
        },
      ],
    },
  },
})

export const zkmoneyAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Install',
    text: 'On a computer with Chrome or Chromium, download [Desktop 0.1.37](https://github.com/aztec-labs-eng/zkmoney/releases/tag/v0.1.37) for Linux and check it against the hash under [Reference app](#reference-app). The [Windows and macOS versions](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#windows-and-macos-builds) hold the same code without a developer signature. Turn off any system proxy, or Desktop [opens the hosted wallet](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/web-wallet-desktop/src/chrome.js#L171-L177).',
    outside: true,
  },
  {
    name: 'Hide your IP',
    text: `Send all traffic through ${toolLink('nymVpn')} with the Random profile or through ${toolLink('torSystems', 'Whonix')}.`,
    outside: true,
  },
  {
    name: 'Block two servers',
    text: 'Two servers receive an identifier of your account (key ID). Before the first start, add as administrator `0.0.0.0 account.zk.money` and `0.0.0.0 api.production.xmtp.network` to the hosts file (`/etc/hosts`, on Windows `C:\\Windows\\System32\\drivers\\etc\\hosts`).',
    outside: true,
  },
  {
    name: 'Use your nodes',
    text: `Start Desktop and choose Endpoints at the top right before you log in. Enter your own ${toolLink('aztecNode')}, ${toolLink('ethereumNode')} and, as "Old network node URL", your [v5 archive](${VERIFICATION}verificationSteps-recovery.md#restore-the-v5-snapshot). Choose "Save & reload".`,
    outside: true,
  },
  {
    name: 'Choose the exit',
    text: `Log in with your passkey. If it asks "Help improve zk.money", choose "No thanks". Choose "Withdraw instead", then "Publicly, pay with your wallet" and "Continue". The choice "Privately, pay with zk.money" first [moves your name to v6](${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/zkMoneyExit.ts#L1-L5). The refund follows within minutes, and that timing ties the payout address to the name.`,
  },
  {
    name: 'Refund',
    text: `Paste the address of a new wallet that holds 0.005 ETH for gas from a source without a link to you. Tick "I checked this address", choose "Continue" and then "Confirm with passkey". Desktop opens a page in your usual browser, which needs the extension of that wallet. Choose "Open wallet & send" there. If the app says "Couldn't verify this address", reconnect the IP-hiding route to get another IP address.`,
  },
]
