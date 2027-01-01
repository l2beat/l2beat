# Recovery without a relayer

## Withdraw with your phrase

The script below takes ETH out of the ETH pool on Ethereum. It needs your recovery phrase and an Ethereum node. The approved list comes from an IPFS gateway, and the script checks it against Ethereum. It opens deposits made in Ambire and on the website, before and after the site's new keys of 19 March 2026. Other tokens and chains are not covered.

Your node sees your IP address, the amount and the receiving account, already in the dry run. The script reads the whole pool, which keeps your deposit from your node. An amount that only one deposit fits still gives it away. The gateway sees your IP address. The commands need a terminal on Linux or macOS. On Windows use WSL.

1. Have your recovery phrase ready. If you used a wallet or a passkey on the website, download the phrase from its menu while the page is online. Without the phrase this guide cannot help. The phrase of an Ambire account opens the whole wallet.
2. Install [Node.js](https://nodejs.org) 24 or 26. In an empty folder run
   `npm i --prefix . --before=2026-12-31 --ignore-scripts @fatsolutions/privacy-pools-core-circuits@1.0.5 snarkjs@0.7.5 ethers@6.14.3 poseidon-lite@0.3.0 @zk-kit/lean-imt@2.2.4`.
   Leave the versions as they are, also if npm suggests `npm audit fix`.
3. Save the script from the end of this section there as `exit.mjs`. In a terminal, run `cat > exit.mjs`, paste it, press Enter and then Ctrl+D.
4. Run `read -rs PHRASE; export PHRASE` and press Enter. Then type or paste only the line with the 12 or 24 words and press Enter again. Nothing shows.
5. Run `RPC=https://public-eth.nownodes.io STEP=200000 node exit.mjs`. After about three minutes it lists your deposits. The counter can stand still for a while. This free endpoint refuses after many requests. `RPC=https://mainnet.gateway.tenderly.co STEP=1000` then took seven minutes in our test. Your own node works too if it keeps old logs.
6. Make a new account: `node -e "const w=require('ethers').Wallet.createRandom();console.log(w.address,w.privateKey)"` prints its address and private key. Save both, since the withdrawal goes there. Send it 0.002 ETH for gas, and not from the wallet that made the deposit, since everyone sees who paid. Run `read -rs GAS_KEY; export GAS_KEY` and enter the private key.
7. Repeat step 5 with `AMOUNT=0.1` in front. The script makes the proof and shows the gas cost. It also counts how many earlier withdrawals had exactly this amount. Take one that many others took. Up to 1 January 2027 that was 0.1 ETH (1,377 times), 0.01 (536), 1 (386), 0.2 (216), 0.05 (208), 0.5 (172) and 2 (119).
8. Check the amount, and that the address is your new account. Repeat with `SEND=1` in front as well. Once it prints "status 1", the ETH is there. To see what is left, run step 5 with `GAS_KEY=` in front, which leaves the key out. With the key, your node sees the whole rest and your new account.

Use a new account for each withdrawal and leave days between them. Two withdrawals that add up to your deposit point to it. Without `AMOUNT` the script takes all that is left of one deposit, an amount that few others have.

- **Several deposits**: `DEPOSIT=<number>` picks one from the list.
- **SHARES ITS KEY**: Two deposits have the same key. Only one of them can leave, and the other is then lost. Pick the most valuable with `DEPOSIT`.
- **Not approved**: `DEPOSIT=<number> RAGEQUIT=1` with the private key of the depositing address as `GAS_KEY` takes that deposit back in public. Everyone sees which deposit it was.
- **No list**: Try another gateway with `GATEWAY=https://<host>/ipfs/`, with the slash at the end. `LIST=<file>` reads the list from a file. Only the latest one works.

To rehearse with your real deposits, install [Foundry](https://getfoundry.sh) and run `anvil --fork-url <your node>`. Give the new account ETH with `cast rpc anvil_setBalance <address> 0x56BC75E2D63100000` and use `RPC=http://127.0.0.1:8545`. `SEND=1` then stays on your computer. Check `RPC` before each run.

<details>
<summary>exit.mjs</summary>

```js
// Takes ETH out of Privacy Pools v1 with the recovery phrase, an Ethereum RPC and the public list of approved deposits.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { LeanIMT } from '@zk-kit/lean-imt'
import { ethers, formatEther as eth } from 'ethers'
import { poseidon1, poseidon2, poseidon3 } from 'poseidon-lite'
import * as snarkjs from 'snarkjs'

const { PHRASE, RPC, GAS_KEY, AMOUNT, DEPOSIT, RAGEQUIT, SEND, LIST, STEP = '10000', GATEWAY = 'https://ipfs.filebase.io/ipfs/ https://gateway.pinata.cloud/ipfs/ https://ipfs.orbitor.dev/ipfs/' } = process.env
const [POOL, START] = ['0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB', 22153707] // the ETH pool on Ethereum and its first block
const ENTRYPOINT = '0x6818809EefCe719E480a7526D76bD3e561526b46'
const SCOPE = 4916574638117198869413701114161172350986437430914933850166949084132905299523n // the pool's identifier
const FIELD = 21888242871839275222246405745257275088548364400416034343698204186575808495617n
const FILES = new URL('./node_modules/@fatsolutions/privacy-pools-core-circuits/artifacts/', import.meta.url)
const SHA256 = { // as in 0xbow's SDK 1.5.0
  'withdraw.wasm': '36cda22791def3d520a55c0fc808369cd5849532a75fab65686e666ed3d55c10', 'withdraw.zkey': '2a893b42174c813566e5c40c715a8b90cd49fc4ecf384e3a6024158c3d6de677',
  'commitment.wasm': '254d2130607182fd6fd1aee67971526b13cfe178c88e360da96dce92663828d8', 'commitment.zkey': '494ae92d64098fda2a5649690ddc5821fcd7449ca5fe8ef99ee7447544d7e1f3',
}
const stop = (why) => { console.log(why); process.exit(1) }
process.on('uncaughtException', (error) => stop(`Stopped: ${error.shortMessage ?? error.message}. ${error.error?.message ?? ''}`)) // no keys in error messages
const phrase = (PHRASE ?? '').replace(/[,\s]+/g, ' ').trim()
if (!RPC || !ethers.Mnemonic.isValidMnemonic(phrase)) stop('Set RPC and PHRASE. If both are set, a word of the phrase is wrong, missing or in the wrong place.')
const wanted = AMOUNT ? ethers.parseEther(Number(AMOUNT) > 0 ? AMOUNT : stop('AMOUNT must be a number above zero, like 0.1.')) : 0n
const rpc = new ethers.JsonRpcProvider(RPC, 1, { staticNetwork: true })
const payer = GAS_KEY && (/^(0x)?[0-9a-f]{64}$/i.test(GAS_KEY.trim()) ? new ethers.Wallet(GAS_KEY.trim(), rpc) : stop('GAS_KEY is not a private key.'))
const entrypoint = new ethers.Contract(ENTRYPOINT, ['function latestRoot() view returns (uint256)'], rpc)
const pool = new ethers.Contract(POOL, [
  'event Deposited(address indexed depositor, uint256 commitment, uint256 label, uint256 value, uint256 precommitment)',
  'event Withdrawn(address indexed processooor, uint256 value, uint256 spentNullifier, uint256 newCommitment)',
  'event Ragequit(address indexed ragequitter, uint256 commitment, uint256 label, uint256 value)',
  'event LeafInserted(uint256 index, uint256 leaf, uint256 root)',
  'event RootUpdated(uint256 root, string cid, uint256 timestamp)', // the Entrypoint emits this one
  'function currentRoot() view returns (uint256)',
  'function withdraw(tuple(address processooor, bytes data) withdrawal, tuple(uint256[2] pA, uint256[2][2] pB, uint256[2] pC, uint256[8] pubSignals) proof)',
  'function ragequit(tuple(uint256[2] pA, uint256[2][2] pB, uint256[2] pC, uint256[4] pubSignals) proof)',
], payer || rpc)
// Reads the whole history of the pool, so the RPC does not learn which deposit is yours.
const last = await rpc.getBlockNumber()
const events = { Deposited: [], Withdrawn: [], Ragequit: [], LeafInserted: [], RootUpdated: [] }
const read = (range, tries = 5) => rpc.getLogs(range).catch((error) => (tries ? sleep(3000).then(() => read(range, tries - 1)) : stop(`\nThe RPC refuses: ${error.error?.message ?? error.shortMessage}. Try a smaller STEP or another RPC.`)))
for (let fromBlock = START; fromBlock <= last; fromBlock += Number(STEP)) {
  const toBlock = Math.min(fromBlock + Number(STEP) - 1, last)
  process.stderr.write(`\rReading the history of the pool: ${Math.round(((toBlock - START) / (last - START)) * 100)} %${toBlock === last ? '\n' : ''}`)
  for (const log of await read({ address: [POOL, ENTRYPOINT], topics: [Object.keys(events).map((name) => pool.interface.getEvent(name).topicHash)], fromBlock, toBlock })) {
    const { name, args } = pool.interface.parseLog(log)
    events[name].push({ ...args.toObject(), block: log.blockNumber })
  }
}
const newTree = (leaves) => new LeanIMT((a, b) => poseidon2([a, b]), leaves)
const state = newTree(events.LeafInserted.map(({ leaf }) => leaf))
if (state.root !== (await pool.currentRoot({ blockTag: last }))) stop('The events do not match the pool. Run again, or use another RPC.')

// Ethereum holds the root and the IPFS identifier of the approved list. The list itself comes from a file or a gateway.
let approved
const { cid } = events.RootUpdated.at(-1)
for (const source of LIST ? [LIST] : GATEWAY.split(' ').map((gateway) => gateway + cid)) {
  try {
    const text = LIST ? readFileSync(LIST, 'utf8') : await (await fetch(source, { signal: AbortSignal.timeout(60_000) })).text()
    const tree = newTree(JSON.parse(text)[0].map(BigInt))
    if (tree.root !== (await entrypoint.latestRoot())) throw new Error('not the latest list')
    approved = tree
    break
  } catch (error) { console.log(`No approved list from ${source}: ${error.message.slice(0, 60)}`) }
}
if (!approved) console.log('A private exit needs the list. Try later, another GATEWAY or a LIST file.')

// Each kind of account turns the phrase into a nullifier and a secret per note.
// Part 0 is the deposit, part 1 is what its first withdrawal left in the pool, and so on.
const wallet = (path) => ethers.HDNodeWallet.fromPhrase(phrase, '', path)
const keys = [0, 1].map((account) => BigInt(wallet(`m/44'/60'/${account}'/0/0`).privateKey))
const website = (masters) => (number, part, label) => masters.map((key) => poseidon3(part ? [key, label, part - 1] : [key, SCOPE, number]))
const recent = website(keys.map((key) => poseidon1([key])))
const old = website(keys.map((key) => poseidon1([BigInt(Number(key))]))) // keys of the website until 19 March 2026
const signer = wallet("m/28784'/1'/0'").signingKey
const domain = { name: 'PrivacyPools Keychain', version: '1', chainId: 1, verifyingContract: ENTRYPOINT, salt: ethers.id('privacypools') }
const types = { PrivacyPoolNote: [{ name: 'depositIndex', type: 'uint64' }, { name: 'secretIndex', type: 'uint64' }] }
const ambire = (depositIndex, secretIndex) => {
  const { r, s } = signer.sign(ethers.TypedDataEncoder.hash(domain, types, { depositIndex, secretIndex }))
  return ['nullifier', 'salt'].map((tag) => BigInt(ethers.dataSlice(ethers.keccak256(ethers.concat([ethers.toUtf8Bytes(tag), r, s])), 0, 31)))
}

// Finds the deposits of the phrase and follows each through its withdrawals.
const spent = new Map(events.Withdrawn.map((withdrawal) => [withdrawal.spentNullifier, withdrawal]))
const exited = new Set(events.Ragequit.map(({ label }) => label))
const mine = []
for (const [name, kind] of Object.entries({ 'website since 19 March 2026': recent, 'website before 19 March 2026': old, Ambire: ambire })) {
  for (let number = 0, missed = 0; missed < 50; number++, missed++) {
    const precommitment = poseidon2(kind(number, 0))
    const twins = events.Deposited.filter((other) => other.precommitment === precommitment) // They share one key, so only one can leave.
    for (const deposit of twins) {
      missed = -1
      const secretsOf = (note) => note.kind(number, note.part, deposit.label)
      let [note, left, parts] = [{ kind, part: 0 }, deposit.value, 0]
      for (let used; note && (used = spent.get(poseidon1([secretsOf(note)[0]]))); ) {
        left -= used.value
        parts++
        // A withdrawal can move a deposit to another kind, so each kind is tried.
        const options = [recent, old, ambire].flatMap((kind) => Array.from({ length: parts }, (_, i) => ({ kind, part: i + 1 })))
        note = options.find((option) => poseidon3([left, deposit.label, poseidon2(secretsOf(option))]) === used.newCommitment)
      }
      if (exited.has(deposit.label) || (twins.length > 1 && (!note || (!parts && twins.some(({ label }) => exited.has(label)))))) left = 0n
      const twin = twins.length > 1 && !parts && left > 0n
      // The rest of a withdrawal gets the next secrets. An old deposit moves to the recent kind, as on the website.
      const next = note && secretsOf(note.kind === old ? { kind: recent, part: 1 } : { ...note, part: note.part + 1 })
      const status = left === 0n ? 'empty' : !note ? 'spent with other keys' : !approved ? 'approval unknown' : approved.has(deposit.label) ? 'approved' : 'NOT approved'
      mine.push({ ...deposit, left, parts, status, twin, secrets: note && secretsOf(note), next })
      console.log(`${mine.length}. ${eth(deposit.value)} ETH from ${deposit.depositor} in block ${deposit.block} (${name}): ${eth(left)} ETH left, ${status}${twin ? ', SHARES ITS KEY' : ''}`)
    }
  }
}
if (!DEPOSIT && mine.some(({ twin }) => twin)) stop('Of the deposits that share a key only one can leave. The first you touch makes the others worthless. Choose the most valuable with DEPOSIT.')
if (!mine.length || !payer) stop(mine.length ? 'Add GAS_KEY to withdraw.' : 'This phrase has no deposit in the ETH pool.')
const usable = mine.filter((note, i) => note.left > 0n && note.secrets && (!DEPOSIT || i + 1 === Number(DEPOSIT)))
async function prove(circuit, input) {
  const [wasm, zkey] = [`${circuit}.wasm`, `${circuit}.zkey`].map((file) => {
    const bytes = readFileSync(new URL(file, FILES))
    return createHash('sha256').update(bytes).digest('hex') === SHA256[file] ? bytes : stop(`${file} is not the file of Privacy Pools.`)
  })
  const { proof, publicSignals } = await snarkjs.groth16.fullProve(input, wasm, zkey)
  return JSON.parse(`[${await snarkjs.groth16.exportSolidityCallData(proof, publicSignals)}]`)
}
async function submit(method, ...args) {
  const gasLimit = ((await pool[method].estimateGas(...args)) * 3n) / 2n // Runs the whole call, so a wrong proof fails here. Half more, as others can add to the tree first.
  const [{ maxFeePerGas }, balance] = await Promise.all([rpc.getFeeData(), rpc.getBalance(payer.address)])
  const cost = gasLimit * maxFeePerGas
  console.log(`${method} passes. Gas costs at most ${eth(cost)} ETH, ${payer.address} holds ${eth(balance)} ETH.`)
  if (SEND !== '1' || balance < cost) stop(`Nothing sent. ${balance < cost ? 'This account needs more ETH for gas.' : 'Repeat with SEND=1.'}`)
  const sent = await pool[method](...args, { gasLimit })
  console.log(`sent ${sent.hash}. Look it up before you repeat this command, which would take out more.`)
  console.log(`status ${(await sent.wait()).status}. The ETH is now at ${payer.address}.`)
}
if (RAGEQUIT === '1') {
  console.log('Public exit. Only the depositing address can send it, and everyone sees which deposit the money came from.')
  const own = usable.filter(({ depositor }) => depositor === payer.address)
  if (own.length > 1) stop('This address made several deposits. Choose one with DEPOSIT.')
  const note = own[0] ?? stop(`${payer.address}, the address of GAS_KEY, made no deposit here that still holds ETH.`)
  console.log(`Public exit of ${eth(note.left)} ETH from deposit ${mine.indexOf(note) + 1}, ${note.status}.`)
  if (note.parts) console.log('It also shows that the last withdrawal from this deposit was yours.')
  await submit('ragequit', await prove('commitment', { value: note.left, label: note.label, nullifier: note.secrets[0], secret: note.secrets[1] }))
} else {
  if (events.Deposited.some(({ depositor }) => depositor === payer.address)) stop('GAS_KEY belongs to a depositing address. Use a fresh account, or RAGEQUIT=1 for a public exit.')
  if (events.Withdrawn.some(({ processooor }) => processooor === payer.address)) stop('This account took a withdrawal before. Use a new one, or everyone sees that both belong together.')
  const note = usable.find(({ status, left }) => status === 'approved' && left >= wanted) ?? stop('No approved deposit holds this amount.')
  const amount = wanted || note.left
  const crowd = events.Deposited.filter(({ label, value }) => value >= amount && approved.has(label) && !exited.has(label)).length
  console.log(`Private exit of ${eth(amount)} ETH from deposit ${mine.indexOf(note) + 1}. You hide among at most ${crowd} deposits. ${events.Withdrawn.filter(({ value }) => value === amount).length} earlier withdrawals had exactly this amount.`)
  const withdrawal = [payer.address, '0x'] // the pool pays the account that sends the proof
  const context = BigInt(ethers.keccak256(ethers.AbiCoder.defaultAbiCoder().encode(['tuple(address, bytes)', 'uint256'], [withdrawal, SCOPE]))) % FIELD
  const inState = state.generateProof(state.indexOf(poseidon3([note.left, note.label, poseidon2(note.secrets)])))
  const inList = approved.generateProof(approved.indexOf(note.label))
  const pad = ({ siblings }) => Array.from({ length: 32 }, (_, i) => siblings[i] ?? 0n)
  await submit('withdraw', withdrawal, await prove('withdraw', {
    withdrawnValue: amount, context, label: note.label, existingValue: note.left, existingNullifier: note.secrets[0], existingSecret: note.secrets[1],
    newNullifier: note.next[0], newSecret: note.next[1], stateRoot: state.root, stateTreeDepth: 32, stateIndex: inState.index, stateSiblings: pad(inState),
    ASPRoot: approved.root, ASPTreeDepth: 32, ASPIndex: inList.index, ASPSiblings: pad(inList),
  }))
}
process.exit(0)
```

</details>

On 1 January 2027 we tested the script on a fork from block 26,755,958 with new deposits in the pool. Website keys from before and after 19 March and Ambire keys each withdrew a part. The website's own code found the same rest. A public exit and a pair of deposits with one key worked as described. A second person followed this page from the first step. The script asked no server of 0xbow. Only the list on public gateways and the history at the public node were tested against the live network.

## What the proofs of this page cover

These checks cover an approved ETH deposit in Privacy Pools v1. Ambire 7.3.2 [selects the signature scheme and 0xbow’s list service](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/controllers/privacyPools/protocolRegistry.ts#L94-L115). Its [history reader](https://github.com/AmbireTech/ambire-common/blob/29b6a016d9ade4d503ac671edd00fb418905084d/src/libs/privacyPools/dataService.ts#L45-L85) can fall back to Ethereum logs.

## Both trees on Ethereum

On 20 December 2026 we rebuilt the pool tree from Ethereum logs alone. We obtained the approved list separately from IPFS. Ethereum authenticates the list but does not supply its contents.

Pin every read to [block 26,670,654](https://etherscan.io/block/26670654). On 1 January 2027 `https://public-eth.nownodes.io` served the logs in ranges of 200,000 blocks and `https://rpc.mevblocker.io` the old contract state. Use a LeanIMT for each tree, for example `@zk-kit/lean-imt` with `poseidon2` from `poseidon-lite`. Hash ordered pairs with Poseidon and carry an unpaired node unchanged to the next level.

1. Read the last [RootUpdated](https://etherscan.io/tx/0xe092e06c8f993d97fb2851b99c2834b1c009353b21218368999b691f56bbcf34#eventlog) from the [Entrypoint](https://etherscan.io/address/0x6818809EefCe719E480a7526D76bD3e561526b46#readProxyContract). Fetch the [file](https://gateway.pinata.cloud/ipfs/bafybeihszz5mqgibuw26hrnim3i773xo37eicsmp564b7aifx2h6zgn6ni) by its IPFS identifier. Run `ipfs init` once, then `ipfs add --offline --only-hash --cid-version=1 -Q list.json` on the unchanged bytes. The identifier must match the event.
2. Parse the first JSON row as 7,482 decimal integers in file order. Rebuild the tree from that row alone. Compare the root with the event and `latestRoot()`. All three must equal `16546127668950497703635144735874076016457134863094226607516047393204581020131`.
3. Read [ETH pool](https://etherscan.io/address/0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB#code) logs from block 22,153,714. Merge `Deposited._commitment` and `Withdrawn._newCommitment` in block and log order. Check that the sequence matches `LeafInserted._leaf` with indices starting at one. Count each leaf once.
4. Check each deposit against `Poseidon(value, label, precommitmentHash)`. The label is `keccak256(abi.encodePacked(SCOPE, nonce))` reduced modulo the circuit field, with deposit nonces starting at one.
5. Expect 6,642 deposits and 8,207 withdrawals. Compare the 14,849 leaves with `currentTreeSize()` and their root with `currentRoot()`. The root must equal `4284605865868720625325377742867292917575215487422099384940159389951845496169`.

## Check the withdrawal locally

For this separate test use the 18 December list `bafybeid7rpxeeabk4cda5j6l45cund3zo7keuvykl3onj6b4sntlguldai` with its [root and contracts at block 26,659,296](https://github.com/l2beat/l2beat/blob/0c86b613eff449d96bf43b8b29de0aa4d74ca298/packages/config/src/projects/privacy-pools/verificationSteps-recovery.md#both-trees-on-ethereum). Use disposable phrases on an isolated Anvil chain with empty storage. Copy the runtime bytecode at block 26,659,296 to the same addresses with `anvil_setCode`. The list root there is `8248273557626230098075798183189644568777658557140986123204689334451301545702`.

- The pool above and its [withdrawal verifier](https://etherscan.io/address/0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d#code)
- The linked libraries at [0x8ffd…](https://etherscan.io/address/0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5#code) and [0xe393…](https://etherscan.io/address/0xe393dd7287Db9982e6f845824854Baf8b8e823AF#code)

1. For each of two phrases, use Kohaku’s [SignatureSecretManager](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/account/signature-keys.ts) with Ethereum chain ID 1, the Entrypoint address, account zero and deposit index zero. Derive the signing key at `m/28784'/1'/0'`.
2. Call the local pool’s `deposit` as the Entrypoint (`anvil_impersonateAccount`) with each depositor, 0.1 ETH and the corresponding precommitment. For the withdrawals set the Entrypoint's code to `0x7f<root>5f5260205ff3`, which answers every call with that root. Write the root as 64 hex digits. Use the verified list root. The first two pool nonces reproduce labels present in that list because labels depend only on scope and nonce.
3. Before each withdrawal, create a new secret manager from the phrase. [Match the deposit by precommitment and follow spent nullifiers](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/state/thunks/discoverUserSecretsThunk.ts#L30-L65). Subtract each matching withdrawal and derive the next secrets by incrementing the withdrawal index.
4. Find `Poseidon(remainingValue, label, precommitment)` in the local state tree and the label in the published list. Use [proofFromTree](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/utils/proof.util.ts#L68-L92) for both paths, with depth 32.
5. Set the withdrawal tuple to the fresh caller and empty bytes. Reduce `keccak256(abi.encode(withdrawal, SCOPE))` modulo the circuit field for the context. Generate the [withdrawal proof](https://github.com/ethereum/kohaku/blob/1852494e902db7166ecd2eb48e2702cc09102f9b/packages/privacy-pools/src/state/thunks/withdrawThunk.ts#L42-L122) with snarkjs and the [Ambire release](https://github.com/AmbireTech/extension/releases/tag/v7.3.2) files `privacy-pools-circuits/withdraw.{wasm,zkey}` in `ambire-extension-v7.3.2-webkit.zip`.
6. Change the returned approval root by one. Expect `withdraw` to revert with `IncorrectASPRoot()`. Restore the root and submit the same proof from the bound caller.
7. Withdraw the first deposit in full. Withdraw 0.05 ETH twice from the second deposit, using a different caller each time. Check each balance increase plus gas against the requested amount. The pool should finish empty.

The local pool accepted all three proofs, including the spend of change. This exercises the released key derivation and proving files against synthetic deposits. It does not establish that a future list will remain available or that a sender can fund gas privately.

## Hosts of the approved list

On 31 December 2026 we asked the public IPFS router who serves the three latest lists of the Entrypoint. A check of two other lists on 24 December gave the same answer.

1. Read the last `RootUpdated` events up to block 26,751,900. The three latest name `bafybeiexn5xkn2jqnp5bqmuy7e3hdglsnmixsdbcc4dfwcpwndmdtbeyja`, `bafybeihm2dvtfc337gagg7snbquz4peg5zixsebpopmtydyomltjvufeie` and `bafybeibs2ii6kcf763ab3x2alxvqru5c4nix3fv2chmikg2hsjqt2y7qw4`.
2. Open `https://delegated-ipfs.dev/routing/v1/providers/<CID>` for each identifier. Each answer named two nodes of Pinata and no one else.

A withdrawal must prove against the latest root. The root does not reveal which deposits the list holds. An older copy stops working with the next update.
