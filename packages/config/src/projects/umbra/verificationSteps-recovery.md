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

ScopeLift's endpoint at the RPC provider Alchemy receives your registered address and the address you withdraw to. It also looks up each payer's ENS name.

The app reports errors to ScopeLift until you turn that off in the footer. The [privacy policy](https://app.umbra.cash/privacy) allows server logs with IP addresses for up to 90 days, for registered users up to 5 years.

## Withdraw with only an RPC

Every payment stands as an `Announcement` event of the [Umbra contract](https://etherscan.io/address/0xFb2dc580Eed955B528407b4d36FfaFe3da685401) on Ethereum. The script below reads these events from an RPC and derives the keys of your payments. The commands need a terminal on Linux or macOS. On Windows use WSL.

1. Install [Node.js](https://nodejs.org) 24 and [Foundry](https://getfoundry.sh). Save the script as `scan.mjs` in an empty folder. Install its two libraries there.

```sh
npm init -y
npm install viem@2.45.1 @noble/curves@1.9.1
```

2. Sign Umbra's [fixed message](https://github.com/ScopeLift/umbra-protocol/blob/8def54a0df702f9b45ca7c33b4a38cef934ed95e/umbra-js/src/classes/Umbra.ts#L725-L767) with your registered wallet. The command asks for its private key. For a hardware wallet replace `--interactive` with `--ledger` or `--trezor`. Show the signature to nobody, since it opens all your payments.

```sh
export SIG=$(cast wallet sign --interactive $'Sign this message to access your Umbra account.\n\nOnly sign this message for a trusted client!')
```

Someone can also have paid to your wallet's public key, which the app offers in advanced mode. To find such payments, run `read -rs KEY; export KEY` and enter the wallet's private key. This covers only Ethereum, since other chains use another message.

3. Scan all payments since the contract was deployed. The script prints the address, ETH balance and private key of each payment to you. It also names tokens that still wait in the Umbra contract.

```sh
node scan.mjs https://public-eth.nownodes.io
```

4. Send the ETH to a fresh address. Enter the payment's key when asked. Leave a little ETH for gas. `cast` sends at once and does not check capital letters, so compare the whole address first. The chain links the two addresses. Use one address per payment, and close the terminal at the end, since it shows the keys.

```sh
cast send <fresh address> --value 0.399ether --interactive --rpc-url https://public-eth.nownodes.io
```

5. Tokens wait in the Umbra contract. Send a little ETH for gas to the payment's address from an account with no link to you. Then withdraw with the payment's key.

```sh
cast send 0xFb2dc580Eed955B528407b4d36FfaFe3da685401 'withdrawToken(address,address)' <fresh address> <token> --interactive --rpc-url https://public-eth.nownodes.io
```

This is `scan.mjs`:

```js
// Lists the Umbra payments to one wallet on Ethereum, with its signature and an RPC.
import { secp256k1 } from '@noble/curves/secp256k1'
import { createPublicClient, formatEther, http, numberToHex, parseAbiItem, sha256, slice } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'

// Prints one plain line per error and never a secret.
const stop = (text) => { console.error(text); process.exit(1) }
process.on('uncaughtException', (error) => stop(`Stopped: ${error.details || error.shortMessage || error.message}`))
const [rpc = '', firstBlock = '12343914', range = '800000'] = process.argv.slice(2)
const signature = (process.env.SIG ?? '').trim()
const own = (process.env.KEY ?? '').trim().replace(/^(0x)?/, '0x')
if (!/^0x[0-9a-f]{130}$/i.test(signature)) stop('SIG is not a signature. Repeat step 2.')
if (own !== '0x' && !/^0x[0-9a-f]{64}$/i.test(own)) stop('KEY is not a private key. It has 64 characters from 0-9 and a-f.')
if (!/^https?:\/\//.test(rpc)) stop('Name an Ethereum RPC after scan.mjs.')
const client = createPublicClient({ transport: http(rpc, { retryCount: 2, retryDelay: 1000, timeout: 60000 }) })
if (await client.getChainId() !== 1) stop('The RPC is not a node of Ethereum mainnet.')
// Pairs of spending and viewing key. Some senders use the public key of the wallet itself.
const keys = [[sha256(slice(signature, 0, 32)), sha256(slice(signature, 32, 64))]]
if (own !== '0x') keys.push([own, own])
const umbra = '0xFb2dc580Eed955B528407b4d36FfaFe3da685401'
const event = parseAbiItem('event Announcement(address indexed receiver, uint256 amount, address indexed token, bytes32 pkx, bytes32 ciphertext)')

const end = await client.getBlockNumber()
let tested = 0
let found = 0
let step = BigInt(range)
for (let from = BigInt(firstBlock); from <= end; ) {
  const last = from + step - 1n < end ? from + step - 1n : end
  let logs
  try {
    logs = await client.getLogs({ address: umbra, event, fromBlock: from, toBlock: last })
  } catch (error) {
    if (step < 1000n) stop(`The RPC refused to search ${step} blocks: ${error.details || error.shortMessage}`)
    step /= 2n // ask for less
    continue
  }
  process.stderr.write(`\rblock ${last} of ${end} ${last === end ? '\n' : ''}`)
  from = last + 1n
  tested += logs.length
  for (const { args } of logs) for (const [spending, viewing] of keys) {
    let key
    try {
      const shared = secp256k1.getSharedSecret(viewing.slice(2), '02' + args.pkx.slice(2)).slice(1)
      const random = BigInt(args.ciphertext) ^ BigInt(sha256(shared))
      key = numberToHex((BigInt(spending) * random) % secp256k1.CURVE.n, { size: 32 })
      if (privateKeyToAccount(key).address !== args.receiver) continue
    } catch { continue } // not a valid point or key, so not yours
    found++
    const balance = await client.getBalance({ address: args.receiver })
    console.log(args.receiver, formatEther(balance), 'ETH', key)
    if (/^0xe{40}$/i.test(args.token)) continue // a payment in ETH
    const units = await client.readContract({ address: umbra, abi: [parseAbiItem('function tokenPayments(address, address) view returns (uint256)')], functionName: 'tokenPayments', args: [args.receiver, args.token] })
    console.log('  waiting in the Umbra contract:', units, 'units of token', args.token)
  }
  await new Promise((r) => setTimeout(r, 500)) // free endpoints limit the rate
}
console.log(tested, 'payments tested up to block', end, 'and', found, 'found')
if (firstBlock === '12343914' && tested < 25784) stop('The RPC left out payments. Use another one.')
if (!found) console.log('None belongs to this signature. Check that you signed with the registered wallet.')
```

The first 32 bytes of the signature give the spending key, the next 32 the viewing key. The viewing key decrypts the random number in each event. Spending key times random number is the payment's key if its address equals `receiver`.

### Result

On 31 December 2026 we registered a new wallet on a local fork from block 26,752,296. ScopeLift's released library [umbra-js 0.2.2](https://www.npmjs.com/package/@umbracash/umbra-js/v/0.2.2) created two payments, one of them to a stranger. The script found our 0.4 ETH and rejected the other. The payment's address sent 0.399 ETH to a fresh address and paid its own gas. On 1 January 2027 we repeated all steps on a new fork. A payment of 200 USDC arrived in full at a fresh address with step 5.

On 24 December 2026 the same calculation found three payments made in the hosted app. For one of them it gave the same address as the key shown in advanced mode.

### Endpoints for the scan

The scan of Ethereum took 3.5 minutes at `public-eth.nownodes.io` without an account on 31 December and five on 1 January 2027. It tested all 25,784 payments. When the endpoint refuses a range, the script asks for half of it. After many requests it refuses for a while. Most of the other free endpoints we tried refuse old blocks or long ranges. `rpc.mevblocker.io` accepts 10,000 blocks per request. Add `12343914 10000` to the scan command to use it. A full scan there takes about 1,450 requests, which we did not run.

The endpoint sees your IP address and the payments whose balance the script reads. Use an [IP-hiding route](https://ethbeat.org/publications/privacy-methodology#routes).

## Swap the keys

1. Put a proxy between the payer's wallet and its RPC. Let it answer `stealthKeys` of the [StealthKeyRegistry](https://etherscan.io/address/0x31fe56609C65Cd0C510E7125f051D440424D38f3) with an attacker's public spending and viewing keys.
2. Enter the recipient's registered address and send 0.2 ETH in the hosted app.

The app paid an address that only the attacker's key controls. It showed no warning.

## Build the app yourself

You can also build the reviewed source with your own RPC endpoints, a WalletConnect project ID and L2 subgraph URLs. Leave the indexer URL empty. Stop walletconnect.org and web3modal.org with a content blocker and use an [IP-hiding route](https://ethbeat.org/publications/privacy-methodology#routes).
