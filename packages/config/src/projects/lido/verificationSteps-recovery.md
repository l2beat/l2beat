# Lido without the staking widget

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

## Waiting time of the queue

Compare the time of each `WithdrawalsFinalized` event with the request times from `getWithdrawalStatus`. Requests finalized on 24 December 2026 had waited 16.7 days. In samples since June 2025 the longest waits were 15 to 16 days in August and September 2025 and in May 2026. Most other samples show one to two days.

## False network fee

On 25 December 2026 we opened stake.lido.fi 0.172.0 with a mock wallet that leaves reads to Lido's endpoint. After the click we returned a false `eth_feeHistory`. The page showed a cost of $0.02 for a stake of 0.1 ETH. The wallet was asked for up to 0.46 ETH in fees.

## Withdrawal in Rabby

On 25 December 2026 we opened Rabby 0.94.21 with watch-only addresses. Its DeFi page loads nothing from Lido's servers.

1. Open Send and enter the [stETH contract](https://etherscan.io/address/0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84#code) as the recipient. Rabby warns about sending to a contract. The contract returns stETH for plain ETH.
2. Open DeFi and find LIDO. Withdraw in the Staked row [approves your whole stETH balance](https://github.com/RabbyHub/Rabby/blob/d36d50822499290717d8b483f03a97e78ce81707/src/ui/views/CommonPopup/AssetList/components/DappActions/index.tsx#L165-L190) and calls `requestWithdrawals` with your own address.
3. After finalization a Deposit row appears. Its Withdraw button calls `claimWithdrawals`.

We replayed the calls on a fork. Staking 1 ETH, a request for 36.05 stETH and a claim of 0.07 ETH succeeded. Rabby's server supplies the calls and refuses addresses on its own sanctions list. It refused 8 of the 9 addresses we tried from Lido's list.

## Wallet display

On 25 December 2026 we asked two wallets to sign `requestWithdrawals` on the real queue with a foreign owner. MetaMask 13.61.1 names the queue and shows the owner only under advanced details. Rabby 0.94.21 shows the stETH that leaves and the function name. The owner appears only under View Raw. The [ERC-7730 entry](https://github.com/ethereum/clear-signing-erc7730-registry/blob/97e600571eaee44b0cd06ef11ca483967e34143e/registry/lido/calldata-WithdrawalQueueERC721.json) gives Ledger devices a Beneficiary field. We did not test a device.
