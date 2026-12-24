# How many accounts claimed the Fluidkey score?

At [Base block 74,400,121](https://basescan.org/block/74400121) on 23 December 2026, 4,683 addresses had claimed the [score token](https://basescan.org/token/0x894c663757f6953544548EFA1aebc0846AC08bEa). In the preceding 90 days 4,020 addresses claimed it.

## Count the addresses

1. Read the `Transfer` events of `0x894c663757f6953544548EFA1aebc0846AC08bEa` from Base block 30,737,521 to 74,400,121.
2. Keep transfers whose sender is the distributor `0x83da511603c650bf3c7ff8d02fc6423af455535f`.
3. Drop transfers of zero.
4. Count the distinct recipients.

## What the number proves

Fluidkey pays each account's score to [one separate stealth address](https://www.fluidkey.com/blog/fluidkey-score) of that account. The token cannot be transferred. The count stands for accounts that claimed in the app. One person can hold several accounts. Accounts that never claimed are missing.

A fresh receiving Safe carries no mark that ties it to a claim. Any claiming account could own it.
