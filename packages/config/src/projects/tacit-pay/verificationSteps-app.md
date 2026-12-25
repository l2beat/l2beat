# Saved page and second account

Tested on 24 December 2026 with accounts without funds. No payment was sent. The sign-in ran in Tor Browser 16.0.1, the `Origin` test in 16.0.4.

## Hash of the saved page

1. Open [anon.wei.limo](https://anon.wei.limo/) and save it as "Web Page, HTML only".
2. Import the file in IPFS Desktop. The CID must be `bafkreib3ssvzqaywi4dvmnc525km2ijn3zlqm7qo7fo44fjr7sxm7xu4ba`. On the command line use `ipfs add --only-hash --cid-version=1 --chunker=size-1048576 -Q anon.html`.
3. The file's SHA-256 is `3b94ab980316470756345dd754cd212dde57067e0ef95dce1531fcaecfde9c08`.

The same bytes come out of the [contract](https://etherscan.io/address/0x0000000d42137547140b0812E1178F025e08bc49#readContract#F15) through your own Ethereum node:

```sh
cast call 0x0000000d42137547140b0812E1178F025e08bc49 "html()(string)" --rpc-url <node> --json | jq -j '.[0]' > anon.html
```

A [rebuild](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/deploy/repin.sh) from the public source gives the same hash. Run `npm ci` first. On Linux the script stops with a `sed` error after it has written the page.

## Second account in Tor Browser

1. Run `openssl rand -hex 32` and keep the result. It is the only key to the second account.
2. Open the saved file in Tor Browser. Under Sign in choose "Paste a key instead" and paste the key. The page shows a red warning about its address, which concerns wallet signatures.
3. The page opens the account, reads the pool's history and offers a withdrawal through the relay with its fee.

A Tacit address pasted into Send is [read on your device](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L6102-L6166). No server learns that the payment goes to your second account.

| Session | What RPC endpoints and the relay can see |
| --- | --- |
| First account, usual browser | your IP address, your wallet, the first account's deposit addresses |
| Second account, Tor Browser | an address of the Tor network, the second account's deposit addresses, your recipient |

Requests also name the copy they come from in the `Origin` header. Mock servers read `http://127.0.0.1:8080` from the copy in IPFS Desktop and `null` from the saved file in Tor Browser. The website sends `https://anon.wei.limo`. Few people send the first two values.

## Limits of a wallet account

A wallet does not connect to the saved file. In Firefox 150 WalletConnect refused this page as a file, and MetaMask did not appear on Starfish's page as a file. Both connected to a page served from `http://127.0.0.1`.

Tor Browser opens the page from a local IPFS node once `network.proxy.no_proxies_on` in `about:config` is `127.0.0.1:8080`. WalletConnect works there. The page then [asks its RPC endpoints](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L4234-L4238) about the wallet account you signed in with. Your wallet app asks its own provider about that account next to your others. Together they can connect your first wallet to your recipient.
