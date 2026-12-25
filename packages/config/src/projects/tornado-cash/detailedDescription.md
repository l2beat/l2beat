You deposit a fixed amount of ETH or a token and later withdraw it to an address with no visible link to the deposit. Each pool takes one amount, like 0.1 ETH. Within a pool amounts reveal nothing. Depositors, recipients and timing stay public.

No one can pause or change the pools. Anyone can send a withdrawal proof straight to a pool. TORN holders vote on the app at tornadocash.eth, on the relayers it lists and on the pools its router contract serves.

### Flow

1. **Deposit**: The app creates a secret note. The router passes your ETH and a hash of the note to the pool. Your address and the amount are public.
2. **Withdraw**: You paste the note. The app proves on your device that it belongs to an unspent deposit without showing which. A relayer submits the proof and pays the gas for a fee.

### Keys

Each deposit has its own note, which the app shows once. Whoever holds the note can withdraw. Losing it loses the funds. The app can also store notes onchain, encrypted to a key made from your wallet.

### App

Each proposal that changes the app names the [source commit](https://github.com/tornado-dao/classic-ui/tree/4b1fbc421fbee5b9450e61f455c47686d70bb18a) and a [build recipe](https://github.com/tornado-dao/tornado-ipfs-ui/tree/d2aa401746e1b1195ff692a051636b8c5c43d2e5) for its IPFS hash, currently `{{appCid}}`.

Gateways like eth.limo also serve the app. A gateway can change the page and sees which deposit files you download. A pinned copy in IPFS Desktop holds the app and all deposit files, about 150 MB. Tor Browser opens it after one change in its settings.

### Network

The app lists relayers from the registry and withdraws through one without a wallet. You can set your own RPC endpoint. The relayer list, statistics and deposits newer than the app's own files still come from The Graph. In 2024 a malicious version of the app [sent users' notes to an attacker](https://www.coindesk.com/business/2024/02/26/tornado-cash-reportedly-suffers-backend-exploit-user-deposits-at-risk) ([code analysis here](https://github.com/sekuba/tornadocash-pwned)).

### Another app

The Pay page of [tacit.finance](https://tacit.finance/pay/eth/) deposits into the four ETH pools and withdraws from them without the router. It takes a note from the Tornado Cash app. The fee and gas come out of the note through an ERC-4337 paymaster. Tacit hosts the page and could change it to copy your note and take the deposit.

### Fees

The pools charge no fee. Relayers take their fee from the withdrawal. Each relayed withdrawal also burns part of the relayer's TORN stake at a rate that voters set.

### Anonymity set

Each pool has its own set: every address that deposited that token and amount. No one can tell which of these deposits are already withdrawn. The ETH pools on Ethereum are by far the largest.

Five more ETH pools from 0.01 to 30 ETH run the same code outside the router's list. They were deployed in 2026 without a vote. The app does not offer them and few deposits use them.
