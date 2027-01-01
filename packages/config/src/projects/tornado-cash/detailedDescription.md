You deposit a fixed amount of ETH or a token and later withdraw it to an address with no visible link to the deposit. Each pool takes one amount, like 0.1 ETH. Within a pool amounts reveal nothing.

Anyone can send a withdrawal proof straight to a pool. Holders of the TORN token vote on the app at tornadocash.eth and on the pools its router contract serves. Anyone with an ENS name and the minimum stake of TORN can register as a relayer, and voters can remove one.

### Flow

1. **Deposit**: The app creates a secret note. The router passes your ETH and a hash of the note to the pool. Your address and the amount are public.
2. **Withdraw**: You paste the note. The app proves on your device that it belongs to an unspent deposit without showing which. A relayer submits the proof and pays the gas for a fee.

### Keys

Each deposit has its own note, which the app shows once. Whoever holds the note can withdraw. If you lose it, the funds are lost. The app can also store encrypted notes onchain. A separate Note Account key opens them.

### App

The current release, `{{appCid}}`, builds from this [source commit](https://github.com/tornado-dao/classic-ui/tree/1d258f8ecdbe0c5240207233086a1a81c1cd499b).

Gateways like eth.limo also serve the app. A gateway can change the page and sees which of the app's lists of past deposits you download. A pinned copy in IPFS Desktop holds the app and all lists, about 150 MB.

### Network

You can withdraw through a listed relayer without connecting a wallet. The app's lists end on 18 December 2025. Newer deposits, the relayer list and statistics come from The Graph, an indexing service, even with your own RPC endpoint. The Graph Foundation [runs the server](https://thegraph.com/blog/subgraph-studio-traffic-to-network/) that takes these queries, and independent operators answer them.

### Recovery

Save each note and a copy of [Tornado CLI](https://github.com/tornado-dao/tornado-cli/tree/dcfa120d172d2dce4b543f9febe49b6b1c807c03). With both and an Ethereum node that serves old logs you can [withdraw](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/tornado-cash/verificationSteps-recovery.md#with-tornado-cli-and-an-ethereum-node) without the app, The Graph and the relayers. The receiving address sends the withdrawal and needs some ETH for gas first. Take that ETH from a source without a link to you.

### Fees

The pools charge no fee. Relayers take their fee from the withdrawal. In some pools, such as 1 ETH, a registered relayer also pays TORN stakers from its own stake. The 0.1 ETH pool [takes none](https://etherscan.io/address/0x5f6c97C6AD7bdd0AE7E0Dd4ca33A4ED3fDabD4D7#readProxyContract). Voters set the rate.

### Anonymity set

Your crowd in a pool is every address that deposited there and did not take its deposit back. The pool does not show which of these deposits are already withdrawn. When others leave for fresh addresses, your crowd stays the same.

Five more ETH pools from 0.01 to 30 ETH, deployed in 2026, run the same code. No vote has added them to the router's list. The app does not offer them and few deposits use them.
