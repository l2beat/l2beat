import { curvePower, defineParties, futureBreak } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const CIRCUITS_REPOSITORY =
  'https://github.com/Hinkal-Protocol/Hinkal-Contracts-Circuits'
export const CIRCUITS_COMMIT = '61b6839aa80fc0c33bfdcde0323753c83cb2ce67'
const SDK = 'https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/'
const VERIFICATION =
  'https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/'
// Read from the served CRX, sha256
// c36b64e5b57ad2d82f86883e34c168550536eb5a6b4c51c05b80256d0ca81382.
export const REFERENCE_APP = {
  name: 'Hinkal Wallet',
  url: 'https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe',
  since: '2026-11-20',
  version: '0.0.66',
  checked: '2026-12-31',
  delivery: { type: 'latestOnly', store: 'Chrome Web Store' },
  checkedApps: [
    {
      name: 'Hinkal Pay',
      icon: 'hinkal',
      finding:
        "At sign-in it sends Hinkal's enclave the signature behind all your keys, the spending key included. The enclave also scans and proves, without a local option.",
      fix: 'Derive keys on the device and offer local proving, as the Hinkal Wallet extension does.',
      source: 'https://app.hinkal.io',
      checked: '2026-12-29',
    },
    {
      name: 'Hinkal MCP',
      icon: 'hinkal',
      finding:
        "Hinkal's server creates and holds your wallet. Your computer keeps only an access key.",
      fix: "Derive the keys on the user's computer and prove there, as the Hinkal Wallet extension does with Remote Proving off.",
      source: 'https://www.npmjs.com/package/@hinkal/mcp/v/0.0.8',
      checked: '2026-12-29',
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
    text: `Raise the timelock from ${v.upgradeDelay} to 7 days. Publish the proving files for withdrawals in one token (41 MB) outside Hinkal's servers.`,
  } as const
  return defineParties({
    scope:
      'Deposit ETH with the Hinkal Wallet extension, pay another Hinkal user and withdraw ETH to a fresh address on Ethereum. The ratings exclude swaps, scheduled sends, deposit addresses and bridges.',
    start: { party: 'keyholders', power: 'safety' },
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'About 60 users could have made the same 0.1 ETH withdrawal. Only deposits of the same token count.',
        improvement: {
          to: 'good',
          text: 'Reach 1,000 depositors of at least 0.1 ETH. Deposits that return to their own address do not count.',
        },
        sources: [
          {
            title: 'Count of depositors at Ethereum block 26,751,900',
            url: VERIFICATION + 'verificationSteps-anonymity.md',
            checked: '2026-12-31',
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
          {
            title: 'Your password opens the stored recovery phrase',
            url: VERIFICATION + 'verificationSteps-wallet.md#recovery-phrase',
            checked: '2026-12-31',
          },
        ],
      },
    },
    servers: {
      who: "Hinkal's enclave, relayers and file server, publicnode.com for blockchain reads",
      privacy: {
        sentiment: 'bad',
        text: "Hinkal's enclave holds a key that opens every note. The wallet accepts any enclave that Hinkal runs, whatever its code. The relayers learn which notes each payment spends.",
        improvement: {
          to: 'warning',
          text: 'Run enclave code that anyone can rebuild, with a new key made inside, and let the wallet accept only that code. Name spent notes and accounts to no other server and let users set their own RPC. Green takes proving on the device by default, without notes encrypted to the enclave, and a built-in network that hides the IP address.',
        },
        sources: [
          {
            title: "Every note is encrypted to the enclave's key",
            url: `${SDK}data-structures/crypto-keys/encryptDecryptUtxo.mjs#L8-L27`,
            checked: '2026-12-31',
          },
          {
            title: 'The wallet checks who runs the enclave and skips its code',
            url: VERIFICATION + 'verificationSteps-wallet.md#accepted-enclaves',
            checked: '2026-12-31',
          },
          {
            title:
              'The data sent with each payment lists the spent notes and amounts',
            url: `${SDK}functions/pre-transaction/buildCommitmentValidationData.mjs#L50-L62`,
            checked: '2026-12-31',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: "Payments need proving files that only Hinkal's server provides. The extension submits only through Hinkal's relayers. With the files from the step Back up, our script can still withdraw.",
        improvement: {
          to: 'warning',
          text: "Publish the proving files for payments and withdrawals in one token (82 MB) outside Hinkal's servers. Green takes an app that ships them and syncs and submits through any RPC.",
        },
        sources: [
          {
            title: "The proving keys load from Hinkal's server",
            url: `${SDK}functions/snarkjs/constant.mjs#L4-L34`,
            checked: '2026-12-31',
          },
          {
            title: "Payments go to Hinkal's relay API",
            url: `${SDK}functions/web3/functionCalls/transactCallRelayer.mjs#L12-L27`,
            checked: '2026-12-31',
          },
          {
            title: 'The extension has no switch to submit by itself',
            url: VERIFICATION + 'verificationSteps-wallet.md#relayed-payments',
            checked: '2026-12-31',
          },
          {
            title: 'Withdrawal on a fork with saved keys and without Hinkal',
            url: VERIFICATION + 'verificationSteps-recovery.md',
            checked: '2026-12-31',
          },
        ],
      },
      safety: {
        sentiment: 'warning',
        text: 'Hinkal can report a payment as failed and execute it later, because your signature never expires. A second try with other notes then pays twice. Each signature fixes recipient, amount and a fee in ETH.',
        improvement: {
          to: 'good',
          text: 'Let a second try spend the same notes as the first. Convert a fee in another token at a price the user has seen.',
        },
        sources: [
          {
            title: 'The wallet recomputes the hash it signs',
            url: VERIFICATION + 'verificationSteps-wallet.md#signed-fields',
            checked: '2026-12-31',
          },
          {
            contract: 'HinkalHelper',
            title: 'The signed hash covers recipient, amounts and fee',
          },
          { contract: 'Hinkal', title: 'transact checks no deadline' },
        ],
      },
    },
    keyholders: {
      who: `Hinkal's ${v.multisig} multisig`,
      privacy: {
        sentiment: 'bad',
        text: `After ${v.upgradeDelay} the ${v.multisig} multisig can install a verifier that makes every withdrawal reveal its deposit. It holds no key that opens notes.`,
        improvement: TIMELOCK,
        sources: [
          {
            contract: 'Hinkal',
            title:
              'setHinkalHelper and registerVerifiers set what a proof reveals',
          },
          { section: 'upgrades-and-governance' },
          {
            title: 'Only the recipient and the enclave hold keys to a note',
            url: `${SDK}data-structures/crypto-keys/encryptDecryptUtxo.mjs#L8-L27`,
            checked: '2026-12-31',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        verdict: 'lock funds',
        text: `The ${v.multisig} multisig can stop every withdrawal after ${v.upgradeDelay} with a verifier that rejects all proofs.`,
        improvement: TIMELOCK,
        sources: [{ section: 'upgrades-and-governance' }],
      },
      safety: {
        sentiment: 'bad',
        text: `The ${v.multisig} multisig can replace the verifier after ${v.upgradeDelay} and take the pooled funds. It can also empty the public accounts of your wallet.`,
        improvement: TIMELOCK,
        sources: [
          { section: 'upgrades-and-governance' },
          {
            contract: 'HinkalWallet',
            title: 'Your public accounts run any call from the Emporium',
          },
        ],
      },
    },
    codebreaker: {
      privacy: futureBreak({
        text: 'Breaking the curves Curve25519 and Baby Jubjub opens every note and links past payments.',
        improvement:
          'Encrypt notes to post-quantum keys and publish no curve points of the account. Reach 1,000 depositors who use them.',
        sources: [
          {
            title: 'Each note is sealed to Curve25519 keys',
            url: `${SDK}crypto/ecdh-sealed-keys.mjs#L21-L28`,
            checked: '2026-12-31',
          },
          {
            contract: 'HinkalHelper',
            title: 'Each payment publishes the points H0 and H1',
          },
          {
            title:
              'An address holds a point and its product with the account key',
            url: `${CIRCUITS_REPOSITORY}/blob/${CIRCUITS_COMMIT}/circuits/StealthAddressCalculator.circom#L22-L33`,
          },
        ],
      }),
      safety: curvePower(
        'The proofs rest on the BN254 curve, which counts as insecure. Whoever breaks it can forge withdrawals and empty the pool. The one unnamed contributor to the weaker phase of the trusted setup can too, if they kept its secret.',
      ),
    },
  })
}

export const hinkalAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Set up',
    text: 'Choose "Create a wallet" and write down the recovery phrase. "Continue with Google" leaves the encrypted phrase with Hinkal.',
  },
  {
    name: 'Back up',
    text: "Save the two [files for a withdrawal](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-recovery.md#files-to-save) (41 MB) from Hinkal's server. With them, your phrase and [our script](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-recovery.md#withdraw) you can withdraw if that server stops.",
  },
  {
    name: 'Shield',
    text: 'Shield ETH on Ethereum. Continue only if the gas fee is in ETH too, since Hinkal can [inflate a fee](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/hinkal/verificationSteps-fee.md) in another token. A click on the icon beside Gas fee changes the token. Leave little in the public accounts, which the multisig can empty.',
  },
  {
    name: 'Pay',
    text: 'Ask your payee for the address under Private Receive, since a payment to a normal address is public. Pay it through Private Send in ETH on Ethereum. If a payment shows as failed, ask your payee before you send it again. It can still arrive. Keep the gas fee in ETH.',
  },
  {
    name: 'Wait',
    text: A.wait,
    randomWait: true,
  },
  {
    name: 'Withdraw',
    text: `Check on [Etherscan](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) that the pool has new transactions since your deposit. ${A.commonAmounts} Use Private Send with the gas fee in ETH to pay a fresh address of a separate wallet, since Unshield pays only accounts of this wallet.`,
  },
]
