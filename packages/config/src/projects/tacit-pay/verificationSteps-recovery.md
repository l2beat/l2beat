# Withdrawal without Tacit

On 31 December 2026 a private balance left the pool with every server of Tacit out of reach. We ran the [reviewed page](https://etherscan.io/address/0x0000000d42137547140b0812E1178F025e08bc49#readContract#F15) in Chromium on a local fork of Ethereum from block 26,752,291. All keys were fresh.

## Withdraw from another wallet

1. Fork Ethereum with Anvil 1.8.6 and `--chain-id 1`. [Save the page](./verificationSteps-app.md) and serve it at `http://127.0.0.1:<port>/ipfs/bafkreib3ssvzqaywi4dvmnc525km2ijn3zlqm7qo7fo44fjr7sxm7xu4ba`. Block all other hosts except the source of the proving key.
2. Choose Endpoints. Enter the fork as your own Ethereum node and `none` as relay for each chain. Save and choose Ethereum at the top.
3. Make a key with `openssl rand -hex 32`. Choose "Sign in" and "Paste a key instead". Copy the `tacit1…` address under the account button and sign out. Shield 1 ETH from a first wallet to it.
4. Open the page in a new browser profile with the same endpoints. Sign in with the key. Open "Rebuild from the chain" under Activity and choose "Rebuild".
5. Connect a second wallet. Withdraw 0.1 ETH to a fresh address.

The page showed 1 ETH after the rebuild. The second wallet sent the withdrawal and paid the gas, about 411,000 units. The recipient got exactly 0.1 ETH. The first wallet took no part.

If the relay is still set, the page [offers your wallet](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L5564-L5575) once the relay stops answering. The second wallet needs ETH that has no link to your deposit. Our test wallet was a script in the page that signs with a local key. [Wallets on a local copy](./verificationSteps-app.md#limits-of-a-wallet-account) covers real ones.

## Sources of the proving key

Each row is one withdrawal of 0.1 ETH in a new browser profile. The first is the run above. The page takes a file from any source only if its SHA-256 matches the [hash in the page](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L3152-L3159).

| Source | Hosts the page reached for it | Time to the transaction |
| --- | --- | --- |
| IPFS gateway of Filebase | `ipfs.filebase.io` | 13 s |
| [Copy in contracts](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L3409-L3418) on the test network Base Sepolia | `base-sepolia-rpc.publicnode.com` | 69 s |
| [Your own files](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L8691-L8711) | none | 11 s |

The page tries `tacit.finance`, Filebase, `ipfs.orbitor.dev` and the contracts in turn. For the last row we downloaded `transact.wasm` and `transact_final.zkey` from [Tacit's repository](https://github.com/src-company/tacit/tree/389dd680cf18541eca1c0de922368fde2f5596f5/dapp/evm-pool) beforehand. On that day Filebase was the only provider of the files that a public IPFS index listed. Load both under Proving, "How proving works", "or load the two files from disk".

## Time to read the pool

An unused account read all events of the pool from the fork in under 5 seconds. Through a node that serves 1,500 blocks per request it took 53. For that we set the fork as own node and `none` as catch-up registry.

The page's own [public nodes](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L3142-L3148) serve at most 10,000 blocks per request. A new browser showed recent notes after 38 seconds on one day and 97 on another, then it reads the older history. It had read 48% after 406 and 338 seconds, when we stopped. At that pace the whole history takes about 14 minutes. An older note appears only then.

"Rebuild from the chain" also reads Base and Robinhood Chain. With their public nodes in reach it was not done after 4 minutes. You can withdraw on Ethereum without that button as soon as the balance shows.
