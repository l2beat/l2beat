# Withdrawal without the router

On 31 December 2026 a 0.1 ETH note left the pool on a local fork of Ethereum after governance had closed the router. The [current app](https://github.com/tornado-dao/classic-ui/tree/1d258f8ecdbe0c5240207233086a1a81c1cd499b) made the proof. We sent it to the pool ourselves.

## Close the router

1. Fork Ethereum with Anvil at block 26,751,600.
2. Create a note in the app and deposit 0.1 ETH through the [router](https://etherscan.io/address/0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b#code).
3. As [governance](https://etherscan.io/address/0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce#code) call `removeInstance(0)` on the [InstanceRegistry](https://etherscan.io/address/0xB20c66C4DE72433F3cE747b58B86830c459CA911#code). Entry 0 is the [0.1 ETH pool](https://etherscan.io/address/0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc#code).

On mainnet step 3 needs a proposal. It takes 75 seconds of voting delay, 5 days of voting and 2 days of timelock.

## Make the proof in the app

1. Serve the app from the local copy with the fork as its RPC endpoint. A fork has no indexer, which is why a proxy answered for The Graph with the 35,846 newer deposits of the real pool plus ours.
2. Connect a wallet, paste the note, choose Wallet in the withdrawal settings, enter a fresh recipient and press Withdraw. The app builds the proof before it sends anything.
3. Read the proof in the browser console with `$nuxt.$store.state.application.notes`. It holds `proof` and six `args`. Relayer and fee are zero.

Our script called the app's own functions for step 2, `SET_WITHDRAW_TYPE` and `prepareWithdraw`.

## Send it to the pool

1. Simulate `withdraw` on the router with this proof. It reverts with "The instance is not supported".
2. Call `withdraw(bytes,bytes32,bytes32,address,address,uint256,uint256)` on the pool with the proof and the six `args` from any address with ETH for gas.

The pool used 344,932 gas and paid the recipient 0.1 ETH. The proof fixes the recipient, whoever sends it.

The command line wallet [kohaku-cli](https://github.com/kassandraoftroy/kohaku-cli/tree/f5acc2be48ac21ca3720903477e706c32c57770b) also calls the pools without the router, as in this [withdrawal on mainnet](https://etherscan.io/tx/0x278a679b3867fbdb8ead5938eeaf4dc87396d12fd3e6d5c9cb10b24e363ebf2b).
