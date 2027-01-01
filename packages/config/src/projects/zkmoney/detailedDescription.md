zk.money on version 5 of the privacy rollup Aztec let you pay privately in DAI and hold savings in sUSDS, Sky's savings token. Payments hid who paid whom and how much. The portals, the two Ethereum contracts that hold the funds, froze when Aztec switched to v6. You recover a balance through a refund.

In August 2026 Aztec [disclosed a flaw](https://aztec.network/blog/alpha-v5-proving-system-vulnerability) in the proofs of v5. It cannot tell whether anyone used it. A note forged before the freeze counts like a real one and can take a refund.

A refund needs a proof of your notes, your passkey's signature and the signature of a registered enclave, an isolated program on AWS Nitro. Recipient and amount become public on Ethereum.

### Upgrade or refund

The desktop app (Desktop) can also move your balance to [zk.money on Aztec v6](/privacy/projects/zkmoneyv6). The upgrade is the more private way out. The ratings and steps on this page cover the refund. The upgrade is free and names no receiving address. Ethereum shows [the amount](https://docs.zk.money/docs/privacy) minutes after your name moves to v6. Anyone can then tie it to the name. A later withdrawal in a common amount hides among the users of v6.

### Recovery

The portal pays the notes that were unspent at the freeze, without a deadline. One refund pays at most {{transactionAmountCap}}. Desktop sends a larger balance in several.

The relayer deducts [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/constants/index.ts#L542) from each refund. If you [send the refund from your own wallet](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#direct-refund-route), you pay the gas and that wallet becomes public. We tested this route with a simulated wallet and did not refund a holder's note.

Without Aztec Labs you need your passkey, the v5 archive, the [contract list](https://d1ylrbyes5g693.cloudfront.net/prod.v4.json) and a client of your own. Save the archive and the list while their servers run. We ran no whole refund this way.

### The v5 archive

By default Aztec Labs' archive node answers your note lookups. You can [restore the v5 snapshot](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#restore-the-v5-snapshot) from Arweave and serve it on your computer instead.

### Enclave images

Each portal accepts one enclave image. The sUSDS image is unpublished. sUSDS holders depend on Aztec Labs' registered signers.

### Public records

Names publish Aztec addresses and keys on Ethereum. Reusing a deposit address linked those deposits. Each move into or out of savings published the DAI and share amounts under one escrow address.
