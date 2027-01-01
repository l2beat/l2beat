# Payments without Safe Labs

On 24 December 2026 two owners sent payments from 2/2 Safes on a local fork of Ethereum. They used two released apps other than Safe{Wallet}. Neither app contacted Safe Labs.

| App | Safe versions | Release |
| --- | --- | --- |
| [Eternal Safe](https://github.com/eternalsafe/wallet) | 1.3.0 and 1.4.1 | `v1.eternalsafe.eth`, IPFS `bafybeie35n6rokcysg6e7vfwhebxgrbrdmnnla4qjvqby7vn3yups3ldqa` |
| [localsafe.eth](https://github.com/Cyfrin/localsafe.eth/tree/36fff6d5fbd13418d6942c932bb6170a85fa2853) | 1.5.0 | v0.3.1, IPFS `bafybeid5gtwdn4x5tncvymciszvigxhtmpuw7uwtugdntzacsybngg3uvm` |

Eternal Safe fails to load a v1.5.0 Safe.

## Repeat the payments

1. Fork Ethereum with Anvil. Create two owner keys and give each some ETH.
2. Create a 2/2 Safe with the official v1.3.0 factory, implementation and fallback handler. Call `createProxyWithNonce(implementation, setup calldata, 1)` on the factory. Take the "canonical" addresses from [safe-deployments](https://github.com/safe-global/safe-deployments), for the implementation from `gnosis_safe.json` or `safe.json`. Fund the Safe with 3 ETH. Repeat for v1.4.1 and v1.5.0.
3. Load the app from your own IPFS node by its identifier. In IPFS Desktop the address has the form `http://<identifier>.ipfs.localhost:8080`. Set the RPC endpoint to the fork, in Eternal Safe at `/welcome/?chain=eth`. In localsafe.eth connect the wallet, then click Ethereum, Manage Networks and the pencil. Both owners do this in their own browser profile, with a browser wallet set to the same RPC.
4. As the first owner create a payment of 0.5 ETH, sign it and copy the link.
   - Eternal Safe: Load Safe, New transaction, Send tokens, Sign. Then Transactions, Queue, Smart Link.
   - localsafe.eth: Add Existing Safe, Build New Transaction, Add Transaction, Build/Batch, Sign. Then Share & Export, Share Link. It takes the amount in wei, 500000000000000000.
5. As the second owner open the link in a separate browser profile. In Eternal Safe click Confirm, "Yes, execute" and Execute. In localsafe.eth click Sign Transaction and Execute Transaction.
6. Check that the recipient received 0.5 ETH and that the Safe's nonce rose by one.

All three payments went through. Record the network requests of both browsers. Eternal Safe contacted only its IPFS node and the RPC. localsafe.eth also contacted WalletConnect at `api.web3modal.org` and `pulse.walletconnect.org`.

Both apps show only ETH at first. For a token click Add Token and paste its contract address. In localsafe.eth use the Transfer button that appears when you point at the token. It takes whole tokens, not the smallest unit. On 1 January 2027 we repeated the three ETH payments and sent 25 USDC from each Safe.

Eternal Safe reads the Safe's logs from the first block to the latest. With an RPC that limits the range, the queue stays empty and shows no Smart Link. On 1 January 2027 `https://public-eth.nownodes.io` answered this query eight times out of eight, in about four seconds. PublicNode, dRPC, Tenderly and Blast refused it.

The link carries the transaction and the signatures. The owners can send it through any channel.
