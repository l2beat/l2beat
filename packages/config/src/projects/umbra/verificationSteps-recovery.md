# Withdrawal without ScopeLift

On 24 December 2026 we paid and withdrew ETH in the [hosted app](https://app.umbra.cash) at commit [8def54a](https://github.com/ScopeLift/umbra-protocol/tree/8def54a0df702f9b45ca7c33b4a38cef934ed95e). The wallets were disposable. Their RPC was a local fork of Ethereum from block 26,702,777.

## Withdraw in the app

The app's indexer does not know payments on a fork. Block `app.umbra.cash/api/ponder` first. The app then reads the payments from your wallet's RPC.

The stealth address signed a plain ETH transfer. The wallet's RPC broadcast it. The gas came out of the payment. The rest arrived at the destination. No relayer took part.

We then made requests fail inside the page:

| Failing service | Result |
| --- | --- |
| Indexer at `app.umbra.cash/api/ponder` | The app reads the logs from the wallet's RPC and finds the payment |
| API at `mainnet.api.umbra.cash`, with the indexer | The withdrawal succeeds |
| Broadcast at the wallet's RPC | The app retries through ScopeLift's Alchemy endpoint, which then learns the stealth address. On a fork the retry fails, since that endpoint sees the real chain |
| ScopeLift's Alchemy endpoint | A wallet cannot connect. An open session refuses to withdraw |

The app checks your wallet and the destination against a [sanctions list](https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/umbra-js/src/utils/utils.ts#L1183-L1188) through that endpoint. A failed check stops both steps.

## Withdraw with only an RPC

1. Sign Umbra's [fixed message](https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/umbra-js/src/classes/Umbra.ts#L725-L767) with the registered wallet. The SHA-256 of the first 32 bytes of the signature is the spending key. The SHA-256 of the next 32 bytes is the viewing key.
2. Read the `Announcement` events of [Umbra](https://etherscan.io/address/0xFb2dc580Eed955B528407b4d36FfaFe3da685401) since your registration from any RPC.
3. For each event multiply the point with x-coordinate `pkx` by the viewing key. XOR the SHA-256 of the resulting x-coordinate with `ciphertext`. The result is the random number of the payment.
4. Multiply the spending key by that number modulo the curve order. This is the payment's key if its address equals `receiver`.
5. Send the balance minus gas with that key.

The script found all three payments to our wallet and rejected a fourth. It withdrew 0.4 ETH that the app had never listed. For another payment it gave the same address as the key shown in advanced mode.

## Swap the keys

1. Put a proxy between the payer's wallet and its RPC. Let it answer `stealthKeys` of the [StealthKeyRegistry](https://etherscan.io/address/0x31fe56609C65Cd0C510E7125f051D440424D38f3) with an attacker's public spending and viewing keys.
2. Enter the recipient's registered address and send 0.2 ETH in the hosted app.

The app paid an address that only the attacker's key controls. It showed no warning.
