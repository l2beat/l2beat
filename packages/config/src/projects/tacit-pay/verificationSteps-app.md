# Saved page and account from a key

Tested on 24 December 2026 with accounts without funds, unless a section names another day. No payment was sent on Ethereum. The sign-in ran in Tor Browser 16.0.1, the `Origin` test in 16.0.4.

## Hash of the saved page

1. Open [anon.wei.limo](https://anon.wei.limo/) and save it as "Web Page, HTML only".
2. Import the file in IPFS Desktop. The CID must be `bafkreib3ssvzqaywi4dvmnc525km2ijn3zlqm7qo7fo44fjr7sxm7xu4ba`. On the command line run `ipfs init` once, then `ipfs add --only-hash --cid-version=1 --chunker=size-1048576 -Q anon.html`.
3. The file's SHA-256 is `3b94ab980316470756345dd754cd212dde57067e0ef95dce1531fcaecfde9c08`.

The same bytes come out of the [contract](https://etherscan.io/address/0x0000000d42137547140b0812E1178F025e08bc49#readContract#F15) through your own Ethereum node:

```sh
cast call 0x0000000d42137547140b0812E1178F025e08bc49 "html()(string)" --rpc-url <node> --json | jq -j '.[0]' > anon.html
```

## Rebuild the page

On 9 November 2026 we rebuilt the page from commit `bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986` with the script [repin.sh](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/deploy/repin.sh). It minifies the readable `page.html`. Our notes record 415,902 bytes, equal to `html()` of the contract. We kept no log of that run. On 1 January 2027 a second person repeated it with the commands below and got the same bytes.

```sh
git clone https://github.com/ERC8244/dapps && cd dapps
git checkout bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986
npm ci --ignore-scripts
sh tacit-pay/deploy/repin.sh
sha256sum tacit-pay/dapp/page.min.html
```

The commit already holds a minified page with the same hash. Delete it before you start, to be sure that you compare your own build. On Linux the script stops with a `sed` error after it has written the page.

## Account in Tor Browser

1. Run `openssl rand -hex 32` and keep the result. It is the only key to the account.
2. Open the saved file in Tor Browser and choose Ethereum at the top. Under Sign in choose "Paste a key instead" and paste the key. The page shows a red warning about its address, which concerns wallet signatures.
3. The page opens the account, reads the pool's history and offers a withdrawal through the relay with its fee.

Requests name the copy they come from in the `Origin` header. Mock servers read `http://127.0.0.1:8080` from the copy in IPFS Desktop and `null` from the saved file in Tor Browser. The website sends `https://anon.wei.limo`. Few people send the first two values.

## Quiet deposit

Tested on 31 December 2026 in Chromium with the reviewed page at `http://127.0.0.1:8080/ipfs/<CID>` and a test wallet on a fork of Ethereum.

1. We blocked every other server the page knows. At start the page then reached no one.
2. Under Endpoints we set `https://public-eth.nownodes.io` as own Ethereum node, `none` as relay and `https://gateway.pinata.cloud/ipfs/bafybeia4yvn2zoggvgpjwg5vpwpt6aivjbcm6tgzxoxsukao2nm5yyypfy/` as mirror of the proving files.
3. We chose Ethereum at the top. Without signing in we shielded 0.11 ETH to the address of an account from a random key. The page [makes the deposit with a throwaway key](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L6090-L6096). On the fork it had the two outputs and memos of any other anon.wei deposit.
4. The page sent 15 requests to NOWNodes and 2 to Pinata. The wallet passed the transaction to its own provider. A comment in the page says that Pinata refused these files in October 2026. If it does so again, the page cannot make the deposit and nothing leaks.
5. In an earlier run on a fork, the saved file opened with the random key and showed the 0.11 ETH.

Without this setting the page and its two registries use neither NOWNodes nor Pinata. The withdrawal session in Tor Browser therefore reaches none of the servers that saw the deposit.

| Session | Servers | What they can see |
| --- | --- | --- |
| Deposit, usual browser | NOWNodes, Pinata | your IP address, the copy, the time |
| Withdrawal, Tor Browser | relay, public RPC endpoints, mirrors of the proving key | an address of the Tor network, the copy, the account's deposit addresses, your recipient |

We checked the uBlock Origin rule `*$3p,from=127.0.0.1,to=~public-eth.nownodes.io|~gateway.pinata.cloud` with the add-on's filter engine. It let the two servers and the local copy through and blocked the relay, the default endpoints, the other mirrors and WalletConnect.

## Limits of a wallet account

A wallet does not connect to the saved file. In Firefox 150 WalletConnect refused this page as a file, and MetaMask did not appear on Starfish's page as a file. Both connected to a page served from `http://127.0.0.1`.

Tor Browser opens the page from a local IPFS node once `network.proxy.no_proxies_on` in `about:config` is `127.0.0.1:8080`. WalletConnect works there. The page then [asks its RPC endpoints](https://github.com/ERC8244/dapps/blob/bf39cc0b4d8c5eabdcd76f8b0672ec97b645a986/tacit-pay/dapp/page.html#L4234-L4238) about the wallet account you signed in with. Your wallet app asks its own provider about that account next to your others. Together they can connect your first wallet to your recipient.
