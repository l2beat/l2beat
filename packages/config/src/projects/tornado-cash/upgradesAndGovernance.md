TORN holders vote through the Governance contract. They cannot change the pools. They control the router's pool list (InstanceRegistry), the RelayerRegistry, the FeeManager, the TORN token and the app's IPFS hash on tornadocash.eth.

A pool removed from the list no longer works through the router and the app. The pool itself keeps taking deposits and paying withdrawals.

Voters can upgrade the list contract. After such an upgrade your next deposit could also take tokens you once approved for the router. ETH needs no approval. A malicious app can steal the notes of users who load it from tornadocash.eth, as [one did in 2024](https://github.com/sekuba/tornadocash-pwned). A relayer removed from the registry disappears from the app, while the pools still accept it.
