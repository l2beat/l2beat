import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const CIRCUITS_REPOSITORY =
  'https://github.com/Hinkal-Protocol/Hinkal-Contracts-Circuits'
export const CIRCUITS_COMMIT = '61b6839aa80fc0c33bfdcde0323753c83cb2ce67'
const SDK = 'https://app.unpkg.com/@hinkal/common@0.4.1/files/common/src/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/'
export const REFERENCE_APP = {
  name: 'Hinkal Wallet',
  url: 'https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe',
  since: '2026-11-20',
  version: '0.0.65',
  checked: '2026-12-24',
  delivery: { type: 'latestOnly', store: 'Chrome Web Store' },
  checkedApps: [
    {
      name: 'Hinkal Pay',
      icon: 'hinkal',
      finding:
        "At sign-in it sends Hinkal's enclave the signature behind all your keys, the spending key included. The enclave also scans and proves, without a local option.",
      fix: 'Derive keys on the device and offer local proving, as the Hinkal Wallet extension does.',
      source: 'https://app.hinkal.io',
      checked: '2026-11-23',
    },
    {
      name: 'Hinkal MCP',
      icon: 'hinkal',
      finding:
        "Hinkal's server creates and holds your recovery phrase and builds every transaction. Your computer keeps only an access key.",
      fix: "Derive the keys on the user's computer and prove there, as the Hinkal Wallet extension does with Local Proving.",
      source: 'https://www.npmjs.com/package/@hinkal/mcp/v/0.0.8',
      checked: '2026-11-20',
    },
  ],
} satisfies ProjectPrivacyReferenceApp

const RELEASE = {
  to: 'good',
  text: 'Publish the source and a build recipe that gives the same hash. Let users install that build outside the Chrome Web Store.',
} as const

export function hinkalParties(v: { upgradeDelay: string; multisig: string }) {
  const TIMELOCK = {
    to: 'warning',
    text: `Raise the timelock from ${v.upgradeDelay} to 7 days. Let users leave in that time without Hinkal's servers.`,
  } as const
  return defineParties({
    scope:
      'Deposit ETH with the Hinkal Wallet extension, pay another Hinkal user and withdraw ETH to a fresh address on Ethereum. The ratings exclude swaps, scheduled sends, deposit addresses and bridges.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'About 70 addresses could have made the same 0.1 ETH withdrawal. Only deposits of the same token count.',
        improvement: {
          to: 'good',
          text: 'Reach 1,000 depositors of at least 0.1 ETH who keep their funds in the pool.',
        },
        sources: [
          {
            title: 'Count of depositors at Ethereum block 26,696,515',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
            checked: '2026-12-24',
          },
          { contract: 'Hinkal', title: 'Every transaction names its tokens' },
        ],
      },
    },
    app: {
      who: 'Hinkal, through the Chrome Web Store',
      privacy: {
        sentiment: 'bad',
        text: 'Hinkal can read your notes through an extension update. Chrome installs updates automatically.',
        improvement: RELEASE,
        sources: [
          { section: 'reference-app', title: 'Extension and update channel' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'Hinkal can take your funds through an extension update. The new code gets your recovery phrase at the next unlock.',
        improvement: RELEASE,
        sources: [
          { section: 'reference-app', title: 'Extension and update channel' },
        ],
      },
    },
    servers: {
      who: "Hinkal's enclave, relayers and file server, and publicnode.com",
      privacy: {
        sentiment: 'bad',
        text: "Hinkal's enclave holds a key that opens every note. The wallet accepts any enclave that Hinkal runs, whatever its code. The relayers learn which notes each payment spends.",
        improvement: {
          to: 'good',
          text: "Prove on the device, without encrypting notes to the enclave's key or naming spent notes and public accounts to Hinkal. Let users set their own RPC and hide their IP through a built-in network.",
        },
        sources: [
          {
            title: "Every note is encrypted to the enclave's key",
            url: `${SDK}data-structures/crypto-keys/encryptDecryptUtxo.mjs`,
            checked: '2026-11-24',
          },
          {
            title: 'The wallet checks who runs the enclave and skips its code',
            url:
              VERIFICATION +
              'verificationSteps-wallet.md#which-enclaves-does-the-wallet-accept',
            checked: '2026-12-25',
          },
          {
            title: 'Each relay request names the spent notes',
            url: `${SDK}functions/web3/functionCalls/transactCallRelayer.mjs#L12-L27`,
            checked: '2026-12-25',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Every withdrawal needs proving keys that only Hinkal's server provides. The extension also submits only through Hinkal's relayers.",
        improvement: {
          to: 'good',
          text: "Ship the proving keys with the app. Let it sync and submit through any RPC without Hinkal's servers.",
        },
        sources: [
          {
            title: "The proving keys load from Hinkal's server",
            url: `${SDK}functions/snarkjs/constant.mjs`,
            checked: '2026-12-24',
          },
          {
            title: "Payments go to Hinkal's relay API",
            url: `${SDK}functions/web3/functionCalls/transactCallRelayer.mjs#L12-L27`,
            checked: '2026-12-25',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'If you pay gas in another token than you send, Hinkal can inflate the fee. With ETH for both, the wallet signs recipient, amount and fee. Hinkal can also report a payment as failed and still execute it next to your second try.',
        improvement: {
          to: 'good',
          text: 'Convert the fee at a price the user has seen. Give each payment a short expiry and let a second try cancel the first.',
        },
        sources: [
          {
            title: 'The fee with false prices',
            url: VERIFICATION + 'verificationSteps-fee.md',
            checked: '2026-12-24',
          },
          {
            title: 'The wallet recomputes the hash it signs',
            url:
              VERIFICATION +
              'verificationSteps-wallet.md#what-does-the-wallet-sign',
            checked: '2026-12-25',
          },
          { contract: 'Hinkal', title: 'transact checks no deadline' },
        ],
      },
    },
    keyholders: {
      who: `Hinkal's ${v.multisig} multisig`,
      privacy: {
        sentiment: 'bad',
        text: `After ${v.upgradeDelay} the ${v.multisig} multisig can make every withdrawal name its deposit. It holds no key that opens notes.`,
        improvement: TIMELOCK,
        sources: [
          {
            contract: 'Hinkal',
            title:
              'setHinkalHelper and registerVerifiers set what a proof reveals',
          },
          { section: 'upgrades-and-governance' },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `The ${v.multisig} multisig can block every withdrawal after ${v.upgradeDelay} with a verifier that rejects all proofs.`,
        improvement: TIMELOCK,
        sources: [
          { contract: 'Hinkal', title: 'registerVerifiers' },
          { section: 'upgrades-and-governance' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${v.multisig} multisig can replace the verifier after ${v.upgradeDelay} and take the pooled funds. It can also empty the public accounts of your wallet.`,
        improvement: TIMELOCK,
        sources: [
          { contract: 'Hinkal', title: 'registerVerifiers' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'Breaking elliptic curves opens every note and links past payments.',
        improvement: {
          to: 'warning',
          text: 'Encrypt notes to post-quantum keys and publish no curve points of the account. Reach 50 depositors who use them.',
        },
        sources: [
          {
            title: 'Each note is sealed to Curve25519 keys',
            url: `${SDK}crypto/ecdh-sealed-keys.mjs#L21-L28`,
            checked: '2026-12-25',
          },
          {
            contract: 'HinkalHelper',
            title:
              'Two points tied to the account key are public inputs of every proof',
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.Hinkal,
        'One unnamed contributor ran the weaker phase of the trusted setup. If they kept its secret, they can forge withdrawals and empty the pool.',
      ),
    },
  })
}

export const hinkalAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Create the wallet with a recovery phrase. A Google sign-up leaves the encrypted phrase with Hinkal.',
  },
  {
    name: 'Shield',
    text: 'Shield ETH, the token most depositors use.',
  },
  {
    name: 'Pay',
    text: 'Pay in ETH on Ethereum. Send only if the wallet shows the gas fee in ETH too. Skip scheduled sends, deposit addresses and bridges.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `${A.commonAmounts} Send only if the gas fee is in ETH. ${A.freshAddress}`,
  },
]
