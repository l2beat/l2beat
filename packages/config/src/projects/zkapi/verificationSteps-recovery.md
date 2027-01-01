# Withdrawal without Open Anonymity

On 31 December 2026 we withdrew zkAPI deposits on local forks of Ethereum from blocks 26,751,900 and 26,752,313. [OA Chat](https://github.com/OpenAnonymity/oa-chat/tree/d2aefeee1d2a8d89f085c9cde3b4073b82804489) build Z5HBXFZC made one of the deposits on the fork. We then cut the browser off from every server. The withdrawals used the browser data, an Ethereum RPC and the [SDK](https://github.com/ethereum/zkapi/tree/3342c95871e8422bb878ad40072687c241a68a5b/sdk) that OA Chat bundles.

## Read the browser data

The deposit stays in the browser profile under the name `chat.openanonymity.ai`. While OA Chat's page loads, go straight to step 3. Steps 1 and 2 replace the page if that server is gone.

1. Close the browser and copy its user data folder. That is the parent of the "Profile Path" shown at `chrome://version`. Serve a blank page over HTTPS on port 8443 of your computer: `openssl req -x509 -newkey rsa:2048 -nodes -keyout k.pem -out c.pem -days 1 -subj /CN=localhost`, then `openssl s_server -accept 8443 -key k.pem -cert c.pem -www`.
2. Start Chromium with `--user-data-dir=<copy> --host-resolver-rules="MAP chat.openanonymity.ai 127.0.0.1:8443" --ignore-certificate-errors`. If the profile path does not end in `Default`, add `--profile-directory=` with its last part. Open `https://chat.openanonymity.ai`.
3. Open the console of the developer tools and run the lines below. Save the line from `{` to `}` as `state.json`. It holds deposit number, deposit secret, balance and the last signature. Keep it private, since the secret spends the deposit.

```js
indexedDB.open('zkapi-browser-wallet-fresh-20260930-mainnet-v1').onsuccess = (open) => {
  const names = ['runtime', 'withdrawals', 'archives']
  const stores = open.target.result.transaction(names)
  for (const name of names) stores.objectStore(name).getAll().onsuccess = (read) => read.target.result.forEach((entry) => {
    if (entry.state) console.log(`deposit ${entry.state.note_id}` + (entry.journal ? ', a chat is still unbilled' : '') + '\n' + JSON.stringify(entry.state))
    if (entry.pendingDeposit) console.log('deposit not confirmed yet\n' + JSON.stringify(entry.pendingDeposit))
  })
}
```

The state changes with every request. Use the newest one. The script cannot use a deposit that OA Chat has not confirmed yet.

The address you funded matters only for ETH left on it. Its key lies encrypted in the IndexedDB `oa-zkapi-address-funding-v1`. The page can decrypt it by AES-GCM with the `browserKey` and the `iv` of the [same record](https://github.com/OpenAnonymity/oa-chat/blob/d2aefeee1d2a8d89f085c9cde3b4073b82804489/chat/zkapi/services/addressFundingProvider.mjs#L83-L88). The additional data is the JSON list `[format, version, scope, address, backedUp, pendingHash, custody, keyId]`.

### Deposits made at openzk.app

On 29 December 2026 the configuration of openzk.app named the same vault. It uses the same SDK. It did not load on 31 December 2026 and 1 January 2027. Its deposits lie under the name `https://openzk.app`.

1. Open `https://openzk.app` in the browser you deposited with. The console of the developer tools also works on Cloudflare's error page.
2. Run `await indexedDB.databases()`. The SDK's default name is `zkapi-browser-wallet-v1`.
3. Put that name into the lines of step 3 above and run them.

We ran the console on the error page, but had no deposit made there.

## Withdraw with the script

The script proves your balance and starts the withdrawal. It contacts only the RPC you name. That RPC sees your IP address, the deposit number and the destination. The commands need a terminal on Linux or macOS. On Windows use WSL.

1. Install [Node.js](https://nodejs.org) 24. In an empty folder run `npm i --ignore-scripts ethers@6.17.0`.
2. Run `git clone https://github.com/ethereum/zkapi && git -C zkapi checkout 3342c95871e8422bb878ad40072687c241a68a5b`.
3. Save the script as `escape.mjs` next to `state.json`.
4. Enter the private key of any account with ETH for gas: `read -rs GAS_KEY; export GAS_KEY`. Nothing shows while you type. The account is public next to the payout.
5. Run `RPC=<your Ethereum node> TO=<your address> node escape.mjs`. The script rebuilds the tree of deposits, makes the proof and shows what the gas costs. A wrong proof fails here. `https://ethereum-rpc.publicnode.com` worked as RPC in our test.
6. Check the address. Repeat with `SEND=1` to start the withdrawal. The address cannot change after that.
7. After 24 hours run the same command again. It sends the payout. Keep `state.json` until the ETH has arrived.

The start uses about 7.15 million gas. For a small deposit that can cost more than you get back, and the script then says so. To rehearse with your real deposit, start `anvil --fork-url <RPC>` and use `RPC=http://127.0.0.1:8545`. Skip the 24 hours with `cast rpc evm_increaseTime 86401` and `cast rpc evm_mine`.

<details>
<summary>escape.mjs</summary>

```js
// Withdraws a zkAPI deposit with the state saved from the browser. Talks only to your RPC.
import { readFileSync } from 'node:fs'
import { ethers } from 'ethers'
import { browser_prepare_withdrawal, browser_tree_path, initSync } from './zkapi/sdk/wasm/zkapi_browser.js'
import { encodeFinalizeEscape, encodeWithdrawal } from './zkapi/sdk/wallet.js'

const { RPC, GAS_KEY, TO, SEND } = process.env
const VAULT = '0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe'
const POSEIDON = '0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f'
const stop = (text) => { console.log(text); process.exit(1) }
const hex = (n) => '0x' + n.toString(16)
const eth = (gwei) => ethers.formatUnits(gwei, 'gwei') + ' ETH'
const date = (seconds) => new Date(Number(seconds) * 1000).toISOString().slice(0, 16).replace('T', ' ') + ' UTC'

// Says in plain words why the vault refuses a call.
const REASONS = {
  'StaleRoot()': 'Another deposit or withdrawal came in between. Nothing is lost. Run the script again.',
  'ReplayedNullifier()': 'This state.json was used before and Open Anonymity disputed it. Only a newer state from the browser can withdraw.',
  'Paused()': 'The owner has paused new withdrawals. Try again before the deposit expires.',
  'NativeTransferFailed()': 'The destination does not accept ETH.',
}
process.on('uncaughtException', (error) => {
  const known = Object.keys(REASONS).find((name) => ethers.id(name).slice(0, 10) === error?.data)
  stop(REASONS[known] ?? `Stopped: ${error?.shortMessage ?? error?.message ?? error}`)
})

if (!RPC || !GAS_KEY || !TO) stop('Set RPC, GAS_KEY and TO.')
const gasKey = GAS_KEY.trim().replace(/^(0x)?/, '0x')
if (!ethers.isHexString(gasKey, 32)) stop('GAS_KEY is not a private key. It has 64 characters from 0-9 and a-f.')
if (!ethers.isAddress(TO) || BigInt(TO) === 0n) stop('TO is not a valid address. Copy it again from your wallet.')
let state
try { state = JSON.parse(readFileSync('state.json', 'utf8').match(/\{.*\}/s)[0]) } catch {}
if (!state?.secret_s) stop('state.json is missing or damaged. Save it again, from the first { to the last }.')
if (ethers.getAddress(state.contract_address) !== VAULT) stop('This deposit is in another contract.')
const rpc = new ethers.JsonRpcProvider(RPC, 1, { staticNetwork: true, batchMaxCount: 20 })
const payer = new ethers.Wallet(gasKey, rpc)
const vault = new ethers.Contract(VAULT, [
  'function currentRoot() view returns (uint256)',
  'function nextNoteId() view returns (uint32)',
  'function notes(uint32) view returns (bytes32 commitment, uint128 amount, uint64 expiry, uint8 status)',
  'function pendingWithdrawals(uint32) view returns (bool exists, uint256 root, uint256 nullifier, uint128 balance, address destination, uint64 deadline)',
  'function requestChargeCap() view returns (uint128)',
  ...['stateSigningKeyX', 'stateSigningKeyY', 'clearanceSigningKeyX', 'clearanceSigningKeyY'].map((name) => `function ${name}() view returns (uint256)`),
], rpc)
const poseidon = new ethers.Contract(POSEIDON, ['function hash5(uint256, uint256, uint256, uint256, uint256) view returns (uint256)'], rpc)

// The gas estimate runs the whole call, so a wrong proof fails here.
async function submit(name, data, payout) {
  const call = { to: VAULT, data }
  const gas = await rpc.estimateGas({ ...call, from: payer.address })
  const { maxFeePerGas, maxPriorityFeePerGas } = await rpc.getFeeData()
  const cost = gas * maxFeePerGas
  console.log(name, 'needs', gas, 'gas, at most', ethers.formatEther(cost), 'ETH')
  if (cost > BigInt(payout) * 10n ** 9n) console.log('The gas can cost more than you get back.')
  if (await rpc.getBalance(payer.address) < cost) stop(`Too little ETH for gas on ${payer.address}.`)
  if (SEND !== '1') return console.log('Nothing sent. Repeat with SEND=1.')
  const sent = await payer.sendTransaction({ ...call, maxFeePerGas, maxPriorityFeePerGas })
  console.log('sent', sent.hash)
  const receipt = await sent.wait().catch(() => null)
  console.log(name, receipt?.status === 1 ? 'done' : 'failed. Run the script again.')
}

const blockTag = await rpc.getBlockNumber()
const now = BigInt((await rpc.getBlock(blockTag)).timestamp)
const id = state.note_id
const mine = await vault.notes(id, { blockTag })
if (mine.status === 0n) stop(`The vault has no deposit ${id}. Check RPC and state.json.`)
if (mine.status === 3n) stop('This deposit is closed. It was paid out, or sent to the treasury after its expiry.')
if (mine.status === 2n) {
  const { balance, destination, deadline } = await vault.pendingWithdrawals(id, { blockTag })
  console.log('withdrawal of', eth(balance), 'to', destination, 'is open to finish from', date(deadline))
  if (now >= deadline) await submit('finish', encodeFinalizeEscape(id), balance)
  else console.log('Run the same command again after that time. Keep state.json until the ETH has arrived.')
  process.exit(0)
}
console.log('deposit', id, 'balance', eth(state.current_balance), 'expires', date(mine.expiry))
if (now >= mine.expiry) console.log('It has expired. Anyone can send it to the treasury until you start the withdrawal.')

// A destination that refuses ETH would lock the deposit for good.
const destination = ethers.getAddress(TO).toLowerCase()
await rpc.call({ from: VAULT, to: destination, value: BigInt(state.current_balance) * 10n ** 9n })
  .catch((error) => { throw error.code === 'CALL_EXCEPTION' ? 'TO does not accept ETH. Use another address.' : error })
if (await rpc.getCode(destination) !== '0x') console.log('TO is a contract. Make sure that you can move ETH out of it.')

// Rebuilds the tree of open deposits and proves that yours is in it.
const count = Number(await vault.nextNoteId({ blockTag }))
const leaves = []
for (let from = 0; from < count; from += 20) {
  const ids = Array.from({ length: Math.min(20, count - from) }, (_, i) => from + i)
  leaves.push(...await Promise.all(ids.map(async (i) => {
    const note = await vault.notes(i, { blockTag })
    return note.status === 1n ? hex(await poseidon.hash5('0x7a6b6170692e76322e6c656166', i, note.commitment, note.amount, note.expiry)) : '0x0'
  })))
}
initSync({ module: readFileSync('zkapi/sdk/wasm/zkapi_browser_bg.wasm') })
const root = hex(await vault.currentRoot({ blockTag }))
const path = JSON.parse(browser_tree_path(JSON.stringify({ root, next_note_id: count, leaves }), id, true))
const cap = Number(await vault.requestChargeCap())
const config = {
  protocol_version: 2, chain_id: 1, contract_address: VAULT, request_charge_cap: cap, policy_charge_cap: cap, policy_enabled: false,
  state_signing_key: { x: hex(await vault.stateSigningKeyX()), y: hex(await vault.stateSigningKeyY()) },
  clearance_signing_key: { x: hex(await vault.clearanceSigningKeyX()), y: hex(await vault.clearanceSigningKeyY()) },
}
const request = { mode: 'escape', destination, active_root: path.active_root, merkle_siblings: path.siblings, clearance: null }
const key = readFileSync('zkapi/sdk/assets/proofs/withdrawal.pk')
console.log('proving, about half a minute')
const plan = JSON.parse(browser_prepare_withdrawal(JSON.stringify(config), JSON.stringify(state), JSON.stringify(request), key))
await submit(`withdrawal to ${TO}`, encodeWithdrawal(plan, 'escape', destination, VAULT), state.current_balance)
process.exit(0)
```

</details>

## How the script works

1. Clone the SDK at commit `3342c95`. The SHA-256 of `sdk/assets/proofs/withdrawal.pk` starts with `8e413980`, as in `sdk/assets/manifest.json`.
2. Read `currentRoot()`, `nextNoteId()` and `notes(id)` for every id from the [vault](https://etherscan.io/address/0x4386FDbdA35D995beB3BF8625118Ec5982ec81fe#readContract) at one block. The leaf of a note with status 1 is `hash5(0x7a6b6170692e76322e6c656166, id, commitment, depositAmount, expiryTs)` of the [Poseidon library](https://etherscan.io/address/0xc6B55e86668d8c446B3D81273AAb9CBb20F28c7f#code). Every other leaf is zero.
3. Pass `{root, next_note_id, leaves}`, your deposit number and `true` to `browser_tree_path` in `sdk/wasm`. It fails if the leaves do not give the root.
4. Call `browser_prepare_withdrawal` with mode `escape`, your `state`, the path, a destination and no clearance. The config takes the charge cap and both signing keys from the vault. The `mainnet.json` of the SDK names an older vault.
5. Encode the result with `encodeWithdrawal` in `sdk/wallet.js`. Send it to the vault from any address. If the vault answers `StaleRoot()`, start again at step 2.
6. After 24 hours call `finalizeEscapeWithdrawal(id)` from any address.

## Results

| Case | Result |
| --- | --- |
| Deposit made in OA Chat, read from the browser data | The destination receives all 0.003166762 ETH |
| Test deposit, withdrawn with the script above on 1 January 2027 (fork from block 26,755,760) | The destination receives the full 0.005 ETH |
| Request open, no bill received | The destination receives the full 0.005 ETH |
| Escape one second after the expiry | It starts and pays out |
| Stranger calls `claimExpired` during an escape | The call fails |
| Stranger calls `claimExpired` after the expiry | The treasury receives the deposit. The escape fails |
| Owner pauses before the escape starts | The escape fails |
| Owner pauses after the escape starts | The escape pays out |

With an open request the escape claims the balance from before that request. Open Anonymity can dispute it for 24 hours while its challenger runs. After a dispute the deposit is active again, but this state no longer works. Without a newer state anyone can send it to the treasury after its expiry. The withdrawal also ties the unbilled chat to your deposit.

We did not test a balance that Open Anonymity signed after a chat. A fork cannot produce its signature.

Ten expired deposits were still in the vault at block 26,752,313. The oldest had expired on 7 December.
