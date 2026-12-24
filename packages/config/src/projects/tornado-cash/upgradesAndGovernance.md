TORN holders vote through the Governance contract. They cannot change the pools. They control the router's pool list (InstanceRegistry), the RelayerRegistry, the FeeManager, the TORN token and the app's IPFS hash on tornadocash.eth.

A pool removed from the list no longer works through the router and the app. The pool itself keeps taking deposits and paying withdrawals.

A changed list could take a token that you still have approved to the router when you next deposit. ETH needs no approval. A malicious app could steal the notes of users who load it from tornadocash.eth. A relayer removed from the registry disappears from the app, while the pools still accept it.
