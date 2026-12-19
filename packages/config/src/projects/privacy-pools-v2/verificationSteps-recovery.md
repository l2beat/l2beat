# Checking recovery in Privacy Pools v2

We rebuilt the pool and account trees from Ethereum logs. On a fork, we simulated deposit approval and tested a ppETH payment, recovery and redemption. The rated path also includes a swap that gives the payment a new deposit label.

## Retrieve the list independently

1. Pin Ethereum reads to [block 26,659,296](https://etherscan.io/block/26659296) on 18 December 2026. Match the last [ASPRootUpdated](https://etherscan.io/tx/0xf106818b04e2d4eed7ebf0e305f1b3ecfa022bcee0be2e40a192c3d404cc6319#eventlog) with [ASPRegistry.latestASPRoot()](https://etherscan.io/address/0x259C0BEa1d783c202509BD3b2688d23b8AEf58B0#readProxyContract). The event contains the IPFS identifier as UTF-8 bytes.
2. Save the [published file](https://gateway.pinata.cloud/ipfs/bafybeifxxclgymc5oahwiy5uimhjyrof7qoxnrwgatevf67gbrepvcldgi) as `list.json` without reformatting it. Run `ipfs add --offline --only-hash --cid-version=1 -Q list.json`. The result must match the event identifier below.
3. Parse the first row as 11,129 decimal integers in order. This count includes padding. Rebuild the LeanIMT with Poseidon over ordered pairs, carrying odd nodes unchanged.

## Check the released SDK

The [website](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/services/sdk-setup.ts#L482-L521) uses an HTTP provider. Its [provider list](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/services/sdk-setup.ts#L668-L679) does not select the SDK’s optional IPFS reader.

In [SDK 1.2.0](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/vendor/privacy-pools-v2-sdk-1.2.0.tgz), inspect `verifyBytesAgainstCID`, `IpfsASPDataProvider.getLeaves` and `IPFSLeavesPayloadSchema` in `package/dist/index.cjs`.

- The reader compares the SHA-256 hash of the file bytes with the digest of the UnixFS root node. Those differ for this file.
- The schema expects an object with a `leaves` array. The published file is an array of tree levels.

Extract the archive and install its dependencies with `npm install --ignore-scripts` inside `package`. Put `list.json` and this script beside `index.cjs` in `package/dist`. Run `node check.mjs`. The first check reproduces the reader error. The remaining checks supply the first row directly, verify membership against the pinned root and reject an incomplete list.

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

## Check which payments need a backup

Restore a fresh SDK instance from the [account key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/services/account-key.ts#L19-L74). Pass its address, signature, the Keccak hash of the address bytes and initial revocable key index `0x0` to `KeystoreManager.fromSignature`.

1. With a disposable account, generate one direct note and one [five-slot payment request](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/components/payment-request-modal-provider.tsx#L1752-L1778). Use `generateNoteData` for the first and `generatePaymentRequestNoteData` with the first slot for the second.
2. Start with empty storage. Give `NoteDiscoveryService.scanCatchAll` both decoded notes, their hints, the account address and its private viewing key. Only the direct note matched. Its commitment and nullifier matched the originals. Another account found neither note.
3. Run `scanPaymentRequests` with `getScannableRequests()`. It found the second note only after loading the saved request record. Clearing its `noteSecretsMap` made the scan fail again.

The [shared link](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/services/payment-request-codec.ts#L1001-L1027) replaces the note secrets with placeholders. Save the [request backup](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/components/payment-request-modal-provider.tsx#L786-L796) for requests that hide your address. This also applies if you include your address without [registering a viewing key](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/components/payment-request-modal-provider.tsx#L1659-L1686). We tested SDK storage recovery, not the browser’s file import.

## Test a direct payment on a fork

Fork Ethereum at block 26,659,296 with chain ID 31337. Use fresh test accounts with no code. Advance the timestamp by 12 seconds per transaction. Use SDK 1.2.0 directly without the website or its services.

Use the [release artifacts](https://github.com/0xbow-io/privacy-pools-website-v2/tree/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/public/artifacts) for `deposit`, `transact_1x2` and `transact_1x1`. Check the WASM and proving keys against their Git LFS hashes. Generate each proof with `WitnessPreparationService` and snarkjs 0.7.5. See the [verifier checks](./verificationSteps-20.10.2026.md).

1. Create two account keys using the [wallet signature](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/services/sdk-setup.ts#L220-L269). For each account, call `Keystore.setAuthPolicy` then `setViewingKey`. Read back both keys through `viewingKeys`. Extend the rebuilt trees after each transaction.
2. Call `PPRouterETH.depositExactSharesNative` with 0.2 ETH, a fresh label and empty ASP data. Request 0.1 ppETH and let the router refund the excess ETH. Recover the note from the vault’s `Note` event in a fresh SDK instance. Check its commitment timestamp and confirm `spentNullifiers` is zero for its nullifier.
3. Prepare a payment of 0.06 ppETH to the second account with 0.04 ppETH change. Use the recipient’s onchain viewing key. Set a separate transaction sender as processor, with empty data and zero public withdrawal. Use a test approval tree containing a dummy leaf followed by the deposit label hash.
4. **Check the approval boundary.** The unmodified vault rejected this proof with `PoolVault_InvalidASPRoot`. On the fork only, replace the registry with a stub returning the test root. Keep the vault, verifiers, routers and Aave contracts unchanged.
5. Submit the same proof to `PoolVault.transact`. The vault’s ppETH balance stayed constant. The input nullifier was marked spent. Repeating the call failed with `PoolVault_CommitmentAlreadyUsed`. Restore each account separately from its account key and the receipt. Check both output amounts.
6. Redeem the recipient’s entire note through `withdrawToUnderlying` with a zero-value change note. Name the ETH router as processor and encode a fresh payout address, zero fee recipient, zero fee and zero gas funding. Use a separate submitter. The vault lost exactly 0.06 ppETH. The address gained 60,180,341,851,000,232 wei, matching `WithdrawnToUnderlying`. The payout varies with Aave yield.

## Check what the router accepts

Open the [withdrawal in block 26,301,248](https://etherscan.io/tx/0x46ba8b71b6f85fc63f5066a6666900bcf0f1aa67a7eecfee3c1a367a1f0f97dc#eventlog). The sender called [PPRouterETH.withdrawToUnderlying](https://etherscan.io/address/0x77613D670BB9fD48A9898D0eac8ebf21B566F960#code) directly. In `WithdrawnToUnderlying`, the recipient matches the sender and the relay fee is zero. The proof names the router as the processor because the router calls the vault.

The receipt cannot tell us how the sender obtained the note, list, state or proof. The [released app](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/components/withdraw-modal-provider.tsx#L4504-L4518) requests a relayer quote.

## Check an Ethereum reshield

In [block 26,650,573](https://etherscan.io/tx/0x083d5310c8d92711361f31fc073c22af4bec4f4364ef80ea18e6307905c20356#eventlog), `PoolVault.Transacted` records ppUSDC leaving the pool. In the same receipt, `PPRouterETH.Deposited` and `PoolVault.Deposited` agree on 29,412,110,914,950,821 ppETH base units.

Call [RelaySwaps.executeUnwrapped](https://etherscan.io/address/0xd0395c08DD8eA7671a7A65bDca8E473e8E8260a8#code) with the original transaction input, zero value and sender `0x0000000000000000000000000000000000001234` using `eth_call`. At block 26,650,572 it succeeded. At 26,650,573 it returned `PoolVault_CommitmentAlreadyUsed`. Another sender could submit the prepared route. The receipt cannot establish how the route was obtained or whether the ASP approved the new label.

## What remains open

Build a fresh swap without 0xbow’s services or the LI.FI API. Check whether the ASP accepts the new deposit and publishes its label hash. The ASP’s discretion belongs under Keyholders. Check that funding gas and submitting each transaction preserve the separation between depositor and recipient. The fork supplied gas independently to each test account.
