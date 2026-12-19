# Checking zk.money v6 withdrawal recovery

## Identify the payout contracts

Start from the Ethereum contracts below. At [block 26,663,007](https://etherscan.io/block/26663007), call `PORTAL()` and `ASSET()` on each plain payout contract. Compare with the portal address and its `UNDERLYING()`. Read the Aztec token from `L2_TOKEN()`.

| Asset | Ethereum portal | Plain payout contract | Aztec token |
| --- | --- | --- | --- |
| DAI | [Portal](https://etherscan.io/address/0xCB99C58Fe81Ae6b2cB4835e46F7b703745879042#readContract) | [Executor](https://etherscan.io/address/0x91446a27F07441677503CcE9e09FD052Eb404241#readContract) | `0x11d2bed21a36289fd6f6a6af93a546b5be7115caf957f0f700f42d56e25fe0a3` |
| sUSDS | [Portal](https://etherscan.io/address/0x2EbFEE284bABf94869FAC44BC85eDb3C34e536D8#readContract) | [Executor](https://etherscan.io/address/0xF4e5723fadccb2c809109F434e3398c68a8662D0#readContract) | `0x2905e147613fbf166db8a599524724b1fedce4d97caaf55a9d9b174ba2dc18ac` |

Both portals name the same [rollup](https://etherscan.io/address/0xE37A2663Cc9c119BA41572C40fAb0bbb23a5402f#code) and [signer registry](https://etherscan.io/address/0x8b705C3519169F29850D156574ec377B686bd9CD#code). Each executor’s `FEE()` returned 10¹⁷ base units. These checks require a known starting address. They cannot authenticate a new list supplied to the wallet.

## Finish a proven DAI withdrawal

1. Read the [settlement transaction](https://etherscan.io/tx/0x22ec7541e3d3d037b2fd1f688d21b87db3018c5db8c9b00510e4935d2189c253#eventlog). Decode the nested `withdraw` call beginning at selector `0x5bfb35f4` with the DAI portal ABI. Check checkpoint 61984 and the executor above.
2. Re-encode the tuple unchanged. Use historical `eth_call` to the portal from `0x0000000000000000000000000000000000001234`. The call succeeded at block 26,662,883 and reverted at 26,662,884 with `WithdrawalAlreadyClaimed` (`0x0472644e`).
3. In the actual receipt, follow 9 DAI into the executor. It sent 8.8 DAI to the recipient, 0.1 to the fee beneficiary and 0.1 as a tip.

## Start a new withdrawal

The [wallet checks the recipient and loads a sponsor](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L718-L742) before burning the notes. The [account](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/contracts/contracts/alpha/alpha_account/src/main.nr#L82-L94) accepts [Fee Juice already held or claimed in the transaction](https://github.com/aztec-labs-eng/zkmoney/blob/3fa62ef61175532564790cbecbfd73e97d9bc4e1/packages/contracts/contracts/alpha/lib/src/utils.nr#L23-L33).

The replay starts after the burn and reuses an enclave signature. An independent client still needs to restore the account, pay Aztec fees without sponsorship, prove the burn and obtain a fresh signature.
