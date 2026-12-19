# Checking the cUSDC relay’s role

A replacement relay needs the encryption files, a way to pay the Gateway and fresh responses from the operators. We tested a fresh input on a local fork and checked historical payouts separately.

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

## Request a fresh input proof locally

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

1. For each input, concatenate the handle count and signature count (one byte each), handles, signatures and request extra data. Preserve event order. Both proofs match the wrapper’s calldata byte for byte.
2. Match the handle in the public decryption request to the unwrap ID. Concatenate the one-byte signature count, signatures and response extra data. The result matches the final proof. The decoded result matches the USDC transfer of 7,718,043,948 base units.
3. Check the ZAMA transfers in the three request receipts. The same address paid all three fees. The transfer callback also emitted a reverse transfer. The logs establish proof acceptance alone. They cannot establish what the recipient kept.

## Check a plain transfer

Use the first row’s sender, recipient, handle and reconstructed proof. At Ethereum block 26,662,787, simulate `confidentialTransfer(address,bytes32,bytes)` on the [cUSDC wrapper](https://etherscan.io/address/0xe978F22157048E5DB8E5d07971376e86671672B2#code) with `eth_call` from that sender. This tests the payment route without invoking a callback.

The wrapper accepted the proof and returned an encrypted amount handle. In `_update`, a failed balance check selects encrypted zero. Neither a successful call nor a transfer event proves that the recipient received a positive amount.

## Finish the payout from another address

Re-encode the third row’s `finalizeUnwrap` using the original unwrap ID, 7,718,043,948 base units and the reconstructed proof. Call the wrapper from `0x0000000000000000000000000000000000001234` with historical `eth_call`. The call succeeded at Ethereum block 26,662,793. After settlement at 26,662,794 it reverted with `InvalidUnwrapRequest` (`0xd1630f8e`).

The wrapper pays the address recorded for the request. It checks the recipient, original holder and operator against the blocklist again, even though the burn already happened.

## Change the payer locally

Fork the [Gateway](https://explorer.mainnet.zama.org/block/5023100) at block 5,023,100 with Anvil, chain ID 31337 and the Shanghai hardfork. Use a fresh local account with test ETH.

1. Give it 2.1 test [ZAMA](https://explorer.mainnet.zama.org/address/0xcE762c7FDaac795D31a266B9247F8958c159c6d4) on the fork. The balance mapping uses slot 5. Verify the balance with `balanceOf`.
2. Call [verifyProofRequest](https://explorer.mainnet.zama.org/address/0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) with the first request’s fields except the generated ID. Without approval it reverts with `ERC20InsufficientAllowance`.
3. Approve [ProtocolPayment](https://explorer.mainnet.zama.org/address/0x7E179E45E5fe0a21015Be25185363B4F2F2F7e89) for exactly 2.1 ZAMA. Submit both input requests, then call [publicDecryptionRequest](https://explorer.mainnet.zama.org/address/0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) with the third request’s handle array and extra data.
4. Compare each emitted request with the original. Only the IDs changed. The fee collector gained 1, 1 and 0.1 ZAMA. The payer’s final balance was zero.

These three calls reused historical inputs. A full test still needs independent Gateway funding, fresh operator signatures, confirmation of the recipient’s balance and a USDC payout on Ethereum.
