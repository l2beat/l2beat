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

The script below opens your notes with the recovery phrase, proves a withdrawal and sends it from an account of yours. It contacts only the RPC you name. It uses the functions of [@hinkal/common 0.4.2](https://www.npmjs.com/package/@hinkal/common/v/0.4.2).

1. Install [Node.js](https://nodejs.org) 24 and the libraries in an empty folder:
   `npm i --ignore-scripts @hinkal/common@0.4.2 snarkjs@0.7.6 ethers@6.14.3`
2. Save the script there as `withdraw.mjs`, next to the two files of the pair `1x2x1`.
3. Choose an account with ETH for gas that nobody links to your deposit. It is public next to the recipient.
4. Enter your phrase and the key of that account without leaving them in the shell history: `read -rs PHRASE; read -rs GAS_KEY; export PHRASE GAS_KEY`.
5. Run `RPC=<your Ethereum node> TO=<fresh address> AMOUNT=0.1 node withdraw.mjs`. The script lists your notes, makes the proof and estimates the gas. A wrong proof fails here.
6. Repeat with `SEND=1` to submit.

Each run spends at most two notes. Without `AMOUNT` it withdraws both in full. For a token add `TOKEN=<token address>`. An RPC that limits the range of a log search needs `STEP=<blocks>`. The script does not open notes from deposit addresses.

To rehearse, run `anvil --fork-url <RPC>`, give an account ETH with `cast rpc anvil_setBalance` and shield with `DEPOSIT=1 AMOUNT=1 SEND=1`.

<details>
<summary>withdraw.mjs</summary>

```js
// Withdraws one token of a Hinkal wallet with its recovery phrase, an Ethereum RPC and two saved proving files.
import { readFileSync } from 'node:fs'
import { ethers } from 'ethers'
import * as snarkjs from 'snarkjs'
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

const { RPC, PHRASE, GAS_KEY, TO, AMOUNT, SEND, DEPOSIT, TOKEN = ethers.ZeroAddress, STEP = '10000' } = process.env
const POOL = '0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4'
const START = 25543753
const ETH = ethers.ZeroAddress
const rpc = new ethers.JsonRpcProvider(RPC, 1, { staticNetwork: true })
const payer = new ethers.Wallet(GAS_KEY, rpc)
const pool = new ethers.Contract(POOL, [
  'event NewCommitment(uint256 commitment, int256 index, bytes encryptedOutput)',
  'event Nullified(uint256 nullifier)',
  'function getRootHash() view returns (uint256)',
  'function transact(uint256[2] a, uint256[2][2] b, uint256[2] c, tuple(uint16 tokenNumber, uint16 nullifierAmount, uint16 outputAmount) dimensions, tuple(uint256 rootHashHinkal, uint256 rootHashHinkalIndex, address[] erc20TokenAddresses, int256[] amountChanges, uint256[][] inputNullifiers, uint256[][] outCommitments, bytes[][] encryptedOutputs, bytes onChainEncryptedOutput, bool[] onChainCreation, int256[] slippageValues, tuple(address feeToken, uint256 flatFee, uint256 variableRate) feeStructure, tuple(uint256 H0x, uint256 H0y, uint256 H1x, uint256 H1y, uint256 stealthAddress) stealthAddressStructure, uint256 timeStamp, uint256 calldataHash, uint256 emporiumMessage, uint16 publicSignalCount, address relay, tuple(address externalAddress, uint256 externalActionId, bytes externalActionMetadata) externalActionData, tuple(address preHookContract, address postHookContract, bytes preHookMetadata, bytes postHookMetadata) hookData, address originalSender, bytes extraData) circomData) payable',
], payer)
const erc20 = new ethers.Contract(TOKEN, ['function decimals() view returns (uint8)', 'function approve(address, uint256) returns (bool)'], payer)
const decimals = TOKEN === ETH ? 18 : Number(await erc20.decimals())
const show = (n) => ethers.formatUnits(n, decimals)

// Reads the pool, rebuilds its tree and opens the notes of the phrase.
const keys = new UserKeys(generateHashFromSeedPhrases(PHRASE.trim().split(/\s+/)))
const last = await rpc.getBlockNumber()
const events = []
for (let from = START; from <= last; from += Number(STEP)) {
  const toBlock = Math.min(from + Number(STEP) - 1, last)
  const topics = [['NewCommitment', 'Nullified'].map((name) => pool.interface.getEvent(name).topicHash)]
  const logs = await rpc.getLogs({ address: POOL, topics, fromBlock: from, toBlock })
  events.push(...logs.map((log) => pool.interface.parseLog(log)))
}
const tree = MerkleTree.create(poseidonFunction, 0n)
const spent = new Set()
for (const { name, args } of events) {
  if (name === 'Nullified') spent.add(args.nullifier)
  else tree.insert(args.commitment, args.index < 0n ? -args.index : args.index)
}
const root = tree.getRootHash()
if (root !== (await pool.getRootHash())) throw new Error('The tree does not match the pool. Run again, or use another RPC.')
const mine = []
for (const { name, args } of events) {
  // A negative index marks a note of a deposit address, which this script does not open.
  if (name !== 'NewCommitment' || args.index < 0n) continue
  try {
    const note = decryptUtxo(Buffer.from(args.encryptedOutput.slice(2), 'hex'), keys)
    if (BigInt(note.getCommitment()) === args.commitment && !spent.has(BigInt(note.getNullifier())) && note.amount > 0n) mine.push(note)
  } catch {} // not yours
}
const isToken = (note) => BigInt(note.erc20TokenAddress) === BigInt(TOKEN)
const notes = mine.filter(isToken).sort((a, b) => (a.amount < b.amount ? 1 : -1))
console.log('notes in this token:', notes.map((note) => show(note.amount)).join(', ') || 'none')
const others = new Set(mine.filter((note) => !isToken(note)).map((note) => note.erc20TokenAddress))
if (others.size) console.log('other tokens in this wallet:', [...others].join(', '))

// Spends up to two notes, pays AMOUNT to TO and returns the rest to the same wallet.
const inputs = DEPOSIT ? [] : notes.slice(0, 2)
const have = inputs.reduce((sum, note) => sum + note.amount, 0n)
const amount = AMOUNT ? ethers.parseUnits(AMOUNT, decimals) : have
if (amount <= 0n || (!DEPOSIT && amount > have)) { console.log('at most', show(have), 'in one withdrawal'); process.exit(1) }
const secret = keys.getShieldedPrivateKey()
const { pubSpendingBJJPoint: spendingPublicKey } = keys.getSpendingKeyPair()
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
console.log(DEPOSIT ? 'deposit' : 'withdraw', show(amount), 'to', DEPOSIT ? 'this wallet' : recipient, 'gas', await pool.transact.estimateGas(...call, { value }))
if (SEND) console.log('status', (await (await pool.transact(...call, { value })).wait()).status)
else console.log('Nothing sent. Repeat with SEND=1.')
process.exit(0)
```

</details>

### How it works

1. Hash the recovery phrase [as the wallet does](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/functions/utils/mnemonics.mjs). Derive the [nullifying and the spending key](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/crypto-keys/keys.mjs) from the result.
2. Read all `NewCommitment` and `Nullified` events of the [pool](https://etherscan.io/address/0x7cb60446d7635C68EDf1c568cac74A1f98c1Cfa4) since block 25,543,753. Insert each commitment into the [tree](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/merkle-tree/MerkleTree.mjs) at the absolute value of its index. The root equals `getRootHash()`.
3. [Decrypt](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/data-structures/crypto-keys/encryptDecryptUtxo.mjs) each event with a positive index. Keep the notes whose commitment matches and whose nullifier is unused.
4. Build the inputs as [constructZkProof](https://app.unpkg.com/@hinkal/common@0.4.2/files/common/src/functions/snarkjs/constructGeneralZkProof.mjs) does. Set `externalAddress` to the recipient, `relay` and all fees to zero and `originalSender` to the account that sends the transaction.

## Result

The tree held 2,848 commitments and matched the pool. We deposited 1 ETH and kept only the phrase. Two withdrawals of 0.4 and 0.6 ETH reached fresh addresses in full. Each proof took about six seconds. The pool rejected a second use of each proof and the same call from another address.

The published SDK does not get this far. With Hinkal's hosts blocked it stops while it starts, at `wallet-prodv12.hinkal.io`.

On 1 January 2027 we repeated this with the script above on a fork from block 26,755,000. It withdrew 0.4 and 0.6 ETH, then 100 of 250 USDC.
