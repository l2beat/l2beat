import { defineParties, setupPower } from '../../common/parties'
import { ADVICE_SNIPPETS as A } from '../../common/privacyAdvice'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep, ProjectPrivacyReferenceApp } from '../../types'

export const CIRCUITS_REPOSITORY =
  'https://github.com/Hinkal-Protocol/Hinkal-Contracts-Circuits'
export const CIRCUITS_COMMIT = '61b6839aa80fc0c33bfdcde0323753c83cb2ce67'
const CIRCUITS = `${CIRCUITS_REPOSITORY}/blob/${CIRCUITS_COMMIT}/circuits/`
const SDK = 'https://unpkg.com/@hinkal/common@0.4.1/common/src/'
const POOL =
  'https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4'
export const REFERENCE_APP = {
  name: 'Hinkal Wallet',
  url: 'https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe',
  since: '2026-11-20',
  version: '0.0.65',
  checked: '2026-11-26',
  delivery: { type: 'latestOnly', store: 'Chrome Web Store' },
  checkedApps: [
    {
      name: 'Hinkal Pay',
      icon: 'hinkal',
      finding:
        "Sends the wallet signature that derives every Hinkal key, the spending key included, to Hinkal's enclave at sign-in, and scans and proves in the enclave with no local option.",
      fix: 'Derive keys on the device and offer local proving, as the Hinkal Wallet extension does.',
      source: 'https://app.hinkal.io',
      checked: '2026-11-23',
    },
    {
      name: 'Hinkal MCP',
      icon: 'hinkal',
      finding:
        "Hinkal's server creates and holds the wallet's recovery phrase and builds every transaction, while the user's machine keeps only an access key.",
      fix: "Derive the keys on the user's machine and prove there, as the Hinkal Wallet extension does with Local Proving.",
      source: 'https://www.npmjs.com/package/@hinkal/mcp/v/0.0.8',
      checked: '2026-11-20',
    },
  ],
} satisfies ProjectPrivacyReferenceApp

const RELEASE = {
  to: 'good',
  text: "Publish the extension's source and a release that users can rebuild and load by its hash.",
} as const

export function hinkalParties(v: { upgradeDelay: string; multisig: string }) {
  const TIMELOCK = {
    to: 'warning',
    text: `Extend the timelock from ${v.upgradeDelay} to 7 days, and release an app that withdraws without Hinkal's servers.`,
  } as const
  return defineParties({
    scope:
      'Deposit ETH, pay another user and withdraw ETH on Ethereum. This path skips scheduled sends, deposit addresses and bridges.',
    public: {
      privacy: {
        sentiment: 'warning',
        text: 'A withdrawal hides among fewer than 1,000 depositors of its token.',
        improvement: {
          to: 'good',
          text: 'Reach 1,000 depositors per token who keep their funds in the pool.',
        },
        sources: [
          { contract: 'Hinkal', title: 'transact and prooflessDeposit' },
          { title: 'Main circuit', url: `${CIRCUITS}MainEVMCircuit.circom` },
          {
            title:
              'A private send adds its 0.25% fee to the public flat fee (calculateModifiedFeeStructure)',
            url: `${SDK}functions/utils/fees.utils.mjs`,
            checked: '2026-11-24',
          },
          { contract: 'LifiExternalAction', title: 'Swaps' },
          {
            title:
              'Deposits since 2026-07-16 through every path: ETH 382 from 187 addresses, USDT 364 from 117, USDC 218 from 118',
            url: POOL,
            checked: '2026-11-24',
          },
          {
            title:
              'Deposits followed within ten minutes by a withdrawal of the same amount less up to 3%: USDT 68%, USDC 47%, ETH 39%. With such pairs of one day left out, 119 ETH, 55 USDT and 56 USDC addresses remain',
            url: POOL,
            checked: '2026-11-24',
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'bad',
        text: 'Hinkal can read your notes through extension updates that Chrome installs automatically.',
        improvement: RELEASE,
        sources: [
          {
            section: 'reference-app',
            title: 'Hinkal Wallet extension and update channel',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'An extension update can copy your recovery phrase at the next unlock.',
        improvement: RELEASE,
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
        ],
      },
    },
    servers: {
      privacy: {
        sentiment: 'bad',
        text: 'Hinkal’s enclave key opens every note. Its relayers also learn which notes each payment spends.',
        improvement: {
          to: 'warning',
          text: "Stop sealing notes to the enclave's key, prove on the device by default and hide from relayers which notes a payment spends. Keep public accounts from Hinkal's servers, and let users set their own RPC.",
        },
        sources: [
          {
            title:
              'Hinkal Wallet 0.0.65 reads the balance of every public account at publicnode.com every 10 seconds',
            url: REFERENCE_APP.url,
            checked: '2026-11-26',
          },
          {
            title:
              'After a send it polls publicnode.com for new blocks until the transaction confirms (waitForTransaction)',
            url: REFERENCE_APP.url,
            checked: '2026-11-20',
          },
          {
            title:
              'Relay requests carry the commitments, amounts and nullifiers of the spent notes',
            url: `${SDK}functions/pre-transaction/buildCommitmentValidationData.mjs`,
            checked: '2026-11-24',
          },
          {
            title:
              'Hinkal Wallet 0.0.65 posts the sealed nullifying key to enclave-server.hinkal.io 6 seconds after wallet setup',
            url: REFERENCE_APP.url,
            checked: '2026-11-26',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: 'Every released app needs Hinkal’s relayers. The SDK can submit directly, but a fresh sync still needs Hinkal’s snapshots.',
        improvement: {
          to: 'good',
          text: "Let the wallet sync from the chain and submit transactions without Hinkal's snapshots and relayers.",
        },
        sources: [
          {
            title: 'Local proving loads both snapshots before syncing events',
            url: `${SDK}data-structures/Hinkal/resetMerkleTrees.mjs#L36-L44`,
            checked: '2026-12-15',
          },
          {
            title: 'Snapshot downloads start at Hinkal’s server',
            url: `${SDK}API/fetchCommitmentsCache.mjs#L1-L14`,
            checked: '2026-12-15',
          },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'For an ETH payment on Ethereum, the wallet checks the enclave’s inputs, outputs, totals and message before signing.',
        sources: [
          {
            title:
              'Hinkal Wallet 0.0.65 checks the proposed spend (ENCLAVE_PREPARE_TX)',
            url: REFERENCE_APP.url,
            checked: REFERENCE_APP.checked,
          },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'good',
        text: 'No contract role reads a note.',
        sources: [
          {
            title:
              'Every note is sealed to the recipient and to ENCLAVE_PUBKEY',
            url: `${SDK}data-structures/crypto-keys/encryptDecryptUtxo.mjs`,
            checked: '2026-11-24',
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `The ${v.multisig} Safe can install a verifier that rejects every proof after ${v.upgradeDelay}. Submitting your own transaction cannot bypass it.`,
        improvement: TIMELOCK,
        sources: [
          { section: 'upgrades-and-governance' },
          { contract: 'Hinkal' },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: `After ${v.upgradeDelay}, the ${v.multisig} Safe can replace the verifier with one that accepts invalid withdrawals.`,
        improvement: TIMELOCK,
        sources: [
          { contract: 'Hinkal', title: 'Verifier selection' },
          { section: 'upgrades-and-governance' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: "Whoever breaks elliptic curves recovers the enclave's note key and opens every note.",
        improvement: {
          to: 'warning',
          text: "Encrypt notes with a post-quantum key exchange, and publish no curve points derived from the account's key.",
        },
        sources: [
          {
            title: 'ENCLAVE_PUBKEY, a constant Curve25519 key',
            url: `${SDK}constants/protocol.constants.mjs`,
            checked: '2026-11-24',
          },
          {
            title: 'H1 = k·H0 in the stealth address',
            url: `${CIRCUITS}StealthAddressCalculator.circom#L22-L33`,
          },
          {
            title: 'The note key derives from the nullifying key',
            url: `${SDK}data-structures/crypto-keys/keys.mjs`,
            checked: '2026-11-24',
          },
        ],
      },
      safety: setupPower(
        TRUSTED_SETUPS.Hinkal,
        'Each circuit has a single final contribution. Its maker could retain the secret and forge proofs.',
      ),
    },
  })
}

export const hinkalAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Shield',
    text: 'Shield ETH, the token with the most depositors who keep funds in the pool.',
  },
  {
    name: 'Pay',
    text: 'Pay ETH directly on Ethereum. Skip scheduled sends and deposit addresses. A NEAR Intents bridge quote can direct funds to an unchecked address.',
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
