# Checking recovery in Privacy Pools v2

The published approval data and a self-submitted ETH withdrawal can both be checked independently. Neither establishes that a user with only an exported account key can complete the full payment without 0xbow.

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

## Check what the router accepts

Open the [withdrawal in block 26,301,248](https://etherscan.io/tx/0x46ba8b71b6f85fc63f5066a6666900bcf0f1aa67a7eecfee3c1a367a1f0f97dc#eventlog). The sender called [PPRouterETH.withdrawToUnderlying](https://etherscan.io/address/0x77613D670BB9fD48A9898D0eac8ebf21B566F960#code) directly. In `WithdrawnToUnderlying`, the recipient matches the sender and the relay fee is zero. The proof names the router as the processor because the router calls the vault.

The receipt cannot tell us how the sender obtained the note, list, state or proof. The [released app](https://github.com/0xbow-io/privacy-pools-website-v2/blob/b04611f6388424a2bf82442952dc0ff3ec4a6c9f/components/withdraw-modal-provider.tsx#L4504-L4518) requests a relayer quote.

## What remains open

Start with an exported test account key and empty local storage. Block 0xbow’s servers while keeping the ASP’s onchain approval policy unchanged. Recover the notes, viewing keys and both the state and Keystore trees from Ethereum. Verify the approval list against the current root. Reproduce the swap and wait for the new deposit’s approval. Submit the private payment and redemption independently. Check the recipient’s balance and whether funding gas or submitting the proof reveals the link the payment should hide.
