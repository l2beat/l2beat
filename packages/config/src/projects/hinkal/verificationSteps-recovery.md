# Withdrawal without Hinkal

On 31 December 2026 we withdrew ETH from the pool with a recovery phrase, an RPC and two files saved from Hinkal's server. We used a local fork of Ethereum from block 26,752,283 and fresh keys. That script could reach only the fork.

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

The script below opens your notes with the recovery phrase, proves a withdrawal and sends it from an account of yours. It contacts only the RPC you name. That RPC sees your IP address, the recipient and the gas account, already in the dry run. The script uses the functions of [@hinkal/common 0.4.2](https://www.npmjs.com/package/@hinkal/common/v/0.4.2) and covers only Ethereum.

Do steps 1 and 2 while Hinkal still runs and keep the folder. The commands need a terminal on Linux or macOS. On Windows use WSL.

1. Install [Node.js](https://nodejs.org) 24 and the libraries in an empty folder:
   `npm i --ignore-scripts @hinkal/common@0.4.2 snarkjs@0.7.6 ethers@6.14.3`
2. Save the script there as `withdraw.mjs`, next to the two files of the pair `1x2x1`. Compare their hashes with the table: `sha256sum main*`, on macOS `shasum -a 256 main*`.
3. Choose an account with ETH for gas that nobody links to your deposit. It is public next to the recipient.
4. Run `read -rs PHRASE; read -rs GAS_KEY; export PHRASE GAS_KEY`. Type the phrase and press Enter, then the private key of that account and Enter. Nothing shows while you type.
5. Run `RPC=<your Ethereum node> TO=<fresh address> AMOUNT=0.1 node withdraw.mjs`. The script lists your notes, makes the proof and estimates the gas. A wrong proof fails here. Copy the address with its capital letters, since they reveal a typo.
6. Check amount and address. Repeat with `SEND=1` to submit. Close the terminal when you are done.

Without `TO` the script only lists your notes. Each run spends at most two of them. Without `AMOUNT` it withdraws the two largest in full. For a token add `TOKEN=<token address>`. An RPC that limits the range of a log search needs `STEP=<blocks>`.

To rehearse, install [Foundry](https://getfoundry.sh) and run `anvil --fork-url <RPC>`. Give the gas account ETH with `cast rpc anvil_setBalance <address> 0x56BC75E2D63100000`. Then do steps 5 and 6 with `RPC=http://127.0.0.1:8545`. Your real notes are in the copy. To try it with play money, shield first with `DEPOSIT=1 AMOUNT=1 SEND=1`.

<details>
<summary>withdraw.mjs</summary>

```js
// Withdraws one token of a Hinkal wallet with its recovery phrase, an Ethereum RPC and two saved proving files.
import { readFileSync } from 'node:fs'
import { ethers } from 'ethers'
import * as snarkjs from 'snarkjs'
// Prints one plain line per error. ethers would print the phrase or key it could not read.
const stop = (text) => { console.error(text); process.exit(1) }
process.on('uncaughtException', (error) => stop(`Stopped: ${error.shortMessage ?? error.message}`))
const lib = (path) => import(`./node_modules/@hinkal/common/common/src/${path}.mjs`)
const { preProcessing } = await lib('crypto/preProcessing')
await preProcessing()
const { poseidonFunction } = await lib('crypto/poseidon')
const { generateHashFromSeedPhrases } = await lib('functions/utils/mnemonics')
const { UserKeys } = await lib('data-structures/crypto-keys/keys')
const { MerkleTree } = await lib('data-structures/merkle-tree/MerkleTree')
const { decryptUtxo } = await lib('data-structures/crypto-keys/encryptDecryptUtxo')
const { Utxo } = await lib('data-structures/utxo/Utxo')
const { generateCircomData } = await lib('functions/snarkjs/generateCircomData')
const { computeSignedMessageHashEvm } = await lib('functions/snarkjs/signedMessageHash')
const { encodeExtraData } = await lib('functions/utils/extraData.utils')
const { randomBigInt } = await lib('functions/web3/etherFunctions')
const { defaultHookData } = await lib('types/circom-data.types')
const C = await lib('functions/snarkjs/common.snarkjs')

const { RPC, PHRASE = '', GAS_KEY = '', TO, AMOUNT, TOKEN = ethers.ZeroAddress, STEP = '10000' } = process.env
const SEND = process.env.SEND === '1'
const DEPOSIT = process.env.DEPOSIT === '1'
const POOL = '0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4'
const START = 25543753
const ETH = ethers.ZeroAddress
const phrase = PHRASE.trim().split(/\s+/)
const gasKey = GAS_KEY.trim().replace(/^(0x)?/, '0x')
if (!RPC) stop('Set RPC to the address of an Ethereum node.')
if (!ethers.Mnemonic.isValidMnemonic(phrase.join(' '))) stop('PHRASE is not a valid recovery phrase. Check each word and the order.')
if (!ethers.isHexString(gasKey, 32)) stop('GAS_KEY is not a private key. It has 64 characters from 0-9 and a-f.')
if (!ethers.isAddress(TOKEN)) stop('TOKEN is not a valid address. Leave it out for ETH.')
if (TO && (!ethers.isAddress(TO) || [0n, BigInt(POOL), BigInt(TOKEN)].includes(BigInt(TO)))) stop('TO is not an address that can receive this. Copy it again.')
if (DEPOSIT && !(SEND && /^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(RPC))) stop('DEPOSIT is for a rehearsal on a local fork, with SEND=1.')
const rpc = new ethers.JsonRpcProvider(RPC, 1, { staticNetwork: true })
if (BigInt(await rpc.send('eth_chainId', [])) !== 1n) stop('RPC is not a node of Ethereum mainnet.')
const payer = new ethers.Wallet(gasKey, rpc)
const pool = new ethers.Contract(POOL, [
  'event NewCommitment(uint256 commitment, int256 index, bytes encryptedOutput)',
  'event Nullified(uint256 nullifier)',
  'function getRootHash() view returns (uint256)',
  'function transact(uint256[2] a, uint256[2][2] b, uint256[2] c, tuple(uint16 tokenNumber, uint16 nullifierAmount, uint16 outputAmount) dimensions, tuple(uint256 rootHashHinkal, uint256 rootHashHinkalIndex, address[] erc20TokenAddresses, int256[] amountChanges, uint256[][] inputNullifiers, uint256[][] outCommitments, bytes[][] encryptedOutputs, bytes onChainEncryptedOutput, bool[] onChainCreation, int256[] slippageValues, tuple(address feeToken, uint256 flatFee, uint256 variableRate) feeStructure, tuple(uint256 H0x, uint256 H0y, uint256 H1x, uint256 H1y, uint256 stealthAddress) stealthAddressStructure, uint256 timeStamp, uint256 calldataHash, uint256 emporiumMessage, uint16 publicSignalCount, address relay, tuple(address externalAddress, uint256 externalActionId, bytes externalActionMetadata) externalActionData, tuple(address preHookContract, address postHookContract, bytes preHookMetadata, bytes postHookMetadata) hookData, address originalSender, bytes extraData) circomData) payable',
], payer)
const erc20 = new ethers.Contract(TOKEN, ['function decimals() view returns (uint8)', 'function approve(address, uint256) returns (bool)'], payer)
const decimals = TOKEN === ETH ? 18 : Number(await erc20.decimals().catch(() => stop('TOKEN is not a token on Ethereum. Leave it out for ETH.')))
const show = (n) => ethers.formatUnits(n, decimals)

// Reads the pool, rebuilds its tree and opens the notes of the phrase.
const keys = new UserKeys(generateHashFromSeedPhrases(phrase))
const secret = keys.getShieldedPrivateKey()
const { pubSpendingBJJPoint: spendingPublicKey } = keys.getSpendingKeyPair()
const last = await rpc.getBlockNumber()
const events = []
for (let from = START; from <= last; from += Number(STEP)) {
  const toBlock = Math.min(from + Number(STEP) - 1, last)
  const topics = [['NewCommitment', 'Nullified'].map((name) => pool.interface.getEvent(name).topicHash)]
  if (process.stdout.isTTY) process.stdout.write(`\rreading block ${toBlock} of ${last} `)
  const logs = await rpc.getLogs({ address: POOL, topics, fromBlock: from, toBlock }).catch((error) =>
    stop(`\nThe RPC refused a search over ${STEP} blocks: ${error.error?.message ?? error.shortMessage ?? error.message}\nTry a smaller range such as STEP=1000, or another RPC.`))
  events.push(...logs.map((log) => pool.interface.parseLog(log)))
}
if (process.stdout.isTTY) console.log()
const tree = MerkleTree.create(poseidonFunction, 0n)
const spent = new Set()
for (const { name, args } of events) {
  if (name === 'Nullified') spent.add(args.nullifier)
  else tree.insert(args.commitment, args.index < 0n ? -args.index : args.index)
}
const mismatch = 'The RPC did not return the whole pool. Run again, or use another RPC.'
const root = await pool.getRootHash()
try { if (tree.getRootHash() !== root) stop(mismatch) } catch { stop(mismatch) }
// A negative index marks a note that the pool itself created: the result of a swap, a payment from a public account or to a deposit address. Its fields are public.
const PUBLIC_NOTE = ['tuple(uint256 amount, address erc20TokenAddress, tuple(uint256 x, uint256 y, uint256, uint256, uint256) H0, uint256 timeStamp)', 'bytes']
const openPublic = (data) => {
  const [{ amount, erc20TokenAddress, H0, timeStamp }] = ethers.AbiCoder.defaultAbiCoder().decode(PUBLIC_NOTE, data)
  return { amount, erc20TokenAddress, H0: [H0.x, H0.y], timeStamp: String(timeStamp) }
}
const mine = []
for (const { name, args } of events) {
  if (name !== 'NewCommitment') continue
  try {
    const { amount, erc20TokenAddress, H0, timeStamp } = args.index < 0n ? openPublic(args.encryptedOutput) : decryptUtxo(Buffer.from(args.encryptedOutput.slice(2), 'hex'), keys)
    // Rebuilt from your keys, the commitment matches only if you can spend the note.
    const note = new Utxo({ amount, erc20TokenAddress, H0, timeStamp, nullifyingKey: secret, spendingPublicKey })
    const nullifier = BigInt(note.getNullifier())
    if (BigInt(note.getCommitment()) !== args.commitment || spent.has(nullifier) || amount === 0n) continue
    spent.add(nullifier) // a copy of this note cannot be spent
    mine.push(note)
  } catch {} // not yours
}
const isToken = (note) => BigInt(note.erc20TokenAddress) === BigInt(TOKEN)
const notes = mine.filter(isToken).sort((a, b) => (a.amount < b.amount ? 1 : -1))
console.log('notes in this token:', notes.map((note) => show(note.amount)).join(', ') || 'none')
const others = new Set(mine.filter((note) => !isToken(note)).map((note) => (BigInt(note.erc20TokenAddress) === 0n ? 'ETH' : ethers.getAddress(note.erc20TokenAddress))))
if (others.size) console.log('other tokens in this wallet:', [...others].join(', '))
if (!mine.length && !DEPOSIT) stop('This phrase has no unspent notes in the pool. Type it exactly as in the wallet, capital letters included.')
if (!notes.length && !DEPOSIT) stop('Nothing to withdraw in this token. Set TOKEN to one of the others.')
if (!TO && !DEPOSIT) stop('Nothing sent. Set TO to withdraw.')

// Spends up to two notes, pays AMOUNT to TO and returns the rest to the same wallet.
const inputs = DEPOSIT ? [] : notes.slice(0, 2)
const have = inputs.reduce((sum, note) => sum + note.amount, 0n)
if (AMOUNT && !new RegExp(`^\\d+(\\.\\d{1,${decimals}})?$`).test(AMOUNT)) stop(`AMOUNT is not a number such as 0.1 with at most ${decimals} decimals.`)
const amount = AMOUNT ? ethers.parseUnits(AMOUNT, decimals) : have
if (amount <= 0n || (!DEPOSIT && amount > have)) stop(`AMOUNT can be at most ${show(have)} in one withdrawal. Repeat for the rest.`)
const timeStamp = String((await rpc.getBlock('latest')).timestamp)
const note = (value) => new Utxo({ amount: value, erc20TokenAddress: TOKEN, nullifyingKey: secret, spendingPublicKey, timeStamp })
while (inputs.length < 2) inputs.push(note(0n))
const ins = [inputs]
const outs = [[note(DEPOSIT ? amount : have - amount)]]
const recipient = DEPOSIT ? payer.address : ethers.getAddress(TO)

const circuit = C.getZkProofVerifierName(ins, outs, false)
const stealth = C.calcStealthAddressStructure(UserKeys.findCorrectRandomization(randomBigInt(31), secret), secret, spendingPublicKey)
const encrypted = C.calcEncryptedOutputs(outs)
const onChain = C.calcOnchainEncryptedOutput(UserKeys.getEncryptionKeyPair(secret).publicKey, stealth)
const outCommitments = C.buildOutCommitments(outs)
const inNullifiers = [inputs.map((n) => (n.amount === 0n ? '0' : n.getNullifier()))]
const amountChanges = C.calcAmountChanges(ins, outs)
const rawChanges = C.calcAmountChanges(ins, outs, true)
const messageSeed = randomBigInt(31)
const message = poseidonFunction(messageSeed)
const fee = { feeToken: ETH, flatFee: 0n, variableRate: 0n }
const path = (fn) => [inputs.map((n) => (n.amount === 0n ? Array(25).fill('0') : tree[fn](BigInt(n.getCommitment())).map(String)))]
const point = (i) => [inputs.map((n) => C.getUtxoCircuitH0Coords(n)[i].toString())]
const signals = C.calcPublicSignalCount(circuit, [TOKEN], amountChanges, inNullifiers, outCommitments)
const slippage = C.getSlippageValues(rawChanges)
const extra = encodeExtraData(undefined)
const calldataHash = C.createCallDataHash(signals, ETH, recipient, 0n, message, '0x', encrypted, onChain, defaultHookData, slippage, [false], fee, payer.address, extra, 1, false)
const signedMessageHash = computeSignedMessageHashEvm({
  rootHashHinkal: root, erc20TokenAddresses: [TOKEN], amountChanges, outTimeStamp: BigInt(timeStamp), inNullifiers, outCommitments,
  calldataHash, message, outH1Ax: stealth.H1x, outH1Ay: stealth.H1y, H0Ax: stealth.H0x, H0Ay: stealth.H0y, chainId: 1n,
  verifyingContract: POOL, stealthAddress: stealth.stealthAddress,
})
const { R8, S } = keys.signEddsa(signedMessageHash)
const input = {
  rootHashHinkal: root, spendingPublicKey, nullifyingPrivateKey: secret, erc20TokenAddresses: [TOKEN], amountChanges,
  inAmounts: [inputs.map((n) => n.amount)], inH0Ax: point(0), inH0Ay: point(1), inTimeStamps: [inputs.map((n) => n.timeStamp)], inNullifiers,
  inCommitmentSiblings: path('getSiblingHashesForVerification'), inCommitmentSiblingSides: path('getSiblingSides'),
  outAmounts: [outs[0].map((n) => n.amount)], outTimeStamp: BigInt(timeStamp), outPublicKeys: [outs[0].map((n) => n.getStealthAddress())], outCommitments,
  calldataHash, messageSeed, H0Ax: stealth.H0x, H0Ay: stealth.H0y, eddsaSignature: [R8[0], R8[1], S], signedMessageHash,
}
const plain = JSON.parse(JSON.stringify(input, (_, value) => (typeof value === 'bigint' ? value.toString() : value)))
const { proof, publicSignals } = await snarkjs.groth16.fullProve(plain, readFileSync(`${circuit}-4.wasm`), readFileSync(`${circuit}_final-4.zkey`))
const [a, b, c] = JSON.parse(`[${await snarkjs.groth16.exportSolidityCallData(proof, publicSignals)}]`)
const data = generateCircomData(outCommitments, inNullifiers, root, tree.getIndex() - 1n, rawChanges, [TOKEN], outs, encrypted, onChain, signals, 0n,
  recipient, message, '0x', ETH, calldataHash, stealth, [false], defaultHookData, undefined, slippage, fee, payer.address, false, publicSignals, extra)

// The gas estimate runs the whole call, so a wrong proof fails here.
const call = [a, b, c, { tokenNumber: 1, nullifierAmount: 2, outputAmount: 1 }, data]
const value = DEPOSIT && TOKEN === ETH ? amount : 0n
if (DEPOSIT && TOKEN !== ETH) await (await erc20.approve(POOL, amount)).wait()
const gas = await pool.transact.estimateGas(...call, { value })
const gasLimit = (gas * 12n) / 10n // another transaction in between can raise the gas
const { maxFeePerGas } = await rpc.getFeeData()
const need = gasLimit * maxFeePerGas + value
console.log(DEPOSIT ? 'deposit' : 'withdraw', show(amount), 'to', DEPOSIT ? 'this wallet' : recipient)
console.log('gas account', payer.address, 'needs up to', ethers.formatEther(need), 'ETH')
if ((await rpc.getBalance(payer.address)) < need) stop('Nothing sent. The gas account has too little ETH.')
if (!SEND) stop('Nothing sent. Check the amount and the address, then repeat with SEND=1.')
const sent = await pool.transact(...call, { value, gasLimit, maxFeePerGas })
console.log('sent', sent.hash)
await sent.wait()
console.log('done')
process.exit(0)
```

</details>

### How it works

1. Hash the recovery phrase [as the wallet does](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/functions/utils/mnemonics.mjs). Derive the [nullifying and the spending key](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/crypto-keys/keys.mjs) from the result.
2. Read all `NewCommitment` and `Nullified` events of the [pool](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) since block 25,543,753. Insert each commitment into the [tree](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/merkle-tree/MerkleTree.mjs) at the absolute value of its index. The root equals `getRootHash()`.
3. [Decrypt](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/crypto-keys/encryptDecryptUtxo.mjs) each event with a positive index. With a negative index the fields are public. Such a note comes from a swap, from a public payment or from a deposit address. Rebuild each note from your keys. Keep those whose commitment matches and whose nullifier is unused.
4. Build the inputs as [constructZkProof](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/functions/snarkjs/constructGeneralZkProof.mjs) does. Set `externalAddress` to the recipient, `relay` and all fees to zero and `originalSender` to the account that sends the transaction.

## Result

The tree held 2,848 commitments and matched the pool. We deposited 1 ETH and kept only the phrase. Two withdrawals of 0.4 and 0.6 ETH reached fresh addresses in full. Each proof took about six seconds. The pool rejected a second use of each proof and the same call from another address.

The published SDK does not get this far. With Hinkal's hosts blocked it stops while it starts, at `wallet-prodv12.hinkal.io`.

On 1 January 2027 we repeated this with the script above on a fork from block 26,755,700. It withdrew 0.4 and 0.6 ETH, then 100 of 250 USDC. On an earlier block it also spent a note from a public payment, 0.7 ETH together with a private one of 1.53 ETH. We did not test a note from a swap or a deposit address.
