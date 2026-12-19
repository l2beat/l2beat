# Checking the cUSDC relay’s role

A caller can pay for a Gateway request and reconstruct the proof Ethereum accepts from public logs. Two checks separate the caller’s role from the operators’ responses.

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

## Change the payer locally

Fork the [Gateway](https://explorer.mainnet.zama.org/block/5023100) at block 5,023,100 with Anvil, chain ID 31337 and the Shanghai hardfork. Use a fresh local account with test ETH.

1. Give it 2.1 test [ZAMA](https://explorer.mainnet.zama.org/address/0xcE762c7FDaac795D31a266B9247F8958c159c6d4) on the fork. The balance mapping uses slot 5. Verify the balance with `balanceOf`.
2. Call [verifyProofRequest](https://explorer.mainnet.zama.org/address/0xcB1bB072f38bdAF0F328CdEf1Fc6eDa1DF029287) with the first request’s fields except the generated ID. Without approval it reverts with `ERC20InsufficientAllowance`.
3. Approve [ProtocolPayment](https://explorer.mainnet.zama.org/address/0x7E179E45E5fe0a21015Be25185363B4F2F2F7e89) for exactly 2.1 ZAMA. Submit both input requests, then call [publicDecryptionRequest](https://explorer.mainnet.zama.org/address/0x0f6024a97684f7d90ddb0fAAD79cB15F2C888D24) with the third request’s handle array and extra data.
4. Compare each emitted request with the original. Only the IDs changed. The fee collector gained 1, 1 and 0.1 ZAMA. The payer’s final balance was zero.

The fork reused public inputs and existing ciphertext commitments. It received no new operator signatures. A full recovery test needs independent access to the encryption parameters, Gateway funding and fresh responses through a recipient’s Ethereum payout.
