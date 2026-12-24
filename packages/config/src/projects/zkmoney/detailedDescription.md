zk.money on Aztec v5 let you pay privately in DAI and hold savings in sUSDS. Payments hid who paid whom and how much. Both Ethereum portals froze when Aztec switched to v6. Deposits revert since. You recover a balance through a refund.

A refund needs a proof of your notes and the signature of a registered enclave, an isolated program on AWS Nitro. Recipient and amount become public on Ethereum.

### Recovering funds

Install [Desktop 0.1.33](https://github.com/aztec-labs-eng/zkmoney/releases/tag/v0.1.33) and sign in with your passkey. Its recovery client pays your balance to an Ethereum address or moves it to zk.money on Aztec v6. Each route pays a different contract, and the client reads both addresses from a list that Aztec Labs controls.

The portal checks that you held unspent notes at the freeze. The enclave reads the refund before it signs.

### Choosing a recovery node

To keep note lookups on your computer, [restore the v5 snapshot](https://github.com/l2beat/l2beat/blob/b6a91c9d0d0b95cddec267a749e01f4d02f359fc/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#restore-the-v5-snapshot) from Arweave. Set the old network node under Settings → Endpoints to the local URL that the service prints. The change starts a fresh scan for the notes you held at the freeze.

### Hiding a refund from Aztec Labs

Desktop tells Aztec Labs which account is open and later which address gets the refund. To keep them apart, add `0.0.0.0 account.zk.money` and `0.0.0.0 api.production.xmtp.network` to the hosts file of your computer before you start Desktop. A registered account signs in without them.

Set your own nodes for Aztec, the old network and Ethereum under Settings → Endpoints. Send all traffic through [NymVPN](/publications/privacy-methodology#tool-nymvpn) or [Whonix](/publications/privacy-methodology#tool-tor-systems) with UDP blocked. Turn off any system proxy, or Desktop opens the hosted wallet.

### Withdrawing without the relay

Your Ethereum wallet can [submit the refund and pay its gas](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#check-the-direct-refund-route). The withdrawal screen still checks the recipient with Aztec Labs. The wallet's public code can build the refund without that check. We tested this flow with a simulated wallet and replayed earlier settlements. We did not refund a holder's note.

### Enclave images

Each portal accepts one enclave image. The DAI image is published and [rebuilds from public source](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-enclave.md). The sUSDS image is unpublished, which leaves sUSDS holders dependent on Aztec Labs' registered signers.

### Public records

Names publish Aztec addresses and keys on Ethereum. Reusing a deposit address linked those deposits. Each move into or out of savings published the DAI and share amounts through the same escrow. The resolver operator could tie payments made through a name to its owner.

### Historical fees and limits

A DAI sweep paid {{depositFee}}, or {{registrationSweepFee}} when claiming a name. Registration cost {{registrationFee}} by default, including its sweep fee.

The DAI portal took {{fpcFundingCut}} from deposits and ordinary withdrawals to sponsor Aztec fees. The sUSDS portal took {{susdsFpcFundingCut}}.

DAI deposits shared {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits shared {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}.

DAI deposits, payments and withdrawals were capped at {{transactionAmountCap}} each. sUSDS deposits and withdrawals were capped at {{susdsTransactionAmountCap}} each.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/4ea7512d30aced1892a2dc406b3f7b81143e9420/packages/config/src/projects/zkmoney/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [recovery client](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client) of Desktop rebuilds from source byte for byte.
