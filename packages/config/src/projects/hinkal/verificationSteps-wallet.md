# What does the Hinkal Wallet check?

We read the code of Hinkal Wallet 0.0.65 from the [Chrome Web Store](https://chromewebstore.google.com/detail/hinkal-wallet/khfjgapjfcdoffmklchibpepboholpbe) on 25 December 2026. Unpack the extension and open `assets/ProviderRpcError-7eUKNMMz.js`. Its SHA-256 is `30465f9b4a09c9046a624f8c5f762d74f804bf29766e2c405d54340c6e3ffaab`.

## Which enclaves does the wallet accept?

Search for `ENCLAVE_ATTESTATION_REJECTED`. The wallet verifies a token that Google signs for the enclave. It checks the issuer, the hardware, the debug state, the image channel `STABLE` and the service account `production-enclave-vm-attest@henclave-project.iam.gserviceaccount.com`. No check reads the digest of the image. The wallet therefore accepts any image that runs under this account.

## What does the wallet sign?

Search for `ENCLAVE_PREPARE_TX_HASH_MISMATCH`. The enclave prepares each payment. The wallet recomputes the hash from the spent notes, the new notes, the call data, the chain and the time stamp. It refuses to sign if the result differs from the hash the enclave asks for.

The time stamp limits nothing. `transact` of the [Hinkal contract](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4#code) accepts any past tree root and compares the time stamp with nothing.
