# Withdrawal without Sunnyside Labs

On 31 December 2026 we withdrew WETH from the pool with the account's keys, the login wallet, an RPC and one saved file. We used a local fork of Base from block 77,770,000 and fresh keys. No server of Sunnyside Labs took part in the withdrawal.

## File to save

The proof needs the proving key `f13.pk`. Sunnyside Labs serves it inside [prod-20260923-keys.tar.gz](https://file.ceremony.privacyboost.io/prod-20260923-keys.tar.gz) (430 MB). Save it while that server runs.

| File | Size | SHA-256 |
| --- | ---: | --- |
| `f13.pk` | 22.2 MB | `28cefa9f6f6fd40c0845100787d5c140bd973e326637e5c6c13ef590eab6dd7e` |
| `f13.vk` | 2.0 KB | `bd0d8f2b46e7ed9fe698002a23272af7d7d4c06039898d64151e789907a6e538` |

The key contains a secret of the [trusted setup](./verificationSteps-round3-23.09.2026.md). The circuit alone cannot replace it. The files that rebuild it are on the same server. We found no second copy in Sunnyside Labs' GitHub releases, in SDK 1.3.8 and 2.0.0-rc.2, on the Wayback Machine or on IPFS.

## Keys

The withdrawal needs the account's viewing key, nullifying key and salt. We created the account for this test and held all three. We do not describe how to get them out of the wallet.

The wallet's default backup of the recovery phrase lies on Sunnyside Labs' server. Write the phrase down yourself.

## Withdraw

1. Read all events of the [pool](https://basescan.org/address/0x71a0fd3c76e3e937d8275a3cb6a467b70123bd40#code) since block 50,794,242. Fetch the transaction of each epoch and take the note commitments from its input in order. The first output of a withdrawal is a public marker and stays out of the tree.
2. Build the tree of depth 24 with [Poseidon2](https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/prover/hash/poseidon2t4.go#L353-L355). Its root equals `treeRoot(0)`.
3. [Decrypt](https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/docs/specs/privacy-boost-protocol/10-encryption-message-formats.md) the notes with the viewing key.
4. Compute the [digest](https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/contracts/src/lib/LibDigest.sol) `PB:FORCED_WITHDRAW:v3` with authorization mode 1. The specification still describes an older version.
5. Call `approveSpend` on the [AuthRegistry](https://basescan.org/address/0x4daC7dA2c8cA097B3e0FF42aBFCebd2833196eB3#code) from the login wallet. It takes a commitment to the digest and an expiry of at most 30 days.
6. Prove with the [circuit](https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/frontend/forced_withdraw_circuit.go), gnark v0.16.3 and `f13.pk`. The shape is 13 inputs, depth 24 and 16 roots.
7. Call `requestForcedWithdrawal` from any address. Wait 3,024,000 blocks and call `executeForcedWithdrawal` with the same nullifiers and commitments.

## Result

The tree held 51,202 notes from 31,287 epochs and matched the pool. The proof took three seconds. The recipient got 0.0996 of 0.1 WETH, since the withdrawal fee still applies. The pool rejected the execution two blocks before the delay ended.

The login wallet paid 1.2 million gas for the approval. The other two calls took 0.9 and 0.14 million gas. `ForcedWithdrawalRequested` publishes the account, recipient, token, amount and notes.

Only the relay can add a deposit to the tree. For this one step we called `submitDepositEpoch` from its address on the fork, with a proof from the public [deposit circuit](./verificationSteps-deposit-09.09.2026.md). It stands for a deposit made while Sunnyside Labs still worked.

We withdrew one direct deposit. From private payments we only opened the five [published test notes](https://github.com/sunnyside-io/privacy-boost-protocol/blob/5792c139b9529ed80643262d75b5489055be11b0/testdata/crypto_vectors.json). We did not test gifts and portal deposits.

## Deposit that no epoch includes

The pool holds a deposit until the relay adds it to the tree. No one else can add it: `submitDepositEpoch` rejected our call with `NotAllowedRelay`.

1. Take the request ID from the `DepositRequested` event of your deposit.
2. Wait 108,000 blocks, which is 6 hours.
3. Call `cancelDeposit` with the request ID from the address that deposited.

On the fork the call returned the full 0.1 WETH. An earlier call failed with `CancelTooEarly`. This needs no proof and no saved file.
