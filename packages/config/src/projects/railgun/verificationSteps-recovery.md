# Recovery without the list service

The [RailOxide 0.3.0-rc.5 planner](https://github.com/triamazikamno/railoxide/blob/9e681516a5e4771fabf0069e7e8d81200373a90f/crates/wallet-ops/src/utxos.rs#L90-L111) excludes notes without a valid Private Proof of Innocence (PPoI) status. The [wallet library](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/core/src/utxo.rs#L110-L116) treats a missing status as ineligible. Changing the gas payer leaves that check in place.

## Withdraw from the command line

On 31 December 2026 we withdrew from the live pool on a local fork of Ethereum at [block 26,752,294](https://etherscan.io/block/26752294). The commands need a terminal on Linux or macOS. On Windows use WSL. The script below uses Railgun's released library [@railgun-community/engine 9.9.1](https://www.npmjs.com/package/@railgun-community/engine/v/9.9.1) and an Ethereum RPC. It needs no screening list, no broadcaster and no indexer such as The Graph.

1. Install [Node.js](https://nodejs.org) 24 and the libraries in an empty folder:
   `npm i --ignore-scripts @railgun-community/engine@9.9.1 snarkjs@0.7.5 leveldown@6.1.1 ethers@6.14.3 brotli@1.3.3`
2. Save the script there as `withdraw.cjs`.
3. Choose an account with ETH for gas that nobody links to your shield. It is public as the sender. Choose a fresh address for the payout.
4. Enter your phrase and the key of the gas account without leaving them in the shell history: `read -rs PHRASE; read -rs GAS_KEY; export PHRASE GAS_KEY`. Nothing shows while you type. Close the terminal when you are done.
5. Run `RPC=http://127.0.0.1:8545 TO=<payout address> node --max-old-space-size=6000 withdraw.cjs` with the address of your own Ethereum node. Without `TO` the script only lists what you hold. Compare the 0zk address with your wallet. With `TO` it then makes the proof and estimates the gas. A wrong proof fails here.
6. Check amount and address. Repeat with `SEND=1` to submit. The second run continues from the folder `db`. Delete that folder at the end, since it shows your amounts and payment partners.

The chain shows amount, recipient and gas account. Withdraw a part with `AMOUNT=0.5`, since the full amount can match your shield. WETH leaves as ETH. For another token add `TOKEN=<token address>`. The script lists NFTs and cannot withdraw them. It takes account zero of the phrase. For another account add `INDEX=<number>`.

To rehearse, fork Ethereum with `anvil --fork-url <RPC with old state> --fork-block-number 26752294`. Give the gas account ETH with `cast rpc anvil_setBalance <address> 0x56BC75E2D63100000`. Shield to your phrase with the second script below: `RPC=http://127.0.0.1:8545 KEY=$GAS_KEY node shield.cjs`.

| Check on the fork | Result |
| --- | --- |
| Shield 1 ETH and 0.5 ETH to a new phrase | 1.49625 WETH credited after the fee |
| Read all pool events since block 14,737,691 and build six trees | about nine minutes with our node, 43 minutes through a public RPC, 5 GB of memory |
| Compare the root of every tree with the contract | equal |
| Withdraw both notes with one proof to a fresh address | 1.492509375 ETH arrives, 560,812 gas |
| Withdraw 249.375 USDC | 248.751563 USDC arrives |
| Run again after the withdrawal | balance zero |
| Hosts the script contacted, all others blocked | the local RPC |

The proving files were in the folder `files` before the run. Without them the script fetches them, as a later run did, from [IPFS](https://gateway.pinata.cloud/ipfs/QmUsmnK4PFc7zDp2cmC4wBZxYLjNyRgWfs5GNcJJ2uLcpU/circuits/01x01/vkey.json). The gateway sees your IP address and how many notes you spend. Set `IPFS` to use another gateway or your own node. On 31 December 2026 five IPFS nodes offered them. [ETHBEAT hosts a copy](https://trusted-setup-hosting.ethbeat.org/privacy/railgun/trusted_setup_railgun.zip) of all proving files (2.2 GB). Copy its folders `trusted-setup/circuits` and `trusted-setup/prover` into `files`.

A public RPC sees that you read the whole pool and which transaction you submit. Many refuse old logs. For one with a limit, set `STEP` to the number of blocks it allows. On 1 January 2027 a second run went through a fork of `https://gateway.tenderly.co/public/mainnet` with `STEP=1500`. PublicNode refused old logs.

The library's own reader fails on the oldest event format, used until November 2022. The script reads these events itself. We did not withdraw a note from that time.

<details>
<summary>withdraw.cjs</summary>

```js
// Lists everything a Railgun phrase holds and unshields one token.
const fs = require('fs')
const { ethers } = require('ethers')
const E = require('@railgun-community/engine')
const DIST = `${__dirname}/node_modules/@railgun-community/engine/dist/contracts/railgun-smart-wallet/`
const legacy = require(DIST + 'V1/legacy-events.js')
// Prints one plain line per error. ethers would print the phrase or key it could not read.
const stop = (text) => { console.error(text); process.exit(1) }

const { RPC = '', PHRASE = '', GAS_KEY = '', TO, AMOUNT, INDEX = '0', STEP = '20000' } = process.env
const SEND = process.env.SEND === '1'
const IPFS = process.env.IPFS || 'https://gateway.pinata.cloud'
const POOL = '0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9'
const RELAY_ADAPT = '0xAc9f360Ae85469B27aEDdEaFC579Ef2d052aD405' // turns WETH into ETH
const WETH = '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2'
const TOKEN = process.env.TOKEN || WETH // WETH notes leave as ETH
const FILES = 'QmUsmnK4PFc7zDp2cmC4wBZxYLjNyRgWfs5GNcJJ2uLcpU' // proving files
const START = 14737691
const V2 = E.TXIDVersion.V2_PoseidonMerkle
const chain = { type: 0, id: 1 }
const hex = (n) => ethers.toQuantity(n)
const phrase = PHRASE.trim().toLowerCase().split(/\s+/).join(' ')
const gasKey = GAS_KEY.trim().replace(/^(0x)?/, '0x')
if (!/^https?:\/\/\S+$/.test(RPC)) stop('Set RPC to the http address of an Ethereum node.')
if (!ethers.Mnemonic.isValidMnemonic(phrase)) stop('PHRASE is not a valid recovery phrase. Check each word and the order.')
if (!ethers.isHexString(gasKey, 32)) stop('GAS_KEY is not a private key. It has 64 characters from 0-9 and a-f.')
if (!/^\d+$/.test(INDEX) || !(Number(STEP) >= 1)) stop('INDEX and STEP are whole numbers.')
if (!ethers.isAddress(TOKEN)) stop('TOKEN is not a valid address. Leave it out for ETH.')
if (TO && (!ethers.isAddress(TO) || [0n, ...[POOL, RELAY_ADAPT, TOKEN, WETH].map(BigInt)].includes(BigInt(TO)))) stop('TO is not an address that can receive this. Copy it again, with its capital letters.')
const provider = new E.PollingJsonRpcProvider(RPC, 1, 60_000, 1)

// Reads all pool events in large steps. The engine's own scan takes 500 blocks per request.
async function readLogs(_version, _chain, from) {
  const out = { commitmentEvents: [], unshieldEvents: [], nullifierEvents: [] }
  const add = (key) => async (_v, items) => void out[key].push(...items)
  const abis = [E.ABIRailgunSmartWallet, E.ABIRailgunLogic_LegacyEvents, E.ABIRailgunSmartWallet_Legacy_PreMar23]
    .map((abi) => new ethers.Interface(abi.filter((x) => x.type === 'event')))
  const old = abis[2].getEvent('Shield').topicHash
  const last = await provider.getBlockNumber()
  const first = await provider.send('eth_getLogs', [{ address: POOL, fromBlock: hex(START), toBlock: hex(START + 99) }]).catch(() => [])
  if (!first.length) stop('The RPC does not serve old logs. Use another one.')
  let step = Number(STEP)
  for (let a = Math.max(from, START); a <= last; ) {
    const b = Math.min(a + step - 1, last)
    let logs
    try {
      logs = await provider.send('eth_getLogs', [{ address: POOL, fromBlock: hex(a), toBlock: hex(b) }])
    } catch (e) {
      if (step < 50) stop(`\nThe RPC refused to search the logs: ${e.error?.message ?? e.shortMessage ?? e.message}`) // it limits the answer, ask for less
      step = Math.floor(step / 2)
      await new Promise((r) => setTimeout(r, 1000))
      continue
    }
    const by = {}
    for (const l of logs) {
      const parsed = abis[0].parseLog(l) ?? abis[1].parseLog(l) ?? abis[2].parseLog(l)
      if (!parsed) continue
      const name = l.topics[0] === old ? 'OldShield' : parsed.name
      let args = parsed.args
      // Engine 9.9.1 reads the note keys of the oldest events as decimals. It expects hex.
      if (name === 'GeneratedCommitmentBatch') {
        const { treeNumber, startPosition, encryptedRandom } = args
        const commitments = args.commitments.map(({ npk, token, value }) => ({ npk: ethers.toBeHex(npk, 32), token, value }))
        args = { treeNumber, startPosition, encryptedRandom, commitments }
      }
      ;(by[name] ??= []).push({ args, data: l.data, transactionHash: l.transactionHash,
        blockNumber: Number(l.blockNumber), index: Number(l.logIndex) })
    }
    const c = add('commitmentEvents'), n = add('nullifierEvents'), V = E.V2Events
    await V.processShieldEvents(V2, c, by.Shield ?? [])
    await V.processShieldEvents_LegacyShield_PreMar23(V2, c, by.OldShield ?? [])
    await V.processTransactEvents(V2, c, by.Transact ?? [])
    await V.processUnshieldEvents(V2, add('unshieldEvents'), by.Unshield ?? [])
    await V.processNullifiedEvents(V2, n, by.Nullified ?? [])
    await legacy.processLegacyGeneratedCommitmentEvents(V2, c, by.GeneratedCommitmentBatch ?? [])
    await legacy.processLegacyCommitmentBatchEvents(V2, c, by.CommitmentBatch ?? [])
    await legacy.processLegacyNullifierEvents(V2, n, by.Nullifiers ?? [])
    process.stderr.write(`\rblock ${b} of ${last}, ${out.commitmentEvents.length} note events `)
    a = b + 1
  }
  process.stderr.write('\n')
  out.commitmentEvents.sort((x, y) => x.treeNumber - y.treeNumber || x.startPosition - y.startPosition)
  return out
}

async function file(path) {
  const local = `${__dirname}/files/${path}`
  const open = (data) => path.endsWith('.br') ? require('brotli/decompress')(data) : JSON.parse(data)
  if (!fs.existsSync(local)) {
    const r = await fetch(`${IPFS}/ipfs/${FILES}/${path}`).catch(() => ({}))
    if (!r.ok) stop(`${IPFS} did not send ${path} (${r.status ?? 'no answer'}). Wait a minute or set IPFS to another gateway.`)
    const data = Buffer.from(await r.arrayBuffer())
    try { open(data) } catch { stop(`${IPFS} sent a damaged ${path}. Set IPFS to another gateway.`) }
    fs.mkdirSync(local.replace(/\/[^/]*$/, ''), { recursive: true })
    fs.writeFileSync(local, data)
  }
  try { return open(fs.readFileSync(local)) } catch { stop(`${local} is damaged. Delete it and run again.`) }
}

const artifacts = {
  assertArtifactExists() {},
  getArtifactsPOI() { throw new Error('no screening') },
  async getArtifacts({ nullifiers, commitmentsOut }) {
    const id = [nullifiers, commitmentsOut].map((x) => String(x.length).padStart(2, '0')).join('x')
    return { zkey: await file(`circuits/${id}/zkey.br`), wasm: await file(`prover/snarkjs/${id}.wasm.br`),
      vkey: await file(`circuits/${id}/vkey.json`), dat: undefined }
  },
}

async function main() {
  const t0 = Date.now()
  const log = (...x) => console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s`, ...x)
  if (BigInt(await provider.send('eth_chainId', [])) !== 1n) stop('RPC is not a node of Ethereum mainnet.')
  // The pool does not ask for a screening proof. Switch the check off in the engine.
  E.POI.init([], { isActive: () => false, isRequired: async () => false })
  const problems = []
  let incomplete = false
  const none = async () => ({ txidIndex: undefined, merkleroot: undefined })
  const engine = await E.RailgunEngine.initForWallet('exit', require('leveldown')(`${__dirname}/db`), artifacts,
    readLogs, async () => [], async () => true, none,
    { log() {}, error: (e) => problems.push(e), verboseScanLogging: false })
  engine.on(E.EngineEvent.UTXOMerkletreeHistoryScanUpdate, (x) => { incomplete ||= x.scanStatus === 'Incomplete' })
  engine.prover.setSnarkJSGroth16(require('snarkjs').groth16)
  await engine.loadNetwork(chain, POOL, RELAY_ADAPT, '', '', '', provider, provider,
    { [V2]: START, [E.TXIDVersion.V3_PoseidonMerkle]: 0 }, undefined, false)
  const key = ethers.hexlify(ethers.randomBytes(32)).slice(2)
  const wallet = await engine.createWalletFromMnemonic(key, phrase, Number(INDEX))
  log('account', INDEX, wallet.getAddress())
  await engine.scanContractHistory(chain, undefined)
  // The engine also reports every group of notes it had to split. Only an incomplete scan is fatal.
  if (incomplete) throw problems.at(-1)
  const pool = new ethers.Contract(POOL, E.ABIRailgunSmartWallet, provider)
  const tree = engine.getUTXOMerkletree(V2, chain)
  const latest = Number(await pool.treeNumber())
  if (await tree.latestTree() !== latest || BigInt(`0x${await tree.getRoot(latest)}`) !== BigInt(await pool.merkleRoot())) stop('The RPC did not return the whole pool. Run again. If that does not help, delete the folder db and use another RPC.')
  log('notes read, every tree root matches the contract')

  // Lists all tokens and NFTs of this account.
  const info = async (address) => {
    const c = new ethers.Contract(address, ['function symbol() view returns (string)', 'function decimals() view returns (uint8)'], provider)
    return { symbol: await c.symbol().catch(() => 'units'), decimals: Number(await c.decimals().catch(() => 0)) }
  }
  const all = Object.values(await wallet.getTokenBalances(V2, chain, false)).filter((t) => t.balance > 0n)
  const same = (a, b) => BigInt(a) === BigInt(b)
  for (const { balance, tokenData: t } of all) {
    const address = ethers.getAddress(ethers.toBeHex(BigInt(t.tokenAddress), 20))
    const { symbol, decimals } = t.tokenType === 0 ? await info(address) : { symbol: `NFT ${BigInt(t.tokenSubID)}`, decimals: 0 }
    console.log('  holds', ethers.formatUnits(balance, decimals), symbol, address, same(address, WETH) ? '(leaves as ETH)' : '')
  }
  if (!all.length) stop('This account holds nothing. Compare its address above with the one in your wallet. Another account of the phrase needs INDEX=1 or higher.')
  const token = E.getTokenDataERC20(TOKEN)
  const mine = all.find((t) => t.tokenData.tokenType === 0 && same(t.tokenData.tokenAddress, TOKEN))
  if (!mine) stop('Nothing sent. Set TOKEN to the address of one of these tokens. The script cannot withdraw NFTs.')
  if (!TO) stop('Nothing sent. Set TO to withdraw.')
  const { symbol, decimals } = await info(TOKEN)
  if (AMOUNT && !new RegExp(`^\\d+(\\.\\d{1,${decimals || 1}})?$`).test(AMOUNT)) stop(`AMOUNT is not a number such as 0.1 with at most ${decimals} decimals.`)
  const value = AMOUNT ? ethers.parseUnits(AMOUNT, decimals) : mine.balance
  if (value <= 0n || value > mine.balance) stop(`AMOUNT can be at most ${ethers.formatUnits(mine.balance, decimals)}.`)

  const asEth = same(TOKEN, WETH)
  const adapt = E.RailgunVersionedSmartContracts.getRelayAdaptContract(V2, chain)
  const random = ethers.hexlify(ethers.randomBytes(31)).slice(2)
  const batch = new E.TransactionBatch(chain)
  batch.addUnshieldData({ toAddress: asEth ? RELAY_ADAPT : TO, value, tokenData: token })
  if (asEth) {
    const dummy = await batch.generateDummyTransactions(engine.prover, wallet, V2, key)
    batch.setAdaptID({ contract: RELAY_ADAPT,
      parameters: await adapt.getRelayAdaptParamsUnshieldBaseToken(dummy, TO, random, true) })
  }
  const { provedTransactions } = await batch.generateTransactions(engine.prover, wallet, V2, key, () => {}, false)
  log('proofs made:', provedTransactions.length)
  const { to, data } = asEth
    ? await adapt.populateUnshieldBaseToken(provedTransactions, TO, random, false, true)
    : await E.RailgunVersionedSmartContracts.generateTransact(V2, chain, provedTransactions)
  // The gas estimate runs the whole call, so a wrong proof fails here.
  const payer = new ethers.Wallet(gasKey, provider)
  const gasLimit = (await payer.estimateGas({ to, data })) * 12n / 10n
  const { maxFeePerGas } = await provider.getFeeData()
  const fee = (value * (await pool.unshieldFee())) / 10000n
  log('withdraw', ethers.formatUnits(value, decimals), symbol, 'to', ethers.getAddress(TO))
  log('arrives', ethers.formatUnits(value - fee, decimals), asEth ? 'ETH' : symbol, 'after the fee of the pool')
  if (await provider.getCode(TO) !== '0x') log('NOTE: this address is a contract. Make sure that it can send this token on.')
  log('gas account', payer.address, 'needs up to', ethers.formatEther(gasLimit * maxFeePerGas), 'ETH')
  if (await provider.getBalance(payer.address) < gasLimit * maxFeePerGas) stop('Nothing sent. The gas account has too little ETH.')
  if (!SEND) stop('Nothing sent. Check the amount and the address, then repeat with SEND=1.')
  const sent = await payer.sendTransaction({ to, data, gasLimit })
  log('sent', sent.hash)
  await sent.wait()
  log('done')
  await engine.unload()
}
main().then(() => process.exit(0), (e) => stop(`Stopped: ${e?.cause?.shortMessage ?? e?.shortMessage ?? e?.message}`))
```

</details>

<details>
<summary>shield.cjs</summary>

```js
// Shields 1 ETH and 0.5 ETH to a phrase, for a rehearsal on a fork. Also 250 USDC if the account holds some.
const { ethers } = require('ethers'); const E = require('@railgun-community/engine')
const { RPC = '', PHRASE = '', KEY = '' } = process.env
const stop = (text) => { console.error(text); process.exit(1) }
if (!/^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(RPC)) stop('This script is for a rehearsal. Set RPC to your local fork.')
if (!ethers.Mnemonic.isValidMnemonic(PHRASE)) stop('PHRASE is not a valid recovery phrase.')
const key = KEY.trim().replace(/^(0x)?/, '0x')
if (!ethers.isHexString(key, 32)) stop('KEY is not a private key. It has 64 characters from 0-9 and a-f.')
const POOL='0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9', WETH='0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2', USDC='0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'
;(async()=>{
 const engine = await E.RailgunEngine.initForWallet('shield', require('leveldown')(__dirname+'/db-shield'), {}, async()=>({}), async()=>[], async()=>true, async()=>({}), undefined)
 const w = await engine.createWalletFromMnemonic(ethers.hexlify(ethers.randomBytes(32)).slice(2), PHRASE, 0)
 console.log('address', w.getAddress())
 const p = new ethers.JsonRpcProvider(RPC), s = new ethers.NonceManager(new ethers.Wallet(key, p))
 const pool = new ethers.Contract(POOL, E.ABIRailgunSmartWallet, s)
 const erc = (a)=>new ethers.Contract(a, ['function approve(address,uint256) returns (bool)','function deposit() payable','function balanceOf(address) view returns (uint256)'], s)
 const shield = async (t, v) => {
  await (await erc(t).approve(POOL, v)).wait()
  const note = new E.ShieldNoteERC20(w.masterPublicKey, ethers.hexlify(ethers.randomBytes(16)).slice(2), v, t)
  const req = await note.serialize(ethers.randomBytes(32), w.getViewingKeyPair().pubkey)
  const r = await (await pool.shield([req])).wait(); console.log('shield', t, v, 'status', r.status, 'block', r.blockNumber)
 }
 await (await erc(WETH).deposit({ value: ethers.parseEther('1.5') })).wait()
 await shield(WETH, ethers.parseEther('1')); await shield(WETH, ethers.parseEther('0.5'))
 if (await erc(USDC).balanceOf(s.signer.address)) await shield(USDC, 250000000n)
 process.exit(0)
})().catch(e=>stop(`Stopped: ${e.shortMessage ?? e.message}`))
```

</details>

## Pay privately without the list

This earlier replay covers a private payment and the withdrawal by its recipient. It uses a separate implementation of the wallet's note format and needs code of your own. On 1 January 2027 a second run with @railgun-community/engine 9.9.1 gave the same result.

### Pin the inputs

Read Ethereum at [block 26,659,359](https://etherscan.io/block/26659359) on 18 December 2026. Use only synthetic deposits and disposable keys in the following local replay.

1. Read the [proxy](https://etherscan.io/address/0xFA7093CDD9EE6932B4eb2c9e1cde7CE00B1FA4b9#readProxyContract) implementation slot, fees and `getVerificationKey(1,1)`. Check that the slot points to [RailgunSmartWallet](https://etherscan.io/address/0xD662C4B1F22AcEb0BEaCdf3A493De6f478686A0C#code).
2. Copy the implementation’s runtime code to the proxy address on an empty Anvil chain, ID 31337. Copy [WETH](https://etherscan.io/address/0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2#code) and the linked [two-input](https://etherscan.io/address/0xF5fE83643dd42d408c19B938866fA441C6c52563#code) and [three-input](https://etherscan.io/address/0xafd3fC0396f793B35e433BBE0E1160329BF0ABD3#code) hash libraries to their Ethereum addresses.
3. Call `initializeRailgunLogic(treasury, 25, 25, 0, owner)` on the local contract with two test accounts. The fees are the 25 basis points observed above. Then call `setVerificationKey(1, 1, key)` as owner with the key read above.
4. Fetch the [01x01 proving files](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/resources/metadata/artifact-cids.json). After Brotli decompression, compare each SHA-256 digest with the [wallet’s hashes](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/resources/metadata/artifact-v2-hashes.json).

### Recover and spend each note

Use only the local node once the inputs are in place. Keep separate phrases for the sender and recipient. Use a fresh gas payer for each spend. The code for keys and hashes is in [shared_key.rs](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/core/src/crypto/shared_key.rs), [railgun.rs](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/core/src/crypto/railgun.rs) and [notes.rs](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/core/src/notes.rs).

1. Derive [account zero](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/keys.rs#L125-L151) for each phrase. Wrap 1 test ETH, approve the pool and call `shield` with the sender’s encrypted note randomness.
2. Start from the sender’s phrase and the [Shield log](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/scan.rs#L717-L750). Decrypt the randomness, recompute the commitment and check the credited value of 0.9975 WETH.
3. Rebuild the depth-16 tree in event order. Start empty branches at the contract’s `ZERO_VALUE` and hash pairs with Poseidon. Compare the resulting root with `merkleRoot()` before each spend.
4. Spend the full note into one [encrypted recipient note](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/notes.rs#L40-L123). Use tree zero, the local chain ID, no adapter and `unshield = NONE`. Sign the [public inputs](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/tx/types.rs#L378-L393). Prove the [transaction witness](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/prover.rs#L94-L173) with snarkjs and submit via `transact`.
5. Start from the recipient’s phrase and the public logs. [Decrypt the Transact output](https://github.com/triamazikamno/railgun-rust/blob/567b148795ae95d5ca4adf9fce755a17bf1eb816/crates/railgun-wallet/src/scan.rs#L470-L492) and check its commitment. Repeat the spend with `unshield = NORMAL`, the payout address as the output note public key and no encrypted outputs.

### Expected results

Both spends succeeded without a PPoI request, list snapshot or broadcaster. The destination received 0.99500625 WETH after both fees. The pool ended empty. Changing the bound adapter parameters invalidated each proof. Replaying either spend failed with `Note already spent`. A different phrase could not open the payment.

The replay used fresh contract storage. The gas payers were prefunded locally. Their real funding history and the size of the anonymity set require separate checks.
