# Recovery in Privacy Pools v2

We used the released SDK, Ethereum logs and a custom swap contract to complete payments in both directions on an Ethereum fork. Neither 0xbow’s relayer nor the LI.FI API took part. We used a saved ASP public key and simulated both deposit approvals. A real payment still depends on the ASP publishing both approvals.

## Retrieve the list independently

1. Pin Ethereum reads to [block 26,659,296](https://etherscan.io/block/26659296) on 18 December 2026. Match the last [ASPRootUpdated](https://etherscan.io/tx/0xf106818b04e2d4eed7ebf0e305f1b3ecfa022bcee0be2e40a192c3d404cc6319#eventlog) with [ASPRegistry.latestASPRoot()](https://etherscan.io/address/0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0#readProxyContract). The event contains the IPFS identifier as UTF-8 bytes.
2. Save the [published file](https://gateway.pinata.cloud/ipfs/bafybeifxxclgymc5oahwiy5uimhjyrof7qoxnrwgatevf67gbrepvcldgi) as `list.json` without reformatting it. Run `ipfs init` once, then `ipfs add --offline --only-hash --cid-version=1 -Q list.json`. The result must match the event identifier below.
3. Parse the first row as 11,129 decimal integers in order. This count includes padding. Rebuild the LeanIMT with Poseidon over ordered pairs, carrying odd nodes unchanged.

## Check the released SDK

The [website](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/sdk-setup.ts#L489-L528) uses an HTTP provider. Its [provider list](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/sdk-setup.ts#L675-L686) does not select the SDK’s optional IPFS reader.

In [SDK 1.2.0](https://github.com/0xbow-io/privacy-pools-website-v2/raw/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/vendor/privacy-pools-v2-sdk-1.2.0.tgz), inspect `verifyBytesAgainstCID`, `IpfsASPDataProvider.getLeaves` and `IPFSLeavesPayloadSchema` in `package/dist/index.cjs`.

- The reader compares the SHA-256 hash of the file bytes with the digest of the UnixFS root node. Those differ for this file.
- The schema expects an object with a `leaves` array. The published file is an array of tree levels.

Extract the archive and install its dependencies with `npm install --ignore-scripts` inside `package`. Put `list.json` and this script beside `index.cjs` in `package/dist`. Run `node check.mjs`. It prints nothing if every check passes. The first check reproduces the reader error. The remaining checks supply the first row directly, verify membership against the pinned root and reject an incomplete list.

```js
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  ASPClient, IpfsASPDataProvider, MerkleService, PoseidonHashService,
} from './index.cjs'

const bytes = readFileSync('list.json')
const ipfsCID = 'bafybeifxxclgymc5oahwiy5uimhjyrof7qoxnrwgatevf67gbrepvcldgi'
const hex = n => '0x' + BigInt(n).toString(16).padStart(64, '0')
const root = hex(11298881724168932401301175087950720497516834645210435135672778422068403122162n)
const aspRegistryInteractor = {
  getLatestAssociationSetData: async () => ({ ipfsCID, root }),
  getLatestASPRoot: async () => root,
}
const provider = new IpfsASPDataProvider({
  ipfsGatewayUrl: 'https://example.invalid',
  aspRegistryInteractor,
  httpClient: { getBinary: async () => bytes },
})
await assert.rejects(provider.getLeaves(), /SHA-256 mismatch/)

const leaves = JSON.parse(bytes)[0].map(hex)
assert.equal(leaves.length, 11129)
const merkleService = new MerkleService({
  hashService: await PoseidonHashService.create(),
})
const client = new ASPClient({
  providers: [{ getLeaves: async () => leaves }],
  merkleService,
  aspRegistryInteractor,
})
const proof = await client.getMerkleProof(leaves[0])
assert.equal(proof.root, root)
assert.equal(await merkleService.verifyMerkleProof(proof), true)
leaves.pop()
await assert.rejects(client.getAssociationSetLeaves(), /mismatch|expected/i)
```

## Rebuild both trees

Read through the same block. Sort logs by block and log index. Use the same ordered pair hash as for the approved list. Check each insertion starts at the next free index, starting at zero. Compare each resulting root with the event’s `_root`.

- [Keystore](https://etherscan.io/address/0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71#readProxyContract) from block 25,884,231. Append `LeafInserted._newLeaf` and replace the indexed leaf on `LeafUpdated`. There were 787 insertions and no updates. The [last insertion](https://etherscan.io/tx/0x6d8cee4eb1d485aa10d889180bd41efe86d990d58c2bdea682316fa7856dc35a#eventlog) and `currentRoot()` both gave `14984146437677681512220202214161392056491622543843031316818049928888641276026`.
- [PoolVault](https://etherscan.io/address/0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed#readProxyContract) from block 25,884,277. Append each `LeavesInserted._newLeaves` array in order, including spent nullifiers. The 3,274 batches contained 6,537 leaves. The [last batch](https://etherscan.io/tx/0x6b21cde2c7b68b383b3d7e12278c3a38dd1c5adfdafb19c73abb240f451e9c7e#eventlog) and `roots(currentRootIndex())` at index 9 both gave `2282888411125135399962250456379031331942941588421846656769170557258263200269`.

## Payments that need a backup

Restore a fresh SDK instance from the [account key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/account-key.ts#L19-L74). Pass its address, signature, the Keccak hash of the address bytes and initial revocable key index `0x0` to `KeystoreManager.fromSignature`.

1. With a disposable account, generate one direct note and one [five-slot payment request](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/payment-request-modal-provider.tsx#L1790-L1816). Use `generateNoteData` for the first and `generatePaymentRequestNoteData` with the first slot for the second.
2. Start with empty storage. Give `NoteDiscoveryService.scanCatchAll` both decoded notes, their hints, the account address and its private viewing key. Only the direct note matched. Its commitment and nullifier matched the originals. Another account found neither note.
3. Run `scanPaymentRequests` with `getScannableRequests()`. It found the second note only after loading the saved request record. Clearing its `noteSecretsMap` made the scan fail again.

The [shared link](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/payment-request-codec.ts#L1097-L1122) replaces the note secrets with placeholders. Save the [request backup](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/payment-request-modal-provider.tsx#L801-L811) for requests that hide your address. This also applies if you include your address without [registering a viewing key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/payment-request-modal-provider.tsx#L1659-L1707). We tested SDK storage recovery, not the browser’s file import.

## Direct payment on a fork

Fork Ethereum at block 26,659,296 with chain ID 31337. Use fresh test accounts with no code. Advance the timestamp by 12 seconds per transaction. Use SDK 1.2.0 directly without the website or its services.

Use the [release artifacts](https://github.com/0xbow-io/privacy-pools-website-v2/tree/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/public/artifacts) for `deposit`, `transact_1x2` and `transact_1x1`. Check the WASM and proving keys against their Git LFS hashes. Generate each proof with `WitnessPreparationService` and snarkjs 0.7.5. See the [verifier checks](./verificationSteps-20.10.2026.md).

1. Create two account keys using the [wallet signature](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/sdk-setup.ts#L222-L271). For each account, call `Keystore.setAuthPolicy` then `setViewingKey`. Read back both keys through `viewingKeys`. Extend the rebuilt trees after each transaction.
2. Call `PPRouterETH.depositExactSharesNative` with 0.2 ETH, a fresh label and empty ASP data. Request 0.1 ppETH and let the router refund the excess ETH. Recover the note from the vault’s `Note` event in a fresh SDK instance. Check its commitment timestamp and confirm `spentNullifiers` is zero for its nullifier.
3. Prepare a payment of 0.06 ppETH to the second account with 0.04 ppETH change. Use the recipient’s onchain viewing key. Set a separate transaction sender as processor, with zero public withdrawal. The data stays empty unless you use `prepareTransfer`, which fills it. Use a test approval tree containing a dummy leaf followed by the deposit label hash.
4. The unmodified vault rejected this proof with `PoolVault_InvalidASPRoot`. On the fork only, replace the registry with a stub that returns the test root. Set it with `anvil_setCode` before you prove, since the SDK compares its list with the onchain root. Restore the original code for the rejection. Keep the vault, verifiers, routers and Aave contracts unchanged.
5. Submit the same proof to `PoolVault.transact`. The vault’s ppETH balance stayed constant. The input nullifier was marked spent. Repeating the call failed with `PoolVault_CommitmentAlreadyUsed`. Restore each account separately from its account key and the receipt. Check both output amounts.
6. Redeem the recipient’s entire note through `withdrawToUnderlying` with a zero-value change note. Name the ETH router as processor and encode a fresh payout address, zero fee recipient, zero fee and zero gas funding. Use a separate submitter. The vault lost exactly 0.06 ppETH. The address gained 60,180,341,851,000,232 wei, matching `WithdrawnToUnderlying`. The payout varies with Aave yield.

## Router checks

Open the [withdrawal in block 26,301,248](https://etherscan.io/tx/0x46ba8b71b6f85fc63f5066a6666900bcf0f1aa67a7eecfee3c1a367a1f0f97dc#eventlog). The sender called [PPRouterETH.withdrawToUnderlying](https://etherscan.io/address/0x77613D670BB9fD48A9898D0eac8ebf21B566F960#code) directly. In `WithdrawnToUnderlying`, the recipient matches the sender and the relay fee is zero. The proof names the router as the processor because the router calls the vault.

The receipt cannot tell us how the sender obtained the note, list, state or proof. The [released app](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/withdraw-modal-provider.tsx#L4504-L4518) requests a relayer quote.

## Check an Ethereum reshield

In [block 26,650,573](https://etherscan.io/tx/0x083d5310c8d92711361f31fc073c22af4bec4f4364ef80ea18e6307905c20356#eventlog), `PoolVault.Transacted` records ppUSDC leaving the pool. In the same receipt, `PPRouterETH.Deposited` and `PoolVault.Deposited` agree on 29,412,110,914,950,821 ppETH base units.

Call [RelaySwaps.executeUnwrapped](https://etherscan.io/address/0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8#code) with the original transaction input, zero value and sender `0x0000000000000000000000000000000000001234` using `eth_call`. At block 26,650,572 it succeeded. At 26,650,573 it returned `PoolVault_CommitmentAlreadyUsed`. Another sender could submit the prepared route. The receipt cannot establish how the route was obtained or whether the ASP approved the new label. The app [checks](https://github.com/0xbow-io/privacy-pools-v2-monorepo/blob/c06c4b984da848cf517ee4a3e9b933d3188c06e0/packages/core-sdk/src/utils/SwapExecutorCall.ts#L346-L409) that the new deposit has your target, data and amount and that the trade runs through LI.FI's own contracts. The contract RelaySwaps enforces no minimum output for these swaps.

## Fresh reshield without APIs

### Saved inputs

A new deposit needs the ASP’s public key to encrypt the data for screening. The [app](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/sdk-setup.ts#L606-L617) checks its [public feed](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/services/public-asp-cache.ts#L75-L92) and a configured fallback. The onchain list root authenticates the list, not this key.

On 19 December 2026 the [public endpoint](https://api-v2.0xbow.io/public-key) returned `0x3f651e2321b9b78c3690064b025b610942cbf755e28d44726378cf853cfd8f34`. This is a historical test input. With the provider offline, `ASPClient.getASPPublicKey()` raised `ASPUnavailable`. Passing the saved key as `publicKey` let the SDK return it without calling the provider. If the ASP rotates the key, users need a current copy.

### Replay

Start each direction on a fresh copy of the same fork. Use the account setup and proof files above. Give the deposit, swap, private transfer and redemption separate gas payers. Use another address to receive the final payout.

1. Verify all 11,129 list entries against the pinned root. For each test deposit, use `utils.encodeASPCipherText` with the saved key. Supply `noteAddressHash`, `tokenId`, `value`, `depositSecret` and metadata `0x0`. Check the ciphertext against `LabelRegistered`.
2. Simulate approvals one at a time. Append the first label hash to the list and rebuild its root. Before changing the registry, confirm that a swap using this root fails with `PoolVault_InvalidASPRoot`. The fork’s registry stub returns the new root and emits the supplied ciphertext on `registerLabel`. Keep all other contracts intact.
3. Prepare a fresh deposit proof for the destination shares with a new label. Fix the deposit calldata in a disposable contract and bind its address as the recipient of the withdrawal proof. Use [Uniswap v3](https://etherscan.io/address/0xE592427A0AEce92De3Edee1F18E0157C05861564#code) `exactInputSingle` on the WETH/USDC pair with fee 500. Send any excess to the swap submitter. Check the vault’s share balances before and after the transaction.
4. Recover both change and the new note from the same receipt using the sender’s account key. Check that the two labels differ. Append the second label hash and repeat the rejection check with the payment proof before updating the simulated root.
5. Pay the recipient and redeem as in the direct test. Verify the recipient’s note carries the second label. Match the payout address’s balance increase to the withdrawal event.

| Check | ETH to USDC | USDC to ETH |
| --- | ---: | ---: |
| Initial deposit | 0.1 ppETH | 150 ppUSDC |
| Shares redeemed for the swap | 0.08 ppETH | 120 ppUSDC |
| Swap input | 0.080240455801333642 ETH | 121.079133 USDC |
| Amount used for the new deposit | 119.061148 USDC | 0.080240456505357916 WETH |
| Excess paid to the swap submitter | 0.941427 USDC | 0.000639105070153551 WETH |
| New note | 118 ppUSDC | 0.08 ppETH |
| Private payment | 80 ppUSDC | 0.05 ppETH |
| Sender’s change from the payment | 38 ppUSDC | 0.03 ppETH |
| Recipient’s payout | 80.719422 USDC | 0.050150285755863605 ETH |

For ETH input, the test contract swapped the ETH it received from the router and called [PPRouterUSDC.depositExactShares](https://etherscan.io/address/0xe76E793d776c1e207aD7a7fa7C57d27420d85110#code). For USDC input, first buy test USDC on the fork with 0.12 ETH and approve the USDC router. The test contract called the USDC router to redeem, swapped into WETH and called [PPRouterETH.depositExactShares](https://etherscan.io/address/0x77613D670BB9fD48A9898D0eac8ebf21B566F960#code). Each swap and new deposit settled in one transaction. With the SDK, set `nativeMode: false` on the ETH router for USDC input. It then builds `depositExactShares`.

### Result

We checked the swap and payment calldata and logs for both registered addresses, the initial payer and the final payout address. None appeared. The swap publicly links the withdrawal to the new deposit. The recipient sees the new label. Timing, amounts or common gas funding can still link the parties.

The fork funded the gas accounts independently. It did not test live screening, ASP key rotation or the continued availability of the IPFS file. The ASP can stop either deposit as a Keyholder. The Servers rating covers the work of replacing the services while the ASP continues to approve deposits.

## Approval times

On 25 December 2026 we measured how long 48 deposits waited for the approved list. Only a public exit (ragequit) shows the label of a deposit. The sample therefore leans towards slow approvals.

1. Up to block 26,705,800 read `Deposited` and `Ragequit` of the PoolVault and `ASPRootUpdated` of the ASPRegistry. Match each `Ragequit` to its deposit by commitment. One of 49 has no matching deposit and is left out.
2. Hash each label with Poseidon. Fetch the lists by their IPFS identifiers and find the first one after the deposit that contains the hash. Search by halves, since public gateways refuse after a few hundred files. In the lists we read, no hash disappeared again.

The latest list contains 40 of the 48. Half of these waited at most 27 hours. The longest wait was 9.4 days, from this [deposit](https://etherscan.io/tx/0x32a294d6e550ee320fce2f1f29e21fd7ec67ca6255dd22eed4391a3819b49360) to this [list](https://etherscan.io/tx/0x2edaf0c7d2456d578474aeeab7d9cbd8197be5b611c3a7a73821cacdd7ecc26f).

## Hosts of the approved list

On 31 December 2026 we asked the public IPFS router who serves the latest list, `bafybeihbrsjnfc5nlkqhilrrhwcpavtmkbfoton2spi2d4htvwoe2skmwe` from block 26,753,108. Open `https://delegated-ipfs.dev/routing/v1/providers/<CID>` for the identifier. The answer named two nodes of Pinata and no one else. The latest list of 24 December and the one of 18 December above gave the same answer.

The registry posted 1,361 roots from 3 September 2026 to 1 January 2027, about 26 a day in the last week. A proof must use the latest one. The list holds hashes of private labels and random fillers, which Ethereum does not show. An older copy stops working with the next update.

## Public exit without 0xbow

On 31 December 2026 we made fresh deposits of 1 ETH on forks of Ethereum and took them out in public. The forks kept chain ID 1 and all contracts unchanged. The [release bundle v1.11.0](https://github.com/0xbow-io/privacy-pools-website-v2/releases/tag/v1.11.0) ran in Chromium with a test wallet at block 26,752,900, the script below at block 26,752,263. Every host of 0xbow was unreachable during the exits. For the deposits we answered two requests ourselves: the ASP's public key at `https://api-v2.0xbow.io/public-key` and the relayer's asset list at `https://v2.fastrelay.xyz/v1/details`.

### With the release bundle

| Situation | Result |
| --- | --- |
| Same tab as the deposit | "Exit a note" appears. The exit works. |
| New browser, same wallet | The app does not find the deposit, also after four minutes and several refreshes. |
| New browser, notes backup, PublicNode | "Exit failed: Registration check failed". PublicNode refuses old logs. |
| New browser, notes backup, NOWNodes | The import takes one to two minutes. The exit fails while NOWNodes refuses requests as too many. One of three runs got through, at its third attempt. |
| New browser, notes backup, archive node | The exit works at the first attempt, three minutes after opening the app. |

In the PublicNode and NOWNodes rows the endpoint served the logs up to the fork block. All other chain reads went to the fork, which also stood in for the archive node. PublicNode is the app's own choice for Ethereum. NOWNodes at `https://public-eth.nownodes.io` serves old logs without an account. You set an endpoint in the app's connection settings.

The app waits for [0xbow's event feed](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/sdk-provider.tsx#L3552-L3565) before it looks for deposits. It keeps the notes it found only as long as the tab is open. "Export Notes" under "Privacy & keys" saves them. "Import Notes" also starts the search on Ethereum. An [account key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/components/ragequit-modal-provider.tsx#L390-L392) alone cannot exit in public, since the owner's wallet must send the exit.

The exit pays yield shares. The app then asks for three more transactions: approve the shares, redeem them at Aave for WETH and unwrap that to ETH. After our exit the wallet held no shares and no WETH.

### With the SDK

You need the key of the depositing wallet, whose account was registered before the deposit. Extract [SDK 1.2.0](https://github.com/0xbow-io/privacy-pools-website-v2/raw/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/vendor/privacy-pools-v2-sdk-1.2.0.tgz) and run `npm install --ignore-scripts` inside `package`. Save the script below as `ragequit.mjs` in `package/dist`. The commands need a terminal on Linux or macOS. On Windows use WSL.

The exit needs the folder `ragequit` with three circuit files. The release bundle has it under `site/artifacts`. You can also take it from the [repository](https://github.com/0xbow-io/privacy-pools-website-v2/tree/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/public/artifacts/ragequit) (9.2 MB). Fetch the two large files from `https://media.githubusercontent.com/media/0xbow-io/privacy-pools-website-v2/ca2ebac2db9ccd799d7cc858e9488decbcbc71a5/public/artifacts/ragequit/`, since the raw link gives only a pointer.

1. Run `read -rs KEY; export KEY` and enter the private key of the depositing wallet. Nothing shows while you type.
2. Run `RPC=<your Ethereum node> ARTIFACTS=<folder that holds ragequit> node ragequit.mjs` to list your notes.
3. Repeat with `NOTE=<number from the list>` for a dry run, then with `SEND=1`.

The exit shows your account, the amount and the transaction that made the note. A note from a private transaction is marked, because its exit links your account to that transaction. The script covers ETH, USDC and USDT. It does not see payments to a payment request. We did not test USDT. If the script stops halfway, run it again with `SEND=1`. It then redeems the yield shares left in the wallet.

```js
// Takes one note of a Privacy Pools v2 account out in public (ragequit), with its private key, an Ethereum RPC and the saved circuit files.
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { createPublicClient, createWalletClient, encodeFunctionData, formatEther, formatUnits, getAddress, http, keccak256, parseAbi, parseEventLogs, pad, toBytes, toHex, zeroAddress } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { mainnet } from 'viem/chains'
import * as sdk from './index.js'

// Prints one plain line per error and never a key.
const stop = (text) => { console.error(text); process.exit(1) }
process.on('uncaughtException', (error) => stop(`Stopped: ${error.shortMessage ?? error.message}`))
const { RPC, KEY = '', ARTIFACTS, NOTE } = process.env
const SEND = process.env.SEND === '1'
const key = KEY.trim().replace(/^(0x)?/, '0x')
if (!/^https?:\/\/\S+$/.test(RPC ?? '')) stop('Set RPC to the http address of an Ethereum node.')
if (!/^0x[0-9a-fA-F]{64}$/.test(key)) stop('KEY is not a private key. It has 64 characters from 0-9 and a-f.')
const FILES = {
  'groth16_pkey.zkey': '044abe871b1b79fecb6b4ca6128d08a142d7ce8665f439032953bae92f6ab076',
  'groth16_vkey.json': 'ea987f112952f0eda4acd5cfe76ea6a3e8114467b1159207b1aedd8b1c631913',
  'ragequit_js/ragequit.wasm': '95108046f922d9cb08a1d4e42c88708af03233551a5e13a7118d7a6eff5d31c4',
}
for (const [file, hash] of Object.entries(FILES)) {
  const path = `${ARTIFACTS}/ragequit/${file}`
  if (!existsSync(path)) stop(`${path} is missing. Set ARTIFACTS to the folder that holds the folder ragequit.`)
  if (createHash('sha256').update(readFileSync(path)).digest('hex') !== hash) stop(`${path} is damaged. Download it again.`)
}

const vault = '0x0Eb42804BF897662aF851370eaeAdcDBEC1b97ed'
const WETH = '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2'
// The vault holds yield shares. Each zap turns them into the token at Aave.
const TOKENS = [
  { name: 'ETH', decimals: 18, token: WETH, share: '0x66051920D25af4E3596A8a46309F4D045F9D83B7', zap: '0x33c1eEf370bBb447414156CFc4fDABD434776EAf' },
  { name: 'USDC', decimals: 6, token: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', share: '0xC246aFb23482fF9596E9cee5f1f678eFe0EB1ad6', zap: '0x9Ea986BcDF6784D85B518b15bEEE1E65b585817B' },
  { name: 'USDT', decimals: 6, token: '0xdAC17F958D2ee523a2206206994597C13D831ec7', share: '0xA4cF419558Ef36CC6FfB666195684dC963910426', zap: '0xDC3D922df81FC7B7f58229431ED91acB0482f3A5' },
]
const abi = parseAbi([
  'function balanceOf(address) view returns (uint256)', 'function convertToAssets(uint256) view returns (uint256)', 'function approve(address, uint256) returns (bool)',
  'function redeemToUnderlying(uint256, address) returns (uint256)', 'function spentNullifiers(uint256) view returns (uint256)', 'function withdraw(uint256)',
  'event Deposited(uint256 outputCommitment, address indexed asset, uint256 depositedValue, address indexed caller)',
])
const START = 25884231n
const fromBlock = toHex(START)
const account = privateKeyToAccount(key)
const node = createPublicClient({ chain: mainnet, transport: http(RPC, { retryCount: 5, timeout: 60_000 }) })
const wallet = createWalletClient({ account, chain: mainnet, transport: http(RPC) })
if (await node.getChainId() !== 1) stop('RPC is not a node of Ethereum mainnet.')
const noLogs = (error) => stop(`The RPC refused to search the logs: ${error.details ?? error.message.match(/Details: (.*)/)?.[1] ?? error.message}\nUse an RPC that serves old logs, 10,000 blocks at a time.`)
if (!(await node.getLogs({ address: vault, fromBlock: START, toBlock: START + 999n }).catch(noLogs)).length) stop('The RPC returns no old logs. Use another one.')
const read = (address, functionName, ...args) => node.readContract({ address, abi, functionName, args })

// The account keys follow from one wallet signature, as in the app.
const addressHash = keccak256(toBytes(account.address))
const signature = await account.signTypedData({
  domain: { name: 'Standardized Secret Derivation', version: '1', verifyingContract: zeroAddress, salt: keccak256(toHex(sdk.APP_IDENTIFIER)) },
  primaryType: 'SecretDerivation',
  types: { SecretDerivation: [{ name: 'purpose', type: 'string' }, { name: 'addressHash', type: 'bytes32' }] },
  message: { purpose: 'This signature is used to deterministically derive application-specific secrets from your master seed. It is not a transaction and will not cost any gas.', addressHash },
})
const keys = sdk.KeystoreManager.fromSignature(
  { signature, signerAddress: account.address, addressHash, revocableKeyIndex: '0x0' },
  { cryptoService: new sdk.CryptoService() },
)

// 0xbow does not answer. The SDK then reads the notes from Ethereum logs.
const gone = async () => { throw new sdk.ASPUnavailable('offline') }
const notes = new sdk.NoteManager({})
const session = await sdk.PoolSessionBuilder.fromConfig({
  chainId: 1, rpcUrl: RPC, ownerAddress: account.address, deploymentBlock: fromBlock,
  circuitArtifactsDir: ARTIFACTS, aspPublicKey: pad('0x1'),
  deployment: {
    poolAddress: vault,
    entrypointAddress: '0xca1e072236D231130059eeA6Bfceb7F4e9a1F0C3',
    keystoreAddress: '0x6E463391c79b7e1A88eF26E0B023f9A6C9938a71',
    aspRegistryAddress: '0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0',
    relaySwapsAddress: '0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8',
  },
}).withKeystoreManager(keys).withNoteManager(notes)
  .withAspDataProvider({ getRoot: gone, getLeaves: gone, getLabelStatus: gone, getASPPublicKey: gone, getEventSnapshot: gone, getNoteEvents: gone })
  .withRelayerInteractor({ getRelayers: () => [], getChainDetails: gone })
  .create()
await session.discoverNotes({ fromBlock }).catch(noLogs)

// Lists every note of value whose nullifier the vault has not seen.
const notesOf = new sdk.NoteComputationService({ hashService: await sdk.PoseidonHashService.create(), cryptoService: new sdk.CryptoService() })
const open = []
for (const note of notes.getNotes()) {
  const nullifier = notesOf.computeNullifier(keys.getPrivateNullifyingKey(), note.commitment)
  if (BigInt(note.value) && !await read(vault, 'spentNullifiers', BigInt(nullifier))) open.push(note)
}
const find = (share) => TOKENS.find((t) => t.share === getAddress(share))
const show = async (t, shares) => t ? `${formatUnits(await read(t.share, 'convertToAssets', shares), t.decimals)} ${t.name}` : 'an unknown token'
console.log('account', account.address, 'has', open.length, 'open notes')
for (const note of open) {
  const { logs } = await node.getTransactionReceipt({ hash: note.txHash })
  note.deposit = parseEventLogs({ abi, eventName: 'Deposited', logs }).some((log) => log.args.outputCommitment === BigInt(note.commitment))
  note.text = await show(find(note.tokenId), BigInt(note.value))
  console.log(' ', note.commitment.slice(0, 10), note.text, note.deposit ? 'from a deposit' : `from the private transaction ${note.txHash}`)
}
// Shares in the wallet come from an exit that stopped halfway.
const left = []
for (const t of TOKENS) if (await read(t.share, 'balanceOf', account.address)) left.push(t)
for (const t of left) console.log('  in the wallet:', await show(t, await read(t.share, 'balanceOf', account.address)), 'as yield shares. The next run with SEND=1 redeems them.')
const note = open.find((n) => n.commitment.slice(0, 10) === NOTE)
if (NOTE && !note) stop('Nothing sent. No open note has this number.')
if (!note && !left.length) stop(open.length ? 'Nothing sent. Set NOTE to the number of a note, such as 0x12345678.' : 'Nothing to take out.')
if (note && !find(note.tokenId)) stop(`Nothing sent. The script does not know the token ${note.tokenId}.`)

// Makes the proof. The gas estimate runs the whole call, so a wrong proof fails here.
const { maxFeePerGas } = await node.estimateFeesPerGas()
let exit, gas = 0n
if (note) {
  exit = (await session.prepareRageQuit({ commitment: note.commitment })).ragequitTx
  gas = (await node.estimateGas({ account, to: exit.to, data: exit.data })) * 12n / 10n
  console.log('exit', note.text, 'to', account.address)
  if (!note.deposit) console.log('WARNING: this links your account in public to the private transaction above.')
}
const need = (gas + 700_000n) * maxFeePerGas // the steps after the exit took 332,000 gas
console.log('gas for all steps up to', formatEther(need), 'ETH')
if (await node.getBalance({ address: account.address }) < need) stop('Nothing sent. The account has too little ETH for gas.')
if (!SEND) stop('Nothing sent. Check the note, then repeat with SEND=1.')

const send = async (name, to, data, limit) => {
  const hash = await wallet.sendTransaction({ to, data, gas: limit })
  console.log(name, hash)
  if ((await node.waitForTransactionReceipt({ hash })).status !== 'success') stop(`${name} failed. Run the script again.`)
}
const call = (name, to, functionName, ...args) => send(name, to, encodeFunctionData({ abi, functionName, args }))
if (note) {
  await send('exit', exit.to, exit.data, gas)
  if (!left.includes(find(note.tokenId))) left.push(find(note.tokenId))
}
for (const t of left) {
  const before = await read(t.token, 'balanceOf', account.address)
  const shares = await read(t.share, 'balanceOf', account.address)
  await call('approve', t.share, 'approve', t.zap, shares)
  await call('redeem', t.zap, 'redeemToUnderlying', shares, account.address)
  const amount = await read(t.token, 'balanceOf', account.address) - before
  console.log('received', formatUnits(amount, t.decimals), t.token === WETH ? 'WETH, now unwrapping it to ETH' : t.name)
  if (t.token === WETH) await call('unwrap', WETH, 'withdraw', amount)
}
console.log('done')
process.exit(0)
```

It found all notes in 5 seconds and finished in under 30. An exit of 0.996622054721157296 ppETH gave 1.000000462686424782 ETH.

## Private withdrawal without 0xbow

On the fork at block 26,752,263 we withdrew 0.1 ppETH of a deposit to a fresh address. The registry, the vault, the verifiers and the routers stayed unchanged.

1. Read `latestIPFSCID()` of the ASPRegistry and fetch the file. The list `bafybeifawsklhlmhllm5qdb2pfzldseggxfpq52c3hltbl2hankmwpmzxm` has 13,385 entries. Its root equals `latestASPRoot()`.
2. Append `Poseidon(label)` of the deposit to the list and rebuild its root. Call `updateASPRoot(root, cid)` with any non-empty bytes as `cid`, such as `0x01`, as the address that posted the last one (`anvil_impersonateAccount`). This stands for 0xbow's last approval.
3. Create the session as above, with the ETH router as `withYieldDeployment`. Run `discoverNotes` while `getLeaves` still throws, or the SDK scans from block zero. Then return the extended list there and call `notes.updateNoteStatus(commitment, 'ACTIVE')`.
4. Call `session.yield.withdraw.prepareYieldWithdraw` with the fresh address as recipient. Send the result from a third address.

The fresh address received 0.100338999816547103 ETH. The transaction's logs do not name the depositor.

Without step 2 the deposit stays off the list and only the public exit remains. The run needed the list from a gateway of Pinata or Filebase. Two other public gateways refused us.
