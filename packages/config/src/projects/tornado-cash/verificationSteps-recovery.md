# Recovery in Tornado Cash

## With Tornado CLI and an Ethereum node

On 31 December 2026 we withdrew a fresh 0.1 ETH deposit on a fork of Ethereum. The Graph, all relayers and all gateways were unreachable. [Tornado CLI](https://github.com/tornado-dao/tornado-cli/tree/dcfa120d172d2dce4b543f9febe49b6b1c807c03) 1.1.0 could reach only the forked node.

The CLI has no tagged release. Its git commit `dcfa120d172d2dce4b543f9febe49b6b1c807c03` names the version. The proving key is part of the repository. We used Node.js 20.17.0 and did not test the `tornado-cli.exe` in the repository.

1. Fork Ethereum with `anvil --fork-url <RPC> --fork-block-number 26752263`. The RPC must serve old state and logs over 1,000 blocks. `https://mainnet.gateway.tenderly.co` did on 1 January 2027. Give two fresh keys ETH with `cast rpc anvil_setBalance`.
2. Check out the commit and run `npm ci --ignore-scripts`.
3. Deposit with `node cli.js deposit eth 0.1 1 --rpc <node> --only-rpc --private-key <key>`. Answer its questions with Y. The CLI prints the note and saves it as a text file in its folder.
4. Run `node cli.js syncEvents deposit eth 0.1 1 --rpc <node> --only-rpc`. Without this scan the withdrawal ends with "Deposit not found in cache".
5. Run `node cli.js withdraw <note> <recipient> --rpc <node> --only-rpc --private-key <key of the recipient>`.

Step 5 first reads all withdrawals since April 2025, 4,562 requests in 23 minutes. The proof took 3 seconds. The pool paid 0.1 ETH to the recipient.

If a request takes longer than 10 seconds, the command stops. Run it again to resume. The key [must belong to the recipient](https://github.com/tornado-dao/tornado-cli/blob/dcfa120d172d2dce4b543f9febe49b6b1c807c03/cli.js#L611-L615), who also pays the gas. The recipient therefore needs some ETH before the withdrawal. Use fresh keys, since the default accounts of Anvil forward incoming ETH.

Steps 4 and 5 also work for tokens, for example with `dai 100`. On 1 January 2027 we withdrew 100 DAI this way. The CLI cannot deposit tokens. For a test deposit, approve the router and run `node cli.js createNote dai 100 1`. Then call `deposit(pool, commitment, 0x)` on the router. The commitment is the last part of the invoice.

### Public endpoints

Step 4 reads the 35,846 deposits between the CLI's own list and block 26,751,546 in about 2,700 requests of 1,000 blocks. We ran it against public endpoints that need no account.

| Endpoint | Result |
| --- | --- |
| `https://public-eth.nownodes.io` | complete in 22 minutes, resumed five times |
| `https://eth.api.pocket.network` | stopped after 57 requests and at the next start, "too many requests" |
| `https://rpc.mevblocker.io` | stopped at once, "Wrong response id" |
| `https://ethereum-rpc.publicnode.com` | refuses old logs without a token |

The withdrawal above used the deposits that NOWNodes served. For the withdrawals NOWNodes stopped more often. After 21 starts it had served a quarter of the blocks, and we ended the scan.

## Withdrawal without the router

On 31 December 2026 a 0.1 ETH note left the pool on a local fork of Ethereum after governance had closed the router. The [current app](https://github.com/tornado-dao/classic-ui/tree/1d258f8ecdbe0c5240207233086a1a81c1cd499b) made the proof. We sent it to the pool ourselves.

### Close the router

1. Fork Ethereum with Anvil at block 26,751,600.
2. Create a note in the app and deposit 0.1 ETH through the [router](https://etherscan.io/address/0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b#code).
3. As [governance](https://etherscan.io/address/0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce#code) (`anvil_impersonateAccount`) call `removeInstance(0)` on the [InstanceRegistry](https://etherscan.io/address/0xB20c66C4DE72433F3cE747b58B86830c459CA911#code). Entry 0 is the [0.1 ETH pool](https://etherscan.io/address/0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc#code), entry 4 the 100 DAI pool.

On mainnet step 3 needs a proposal. It takes 75 seconds of voting delay, 5 days of voting and 2 days of timelock.

### Make the proof in the app

1. Serve the app from the local copy with the fork as its RPC endpoint. A fork has no indexer, which is why a proxy answered for The Graph with the 35,846 newer deposits of the real pool plus ours.
2. Connect a wallet, paste the note, choose Wallet in the withdrawal settings, enter a fresh recipient and press Withdraw. The app builds the proof before it sends anything.
3. Read the proof in the browser console with `$nuxt.$store.state.application.notes`. It holds `proof` and six `args`. Relayer and fee are zero.

Our script called the app's own functions for step 2, `SET_WITHDRAW_TYPE` and `prepareWithdraw`.

### Make the proof with Tornado CLI

This way needs no app and no indexer. On 1 January 2027 it took 0.1 ETH and 100 DAI out of their pools with the router closed.

1. Follow [the steps with Tornado CLI](#with-tornado-cli-and-an-ethereum-node) and add `--local-mode` to the withdrawal. The CLI then prints the signed router transaction and sends nothing. Without the option it sends to the closed router, which fails and costs gas.
2. Run `cast decode-transaction <signed transaction>` and copy the `input`.
3. Run `cast decode-calldata 'withdraw(address,bytes,bytes32,bytes32,address,address,uint256,uint256)' <input>`. It prints the pool, the proof and the six `args`.

### Send it to the pool

1. Simulate `withdraw` on the router with this proof. It reverts with "The instance is not supported".
2. Call `withdraw(bytes,bytes32,bytes32,address,address,uint256,uint256)` on the pool with the proof and the six `args` from any address with ETH for gas. For a token pool, send the last of the `args` as ETH value.

The pool used 344,932 gas and paid the recipient 0.1 ETH. The proof fixes the recipient, whoever sends it.

The command line wallet [kohaku-cli](https://github.com/kassandraoftroy/kohaku-cli/tree/f5acc2be48ac21ca3720903477e706c32c57770b) also calls the pools without the router, as in this [withdrawal on mainnet](https://etherscan.io/tx/0x278a679b3867fbdb8ead5938eeaf4dc87396d12fd3e6d5c9cb10b24e363ebf2b).
