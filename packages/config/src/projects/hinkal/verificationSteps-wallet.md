# Wallet checks

We read the code of Hinkal Wallet 0.0.66 from the [Chrome Web Store](https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe) on 31 December 2026. Without Chrome, `curl -L -o hinkal.crx 'https://clients2.google.com/service/update2/crx?response=redirect&prodversion=140.0.0.0&acceptformat=crx2,crx3&x=id%3Dkhfjgapjfcdoffmklchibpepboholpbe%26uc'` downloads it and `unzip hinkal.crx` opens it. The store serves only the current version. Unpack the extension and open `assets/ProviderRpcError-ULzm1NCT.js`. Its SHA-256 is `9fde3f341f51674716f28b57ef3df086a5e5e5e09347a5ac0277defb90bfa033`.

## Accepted enclaves

Search for `ENCLAVE_ATTESTATION_REJECTED`. The wallet verifies a token that Google signs for the enclave. It checks the issuer, the hardware, the debug state, the image channel `STABLE` and the service account `production-enclave-vm-attest@henclave-project.iam.gserviceaccount.com`, which is named in `assets/nearIntents.utils-B3cEHNU8.js`. No check reads the digest of the image. The wallet therefore accepts any image that runs under this account.

## Recovery phrase

Open `assets/app-base-DcbOhYSB.js`. Its SHA-256 is `253e3696882bae7d4dcb0e220e6e2d315c9454b2532dd4519c4141f2e68be813`. Search for `handleUnlock`. The extension receives your password at every unlock. Search for `Not enough data to decrypt the phrases`. The same password decrypts the recovery phrase stored on your device.

## Relayed payments

The wallet submits a withdrawal itself only if `isRelayerOff` is true. Open `assets/hinkal-button-BBXuGGfx.js` and search for `IS_RELAYER_OFF`. The value starts as false. Nothing in the extension calls `setIsRelayerOff`, the only function that changes it.

## Signed fields

Search for `ENCLAVE_PREPARE_TX_HASH_MISMATCH`. The enclave prepares each payment. The wallet recomputes the hash from the spent notes, the new notes, the call data, the chain and the time stamp. It refuses to sign if the result differs from the hash the enclave asks for.

The time stamp limits nothing. `transact` of the [Hinkal contract](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4#code) accepts any past tree root. Neither it nor its [HinkalHelper](https://etherscan.io/address/0x65BA6e273f2f829B6eD14E064D97811580E2b607#code) compares the time stamp with anything. The published source of HinkalHelper is a reconstruction. By its own note it compiles to the deployed bytecode except for the metadata hash.
