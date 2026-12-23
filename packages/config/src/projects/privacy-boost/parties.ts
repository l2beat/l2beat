import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'
import type { PrivacyAdviceStep } from '../../types'

const PROTOCOL =
  'https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/contracts/src/'
const SDK = 'https://www.npmjs.com/package/@sunnyside-io/privacy-boost/v/1.2.5'

const RELEASE = {
  to: 'good',
  text: "Publish the vault's source and a release that users can rebuild and load by its hash.",
} as const

export function privacyBoostParties(multisig: string, delay: string) {
  return defineParties({
    scope: 'Deposit WETH or USDC, transfer privately and withdraw on Base.',
    public: {
      privacy: {
        sentiment: 'bad',
        text: 'One address made 4,985 of 5,084 processed WETH deposits. Even counting portal addresses separately, only 43 addresses funded WETH deposits and 41 funded USDC deposits.',
        improvement: {
          to: 'warning',
          text: 'Reach 50 independent depositors per token.',
        },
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
            title:
              'Direct deposits and portal transfers at Base block 72,846,180',
            url: 'https://github.com/l2beat/l2beat/blob/9610540f30b20067b23d0c469a4356090b6127aa/packages/config/src/projects/privacy-boost/verificationSteps-anonymity.md',
          },
        ],
      },
    },
    app: {
      privacy: {
        sentiment: 'bad',
        text: 'Sunnyside Labs serves a closed vault at every visit and can change it to read your notes.',
        improvement: RELEASE,
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
        ],
      },
      safety: {
        sentiment: 'bad',
        text: 'A changed vault can copy the recovery phrase that controls your account.',
        improvement: RELEASE,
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
      privacy: {
        sentiment: 'bad',
        text: "The operator's server gets the login wallet and each private send's recipient, and Alchemy the wallet that submits a withdrawal.",
        improvement: {
          to: 'warning',
          text: 'Keep the login wallet and recipients from the server, and let users set their own RPC.',
        },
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
      liveness: {
        sentiment: 'bad',
        text: 'Sunnyside Labs can cut off the hosted wallet. It offers no way to switch the backend or the RPC provider.',
        improvement: {
          to: 'warning',
          text: 'Let users run the backend themselves and choose their RPC provider.',
        },
        sources: [
          {
            section: 'reference-app',
            title: 'Reference app and build details',
          },
          { title: 'Wallet SDK and server configuration', url: SDK },
        ],
      },
      safety: {
        sentiment: 'good',
        text: 'The vault signs the spend locally. The relay cannot change the signed recipient.',
        sources: [
          { contract: 'AuthRegistry' },
          { title: 'Payment authorisation in the SDK', url: SDK },
        ],
      },
    },
    keyholders: {
      privacy: {
        sentiment: 'bad',
        text: "The operator's enclave, the only relay the contracts allow, decrypts every transfer and note. Its code is closed.",
        improvement: {
          to: 'warning',
          text: "Publish the enclave's code, let the contracts accept only its attested image and announce upgrades 7 days ahead. Give no auditor access to past activity.",
        },
        sources: [
          { contract: 'AuditGateway' },
          {
            title: 'Notes wrap a key for the enclave beside the receiver',
            url: `${PROTOCOL}interfaces/IStructs.sol#L36-L56`,
          },
        ],
      },
      liveness: {
        sentiment: 'bad',
        text: `The enclave can refuse transfers. Without it, you can request a public withdrawal that reveals your account and notes. It takes ${delay}.`,
        improvement: {
          to: 'warning',
          text: 'Accept transfers that users prove and submit themselves, and announce upgrades 7 days ahead.',
        },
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
      safety: {
        sentiment: 'bad',
        text: `The ${multisig} admin multisig can upgrade the pool immediately, even while a forced withdrawal waits.`,
        improvement: {
          to: 'warning',
          text: 'Give notice of upgrades that outlasts a forced withdrawal by at least 7 days, and release a tool for that withdrawal.',
        },
        sources: [
          { section: 'permissions', title: 'Admin and operator multisigs' },
        ],
      },
    },
    codebreaker: {
      privacy: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers the enclave key, opening transfers and direct deposits. Portal deposits publish no ciphertext.',
        improvement: {
          to: 'warning',
          text: 'Encrypt notes and deposits with a post-quantum key exchange. This also needs the Public change above.',
        },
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
      safety: setupPower(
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
