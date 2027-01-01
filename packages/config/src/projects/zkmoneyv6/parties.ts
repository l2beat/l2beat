import { BN254_ADVISORY_SOURCE } from '../../common/bn254Advisory'
import { defineParties, futureBreak } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { ProjectDiscovery } from '../../discovery/ProjectDiscovery'
import type { PrivacyAdviceStep } from '../../types'

const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/'
const OXIDE =
  'https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/'
const aztec = new ProjectDiscovery('aztecnetworkv6')
export const HATCH_BOND = aztec.getContractValue<string>(
  'EscapeHatch',
  'getBondSizeFmt',
)
const SEQUENCERS = aztec
  .getContractValue<number>('Rollup', 'getActiveAttesterCount')
  .toLocaleString('en-US')
const SEQUENCER_STAKE = (
  aztec.getContractValueBigInt('Rollup', 'getActivationThreshold') /
  10n ** 18n
).toLocaleString('en-US')
const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md'
const AZTEC_NODE =
  'https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/'
// v6.0.0, whose Noir libraries the node uses.
const AZTEC_PACKAGES =
  'https://github.com/AztecProtocol/aztec-packages/blob/0219f11d8133970df3974fe5ae65e006bf8c193a/'

export const zkmoneyv6Parties = defineParties({
  scope:
    'Use Desktop to deposit DAI, pay a contact on Aztec v6 and withdraw DAI to Ethereum. The ratings exclude savings, ETH and withdrawals to other chains.',
  start: { party: 'codebreaker', property: 'safety' },
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'At least 84 users could have made the same 200 DAI withdrawal.',
      improvement: {
        to: 'good',
        text: 'Reach 1,000 depositors of at least 200 DAI. Deposits that return to their own address do not count.',
      },
      sources: [
        {
          title:
            '92 depositing addresses of at least 200 DAI, joined to 84 users, block 26,746,549',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-anonymity.md',
          checked: '2026-12-31',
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
          title: 'The app does not update itself',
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
          title: 'The app does not update itself',
          url: `${ZKMONEY_REPO}packages/docs/content/desktop.md?plain=1#L55`,
        },
      ],
    },
  },
  servers: {
    who: "Aztec Labs' services, Predicate, Alchemy, XMTP and PublicNode",
    privacy: {
      sentiment: 'warning',
      text: "Desktop sends Aztec Labs your account's key ID every minute on the Accounts and Wallet screens, and each withdrawal address as you enter it. The steps keep the two apart with two blocked servers, your own nodes and an IP-hiding route. Aztec Labs can still tell Desktop from the website, and we could not count the users of Desktop.",
      improvement: {
        to: 'good',
        text: 'Contact the invite service and the messaging network XMTP only when the user opens those features. Send every request in the form the website uses, through a built-in IP-hiding network, with a separate connection for each deposit, note and recipient.',
      },
      sources: [
        {
          title: 'Requests of Desktop with and without both servers',
          url: RECOVERY + '#app-without-the-account-service',
          checked: '2026-12-31',
        },
        {
          title: 'Desktop sends the recipient check through its own proxy',
          url: `${ZKMONEY_REPO}packages/web-wallet-desktop/src/proxy.js#L38-L61`,
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Aztec Labs can stop withdrawals in Desktop, which waits for its server and the screening company Predicate to clear each recipient. Without them you need your own nodes and enclave, a trusted list of the contract addresses and a client that pays fees directly.',
      improvement: {
        to: 'good',
        text: 'Let Desktop pay fees without a sponsor and without naming the account, ship its contract list and run without an outside Aztec node. Let users withdraw when the recipient check refuses or does not answer.',
      },
      sources: [
        {
          title: 'Recipient check and fee sponsor come before the withdrawal',
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L878-L892`,
        },
        {
          title: 'Direct fee payment simulated, past settlements replayed',
          url: RECOVERY,
          checked: '2026-12-31',
        },
        {
          title: 'Desktop reads no balance without the contract list',
          url: RECOVERY + '#app-without-the-contract-list',
          checked: '2026-12-31',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'Aztec Labs can redirect one deposit or withdrawal before you notice. Its unsigned list names the contracts that take deposits and pay withdrawals. The steps fix the portal and the code of your account to the release.',
      improvement: {
        to: 'good',
        text: 'Ship the list of deposit and payout contracts with each release, as Desktop already does for the portal. Read both from the release by default.',
      },
      sources: [
        {
          title: 'Desktop with false lists, with and without the shipped copy',
          url: RECOVERY + '#app-with-false-contract-lists',
          checked: '2026-12-31',
        },
        {
          title: 'A deposit goes through the contracts the list names',
          url: `${ZKMONEY_REPO}packages/front-core/src/oxide/sipaRoute.ts#L29-L56`,
        },
        {
          title:
            'The list names the payout contract, checked only for its format',
          url: `${ZKMONEY_REPO}packages/core/src/oxide/holdings.ts#L187-L203`,
        },
      ],
    },
  },
  keyholders: {
    who: "Registered enclave signers, one Aztec Labs key, Aztec's sequencers and governance",
    privacy: {
      sentiment: 'warning',
      text: 'The enclave reads every payment and withdrawal it signs. Anyone can rebuild the only image the registry accepts. AWS Nitro keeps the contents from the host.',
      improvement: {
        to: 'good',
        text: 'After Aztec moves its proofs off BN254, deploy a version whose payments, withdrawals and refunds need no enclave.',
      },
      sources: [
        {
          contract: 'TeeRegistry',
          title: 'Registration needs an attestation of the approved image',
        },
        {
          title: 'Rebuild the image',
          url: 'https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image',
        },
        {
          title: 'The enclave checks amounts, its host sees only ciphertext',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/guide/introduction.md?plain=1#L31-L32',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: `Every payment and withdrawal needs Aztec's ${SEQUENCERS} sequencers, which anyone can join with ${SEQUENCER_STAKE} AZTEC, and an enclave, which anyone can register with an AWS account. Aztec governance can move to a new rollup after at least 12 days, which lets anyone freeze everything but refunds and withdrawals already proven. Proving took less than two hours so far.`,
      improvement: {
        to: 'good',
        text: 'After Aztec moves its proofs off BN254 and accepts forced transactions without a bond or block proof, deploy a version without enclaves. Let it freeze at the earliest 30 days after a new rollup. Let Desktop send forced transactions and work without a registered name.',
      },
      sources: [
        {
          title: 'Every transaction needs the signature of an enclave',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/guide/introduction.md?plain=1#L5',
        },
        {
          title: "Aztec's sequencers and their stake",
          url: 'https://ethbeat.org/layer2s/projects/aztecnetworkv6#sequencing',
        },
        { section: 'upgrades-and-governance' },
        {
          title: 'How long withdrawals waited for their proof',
          url: RECOVERY + '#waiting-time-of-a-withdrawal',
          checked: '2027-01-01',
        },
        {
          title: 'Registration, freeze and refund repeated without Aztec Labs',
          url: RECOVERY + '#withdraw-without-aztec-labs',
          checked: '2026-12-31',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'One Aztec Labs key can point a name at another account at once and redirect one payment before your contact notices. No key can change the portal or take its DAI.',
      improvement: {
        to: 'good',
        text: "Let Desktop open payment request links, which already hold the payee's address. Or delay changes to the name registry by 30 days.",
      },
      sources: [
        {
          contract: 'NameRegistry',
          title: 'The owner can replace the registration contract at once',
        },
        {
          title: "Each payment looks up the payee's address in the registry",
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/contacts/contactPay.ts#L148-L172`,
        },
        { contract: 'OxidePortal', title: 'Immutable, without an owner' },
      ],
    },
  },
  codebreaker: {
    privacy: futureBreak({
      text: 'Breaking the Grumpkin curve opens every note sent to a published Aztec address and links its deposits, payments and withdrawals. Each zk.money name publishes such an address.',
      improvement:
        'Encrypt notes, sweeps and withdrawal records to post-quantum keys and derive message tags from them. Reach 1,000 depositors who use them.',
      sources: [
        {
          title: 'An Aztec address is a point on Grumpkin',
          url: `${AZTEC_PACKAGES}noir-projects/fnd/noir-protocol-circuits/crates/types/src/address/aztec_address.nr#L94-L102`,
        },
        {
          title: "Messages are encrypted to the recipient's address",
          url: `${AZTEC_NODE}noir-projects/aztec-nr/aztec/src/messages/encryption/aes128.nr#L235-L266`,
        },
        {
          title: 'Each withdrawal emits a recovery record to its account',
          url: `${OXIDE}noir-projects/oxide_token_contract/src/main.nr#L317-L330`,
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Each name record holds an Aztec address',
        },
      ],
    }),
    safety: {
      sentiment: 'bad',
      text: `Aztec's proofs rest on the BN254 curve, which counts as insecure. Whoever forges one and posts a bond of ${HATCH_BOND} AZTEC can invent deposits and take the pooled DAI. The enclave trusts Aztec's blocks and signs the withdrawal.`,
      improvement: {
        to: 'warning',
        text: "Deploy a version whose enclave traces each note to a deposit on Ethereum and refuses notes already spent, without relying on Aztec's proofs for either.",
      },
      sources: [
        BN254_ADVISORY_SOURCE,
        {
          title: 'A bond opens the escape hatch for blocks',
          url: 'https://ethbeat.org/layer2s/projects/aztecnetworkv6#sequencing',
        },
        {
          title: "The enclave takes Aztec's history as given",
          url: `${OXIDE}yarn-project/tee-enclave/src/signer.ts#L476-L484`,
        },
      ],
    },
  },
})

export const zkMoneyV6Advice: PrivacyAdviceStep[] = [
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
    name: 'Fix the contracts',
    text: 'Start Desktop. Before you create an account, open Endpoint Settings from the tray icon, on macOS from the Dock menu. Without a tray icon, close Desktop and start it again with `--settings`. Turn on "Use the shipped copy, whatever the live service says". Otherwise Aztec Labs can name a false contract and make the app encrypt your payments to its own key.',
  },
  {
    name: 'Use your nodes',
    text: `In the same window enter your own ${toolLink('aztecNode')} and ${toolLink('ethereumNode')}. Choose "Save and relaunch". A lasting notice then confirms that the app takes the portal from its release.`,
    outside: true,
  },
  {
    name: 'Create an account',
    text: 'Choose "Create account", then "Add passkey" and keep the random name the app offers. Add a backup passkey before you choose "Activate account".',
  },
  {
    name: 'Register',
    text: 'Send the first deposit from a wallet without a public link to you. It registers the name and lets the app pay your gas on Aztec. When it asks "Help improve zk.money", choose "No thanks".',
  },
  {
    name: 'Block two servers',
    text: 'Two servers receive an identifier of your account (key ID). Once the name is registered, add `0.0.0.0 account.zk.money` and `0.0.0.0 api.production.xmtp.network` to the hosts file (`/etc/hosts`, on Windows `C:\\Windows\\System32\\drivers\\etc\\hosts`) as administrator and restart Desktop. Invites, payment requests and contacts by QR code or link stop working.',
    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Fund each deposit address once and choose "Show deposit address" for the next one. Give outside payers an address your wallet created instead of your name.',
  },
  {
    name: 'Pay',
    text: 'Start small. Ask your contact on another channel whether each payment arrived before you send the next.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Choose DAI, split your total into common amounts such as 200 DAI and keep the 5 dollars of ETH the app adds for gas. ${A.freshAddress} If the app says "Couldn't verify this address", reconnect the IP-hiding route for another exit.`,
  },
  {
    name: 'Release a late withdrawal',
    text: '"Release it now" [appears](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L180-L196) once a proven withdrawal has waited [an hour](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L9-L15) for a relayer. Pay the gas from a wallet no one can tie to you. The other choice, "Recover DAI", publishes your account.',
  },
]
