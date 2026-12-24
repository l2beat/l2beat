# What servers learn from the local copy of Tornado Cash

Tested on 24 December 2026 with the [reviewed copy](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-app.md) served from `localhost:8080`. Mock servers answered in place of the real ones. No deposit or withdrawal was sent.

## The local copy names itself

A browser adds the address of the page to each request. For the local copy that is `http://<CID>.ipfs.localhost:8080` in the `Origin` and `Referer` headers.

| Session | Servers contacted | What they get besides the CID |
| --- | --- | --- |
| Deposit, usual browser | The Graph, Pocket | the pool, the time, and for Pocket the depositing address |
| Withdrawal, Tor Browser 16.0.4 | The Graph, Pocket, MEV Blocker, a relayer | the pool, the time and the withdrawal |

Tor Browser's settings for these headers remove `Referer` only. A walk of the IPFS network found ten nodes that announce the copy. Nodes set up as we advise do not announce it, which leaves the number of users unknown.

## Keep the deposit session quiet

1. Use Firefox with uBlock Origin 1.78.2 and the filter `*$3p,from=localhost,to=~ethereum-rpc.publicnode.com`.
2. Open the app. Without the filter it contacted The Graph and Pocket. With the filter it contacted no one and reported that its RPC endpoints are down.
3. Set `https://ethereum-rpc.publicnode.com` as RPC, connect a test wallet and start a 0.1 ETH deposit. The app passed the transaction to the wallet. Only PublicNode received a request.

The app does not use PublicNode by itself. The withdrawal session therefore reaches none of the servers that saw the deposit.

## Leave one deposit out

1. Make a note with the app and add its deposit to 3,000 made-up ones that are newer than the copy's own list.
2. Paste the note in Tor Browser while The Graph returns all deposits. The app finds the deposit and asks The Graph for the withdrawals.
3. Leave that deposit out of the answer. The app stops with "no related deposit" and asks nothing more.
4. Leave out another deposit. The app continues as in step 2.

The Graph can thus test one suspect per attempt. Only that user sees an error. With an own node set in the app, the deposits still come from The Graph.
