# Withdrawal without Hinkal

On 31 December 2026 we withdrew ETH from the pool with a recovery phrase, an RPC and two files saved from Hinkal's server. We used a local fork of Ethereum from block 26,752,283 and fresh keys. The script could reach only the fork.

## Files to save

Every proof needs a proving key and a witness program. Hinkal serves both at `https://wallet-prodv12.hinkal.io/verifiers-v4/`. The pair `1x2x1` proves a withdrawal of one token from up to two notes. The pair `1x2x2` proves a private payment, with one note for the payee and one for your change. Both together have 82 MB. More than two notes take several withdrawals or the pair `1x6x1`.

| File | Size | SHA-256 |
| --- | ---: | --- |
| `mainEVMCircuit1x2x1_final-4.zkey` | 36.1 MB | `5550d8acd38164bbd58471d0347b1c94c9c763bfc598475e4e041ec91ec002e5` |
| `mainEVMCircuit1x2x1-4.wasm` | 4.7 MB | `a117a4ffc44802f18e492bfa843908414dcbcdf0f42c506e869c246e92aba4a8` |
| `mainEVMCircuit1x2x2_final-4.zkey` | 36.6 MB | `932a2891f099fd0123a1b03516fa1fab33ca7f8add5a5bcaf5da870f43f6b8a7` |
| `mainEVMCircuit1x2x2-4.wasm` | 4.7 MB | `dc9af07b1b3744b98a0d3e025b9e04a85926e4713fb3f9e4c18abea8d351db26` |
| `mainEVMCircuit1x6x1_final-4.zkey` | 80.7 MB | `83a06c1af8c6ea96773f8bcd3afeee4b210242f4254a23f05c4c8c6dab41c219` |
| `mainEVMCircuit1x6x1-4.wasm` | 5.0 MB | `70e40d949fd9056ff5b7c244ca94b3b27a887ddc6910a4bf08ea4680752148be` |

The witness programs can be rebuilt from the [circuits](https://github.com/Hinkal-Protocol/Hinkal-Contracts-Circuits/tree/61b6839aa80fc0c33bfdcde0323753c83cb2ce67/circuits). The proving keys cannot, because they contain a secret of the [trusted setup](https://github.com/l2beat/l2beat/blob/main/packages/config/src/common/trustedSetups/Hinkal.md).

We found no second copy of the proving keys:

- **npm**: We checked 27 packages that a search for Hinkal lists. No version since the upload of the keys on 21 August 2026 is large enough to hold one.
- **GitHub**: Hinkal's repositories hold only the names and [hashes](https://github.com/Hinkal-Protocol/Hinkal-API-Enclave/blob/8f558ddb4664a49019afeb429132f3190f190426/production/circuits.json) of the files.
- **IPFS**: No node announces them under the three common ways to compute their address.
- **Your device**: The extension keeps no copy. With Remote Proving on, the default, it never downloads them.

## Withdraw

We used the functions of [@hinkal/common 0.4.2](https://www.npmjs.com/package/@hinkal/common/v/0.4.2) and snarkjs 0.7.6.

1. Hash the recovery phrase [as the wallet does](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/functions/utils/mnemonics.mjs). Derive the [nullifying and the spending key](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/crypto-keys/keys.mjs) from the result.
2. Read all `NewCommitment` and `Nullified` events of the [pool](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) since block 25,543,753. Insert the commitments into the [tree](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/merkle-tree/MerkleTree.mjs). Its root equals `getRootHash()`.
3. [Decrypt](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/crypto-keys/encryptDecryptUtxo.mjs) each event with the nullifying key. Keep the notes whose commitment matches and whose nullifier is unused.
4. Build the inputs as [constructZkProof](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/functions/snarkjs/constructGeneralZkProof.mjs) does. Set `relay` to zero, all fees to zero and `originalSender` to the address that sends the transaction. Prove with snarkjs.
5. Call `transact` from that address. It needs ETH for gas and is public next to the recipient.

## Result

The tree held 2,848 commitments and matched the pool. We deposited 1 ETH and kept only the phrase. Two withdrawals of 0.4 and 0.6 ETH reached fresh addresses in full. Each proof took about six seconds. The pool rejected a second use of each proof and the same call from another address.

The published SDK does not get this far. With Hinkal's hosts blocked it stops while it starts, at `wallet-prodv12.hinkal.io`.

We did not test other tokens or notes from deposit addresses.
