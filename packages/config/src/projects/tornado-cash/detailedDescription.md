You deposit a fixed amount of ETH or a token and later withdraw it to an address with no visible link to the deposit. Each pool takes one amount, like 0.1 ETH. Within a pool amounts reveal nothing. Depositors, recipients and timing stay public.

No one can pause or change the pools. Anyone can send a withdrawal proof straight to a pool. Holders of the TORN token vote on the app at tornadocash.eth, on the relayers it lists and on the pools its router contract serves.

### Flow

1. **Deposit**: The app creates a secret note. The router passes your ETH and a hash of the note to the pool. Your address and the amount are public.
2. **Withdraw**: You paste the note. The app proves on your device that it belongs to an unspent deposit without showing which. A relayer submits the proof and pays the gas for a fee.

### Keys

Each deposit has its own note, which the app shows once. Whoever holds the note can withdraw. If you lose it, the funds are lost. The app can also store encrypted notes onchain. A separate Note Account key opens them.

### App

The current release, `{{appCid}}`, builds from this [source commit](https://github.com/tornado-dao/classic-ui/tree/4b1fbc421fbee5b9450e61f455c47686d70bb18a).

Gateways like eth.limo also serve the app. A gateway can change the page and sees which of the app's lists of past deposits you download. A pinned copy in IPFS Desktop holds the app and all lists, about 150 MB.

### Network

You can withdraw through a listed relayer without connecting a wallet. The relayer list, statistics and deposits newer than the app's lists come from The Graph, an indexing service, even with your own RPC endpoint.

### Another app

The Pay page of [tacit.finance](https://tacit.finance/pay/eth/) deposits into the four ETH pools and withdraws from them without the router. You can paste a note from the Tornado Cash app there. A paymaster contract pays the gas and takes gas and fee out of the note. Tacit hosts the page and could change it to copy your note and take the deposit.

### Fees

The pools charge no fee. Relayers take their fee from the withdrawal. Each withdrawal through a registered relayer also moves part of the relayer's TORN stake to TORN stakers. Voters set the rate.

### Anonymity set

Each pool has its own set: every address that deposited that token and amount. The pool does not show which of these deposits are already withdrawn.

Five more ETH pools from 0.01 to 30 ETH run the same code outside the router's list. They were deployed in 2026 without a vote. The app does not offer them and few deposits use them.
