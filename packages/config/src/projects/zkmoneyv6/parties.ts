import { defineParties, getForgingCost, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A, toolLink } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const ZKMONEY_REPO =
  'https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/'
const OXIDE =
  'https://github.com/aztec-labs-eng/oxide/blob/5204144401c3ca98d33f472573f17dffb0dd10ac/'
const RECOVERY =
  'https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md'
const AZTEC_NODE =
  'https://github.com/aztec-labs-eng/aztec-node/blob/d2e67c1d938f06a6476dd7d4bd01e73771923dd1/'

export const zkmoneyv6Parties = defineParties({
  scope:
    'Use Desktop to deposit DAI, pay a contact on Aztec v6 and withdraw DAI to Ethereum. The ratings exclude savings and ETH.',
  public: {
    privacy: {
      sentiment: 'warning',
      text: 'About 90 addresses could have made the same 200 DAI withdrawal. Your zk.money name and its Aztec address are public too.',
      improvement: {
        to: 'good',
        text: 'Reach 1,000 depositors of at least 200 DAI who keep their funds in the pool.',
      },
      sources: [
        {
          title: '91 depositors of at least 200 DAI to block 26,696,515',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-anonymity.md',
          checked: '2026-12-24',
        },
        {
          contract: 'OxidePortal',
          title: 'Each deposit and withdrawal shows address and amount',
        },
        {
          contract: 'AccountMetadataRegistry',
          title: 'Names map to Aztec addresses',
        },
      ],
    },
  },
  app: {
    who: 'Aztec Labs, which builds Desktop',
    privacy: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. Desktop does not update itself.',
      sources: [{ section: 'reference-app', title: 'Release and rebuild' }],
    },
    safety: {
      sentiment: 'good',
      text: 'You run a fixed release that matches its public source. A new release runs only after you install it.',
      sources: [{ section: 'reference-app', title: 'Release and rebuild' }],
    },
  },
  servers: {
    who: "Aztec Labs' services, Alchemy, XMTP and PublicNode",
    privacy: {
      sentiment: 'warning',
      text: "Desktop sends Aztec Labs your account's key ID every minute and each withdrawal address. Aztec Labs can match the two by time. Blocking two servers, running your own nodes and hiding your IP prevents that.",
      improvement: {
        to: 'good',
        text: 'Stop sending the key ID, spent notes and withdrawal recipients to Aztec Labs and XMTP. Route all requests through a built-in IP-hiding network.',
      },
      sources: [
        {
          title: 'The home screen sends the key ID every minute',
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/invite/loadInvite.ts#L9-L41`,
        },
        {
          title: "Recipient checks go to Aztec Labs' wallet host",
          url: `${ZKMONEY_REPO}packages/web-wallet-desktop/scripts/compose-config.js#L19`,
        },
        {
          title: 'Desktop with both servers blocked, reproduced',
          url: 'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-the-app-without-the-account-service',
          checked: '2026-12-24',
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: 'Desktop asks Aztec Labs to screen each recipient and stops if the server refuses or fails. Without Aztec Labs you need your own nodes, saved contract addresses and a client that pays fees directly.',
      improvement: {
        to: 'good',
        text: 'Let Desktop pay fees from the account, ship its contract lists and run without an outside Aztec node. Let users withdraw to a recipient that the check refuses.',
      },
      sources: [
        {
          title: 'Recipient check and fee sponsor come before the withdrawal',
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L754-L788`,
        },
        {
          title: 'Direct fee payment and settlement, reproduced',
          url: RECOVERY,
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: "Aztec Labs' unsigned lists supply the deposit and payout contracts. A changed list can redirect a deposit or withdrawal you make while it is live.",
      improvement: {
        to: 'good',
        text: 'Ship the portal, deposit factory, payout contract and name registry addresses with each release.',
      },
      sources: [
        {
          title: 'On mainnet the list is checked only for its format',
          url: `${ZKMONEY_REPO}packages/core/src/oxide/index.ts#L129-L174`,
        },
        {
          title: 'A withdrawal pays the contract the list names',
          url: `${ZKMONEY_REPO}packages/sdk/src/services/withdrawal/plainWithdrawal.ts#L206-L216`,
        },
      ],
    },
  },
  keyholders: {
    who: "Registered enclave signers, one Aztec Labs key, Aztec's sequencers and governance",
    privacy: {
      sentiment: 'warning',
      text: 'The enclave reads every payment and withdrawal it signs. Anyone can rebuild the only image it may run. AWS Nitro keeps the contents from the host.',
      improvement: {
        to: 'good',
        text: 'Deploy portals that settle on the Aztec proof alone.',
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
          title: 'The wallet encrypts only to a registered enclave key',
          url: `${OXIDE}yarn-project/oxide-client/src/fleet_signer.ts#L165-L191`,
        },
      ],
    },
    liveness: {
      sentiment: 'warning',
      text: "Every withdrawal and refund needs a registered enclave's signature. If all signers stop, anyone whom AWS accepts as a customer can register another. If Aztec's sequencers skip you, forcing a transaction takes a bond and a block proof.",
      improvement: {
        to: 'good',
        text: 'Deploy portals that release funds without an enclave after a fixed wait. Bring forced transactions without a bond to the next Aztec rollup.',
      },
      sources: [
        {
          contract: 'OxidePortal',
          title: 'withdraw() and all three refunds check the signature',
        },
        {
          title: 'How to register an enclave on AWS',
          url: 'https://github.com/aztec-labs-eng/oxide/blob/9d9af32af12ec82c256a04a08b7edb003a1b2a27/docs/enclave/register.md?plain=1#L3-L9',
        },
        {
          title: "Aztec's bonded escape hatch",
          url: 'https://github.com/l2beat/l2beat/blob/2fdfb735f35d3ca1562723ce81893cc4afb9f5f6/packages/config/src/projects/aztecnetworkv6/censorshipResistance.md#blanket-censorship',
        },
      ],
    },
    safety: {
      sentiment: 'warning',
      text: 'One Aztec Labs key can point a zk.money name at another account at once and redirect a payment you send to it. No key can change the portal or take its DAI.',
      improvement: {
        to: 'good',
        text: 'Renounce the key that owns the name registry, or delay its changes by 30 days.',
      },
      sources: [
        {
          contract: 'NameRegistry',
          title: 'The owner can replace the registration contract at once',
        },
        {
          title: "Each visit to the contact list takes the registry's address",
          url: `${ZKMONEY_REPO}packages/wallet-features/src/flows/contacts/notUpgradedTags.ts#L15-L40`,
        },
        { contract: 'OxidePortal', title: 'Immutable, without an owner' },
      ],
    },
  },
  codebreaker: {
    privacy: {
      sentiment: 'bad',
      text: 'Breaking elliptic curves opens every note sent to a published Aztec address and links past payments. Each zk.money name publishes one.',
      improvement: {
        to: 'warning',
        text: 'Encrypt notes, sweeps and withdrawal records to post-quantum keys. Reach 50 depositors who use them.',
      },
      sources: [
        {
          title: "Messages are encrypted to the recipient's address",
          url: `${AZTEC_NODE}noir-projects/aztec-nr/aztec/src/messages/encryption/aes128.nr#L235-L266`,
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
      getForgingCost(TRUSTED_SETUPS.AztecIgnition, 'withdrawals'),
    ),
  },
})

export const zkMoneyV6Advice: PrivacyAdviceStep[] = [
  {
    name: 'Install',
    text: 'Download the Desktop release and check it against the hash under [Reference app](#reference-app). Turn off any system proxy, or Desktop opens the hosted wallet.',
    outside: true,
  },
  {
    name: 'Hide your IP',
    text: `Send all traffic through ${toolLink('nymVpn')} with the Random profile, which carries the app's UDP traffic, or through ${toolLink('torSystems', 'Whonix')} with UDP blocked. If the recipient check fails, pick another exit country.`,
    outside: true,
  },
  {
    name: 'Use your nodes',
    text: `Set your own ${toolLink('aztecNode')} and ${toolLink('ethereumNode')} in the endpoint settings. They replace the v6 node of Aztec Labs and Alchemy.`,
    outside: true,
  },
  {
    name: 'Register',
    text: 'Claim your name from a wallet without a public link to you.',
  },
  {
    name: 'Block two servers',
    text: 'As administrator, add `0.0.0.0 account.zk.money` and `0.0.0.0 api.production.xmtp.network` to `/etc/hosts`, or on Windows to `C:\\Windows\\System32\\drivers\\etc\\hosts`. Restart Desktop before you deposit. Invites, payment requests and contacts by QR code or link stop working.',
    outside: true,
  },
  {
    name: 'Deposit',
    text: 'Fund each deposit address once. Give outside payers an address your wallet created instead of your name.',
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
