import { defineParties, setupPower } from '../../common/parties'
import { TRUSTED_SETUPS } from '../../common/zkCatalogTrustedSetups'

export function privacyBoostParties(multisig: string) {
  return defineParties({
    public: {
      see: {
        sentiment: 'bad',
        text: 'After filtering repeated deposits by one address, fewer than 50 depositors remain in each of the WETH and USDC pools.',
      },
    },
    app: {
      see: {
        sentiment: 'bad',
        text: 'Sunnyside Labs serves a closed vault at every visit and can change it to read your notes.',
      },
      take: {
        sentiment: 'bad',
        text: 'The vault holds your recovery phrase, and every path serves the latest vault.',
      },
    },
    servers: {
      see: {
        sentiment: 'bad',
        text: "The operator's server gets the login wallet and each private send's recipient, and Alchemy the wallet that submits a withdrawal.",
      },
      stop: {
        sentiment: 'warning',
        text: 'The hosted wallet relies on Sunnyside Labs and Alchemy even for users on Tor. It offers no custom RPC.',
      },
      take: {
        sentiment: 'good',
        text: 'The vault builds and signs each spend locally. The server cannot change the signed payment.',
      },
    },
    keyholders: {
      see: {
        sentiment: 'bad',
        text: "The operator's enclave, the only relay the contracts allow, decrypts every transfer and note. Its code is closed.",
      },
      stop: {
        sentiment: 'warning',
        text: 'That enclave can refuse a transfer or stop settling. A forced withdrawal still leaves, in public.',
      },
      take: {
        sentiment: 'bad',
        text: `The ${multisig} admin multisig can upgrade the pool immediately, even while a forced withdrawal waits.`,
      },
    },
    codebreaker: {
      see: {
        sentiment: 'bad',
        text: 'An elliptic-curve break recovers the enclave key, opening transfers and direct deposits. Portal deposits publish no ciphertext.',
      },
      take: setupPower(
        TRUSTED_SETUPS.PrivacyBoostv3,
        'The circuit setup has few contributors. Compromising either phase would allow forged proofs.',
      ),
    },
  })
}
