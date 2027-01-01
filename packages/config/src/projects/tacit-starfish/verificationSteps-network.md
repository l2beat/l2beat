# Local copy of tacit.wei

Tested on 31 December 2026 with the reviewed page, SHA-256 `188fcde2e20982cc0582955c0b74a5482778dbf5ee254e0baef2ed35a6797e84`, unless a line names an earlier day. No payment was sent.

## Two copies of one file

1. Save the page as "Web Page, HTML only". In IPFS Desktop set CID Profile to "Modern CIDv1 (unixfs-v1-2025)" and import the file. The CID must be `bafkreiayr7g6fyqjqlgalauvlqfxjjkie54nx5poevhaxlxs5u22m6l6qq`. It contains the file's SHA-256. Your own Ethereum node returns the same file with `cast call 0x000000007B0abD51C00a2f8ECfC625d983FD1eCA "html()(string)" --rpc-url <node> --json | jq -j '.[0]' > tacit.html`.
2. Open `http://127.0.0.1:8080/ipfs/<CID>` in the usual browser. On 1 January 2027 MetaMask 13.61.1 announced itself there in Firefox 150 and WalletConnect showed its pairing code. On the saved file neither worked.
3. Open the saved file in Tor Browser.

| Copy | `Origin` header that each server receives |
| --- | --- |
| IPFS Desktop | `http://127.0.0.1:8080` |
| Saved file | `null` |
| Website | `https://tacit.wei.limo` |

In Chromium the saved file sent `null` to Tacit's forwarders and to every Ethereum endpoint. With the forwarders blocked, the three Nostr relays received it too. The [forwarder](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/worker-relay/src/lib/evm-pool-forwarder.js#L98) does not pass the header on to the leader. Tacit runs both and can match them by time.

Deposits from one copy and withdrawals from the other carry different values. Both values are rare next to the website's. A server that sees both sessions can guess that they belong together.

## False pool rate

We called the page's own [send function](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/dapp/starfish/wallet/starfish-v2-wallet.js#L2562-L2612) with made-up notes. It is exported under `__test`. A stub wallet and mock answers for `readEach` replace the network. The [rate check](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/dapp/starfish/wallet/starfish-v2-wallet.js#L251-L269) compares only the endpoints' answers with each other.

| Answers for the rate | Shown | Taken from the balance |
| --- | --- | --- |
| All true | 0.1 ETH | 0.1 ETH |
| One false | refused | – |
| All one ninth of the true rate | 0.1 ETH | 0.9 ETH |

A withdrawal with these false answers also took 0.9 ETH. With "Trust only my own node" the page [asks only your node](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/build/tacit-v2-dapp/src/entry.js#L63-L65) for the rate. The same test with one true answer took 0.1 ETH.

The rate never falls below 1. A page that refuses lower values would limit the loss to 0.77% today.

## Own node

1. We opened the saved file in Tor Browser 16.0.1, from `archive.torproject.org`, with "Trust only my own node" and a node on this computer. By default the page showed "Not verified" and no request reached the node.
2. We set `network.proxy.no_proxies_on` in `about:config` to `127.0.0.1:8545` and ticked LAN under Default in NoScript's options. The page showed "Verified by your node".
3. In Chromium we loaded a saved settings file into the page opened from disk. Once the first check had finished, the page asked only the own node and Tacit's forwarders. Until then it had asked its default endpoints.
4. Geth 1.17.12 with `--http.corsdomain "null,http://127.0.0.1:8080"` sent the header that lets a browser read the answer to both copies and to no other address.

Tor Browser clears the NoScript tick at every start. Wait until the page shows "Verified", then ten more seconds, before you load the settings. The page [reuses a read for four seconds](https://github.com/z0r0z/tacit/blob/14a7d928a515a985a41998ef601b5827820ed89b/build/tacit-v2-dapp/src/entry.js#L121). Loaded sooner, it shows "Verified by your node" without asking your node.

## Servers the page picks

The app reads the chain from Tacit's Ethereum endpoint, three public ones and those in an onchain registry. It rebuilds every block from Ethereum's logs and compares the result with the chain contract. The endpoints also report what a pool share is worth. Before an ETH withdrawal the app asks one of them whether the recipient address runs code.

If no forwarder answers, public Nostr relays carry the sealed requests. If these fail too, the app reads fees from the leader directly and asks you before it sends a payment that way.

You can add a leader by its URL. The app contacts it directly. Tacit's node also passes waiting payments to a second leader. That leader publishes no address you could add.
