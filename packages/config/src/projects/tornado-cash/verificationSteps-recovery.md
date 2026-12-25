# Withdrawal without the router

On 24 December 2026 a 0.1 ETH note left the pool on a local fork of Ethereum after governance had closed the router. The web app that [tacit.finance](https://tacit.finance/pay/eth/) released that day made the withdrawal. Source: [src-company/tacit at 6f7a3da](https://github.com/src-company/tacit/blob/6f7a3da0775742a85771ea8c8340b7cabb61f5cb/dapp/fixed-pool-pay.js).

The site changed on 25 December. Its [new route code](https://tacit.finance/private-route.js) asks about your note only through Tacit's servers. If they do not answer, the page stops.

## Close the router

1. Fork Ethereum with Anvil at block 26,702,455.
2. Create a note and deposit 0.1 ETH through the [router](https://etherscan.io/address/0xd90e2f925DA726b50C4Ed8D0Fb90Ad053324F31b#code).
3. As [governance](https://etherscan.io/address/0x5efda50f22d34F262c29268506C5Fa42cB56A1Ce#code) call `removeInstance(0)` on the [InstanceRegistry](https://etherscan.io/address/0xB20c66C4DE72433F3cE747b58B86830c459CA911#code). Entry 0 is the [0.1 ETH pool](https://etherscan.io/address/0x12D66f87A04A9E220743712cE6d9bB1B5616B8Fc#code).
4. Simulate `deposit` and `withdraw` on the router for this pool with `eth_call`. Both revert with "The instance is not supported". `deposit` on the pool itself still succeeds.

On mainnet step 3 needs a proposal. It takes 75 seconds of voting delay, 5 days of voting and 2 days of timelock.

## Withdraw the note

1. Serve the page from commit 6f7a3da. Intercept its node requests in the browser and answer them from the fork. Block the bundlers and Tacit's servers.
2. Open the Pay page and sign in. A random 64-character key works without a wallet.
3. Under "Notes in the large pools" choose "Paste a note" and paste the note from the Tornado Cash app. Enter a fresh recipient.
4. The page reads the pool's 80,176 deposits, builds the proof in the browser and takes gas and fee from the note. Press Withdraw, check the fee and press Send. Accept the question about contacting the bundler directly.
5. Copy the [ERC-4337](https://eips.ethereum.org/EIPS/eip-4337) operation from the blocked `eth_sendUserOperation` request. Submit it on the fork with `handleOps` of the entry point `0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108`, in a type 4 transaction with its EIP-7702 authorization. The operation calls the pool and never the router.

The recipient received 0.1 ETH minus gas, 0.0999597 ETH in our run. The fork had no bundler, which is why the operation was submitted by hand. The proof names the [paymaster](https://etherscan.io/address/0xB0FfCdC890E969579D348F519a9C3920C2DD04a5) as relayer. Whoever submits the operation cannot change the recipient.
