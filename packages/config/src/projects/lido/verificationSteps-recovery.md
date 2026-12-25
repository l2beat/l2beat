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

## Pause of the queue

On 25 December 2026 we read these values on Ethereum.

1. On the [CircuitBreaker](https://etherscan.io/address/0x6019CB557978296BA3C08a7B73225C0975DFB2F7#readContract), `getPauser(queue)` returns the [Circuit Breaker Committee](https://etherscan.io/address/0x8772E3a2D86B9347A2688f9bc1808A6d8917760C#readProxyContract), a Safe with 3 of 6 signers. `pauseDuration()` returns 1,814,400 seconds, or 21 days. The [code](https://etherscan.io/address/0x6019CB557978296BA3C08a7B73225C0975DFB2F7#code) removes the pauser with its first pause.
2. On [DualGovernance](https://etherscan.io/address/0xC1db28B3301331277e307FDCfF8DE28242A4486E#readContract), `getResealCommittee()` returns the [Reseal Committee](https://etherscan.io/address/0xFFe21561251c49AdccFad065C94Fb4931dF49081#readProxyContract), a Safe with 5 of 6 signers. It can extend a running pause without end while governance is outside its normal state.
3. On the [governance settings](https://etherscan.io/address/0xa1692Af6FDfdD1030E4E9c4Bc429986FA64CB5EF#readContract), `FIRST_SEAL_RAGE_QUIT_SUPPORT()` returns 10^16, or 1%. Governance leaves its normal state when this share of stETH is locked against a proposal.

## Time before an upgrade

On 25 December 2026 we read these values on Ethereum.

1. On [Voting](https://etherscan.io/address/0x2e59A20f205bB85a89C53f1936454680651E618e#readProxyContract), `voteTime()` returns 432,000 seconds, or 5 days.
2. On the [timelock](https://etherscan.io/address/0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316#readContract), `getAfterSubmitDelay()` returns 3 days and `getAfterScheduleDelay()` returns 1 day. Vote and delays add up to 9 days.
3. In emergency mode, `emergencyExecute` in the [timelock code](https://etherscan.io/address/0xCE0425301C85c5Ea2A0873A2dEe44d78E02D2316#code) skips the delay after scheduling. That leaves 8 days.

## False network fee

On 25 December 2026 we opened stake.lido.fi 0.172.0 with a mock wallet that leaves reads to Lido's endpoint. After the click we returned a false `eth_feeHistory`. The page showed a cost of $0.02 for a stake of 0.1 ETH. The wallet was asked for up to 0.46 ETH in fees.

The app [reads through a connected browser wallet](https://github.com/lidofinance/ethereum-staking-widget/blob/33ff8328c4de5da3c7f11b3864cba6a86770ecd4/modules/web3/web3-provider/web3-transport/use-web3-transport.ts#L45-L71) and through Lido's endpoint without one. It [stops a withdrawal](https://github.com/lidofinance/ethereum-staking-widget/blob/33ff8328c4de5da3c7f11b3864cba6a86770ecd4/features/withdrawals/hooks/contract/useRequest.ts#L86-L91) when the requests do not add up to your amount.

## Withdrawal in Rabby

On 25 December 2026 we opened Rabby 0.94.21 with watch-only addresses. Its DeFi page loads nothing from Lido's servers.

1. Open Send and enter the [stETH contract](https://etherscan.io/address/0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84#code) as the recipient. Rabby warns about sending to a contract. The contract returns stETH for plain ETH.
2. Open DeFi and find LIDO. Withdraw in the Staked row [approves your whole stETH balance](https://github.com/RabbyHub/Rabby/blob/d36d50822499290717d8b483f03a97e78ce81707/src/ui/views/CommonPopup/AssetList/components/DappActions/index.tsx#L165-L190) and calls `requestWithdrawals` with your own address.
3. After finalization a Deposit row appears. Its Withdraw button calls `claimWithdrawals`.

We replayed the calls on a fork. Staking 1 ETH, a request for 36.05 stETH and a claim of 0.07 ETH succeeded. Rabby's server supplies the calls and refuses addresses on its own sanctions list. It refused 8 of the 9 addresses we tried from Lido's list.

## Wallet display

On 25 December 2026 we asked two wallets to sign `requestWithdrawals` on the real queue with a foreign owner. MetaMask 13.61.1 names the queue and shows the owner only under advanced details. Rabby 0.94.21 shows the stETH that leaves and the function name. The owner appears only under View Raw. The [ERC-7730 entry](https://github.com/ethereum/clear-signing-erc7730-registry/blob/97e600571eaee44b0cd06ef11ca483967e34143e/registry/lido/calldata-WithdrawalQueueERC721.json) gives Ledger devices a Beneficiary field. We did not test a device.
