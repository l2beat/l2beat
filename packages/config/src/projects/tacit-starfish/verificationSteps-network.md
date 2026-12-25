# Local copy of tacit.wei

Tested on 24 December 2026 with the reviewed page, SHA-256 `4e966f5265fb3f13d3f03abce64d6bde37f52fa5e24969b9bda3178216f4c756`. Mock servers answered in place of the real ones. No payment was sent.

## Two copies of one file

1. Save the page as "Web Page, HTML only". In IPFS Desktop set CID Profile to "Modern CIDv1 (unixfs-v1-2025)" and import the file. The CID must be `bafkreicoszxvezp3h4j5h4b2xtte2266g72s7jpcjfu3tpndc6bbn5ghky`. It contains the file's SHA-256. Your own Ethereum node returns the same file with `cast call 0x00000009DaFf44d0496AA5E2C3c0eF133B2E4Abb "html()(string)" --rpc-url <node> --json | jq -j '.[0]' > tacit.html`.
2. Open `http://127.0.0.1:8080/ipfs/<CID>` in the usual browser. MetaMask 13.61.1 announced itself to the page and WalletConnect showed its pairing code. On the saved file neither worked in Firefox 150.
3. Open the saved file in Tor Browser 16.0.4.

| Copy | `Origin` header that each server receives |
| --- | --- |
| IPFS Desktop | `http://127.0.0.1:8080` |
| Saved file | `null` |
| Website | `https://tacit.wei.limo` |

Deposits from one copy and withdrawals from the other carry different values. Both values are rare next to the website's. A server that sees both sessions can guess that they belong together.

## False pool rate

We called the page's own [send function](https://github.com/z0r0z/tacit/blob/623bb29f62b0f6029f15a47416fa394b94ec3301/dapp/starfish/wallet/starfish-v2-wallet.js#L1865-L1899) with made-up notes. It is exported under `__test`. A stub wallet and mock answers for `readEach` replace the network. The [rate check](https://github.com/z0r0z/tacit/blob/623bb29f62b0f6029f15a47416fa394b94ec3301/dapp/starfish/wallet/starfish-v2-wallet.js#L197-L232) compares only the endpoints' answers with each other.

| Answers for the rate | Shown | Taken from the balance |
| --- | --- | --- |
| All true | 0.1 ETH | 0.1 ETH |
| One false | refused | – |
| All one ninth of the true rate | 0.1 ETH | 0.9 ETH |

With "Trust only my own node" the page [asks only your node](https://github.com/z0r0z/tacit/blob/623bb29f62b0f6029f15a47416fa394b94ec3301/build/tacit-v2-dapp/src/entry.js#L58-L61) for the rate. The same test with one true answer took 0.1 ETH.

On 25 December 2026 we opened the saved file in Tor Browser 16.0.4 with that setting. A mock node on this computer passed calls to our own provider and accepted requests from any page. By default the page showed "Not verified" and no request reached the node. Wait 15 seconds after opening the page before you save the setting. Until then the page can reuse its last read and show "Verified by your node" too early.

We then added the node's address, such as `127.0.0.1:8545`, to `network.proxy.no_proxies_on` in `about:config`. In NoScript's options we ticked LAN under Default. Tor Browser clears that tick at every start. The page showed "Verified by your node" and asked no other Ethereum endpoint. It still asked Tacit's server for its state and fees. In Chromium, loading a saved settings file into the page opened from disk had the same effect. Until then the page had asked its default endpoints. A second endpoint in the file switched the setting off. A real node must also accept requests from a browser page, in Geth with the command line option `--http.corsdomain`.

The rate never falls below 1. A page that refuses lower values would limit the loss to 0.75% today.
