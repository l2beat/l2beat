# How many accounts hold the Fluidkey score?

At [Base block 74,400,121](https://basescan.org/block/74400121) on 23 December 2026, 4,683 addresses had received the [score token](https://basescan.org/token/0x894c663757f6953544548EFA1aebc0846AC08bEa). About 2,350 of them received it one at a time over 19 months. On 23 November 2026 Fluidkey sent the score to 3,774 addresses within 14 minutes, to 2,348 for the first time.

## Count the addresses

1. Read the `Transfer` events of `0x894c663757f6953544548EFA1aebc0846AC08bEa` from Base block 30,737,521 to 74,400,121.
2. Keep transfers whose sender is the distributor `0x83da511603c650bf3c7ff8d02fc6423af455535f`.
3. Drop transfers of zero.
4. Count the distinct recipients.

## What the number proves

Fluidkey pays each account's score to [one separate stealth address](https://www.fluidkey.com/blog/fluidkey-score) of that account. The token cannot be transferred. The count stands for accounts. One person can hold several. Accounts without a score are missing. Even without the addresses of 23 November more than 1,000 remain.

A fresh receiving Safe carries no mark that ties it to a score. Any of these accounts could own it.
