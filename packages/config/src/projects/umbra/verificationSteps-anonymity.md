# How many accounts can receive Umbra payments?

At [Ethereum block 26,696,515](https://etherscan.io/block/26696515) on 23 December 2026, 12,054 accounts had registered keys. In the preceding 90 days 360 accounts registered.

## Count the accounts

1. Read the `StealthKeyChanged` events of the [StealthKeyRegistry](https://etherscan.io/address/0x31fe56609C65Cd0C510E7125f051D440424D38f3) from its deployment to the pinned block. The topic is `0xe879dede910dd3b22239a11044df83c95adcd4b54003516f42866cc1fe4f0a19`.
2. Take the registrant from the first indexed argument.
3. Count the distinct registrants.

## What the number proves

A payment could belong to any account registered when it was sent. The count excludes recipients paid through the option for unregistered addresses. One person can register several accounts.

The withdrawal can narrow the set. [Kovács and Seres](https://arxiv.org/html/2308.01703v2#S7) linked 4,696 of 9,680 withdrawn mainnet payments to their recipient in 2023. In 4,671 of these cases the funds went to an address that was itself registered.

## Which asset users choose

Read the `Announcement` events of [Umbra](https://etherscan.io/address/0xFb2dc580Eed955B528407b4d36FfaFe3da685401) from block 12,343,914 to block 26,696,515. The topic is `0x29877766fa2bfe3b90008d6d92f965eca91cbc5757ed775740e460799fb92219`. The second indexed argument is the asset, with `0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE` for ETH.

| Period | Payments | ETH | USDT | USDC |
| --- | --- | --- | --- | --- |
| Since deployment | 25,778 | 23,883 (93%) | 802 | 747 |
| Last 90 days, from block 26,050,748 | 644 | 436 (68%) | 156 | 43 |

The ratings cover ETH for that reason.
