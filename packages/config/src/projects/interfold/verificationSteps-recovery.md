# Withdrawal of FOLD without Interfold

On 31 December 2026 we withdrew locked FOLD on a local fork of Ethereum from [block 26,751,900](https://etherscan.io/block/26751900). The run used contract calls and an Ethereum RPC. No server or key of Interfold took part.

## Contracts

- [FOLD](https://etherscan.io/address/0xE172e9B6cfBeeB5593bDcE3f077356FDb33af904)
- [VotingEscrow](https://etherscan.io/address/0x71360F335e4Ec9c010e29bA7171bc62c9B4c1F12)
- [VotingEscrowLockNFT](https://etherscan.io/address/0xF3eeE0f5E721b8c0073C8d85bf26A3d6EC293A0E)
- [EscrowVotesAdapter](https://etherscan.io/address/0x8f141B4D294d39e7D1530916A3eD65B3970C6FEc)

## Lock and withdraw

The fork needs an RPC that serves old state, such as `https://gateway.tenderly.co/public/mainnet`. Start it with `anvil --fork-url <RPC> --fork-block-number 26751900`. Give a fresh address and a FOLD holder ETH with `cast rpc anvil_setBalance`. Send 1,000 FOLD from the holder to the address with `cast rpc anvil_impersonateAccount <holder>` and `cast send --unlocked --from <holder>`. Amounts have 18 decimals. Make every call below from that address.

1. Call `approve(VotingEscrow, amount)` on FOLD and `createLock(amount)` on VotingEscrow. `lastLockId()` returns the number of the lock.
2. Call `delegate(yourAddress)` on EscrowVotesAdapter. This activates the voting power. The withdrawal works without it.
3. Call `approve(VotingEscrow, lockId)` on VotingEscrowLockNFT. Without it the next call fails.
4. Call `beginWithdrawal(lockId)` on VotingEscrow. In a script, mine a block first with `cast rpc evm_mine`. An immediate `withdraw(lockId)` fails with `CannotExit()`.
5. Move the time by 30 days with `evm_increaseTime`. Call `withdraw(lockId)` on VotingEscrow.

The address holds 1,000 FOLD again.

## Every open lock

VotingEscrow held 131 locks at this block. 39 of them had already requested the withdrawal. We made calls 3 to 5 as the owner of each lock, and only call 5 for those 39. All 131 paid the full amount, together 8,898,301 FOLD. VotingEscrow ended empty.

## Pauses

VotingEscrow and EscrowVotesAdapter were not paused at this block. We paused each one as [VotingEscrowGovCore](https://etherscan.io/address/0x9e9617418DFb9E4daD00E2D1e8f21e214901989B), the contract that holds the permission.

| Paused contract | `beginWithdrawal` | `withdraw` |
| --- | --- | --- |
| VotingEscrow | Fails | Fails |
| EscrowVotesAdapter | Fails | Works |

A pause has no end date. Only VotingEscrowGovCore can lift it.
