# Role of the cUSDC relay

The Gateway takes requests directly. One address paid for its own input verification and public decryption, then received 10 USDC on Ethereum. The signature threshold has changed since that withdrawal.

The Gateway's RPC is `https://rpc-zama-gateway-mainnet.t.conduit.xyz`, chain ID 261131.

## Unwrap without the app

We checked each call on its own. We have not run all five in a row with our own funds.

1. Call `unwrap(you, you, handle)` on the [token](https://etherscan.io/address/0xe978F22157048E5DB8E5d07971376e86671672B2#code). `confidentialBalanceOf(you)` returns the handle of your full balance. Take the ID from `UnwrapRequested`.
2. [Fund an account](#fund-a-gateway-request) on the Gateway with ETH and 0.1 ZAMA. Approve [ProtocolPayment](https://explorer.mainnet.zama.org/address/0x7E179E45E5fe0a21015Be25185363B4F2F2F7e89) for the ZAMA.
3. Call `publicDecryptionRequest([ID], 0x00)` on [Decryption](https://explorer.mainnet.zama.org/address/0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24). It reverts with `CiphertextMaterialNotFound` until three of the five coprocessors have registered the encrypted amount.
4. Wait for `PublicDecryptionResponse`, which holds the amount and the signatures of seven operators. [Build the proof](#reconstruct-the-proofs) from it.
5. Call `finalizeUnwrap(ID, amount, proof)` on the token. Amounts have six decimals, also for cWETH.

## Check a caller-paid withdrawal

Use the receipts below. Each number links to a transaction in that block. Compare the caller on the Gateway request with the sender on Ethereum. The operators submit the responses separately.

| Action | Gateway request | Gateway response | Ethereum call |
| --- | --- | --- | --- |
| Request an unwrap | [3,560,830](https://explorer.mainnet.zama.org/tx/0x413b2c2a4d71436e184f13d981f01d284c4d854b0545390cf6c4b99c415cb47d) | [3,560,831](https://explorer.mainnet.zama.org/tx/0xa472333142ca96a37ca5d6be42f4f1e16f5faf1f7d602aef1fc31ea237493d66) | [26,207,854](https://etherscan.io/tx/0xd77c798bd4cc22d77046d05fae0a8eaa98f947bdb079736d704e441b6df4a86c#eventlog) |
| Collect the payout | [3,560,847](https://explorer.mainnet.zama.org/tx/0x3f871477c5bf3d6ba3d867416d8cd4f9d59cb17fd337ce3fa90d77ca8ee986d5) | [3,560,851](https://explorer.mainnet.zama.org/tx/0x2b9cbb50342b62b14bb9f6322af6bad807fdd844526541b1a5ffdd96258b9305) | [26,207,856](https://etherscan.io/tx/0x4c41eb98c4e375a27f9865cb1cd6139c1f5397ead2498b689e4a0db3033be85c#eventlog) |
| Send a separate payment | [3,561,105](https://explorer.mainnet.zama.org/tx/0x90bd8fb9f7549da037745e7b00d5a7caa35ee3217461bdfdd98a6e0ccb818e9e) | [3,561,108](https://explorer.mainnet.zama.org/tx/0x819c70b7dd7f89deb1cb9507372efa567eea015b7a486c34028d668aa282ec41) | [26,207,967](https://etherscan.io/tx/0x10b51f82abed5880843c0605bd34a6c937acf913b81319e3015aa321c9136c43#eventlog) |

1. The same address submitted all three requests and all three Ethereum calls. Check the ZAMA transfers from that address. The two input requests cost 1 ZAMA each and public decryption cost 0.1 ZAMA.
2. Match input request 132437 and the response by ID. [Rebuild the proof](#reconstruct-the-proofs) and compare it with the input to `unwrap`. Match the unwrap ID to the handle in the public decryption request.
3. Rebuild the seven-signature decryption proof. Compare the result with `finalizeUnwrap` and the USDC transfer from the wrapper to the caller. Both give 10,000,000 base units.
4. Repeat the input check for 132449. Its proof matches `confidentialTransfer`. The transfer event alone cannot establish a positive amount.

### Repeat with three signatures

At Ethereum block 26,207,854 the [input verifier](https://etherscan.io/address/0xCe0FC2e05CFff1B719EFF7169f7D80Af770c8EA2#readProxyContract) returned 1 for `getThreshold()`. At 26,670,654 it returned 3. On the [Gateway](https://explorer.mainnet.zama.org/address/0xDE537Be194777A56f8B19d14079E6a78249390ab), `getPriorityCoprocessorTxSender()` returned a nonzero address at 3,560,831 and zero at 5,047,125.

A different payer submitted the following requests on behalf of another address. Both received three signatures. The payer differs from the payer in the [December sample](#reconstruct-the-proofs).

| Request ID | Request | Response | Ethereum block for simulation |
| --- | --- | --- | --- |
| 148733 | [3,919,165](https://explorer.mainnet.zama.org/tx/0xae95a9562d0a6b1a87a6e4b06dd4d0a50b89e1bfcca23332cd0834986b6edfa5) | [3,919,168](https://explorer.mainnet.zama.org/tx/0x149eb3620aabf9857d872f5e4e5265ce530f70bc30b6dcb516f71fb9fec1b206) | 26,335,660 |
| 149261 | [3,930,683](https://explorer.mainnet.zama.org/tx/0x92817c2306d5639c1c5445f97cbe256a1ecbd4b711f8cfd9d988eb75cb6a21cf) | [3,930,686](https://explorer.mainnet.zama.org/tx/0x1d707c3c816badfa417f118be1643e818ef27a8e9fb5d373a09370b975c7a5c3) | 26,340,390 |

Read `contractAddress` and `userAddress` from each `VerifyProofRequest`. Use them as the target and sender of an Ethereum `eth_call`. [Build the input proof](#reconstruct-the-proofs) with the returned handle, all three signatures and the request’s `0x00` extra data. Call `confidentialTransfer(address,bytes32,bytes)` with recipient `0x0000000000000000000000000000000000001234`, that handle and the proof. Repeat at 26,670,654. All four calls returned a 32-byte handle. These are simulations. The 10 USDC payout above is a separate onchain observation.

## Unwrap without the operators

We tried to unwrap with no decryption operator and no coprocessor on a local fork of Ethereum at [block 26,752,290](https://etherscan.io/block/26752290), 31 December 2026. The payout stops at the decryption proof.

1. Start `anvil --fork-url <Ethereum RPC> --fork-block-number 26752290`. Give a fresh account ETH and 100 test USDC (balance mapping in slot 9).
2. Approve [cUSDC](https://etherscan.io/address/0xe978F22157048E5DB8E5d07971376e86671672B2#code) and call `wrap(account, 100000000)`. Read `confidentialBalanceOf(account)`.
3. Call `unwrap(address,address,bytes32)` with your address twice and that handle. It succeeds without an input proof, since the handle already belongs to you. Ethereum burns the encrypted balance and records the request.
4. Call `finalizeUnwrap(id, 100000000, proof)` with the ID from `UnwrapRequested`. An empty proof reverts with `EmptyDecryptionProof`. Seven signatures by other keys revert with `KMSInvalidSigner`.
5. Call `mirrorKmsContextAndEpoch` on [ProtocolConfig](https://etherscan.io/address/0xD8236B57394f90726b26aB25D38CeAC776E1a7C4#code) and `upgradeToAndCall` on cUSDC from your account. They revert with `NotHostOwner` and `OwnableUnauthorizedAccount`.
6. Impersonate three members of [ZamaGovMultisigB](https://etherscan.io/address/0xBc860b6a4C860C5424B84A056E53ACFb2C99a38F#code). Let them create, approve and execute a proposal that calls `mirrorKmsContextAndEpoch` with one new signer and all thresholds at 1.
7. Sign the amount as [KMSVerifier](https://etherscan.io/address/0x77627828a55156b04Ac0DC0eb30467f1a552BB03#code) hashes it, with the extra data `0x00`. Repeat `finalizeUnwrap` with this signature. The account receives 100 USDC.

- An unwrap ends only with three of the five coprocessors and seven of the 13 operators, or with a governance multisig. The contract has no deadline and no payout in clear text.
- New signers hold no share of the old key and cannot decrypt a balance. Governance has to take each amount on trust.
- [Zama's docs](https://docs.zama.org/protocol/protocol/overview/kms) say that independent custodians hold encrypted fragments of each share, which a quorum of them can restore.
- ZamaGovMultisigB, one of the governance multisigs, [published the hashes](https://etherscan.io/tx/0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97#eventlog) of the operators' enclave images on Ethereum.
- A payout that seven operators have already signed still works without them. [Anyone can submit it](#payout-from-another-address) while the contracts accept their signatures.

## Check the hosted client

The [app](https://app.zama.org/) changes between deployments. These checks use the scripts of deployment `dpl_2oruv9hf4Y9RAWtRWL1Z2Ra7Wskp`, saved on 31 December 2026. To repeat them, search the loaded scripts for the expressions below. Compare the SHA-256 of each response body before formatting the JavaScript. A later deployment may remove the files.

| Script under `/_next/static/immutable/chunks/` | SHA-256 |
| --- | --- |
| [14vj8wzyv0qns.js](https://app.zama.org/_next/static/immutable/chunks/14vj8wzyv0qns.js) | `b92f3b4b6f20485d10e6e9f2b9e69f928e5b5e6957d38f726a3a7672326c9db3` |
| [3nvjy857dsspw.js](https://app.zama.org/_next/static/immutable/chunks/3nvjy857dsspw.js) | `e8b4d5aded00731e4a2c0e4acb6131f5d48288ed8af016bf02ad956ec52825c4` |
| [2f8a130mdmafa.js](https://app.zama.org/_next/static/immutable/chunks/2f8a130mdmafa.js) | `48f55ed94271dd68cc706fb8f04711c3286c77c428678178e1a9970d7fc0fb6c` |
| [2t25xfhnxd4_1.js](https://app.zama.org/_next/static/immutable/chunks/2t25xfhnxd4_1.js) | `f02f48c82743c30869a2d9d9af9c51b65f616592780093d830b5bbd38e53249c` |

1. Find `/api/screening/` in the first script. The app appends the lowercased wallet address and checks the response. The same script handles the `ScreeningBlocked` result.
2. Find `/api/relayer/` in the second script. The app builds the relay URL using its own host and the chain ID. Other clients need an [API key](https://docs.zama.org/protocol/sdk/guides/relayer-api-keys) for the relay.
3. Find `fetchCoprocessorSignatures` in the third script. The SDK reads `getInputHandles()` from the local proof before asking the relay for signatures. Follow the request to `v2/input-proof`.
4. Find `Unexpected handles list sizes`. The SDK rejects a reply with the wrong length, then checks each handle’s `bytes32Hex` against its local counterpart in order. A different handle stops the transfer. This check depends on running the reviewed code.

## Check of the encryption key

The app gets the public key and the reference string from the relay and compares both with hashes on Ethereum. Zama's server answers both requests.

1. In the second script, the object with `/api/relayer/` also sets `network` to `viemChain.rpcUrls.default.http[0]`. The fourth script sets that address to `/api/rpc/1` on the app's own host.
2. The [SDK](https://github.com/zama-ai/sdk/blob/08b97711e611cc7d555b2fdb1cdeff80e5b90164/packages/sdk/src/relayer/fhevm-relayer.ts#L117-L130) reads Ethereum through `network`. Its [key check](https://unpkg.com/@fhevm/sdk@0.13.9/core/key/verifyFheEncryptionKeyBytes-p.ts) asks the `KMSGeneration` contract for the active IDs and hashes. A mismatch throws an error before the app encrypts anything.
3. On 31 December 2026 we connected an empty wallet and opened the pages for sending, unwrapping and vaults. The page sent every blockchain read to `/api/rpc/1`, including the lookup of an ENS name. It loads the key with the first encryption, which an empty wallet does not reach.
4. We ran `@fhevm/sdk` 0.13.9 against a server on our own machine that played both endpoints. It served a key and a reference string that we made with `node-tfhe` 1.5.3. With the true hashes, the SDK stopped with `FHE public key digest mismatch`. With the hashes of our own files, it encrypted 1 cUSDC under our key and sent the result to `v2/input-proof`. No request reached Zama.

## Check the encryption materials

On [Ethereum](https://etherscan.io/address/0xf102cC9A9D2174630c394f5b7B7D63104E348daa#readProxyContract) at block 26,663,007, read `getActiveKeyId()` and `getActiveCrsId()`. The second identifies the common reference string used to prove that an input is well formed.

Call `getKeyMaterials(id)` and `getCrsMaterials(id)` with the corresponding IDs. Repeat both lookups on the [Gateway](https://explorer.mainnet.zama.org/address/0x290947F9fed2d91fdB22f35E162aDfA744b7aEe3) at block 5,023,100 using the Ethereum IDs. Each list of 13 storage locations and its digests matched across chains.

| Material | ID | Digest |
| --- | --- | --- |
| Public key (type 1) | `0x0400000000000000000000000000000000000000000000000000000000000001` | `0xe0aaddcd04518fb4383b11e65ab18a2ba352a925c0b9d9c2a8a7bec9c95d0160` |
| Common reference string | `0x0500000000000000000000000000000000000000000000000000000000000001` | `0x857e3be5645a92cfa17b6b8698ff1c3d07cec90a68cdc1e6edb72cb5dcc56a0a` |

To check a copy, follow the [SDK’s verification routine](https://unpkg.com/@fhevm/sdk@0.13.9/core/key/verifyFheEncryptionKeyBytes-p.ts). It takes 32 bytes of SHAKE256 over the ASCII prefix `PDAT_KEY` or `PDAT_CRS` followed by the file bytes.

On 19 December 2026 the [relay’s file lookup](https://relayer.mainnet.zama.org/v2/keyurl) required an API key. The wallet requested both files from the same host. It appears fifth in the public key list and twelfth in the reference string list.

| File | Path before the ID | Bytes |
| --- | --- | ---: |
| [Public key](https://zama-mpc-mainnet-public-833bcdac.s3.eu-central-1.amazonaws.com/PUB-p1/PublicKey/0400000000000000000000000000000000000000000000000000000000000001) | `/PUB-p1/PublicKey/` | 33,018 |
| [Common reference string](https://zama-mpc-mainnet-public-833bcdac.s3.eu-central-1.amazonaws.com/PUB-p1/CRS/0500000000000000000000000000000000000000000000000000000000000001) | `/PUB-p1/CRS/` | 4,571,368 |

Append the corresponding ID without `0x`. Both files downloaded without credentials and matched the onchain digests. Check the active IDs again before using these paths.

## Fresh input proof

1. Use the TFHE 1.6.2 module in `@fhevm/sdk@0.13.9`. Load the files with `TfheCompactPublicKey.safe_deserialize` and `CompactPkeCrs.safe_deserialize`.
2. Follow the [SDK’s metadata layout](https://unpkg.com/@fhevm/sdk@0.13.9/core/coprocessor/ZkProofBuilder-p.ts). Concatenate the [cUSDC wrapper](https://etherscan.io/address/0xe978F22157048E5DB8E5d07971376e86671672B2#code), test sender `0x0000000000000000000000000000000000001234` and [Ethereum ACL](https://etherscan.io/address/0xcA2E8f1F656CD25C01F05d0b243Ab1ecd4a8ffb6#code) as 20 bytes each. Append Ethereum chain ID 1 as 32 big-endian bytes.
3. Follow the [encryption routine](https://unpkg.com/@fhevm/sdk@0.13.9/core/modules/encrypt/module/api-p.ts). Create a `CompactCiphertextList.builder` with the public key. Call `push_u64(1000000n)`, then `build_with_proof_packed` with the reference string, metadata and `ZkComputeLoad.Verify`. Call `safe_serialize` on the result. Our sample contained one input in 18,794 bytes.
4. On a fresh [Gateway fork](#change-the-payer-locally), fund a separate payer with one test ZAMA. Call `verifyProofRequest(1, wrapper, sender, serializedInput, 0x00)`. Without approval it reverted. After approval the fee collector gained one ZAMA. The emitted request matched all five fields.

The Gateway queues a request before operators verify it. The fork produced no operator response. Local verification and expansion also required a separate server key. We did not establish that operators would sign this input.

## Reconstruct the proofs

Use the following transactions from 19 December 2026. Match requests to responses by event ID on the Gateway. Match each response to Ethereum by the encrypted amount identifier (handle) and proof bytes.

| Operation | Gateway request | Gateway response | Ethereum call |
| --- | --- | --- | --- |
| Transfer with a callback | [5,022,505](https://explorer.mainnet.zama.org/tx/0x9874fbc548f7c560379cbf786d352b5b6b0b0322b0e958e8a672bd67b2b88567) | [5,022,508](https://explorer.mainnet.zama.org/tx/0x7808f714c778896ab68c24e86e2da8b476f754771ef3a196e86b18ac29d05b3e) | [confidentialTransferAndCall](https://etherscan.io/tx/0x232e55b5173296b87d6ee7a01221446151939b8a6538d30c62605b5c66da1e2d) |
| Unwrap request | [5,022,562](https://explorer.mainnet.zama.org/tx/0x1a56cd340b33959ca6eed18292d59bb6b1c4b403d343b4de0839f3b0909af893) | [5,022,565](https://explorer.mainnet.zama.org/tx/0xdc3d9dd4790b78361deec8033e3b290dc3faeff6de7ab95f0ffca02f217a4ebd) | [unwrap](https://etherscan.io/tx/0xbbde69bf3be043f0277150d4d545c833d89350f3af7d02d2da9147df92eb0987) |
| Public decryption | [5,022,591](https://explorer.mainnet.zama.org/tx/0xdccb709878c3a63c4287e1b918953735111c4d2445f37727b1d0e41f4caa3d1b) | [5,022,594](https://explorer.mainnet.zama.org/tx/0x7129e867a2750c91e20176ae636c3649ccc0a31296f1b5220d319e6399c7b3f4) | [finalizeUnwrap](https://etherscan.io/tx/0x5927cc098c94740cabc71870016da6a14e91f93005e976a7a50b9726387b159a#eventlog) |

1. Use `VerifyProofResponse` for inputs and `PublicDecryptionResponse` for payouts, the second event in each receipt. For each input, concatenate the handle count and signature count (one byte each), handles, signatures and request extra data. Preserve event order. Both proofs match the wrapper’s calldata byte for byte.
2. Match the handle in the public decryption request to the unwrap ID. Concatenate the one-byte signature count, signatures and response extra data. The result matches the final proof. The decoded result matches the USDC transfer of 7,718,043,948 base units.
3. Check the ZAMA transfers in the three request receipts. The same address paid all three fees. The transfer callback also emitted a reverse transfer. The logs establish proof acceptance alone. They cannot establish what the recipient kept.

## Check a plain transfer

Use the first row’s sender, recipient, handle and reconstructed proof. At Ethereum block 26,662,787, simulate `confidentialTransfer(address,bytes32,bytes)` on the [cUSDC wrapper](https://etherscan.io/address/0xe978F22157048E5DB8E5d07971376e86671672B2#code) with `eth_call` from that sender. This tests the payment route without invoking a callback.

The wrapper accepted the proof and returned an encrypted amount handle. In `_update`, a failed balance check selects encrypted zero. Neither a successful call nor a transfer event proves that the recipient received a positive amount.

## Payout from another address

Re-encode the third row’s `finalizeUnwrap` using the original unwrap ID, 7,718,043,948 base units and the reconstructed proof. Call the wrapper from `0x0000000000000000000000000000000000001234` with historical `eth_call`. The call succeeded at Ethereum block 26,662,793. After settlement at 26,662,794 it reverted with `InvalidUnwrapRequest` (`0xd1630f8e`).

The wrapper pays the address recorded for the request. It checks the recipient, original holder and operator against the blocklist again, even though the burn already happened.

## Fund a Gateway request

The Gateway charges ETH for gas and ZAMA for protocol fees. One [payer](https://explorer.mainnet.zama.org/address/0x54a576b2ca6e5796f2e6dabe2d84c5741b607764) received the two assets over separate routes. These transactions establish the funding paths. They do not identify the operator of the account.

### Trace ETH from Arbitrum One

1. Find the Inbox on the [Gateway deployment page](https://hub.conduit.xyz/share/IZ6SRVHPIY8BfKxabWQKP). On Arbitrum One, the payer called [depositEth()](https://arbiscan.io/tx/0x47159197d96ff5ce6e2e0993b713de32374c4bff30b337bea7645c86032bad1e) with 0.005 ETH at block 525,282,468. Read message number `0x14d1` in the Inbox log.
2. On the [Gateway deposit](https://explorer.mainnet.zama.org/tx/0x4b9efa67622991594f8802163fb49a3a52e19d11596ad005272887e87ba16b3f), compare the RPC transaction’s `requestId` with that number. The recipient matches the original sender. Its ETH balance rose by 5 × 10¹⁵ wei between blocks 4,322,033 and 4,322,034.
3. At Arbitrum block 535,036,347 (archive RPC, for example `https://arbitrum-one.public.blastapi.io`) the [Inbox](https://arbiscan.io/address/0x893a8A0d0FC49cEA7d27dac7E5Ab760639A041C7#readProxyContract) returned false for both `allowListEnabled()` and `paused()`. Simulate `depositEth()` with the same value from `0x0000000000000000000000000000000000001234`. Use `eth_call` with only the sender’s ETH balance overridden to 1 ETH. The call returned 5,483. A simulation queues no message.

### Trace ZAMA from Ethereum

1. At Ethereum block 26,670,654 call `peers(30397)` on the [adapter](https://etherscan.io/address/0xa798b04149e7a61cc95b7d114ad420e8969ea268#readContract). It names the [Gateway token](https://explorer.mainnet.zama.org/address/0xcE762c7FDaac795D31a266B9247F8958c159c6d4). At Gateway block 5,047,125 the reverse lookup `peers(30101)` names the adapter.
2. The [Ethereum transaction](https://etherscan.io/tx/0xf7af1e227853e3ed53beac0795df0cff442a4de7f1368bf536c24d1b9434416b#eventlog) moved 110 ZAMA into the adapter. Replay the original sender, target, calldata and ETH value with `eth_call` at block 26,432,942. The first return word matches the `OFTSent` message ID. The same call at block 26,670,654 reverted with `ERC20InsufficientAllowance`.
3. Compare the ID with [OFTReceived](https://explorer.mainnet.zama.org/tx/0x7e25e9f4fcaf2e7e62e70fe4615e42d89295f5aecf904a6751e296a8d8daf661) on the Gateway. Both equal `0x566bdab5cad6e657bed9119f1983ab8c28a76787c3a74f2f53f9f61349463cda`. The payer’s balance rose from 2.4 to 112.4 ZAMA between blocks 4,281,994 and 4,281,995.

### Follow the fees

Check the token transfers in two later Gateway receipts. The same payer spent 0.1 ZAMA on [public decryption](https://explorer.mainnet.zama.org/tx/0x983ef9bdac24783d2626191893376e785e953b15b1343d2368148c465be184ca) and 1 ZAMA on [input verification](https://explorer.mainnet.zama.org/tx/0x25340d8b9ed747b018af6c88556545decd91646277297830f7fdd99ec4b22e17). Both transfers went to `0xd9c00dbe2d5e3f64950a1258dabbc3e75697022a`. The prices matched `getPublicDecryptionPrice()` and `getInputVerificationPrice()` on ProtocolPayment at block 5,047,125. These are separate requests, not two steps of one payment.

## Change the payer locally

Fork the [Gateway](https://explorer.mainnet.zama.org/block/5023100) at block 5,023,100 with Anvil, chain ID 31337 and the Shanghai hardfork. Use a fresh local account with test ETH.

1. Give it 2.1 test [ZAMA](https://explorer.mainnet.zama.org/address/0xcE762c7FDaac795D31a266B9247F8958c159c6d4) on the fork. The balance mapping uses slot 5. Verify the balance with `balanceOf`.
2. Call [verifyProofRequest](https://explorer.mainnet.zama.org/address/0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) with the fields of the first request in [Reconstruct the proofs](#reconstruct-the-proofs), except the generated ID. Without approval it reverts with `ERC20InsufficientAllowance`.
3. Approve [ProtocolPayment](https://explorer.mainnet.zama.org/address/0x7E179E45E5fe0a21015Be25185363B4F2F2F7e89) for exactly 2.1 ZAMA. Submit both input requests, then call [publicDecryptionRequest](https://explorer.mainnet.zama.org/address/0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) with the third request’s handle array and extra data.
4. Compare each emitted request with the original. Only the IDs changed. The fee collector gained 1, 1 and 0.1 ZAMA. The payer’s final balance was zero.

These three calls reused historical inputs. They isolate who can pay. The live receipts above show operator responses and a completed withdrawal. We did not send a funded payment.

## Effect of a forged input

The common reference string proves that an encrypted amount is well formed. Whoever knows its secret could prove a malformed one.

1. Up to 13 operators each added a secret to the string in turn ([ceremony.rs](https://archive.softwareheritage.org/swh:1:cnt:3f74776d514c73796ae85974c3a4f52260456d21;origin=https://github.com/zama-ai/kms;visit=swh:1:snp:f745ba72e3ba5e358d26a68fed462e13610d4553;anchor=swh:1:rev:8a5897f62de21dce7d1c8500892d80efc675dfb2;path=/core/threshold/src/execution/zk/ceremony.rs;lines=863-964)). One who erased theirs makes it safe. We found no public transcript.
2. After the proof, the coprocessors [clean each block of the amount](https://github.com/zama-ai/tfhe-rs/blob/638f4c8bab899659374b98df766ea7eb8acfc55f/tfhe/src/integer/ciphertext/compact_list.rs#L37-L106). This step cannot repair every malformed block.
3. We simulated the wrapper's burn with tfhe-rs 1.5.4 and a malformed input. A balance of 100 accepted a burn of 32,505,856.
4. The [wrapper](https://etherscan.io/address/0xe978F22157048E5DB8E5d07971376e86671672B2#code) pays USDC for each burn it accepts.

We produced no forged proof, which needs the secret. The deployed coprocessor code is private since December 2026.

## Amount of a swap

On 31 December 2026 we opened the swap form of app.zama.org with a wallet without funds and typed an amount. Less than a second later the page asked `app.zama.org/api/execution-quote` for a price. The parameter `amountIn` held the amount in clear text. The page repeated the request every 30 seconds. To check it, open the browser's network tools before you type. Zama's [guide](https://docs.zama.org/protocol/confidential-swap/guides/first-swap.md) says that plaintext values never leave your browser.
