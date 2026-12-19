import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const PROTOCOL =
  'https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/contracts/src/'
const SDK = 'https://www.npmjs.com/package/@sunnyside-io/privacy-boost/v/1.2.5'

export function privacyBoostParties(multisig: string, delay: string) {
  return defineParties({
    scope: 'Deposit WETH or USDC, transfer privately and withdraw on Base.',
    public: {
      see: {
        sentiment: 'bad',
        text: 'After filtering repeated deposits by one address, fewer than 50 depositors remain in each of the WETH and USDC pools.',
        sources: [
          { contract: 'PrivacyBoost' },
          {
            title:
              'Epoch calldata: withdrawals, nullifiers and transfer shapes',
            url: `${PROTOCOL}interfaces/IPrivacyBoost.sol#L828-L852`,
          },
          {
            title: 'Forced withdrawal publishes account and notes',
            url: `${PROTOCOL}interfaces/IPrivacyBoost.sol#L582-L591`,
          },
          {
            title: 'Public gift exit names the destination',
            url: `${PROTOCOL}interfaces/IPrivacyBoost.sol#L707`,
          },
          {
            title: 'Address behind 2,638 of 2,677 WETH deposits',
            checked: '2026-10-30',
            url: 'https://basescan.org/address/0xf977237b7d978dde922ee4909619740c73d8a49b',
          },
          {
            title:
              'Pool transfers: 54 other depositors since 2026-09-02, 25 in WETH and 26 in USDC',
            checked: '2026-10-30',
            url: 'https://basescan.org/address/0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40#tokentxns',
          },
        ],
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Sunnyside Labs serves a closed vault at every visit and can change it to read your notes.',
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
        ],
      },
      take: {
        sentiment: 'bad',
        text: 'A changed vault can copy the recovery phrase that controls your account.',
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          { contract: 'AuthRegistry' },
        ],
      },
    },
    servers: {
      see: {
        sentiment: 'bad',
        text: "The operator's server gets the login wallet and each private send's recipient, and Alchemy the wallet that submits a withdrawal.",
        sources: [
          {
            title:
              'The operator publishes the Base gateway and registry addresses',
            url: 'https://base.privacyboost.io/api/v1/info',
            checked: '2026-12-19',
          },
          {
            title:
              'SDK 1.2.5 fetches the enclave key from its configured server',
            url: SDK,
          },
          {
            title:
              'The compiled core builds and sends every request, its Rust source is unpublished',
            url: SDK + '?activeTab=code',
          },
        ],
      },
      stop: {
        sentiment: 'bad',
        text: 'Sunnyside Labs can cut off the hosted wallet. It offers no way to switch the backend or the RPC provider.',
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          { title: 'Wallet SDK and server configuration', url: SDK },
        ],
      },
      take: {
        sentiment: 'good',
        text: 'The vault signs the spend locally. The relay cannot change the signed recipient.',
        sources: [
          { contract: 'AuthRegistry' },
          { title: 'Payment authorisation in the SDK', url: SDK },
        ],
      },
    },
    keyholders: {
      see: {
        sentiment: 'bad',
        text: "The operator's enclave, the only relay the contracts allow, decrypts every transfer and note. Its code is closed.",
        sources: [
          { contract: 'AuditGateway' },
          {
            title: 'Notes wrap a key for the enclave beside the receiver',
            url: `${PROTOCOL}interfaces/IStructs.sol#L36-L56`,
          },
        ],
      },
      stop: {
        sentiment: 'bad',
        text: `The enclave can refuse transfers. Without it, you can request a public withdrawal that reveals your account and notes. It takes ${delay}.`,
        sources: [
          {
            contract: 'PrivacyBoost',
            title: 'Forced withdrawal request and execution',
          },
          {
            title: 'Forced withdrawal fields',
            url: PROTOCOL + 'interfaces/IPrivacyBoost.sol#L828-L852',
          },
        ],
      },
      take: {
        sentiment: 'bad',
        text: `The ${multisig} admin multisig can upgrade the pool immediately, even while a forced withdrawal waits.`,
        sources: [
          { section: 'permissions', title: 'Admin and operator multisigs' },
        ],
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers the enclave key, opening transfers and direct deposits. Portal deposits publish no ciphertext.',
        sources: [
          {
            title: 'Every output and deposit ciphertext carries an enclave key',
            url: `${PROTOCOL}interfaces/IStructs.sol#L36-L125`,
          },
          {
            title: "Registration carries the owner's wallet signature",
            url: `${PROTOCOL}interfaces/IAuthRegistry.sol#L300-L313`,
          },
          {
            title: 'One wallet signature signs in and reads the account',
            url: 'https://unpkg.com/@sunnyside-io/privacy-boost@1.2.5/dist/resources/Auth.js',
            checked: '2026-12-04',
          },
        ],
      },
      take: setupPower(
        TRUSTED_SETUPS.PrivacyBoostv3,
        'The circuit setup has few contributors. Compromising either phase would allow forged proofs.',
      ),
    },
  })
}

export const privacyBoostAdvice: PrivacyAdviceStep[] = [
  {
    name: 'Withdraw',
    text: "Withdraw through the operator's relay, since a forced withdrawal publishes your account and the notes it spends.",
  },
]
