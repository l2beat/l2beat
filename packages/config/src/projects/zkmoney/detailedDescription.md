zk.money on Aztec v5 let you pay privately in DAI and hold savings in sUSDS. Payments hid who paid whom and how much. Both Ethereum portals froze when Aztec switched to v6. The portals have refused deposits since then. You recover a balance through a refund.

A refund needs a proof of your notes, your passkey's signature and the signature of a registered enclave, an isolated program on AWS Nitro. Recipient and amount become public on Ethereum.

### Upgrade or refund

Desktop can also move your balance to [zk.money on Aztec v6](/privacy/projects/zkmoneyv6). The upgrade is the more private way out. It is free and names no receiving address. Ethereum shows [the amount](https://docs.zk.money/docs/privacy) minutes after your name moves to v6, which ties it to the name. A later withdrawal in a common amount hides among the users of v6. A refund ties the amount to the receiving address. With "Privately, pay with zk.money" Desktop [moves your name first](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/wallet-features/src/flows/withdraw/zkMoneyExit.ts#L1-L5), which ties that address to the name.

### Recovering funds

Desktop's recovery client pays your balance to an Ethereum address. The portal pays the notes that were unspent at the freeze, without a deadline. The enclave reads the refund before it signs. One refund pays at most {{transactionAmountCap}}. Desktop sends a larger balance in several.

The portal charges nothing. The relay deducts [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/core/src/constants/index.ts#L542) from each refund. If you [send the refund from your own wallet](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#direct-refund-route), you pay the gas and that wallet becomes public. We tested this route with a simulated wallet and did not refund a holder's note.

### The v5 archive

By default Aztec Labs' archive node answers your note lookups. You can [restore the v5 snapshot](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#restore-the-v5-snapshot) from Arweave and serve it on your computer instead. The change starts a fresh scan for the notes you held at the freeze.

### Enclave images

Each portal accepts one enclave image. The DAI image is published and [rebuilds from public source](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-enclave.md). The sUSDS image is unpublished, which leaves sUSDS holders dependent on Aztec Labs' registered signers.

### Public records

Names publish Aztec addresses and keys on Ethereum. Reusing a deposit address linked those deposits. Each move into or out of savings published the DAI and share amounts through the same escrow. The resolver operator could tie payments made through a name to its owner.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [recovery client](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client) of Desktop rebuilds from source byte for byte.
