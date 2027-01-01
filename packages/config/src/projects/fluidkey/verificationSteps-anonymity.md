# Accounts with a Fluidkey score

At [Base block 74,400,121](https://basescan.org/block/74400121) on 23 December 2026, 4,683 addresses had received the [score token](https://basescan.org/token/0x894c663757f6953544548EFA1aebc0846AC08bEa). On 23 November 2026 Fluidkey sent the score to about 3,800 addresses, to 2,349 of them for the first time. On other days since June 2025 it went to 2,352 addresses.

## Count the addresses

1. Read the `Transfer` events of `0x894c663757f6953544548EFA1aebc0846AC08bEa` from Base block 30,737,521 to 74,400,121.
2. Keep transfers whose sender is the distributor `0x83da511603c650bf3c7ff8d02fc6423af455535f`.
3. Drop transfers of zero.
4. Count the distinct recipients.

## Limits of the count

The score [accrues on a stealth address](https://www.fluidkey.com/blog/fluidkey-score) that holds no other information, says Fluidkey. We count one such address per account. The token cannot be transferred. One person can hold several accounts. Accounts without a score are missing. Of the accounts, 2,331 got a score only on 23 November 2026. The other 2,352 remain without them.

A fresh receiving Safe carries no mark that ties it to a score. Any of these accounts could own it.
