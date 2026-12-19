# Using Lido without the staking widget

Fork Ethereum at [block 26,663,007](https://etherscan.io/block/26663007) with Anvil, chain ID 31337 and the Prague hardfork. Use a fresh local account funded with test ETH. Run all calls on the fork.

Read `lido()` and `withdrawalQueue()` from [LidoLocator](https://etherscan.io/address/0xC1d0b3DE6792Bf6b4b37EccdcC24e45978Cfd2Eb#readProxyContract). Check the returned addresses against [stETH](https://etherscan.io/address/0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84#code) and the [withdrawal queue](https://etherscan.io/address/0x889edC2eDab5f40e902b864aD4d7AdE8E412F9B1#code).

## Claim an existing request

1. Read `getLastFinalizedRequestId()` (143,970). Check the last twelve requests with `getWithdrawalStatus`. Request 143,966 was finalized and unclaimed.
2. Check the recorded owner against `ownerOf(143966)`. Get the last checkpoint with `getLastCheckpointIndex()`. Calling `findCheckpointHints([143966], 1, 1313)` returned `[1313]`.
3. Check `getClaimableEther([143966], [1313])`. The result was 790,189,444,105,933,824 wei. Simulate `claimWithdrawals([143966], [1313])` using `eth_call` from the recorded owner. The call succeeded without a widget response or new oracle report.

## Start a new withdrawal

1. From the local account, call `submit(address(0))` on stETH with 1 ETH. The account received 999,999,999,999,999,999 base units of stETH.
2. Call `approve(queue, 500000000000000000)` on stETH. Call `requestWithdrawals([500000000000000000], account)` on the queue. The allowance fell to zero.
3. Check `ownerOf(145014)` and `getWithdrawalStatus([145014])`. The account owned the request for 0.5 stETH. It was neither finalized nor claimed. Simulating `claimWithdrawal(145014)` reverted with `RequestNotFoundOrNotFinalized` (`0x4ae50228`).

The two requests separate access to the queue from finalization. The staking website can disappear while both contract paths remain available. A new request still needs the oracle quorum.
