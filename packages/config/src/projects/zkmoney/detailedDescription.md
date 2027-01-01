zk.money on version 5 of the privacy rollup Aztec let you pay privately in DAI and hold savings in sUSDS, Sky's savings token. Payments hid who paid whom and how much. The portals, the two Ethereum contracts that hold the funds, froze when Aztec switched to v6. You recover a balance through a refund.

In August 2026 Aztec [disclosed a flaw](https://aztec.network/blog/alpha-v5-proving-system-vulnerability) in the proofs of v5. It cannot tell whether anyone used it. A note forged before the freeze counts like a real one and can take a refund.

A refund needs a proof of your notes, your passkey's signature and the signature of a registered enclave, an isolated program on AWS Nitro. Recipient and amount become public on Ethereum.

### Upgrade or refund

The desktop app (Desktop) can also move your balance to [zk.money on Aztec v6](/privacy/projects/zkmoneyv6). The upgrade is the more private way out. The ratings and steps below cover the refund. The upgrade is free and names no receiving address. Ethereum shows [the amount](https://docs.zk.money/docs/privacy) minutes after your name moves to v6. Anyone can then tie it to the name. A later withdrawal in a common amount hides among the users of v6.

### Recovery

Desktop's recovery client pays your balance to an Ethereum address. The portal pays the notes that were unspent at the freeze, without a deadline. One refund pays at most {{transactionAmountCap}}. Desktop sends a larger balance in several.

The portal charges nothing. The relayer deducts [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/constants/index.ts#L542) from each refund. If you [send the refund from your own wallet](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#direct-refund-route), you pay the gas and that wallet becomes public. [One refund](https://etherscan.io/tx/0x06aa0bd57b2a4386c9f19ff9e34ca4959e3b934f522e5df79d78db0b1b856236) used 2.6 million gas. Desktop [calculates the cost it shows](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/sdk/src/services/migration/FrozenRefundMigrationRuntime.ts#L857-L877) with about 1 million. We tested this route with a simulated wallet and did not refund a holder's note.

Without Aztec Labs you need your passkey, the v5 archive, a saved contract list and a client of your own. We ran no whole refund this way.

### The v5 archive

By default Aztec Labs' archive node answers your note lookups. You can [restore the v5 snapshot](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#restore-the-v5-snapshot) from Arweave and serve it on your computer instead. The change starts a fresh scan for the notes you held at the freeze.

### Enclave images

Each portal accepts one enclave image. The DAI image is published and [rebuilds from public source](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-enclave.md). The sUSDS image is unpublished. The source version that Aztec Labs names for it [builds a different image](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-enclave.md#susds-image). sUSDS holders depend on Aztec Labs' registered signers. [Oxide's guide](https://oxide.aztec-labs.com/enclave/) explains how to run an enclave. On v5 you register it at the portal instead of a registry.

### Public records

Names publish Aztec addresses and keys on Ethereum. Reusing a deposit address linked those deposits. Each move into or out of savings published the DAI and share amounts under one escrow address. Other wallets asked a resolver operator for the address behind a name. That operator could tie those payments to the owner of the name.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [recovery client](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client) of Desktop rebuilds from source byte for byte.
