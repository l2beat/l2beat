# How many addresses deposited STRK and USDC?

At [Starknet block 19,750,999](https://voyager.online/block/19750999), 1,053 addresses had deposited USDC. Of those, 478 had already received at least 90% of their deposited amount back at the same address.

| Token | Depositing addresses since launch | Of those, active in the last 90 days | Received at least 90% back since launch | Remaining since launch |
| --- | ---: | ---: | ---: | ---: |
| USDC | 1,053 | 357 | 478 | 575 |
| STRK | 2,671 | 835 | 686 | 1,985 |

The last column estimates how many addresses could be funding payments to others. It counts each address once, regardless of how many times it deposited. We count a recent address if it deposited during the last 90 days.

The pool hides which deposit funded a withdrawal. An address could receive an unrelated payment or belong to someone who also deposited from other addresses. Even excluding only addresses that received between 90% and 110% of their deposits leaves 619 USDC addresses and 2,315 STRK addresses.

## Reproduce the count

1. Use the [pool address, event selectors and token addresses](./strk20.ts) with Starknet’s `starknet_getEvents`. Read blocks 8,970,000 through 19,750,999 inclusive. The last block has hash `0x748e28561bacbea76b7dc9580248bb4f22d971f40955d8b3d7113f7ac9e8929` and timestamp 19 December 2026, 13:21:38 UTC.
2. Set `keys` to `[[depositSelector, withdrawalSelector]]`. Follow every continuation token, including after short pages. The pool emitted 21,786 deposits and 54,744 withdrawals across all tokens.
3. Read the [events](https://github.com/starkware-libs/starknet-privacy/blob/fcc7c90f544ceb08621c32616bde29f1fdcbeb54/packages/privacy/src/events.cairo#L17-L40). Group by token (`keys[2]`) and address (`keys[1]`). Sum deposits from `data[0]` and withdrawals from `data[3]` in token units. Use integer arithmetic.
4. For each token count depositing addresses with `10 × withdrawals < 9 × deposits` over the full period. Separately count all addresses with a deposit from block 15,168,538 onward, the first block in the 90-day window.
