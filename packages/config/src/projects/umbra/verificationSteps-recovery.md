# Withdrawal without ScopeLift

On 24 December 2026 we paid and withdrew ETH in the [hosted app](https://app.umbra.cash) at commit [8def54a](https://github.com/ScopeLift/umbra-protocol/tree/8def54a0df702f9b45ca7c33b4a38cef934ed95e). The wallets were disposable. Their RPC was a local fork of Ethereum from block 26,702,777. Such a fork needs an RPC that serves old state and long log ranges.

## Withdraw in the app

The app's indexer does not know payments on a fork. Block `app.umbra.cash/api/ponder` in the browser's developer tools first. The app then reads the payments from your wallet's RPC.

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

Every payment stands as an `Announcement` event of the [Umbra contract](https://etherscan.io/address/0xFb2dc580Eed955B528407b4d36FfaFe3da685401) on Ethereum. The script below reads these events from an RPC and derives the keys of your payments.

1. Install [Node.js](https://nodejs.org) 24 and [Foundry](https://getfoundry.sh). Save the script as `scan.mjs` in an empty folder. Install its two libraries there.

```sh
npm init -y
npm install viem@2.45.1 @noble/curves@1.9.1
```

2. Sign Umbra's [fixed message](https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/umbra-js/src/classes/Umbra.ts#L725-L767) with your registered wallet. The command asks for its private key. For a hardware wallet replace `--interactive` with `--ledger` or `--trezor`. Show the signature to nobody, since it opens all your payments.

```sh
SIG=$(cast wallet sign --interactive $'Sign this message to access your Umbra account.\n\nOnly sign this message for a trusted client!')
```

3. Scan all payments since the contract was deployed. The script prints the address, ETH balance and private key of each payment to you. It also names tokens that still wait in the Umbra contract.

```sh
node scan.mjs $SIG https://public-eth.nownodes.io
```

4. Send the ETH to a fresh address. Enter the payment's key when asked. Leave a little ETH for gas.

```sh
cast send <fresh address> --value 0.399ether --interactive --rpc-url https://public-eth.nownodes.io
```

5. Tokens wait in the Umbra contract. Send a little ETH for gas to the payment's address from an account with no link to you. Then withdraw with the payment's key.

```sh
cast send 0xFb2dc580Eed955B528407b4d36FfaFe3da685401 'withdrawToken(address,address)' <fresh address> <token> --interactive --rpc-url https://public-eth.nownodes.io
```

This is `scan.mjs`:

```js
import { secp256k1 } from '@noble/curves/secp256k1'
import { createPublicClient, formatEther, http, numberToHex, parseAbiItem, sha256, slice } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

const [signature, rpc, firstBlock = '12343914', range = '800000'] = process.argv.slice(2)
const client = createPublicClient({ transport: http(rpc, { retryCount: 8, retryDelay: 1000, timeout: 60000 }) })
const spendingKey = BigInt(sha256(slice(signature, 0, 32)))
const viewingKey = sha256(slice(signature, 32, 64)).slice(2)
const event = parseAbiItem('event Announcement(address indexed receiver, uint256 amount, address indexed token, bytes32 pkx, bytes32 ciphertext)')

const end = await client.getBlockNumber()
let tested = 0
for (let from = BigInt(firstBlock); from <= end; from += BigInt(range)) {
  const last = from + BigInt(range) - 1n
  const logs = await client.getLogs({ address: '0xFb2dc580Eed955B528407b4d36FfaFe3da685401', event, fromBlock: from, toBlock: last < end ? last : end })
  for (const { args } of logs) {
    tested++
    let key
    try {
      const shared = secp256k1.getSharedSecret(viewingKey, '02' + args.pkx.slice(2)).slice(1)
      const random = BigInt(args.ciphertext) ^ BigInt(sha256(shared))
      key = numberToHex((spendingKey * random) % secp256k1.CURVE.n, { size: 32 })
      if (privateKeyToAccount(key).address !== args.receiver) continue
    } catch { continue } // not a valid point or key, so not yours
    const balance = await client.getBalance({ address: args.receiver })
    console.log(args.receiver, formatEther(balance), 'ETH', key)
    if (/^0xe{40}$/i.test(args.token)) continue // a payment in ETH
    const units = await client.readContract({ address: '0xFb2dc580Eed955B528407b4d36FfaFe3da685401', abi: [parseAbiItem('function tokenPayments(address, address) view returns (uint256)')], functionName: 'tokenPayments', args: [args.receiver, args.token] })
    console.log('  waiting in the Umbra contract:', units, 'units of token', args.token)
  }
  await new Promise((r) => setTimeout(r, 500)) // free endpoints limit the rate
}
console.log(tested, 'payments tested up to block', end)
```

The first 32 bytes of the signature give the spending key, the next 32 the viewing key. The viewing key decrypts the random number in each event. Spending key times random number is the payment's key if its address equals `receiver`.

### Result

On 31 December 2026 we registered a new wallet on a local fork from block 26,752,296. ScopeLift's released library [umbra-js 0.2.2](https://www.npmjs.com/package/@umbracash/umbra-js/v/0.2.2) created two payments, one of them to a stranger. The script found our 0.4 ETH and rejected the other. The payment's address sent 0.399 ETH to a fresh address and paid its own gas. On 1 January 2027 we repeated all steps on a new fork. A payment of 200 USDC arrived in full at a fresh address with step 5.

On 24 December 2026 the same calculation found three payments made in the hosted app. For one of them it gave the same address as the key shown in advanced mode.

### Endpoints for the scan

The scan of Ethereum took 3.5 minutes at `public-eth.nownodes.io` without an account. It tested all 25,784 payments with 19 requests for events. Most of the other free endpoints we tried refuse old blocks or long ranges. `rpc.mevblocker.io` accepts 10,000 blocks per request. Add `12343914 10000` to the scan command to use it. A full scan there takes about 1,450 requests, which we did not run.

The endpoint sees your IP address and the payments whose balance the script reads. Use an [IP-hiding route](https://ethbeat.org/publications/privacy-methodology#routes).

## Swap the keys

1. Put a proxy between the payer's wallet and its RPC. Let it answer `stealthKeys` of the [StealthKeyRegistry](https://etherscan.io/address/0x31fe56609C65Cd0C510E7125f051D440424D38f3) with an attacker's public spending and viewing keys.
2. Enter the recipient's registered address and send 0.2 ETH in the hosted app.

The app paid an address that only the attacker's key controls. It showed no warning.
