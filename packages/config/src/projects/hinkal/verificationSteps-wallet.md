# Wallet checks

We read the code of Hinkal Wallet 0.0.65 from the [Chrome Web Store](https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe) on 25 December 2026. Unpack the extension and open `assets/ProviderRpcError-7eUKNMMz.js`. Its SHA-256 is `30465f9b4a09c9046a624f8c5f762d74f804bf29766e2c405d54340c6e3ffaab`.

## Accepted enclaves

Search for `ENCLAVE_ATTESTATION_REJECTED`. The wallet verifies a token that Google signs for the enclave. It checks the issuer, the hardware, the debug state, the image channel `STABLE` and the service account `production-enclave-vm-attest@henclave-project.iam.gserviceaccount.com`, which is named in `assets/nearIntents.utils-D7bQJrvq.js`. No check reads the digest of the image. The wallet therefore accepts any image that runs under this account.

## Recovery phrase

Open `assets/app-base-DoyhT3vf.js`. Its SHA-256 is `bc30a8537c515270983f7daa6a9aef8a6d9b8fc70ed282b1a020bd7a60d90a94`. Search for `handleUnlock`. The extension receives your password at every unlock. Search for `Not enough data to decrypt the phrases`. The same password decrypts the recovery phrase stored on your device.

## Relayed payments

The wallet submits a withdrawal itself only if `isRelayerOff` is true. Open `assets/hinkal-button-BRf3TVqE.js` and search for `IS_RELAYER_OFF`. The value starts as false. Nothing in the extension calls `setIsRelayerOff`, the only function that changes it.

## Signed fields

Search for `ENCLAVE_PREPARE_TX_HASH_MISMATCH`. The enclave prepares each payment. The wallet recomputes the hash from the spent notes, the new notes, the call data, the chain and the time stamp. It refuses to sign if the result differs from the hash the enclave asks for.

The time stamp limits nothing. `transact` of the [Hinkal contract](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4#code) accepts any past tree root. Neither it nor its [HinkalHelper](https://etherscan.io/address/0x65BA6e273f2f829B6eD14E064D97811580E2b607#code) compares the time stamp with anything.
