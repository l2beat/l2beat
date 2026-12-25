# Payments without Safe Labs

On 24 December 2026 two owners sent payments from 2/2 Safes on a local fork of Ethereum. They used two released apps other than Safe{Wallet}. Neither app contacted Safe Labs.

| App | Safe versions | Release |
| --- | --- | --- |
| [Eternal Safe](https://github.com/eternalsafe/wallet) | 1.3.0 and 1.4.1 | `v1.eternalsafe.eth`, IPFS `bafybeie35n6rokcysg6e7vfwhebxgrbrdmnnla4qjvqby7vn3yups3ldqa` |
| [localsafe.eth](https://github.com/Cyfrin/localsafe.eth/tree/36fff6d5fbd13418d6942c932bb6170a85fa2853) | 1.5.0 | v0.3.1, IPFS `bafybeid5gtwdn4x5tncvymciszvigxhtmpuw7uwtugdntzacsybngg3uvm` |

Eternal Safe fails to load a v1.5.0 Safe.

## Repeat the payments

1. Fork Ethereum with Anvil. Create two owner keys and give each some ETH.
2. Create a 2/2 Safe with the official v1.3.0 factory, implementation and fallback handler. Take the addresses from [safe-deployments](https://github.com/safe-global/safe-deployments). Fund the Safe with 3 ETH. Repeat for v1.4.1 and v1.5.0.
3. Load the app from your own IPFS node by its identifier. In IPFS Desktop the address has the form `http://<identifier>.ipfs.localhost:8080`. Set the RPC endpoint to the fork, in Eternal Safe at `/welcome/?chain=eth` and in localsafe.eth under Manage Networks.
4. As the first owner create a payment of 0.5 ETH and sign it. localsafe.eth takes the amount in wei, 500000000000000000. Copy the link from "Smart Link" in Eternal Safe or "Share & Export" in localsafe.eth.
5. As the second owner open the link in a separate browser profile. Sign and execute.
6. Check that the recipient received 0.5 ETH and that the Safe's nonce rose by one.

All three payments went through. Record the network requests of both browsers. Eternal Safe contacted only its IPFS node and the RPC. localsafe.eth also contacted WalletConnect at `api.web3modal.org` and `pulse.walletconnect.org`.

The link carries the transaction and the signatures. The owners can send it through any channel.
