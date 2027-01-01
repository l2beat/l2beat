# Requests of the local copy

Tested on 24 December 2026 with the app's previous release, commit 4b1fbc4, served from `localhost:8080`. To serve it, run `ipfs add --cid-version 1 -r dist` and `ipfs daemon --offline`, then open `http://<CID>.ipfs.localhost:8080`. The current release 1d258f8 [changes only fee code](https://github.com/tornado-dao/classic-ui/compare/4b1fbc421fbee5b9450e61f455c47686d70bb18a...1d258f8ecdbe0c5240207233086a1a81c1cd499b) in `store/fees.js` and `store/metamask.js`. On 31 December we repeated the tests of The Graph with its [rebuilt files](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-app.md) and made-up deposits in Chromium. The app behaved the same. On 1 January 2027 a second person repeated this file with 1d258f8 and found the same servers and headers.

A proxy answered in place of The Graph and the relayers and passed RPC reads to a node. No deposit or withdrawal was sent.

## Origin header

A browser adds the address of the page to each request. For the local copy that is `http://<CID>.ipfs.localhost:8080` in the `Origin` and `Referer` headers.

| Session | Servers contacted | What they get besides the CID |
| --- | --- | --- |
| Deposit, usual browser | The Graph, Pocket | the pool, the time, and for Pocket the depositing address |
| Withdrawal, Tor Browser 16.0.4 | The Graph, Pocket or MEV Blocker, every registered relayer with at least 500 TORN staked and a host name | the pool, the time and for the chosen relayer the withdrawal |

Tor Browser opens the local copy once `network.proxy.no_proxies_on` in `about:config` is `localhost:8080, .localhost:8080`. The app [asks each registered relayer for its status](https://github.com/tornado-dao/classic-ui/blob/1d258f8ecdbe0c5240207233086a1a81c1cd499b/store/relayer.js#L281-L293) when you open the Withdraw tab. It switches from Pocket to MEV Blocker when Pocket does not answer.

Setting `network.http.sendRefererHeader` and `network.http.sendOriginHeader` to 0 in Tor Browser removes `Referer` only. `ipfs routing findprovs -n 100 <CID>` found ten nodes that announce the copy, and five on 1 January 2027. Nodes set up as we advise do not announce it, which leaves the number of users unknown.

## Quiet deposit session

1. Use Firefox with uBlock Origin 1.78.2. Enter the filter `*$3p,from=localhost,to=~ethereum-rpc.publicnode.com` under My filters and choose Apply changes.
2. Open the app. Without the filter it contacted The Graph and Pocket. With the filter it contacted no one and reported that its RPC endpoints are down.
3. Set `https://ethereum-rpc.publicnode.com` as RPC, connect a wallet whose address holds more than 0.1 ETH and start a 0.1 ETH deposit. The app passed the transaction to the wallet. Only PublicNode received a request.

The app does not use PublicNode by itself. The withdrawal session therefore reaches none of the servers that saw the deposit.

## Missing deposit

1. Make a note with the app and add its deposit to 3,000 made-up ones that are newer than the copy's own list.
2. Paste the note in Tor Browser while The Graph returns all deposits. The app finds the deposit and asks The Graph for the withdrawals.
3. Leave that deposit out of the answer. The app stops with "no related deposit" and asks nothing more.
4. Leave out another deposit. The app continues as in step 2.

The Graph can thus test one suspect per attempt. With an own node set in the app, the deposits still come from The Graph.

Another change to the answer picks out one deposit without an error for its owner. We ran it on 31 December 2026 with the files of release 1d258f8 and made-up deposits. We publish the steps once the app checks the list against the pool before it searches for your note.

## Newer deposits without The Graph

On 25 December 2026 we ran the app's own event update for the 0.1 ETH pool in Chromium. Start it in the console with `$nuxt.$store.dispatch('application/updateEvents', {netId: 1, currency: 'eth', amount: '0.1', type: 'deposit'})`. The copy ships 45,317 deposits up to block 24,039,277. A provider stood in for a node on this computer.

| The Graph | Ethereum endpoint | Deposits after the update |
| --- | --- | --- |
| false: no deposits, a block about 110 behind the newest | PublicNode | 45,328 |
| blocked | PublicNode | none, since it refuses every request for old logs |
| blocked | node that rejects ranges past the newest block | 45,317 |
| blocked | node that accepts them | 80,197, in 14 seconds |

The scan counts deposits in the blocks where two steps meet twice. On 1 January 2027 the first withdrawal after such a scan stopped with "Invalid Root". A second attempt in the same session worked.

The app needs the newest deposits for older notes too. On 31 December it built the proof tree for a deposit from its own list while The Graph returned no newer ones. The pool did not know the root and the app stopped with "Invalid Root".

With a false answer the app reads only the blocks after the one The Graph names. When The Graph is blocked, the app [scans in steps](https://github.com/tornado-dao/classic-ui/blob/1d258f8ecdbe0c5240207233086a1a81c1cd499b/services/events.js#L352-L356) that end past the newest block. [Geth 1.17.12](https://github.com/ethereum/go-ethereum/blob/v1.17.12/eth/filters/api.go#L40) and [Nethermind 2.3.0](https://github.com/NethermindEth/nethermind/blob/2.3.0/src/Nethermind/Nethermind.JsonRpc/Modules/Eth/EthRpcModule.cs#L1164) reject the last step. The app then drops the whole scan.

On 31 December we blocked The Graph and every other host except one public endpoint without an account. We tried Pocket and MEV Blocker, both on the app's list, and NOWNodes. The app kept its 45,317 deposits each time. Pocket and NOWNodes reject ranges past the newest block. With each of the three, part of the log requests failed.

Tornado CLI can [read deposits from an Ethereum node alone](https://github.com/tornado-dao/tornado-cli/blob/dcfa120d172d2dce4b543f9febe49b6b1c807c03/cli.js#L1533-L1549) and ends at the newest block. The [recovery steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-recovery.md#with-tornado-cli-and-an-ethereum-node) show a full withdrawal.

## Fee after switching the relayer

On 31 December 2026 we pasted a 0.1 ETH note while a relayer with a fee of 0.35% was selected. The app offered 0.000509 ETH, which is 0.1 ETH minus "Tokens to receive" in the withdrawal settings. "Total fee" there already shows the new relayer. Another relayer with 0.47% left this amount unchanged, also after pasting the same note over it. After clearing the field and pasting the note again the app offered 0.000635 ETH. A relayer refuses a fee below its own estimate.
