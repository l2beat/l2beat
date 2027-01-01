zk.money lets you deposit DAI, pay contacts by name and withdraw to Ethereum. Payments on Aztec, a privacy rollup on Ethereum, hide who pays whom and how much. You can also move DAI into sUSDS savings and hold ETH.

Portals on Ethereum hold the funds. Every payment, withdrawal and refund needs a zk proof and the signature of a registered enclave, an isolated program on AWS Nitro. Aztec Labs controls names and the contract lists that the released wallet uses.

### Architecture

A withdrawal is a message from Aztec. Once it is proven and signed, anyone can submit it to the portal. The message fixes recipient, amount and tip. Whoever submits it decides who receives the tip.

### Flow

1. **Deposit**: You send DAI, USDC or USDT to a deposit address (SIPA). Anyone can then move (sweep) the funds into the portal, the contract that holds the pooled DAI. Sender and amount are public. Reusing the address links deposits. Aztec credits you with private notes.
2. **Pay**: The wallet reads your contact's Aztec address from the name registry and sends a private transfer. The public sees encrypted notes and the hashes that mark notes as spent (nullifiers). Your contact sees who paid.
3. **Withdraw**: You burn private notes on Aztec. A relayer submits the proven withdrawal on Ethereum, where recipient and amount are public. The same transaction can [pay USDC, USDT or ETH](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L758-L793) instead and add ETH for gas.

### Keys

Accounts sign with a passkey. The wallet creates it in Windows Hello, on a security key or in a syncing manager on its list, such as Apple's, Google's or 1Password's. Without a passkey you lose the account.

Passkeys are tied to auth.zk.money. The desktop app (Desktop) serves that site's permission file itself. A passkey can then sign without a public server. We checked this in a [browser test](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey).

### App

Desktop lets you replace the Ethereum endpoint (Alchemy by default), the Aztec nodes and the enclave. Aztec Labs runs three more services. Its [contract list](https://cdn.zk.money/manifest/v6/v6-prod/releases.json) loads live, even with the shipped configuration on. To replace the list, turn that setting off and enter another Configuration URL. The account service signs each name claim. The screening server passes each withdrawal address to the company [Predicate](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/address-screening.md?plain=1#L3-L18), which checks it against a sanctions policy.

The messaging network XMTP carries requests between contacts and receives an identifier of your account (key ID). Its operator [shuts the network down](https://blog.xmtp.org/self-hosted-xmtp/) on 1 February 2027.

PublicNode's Optimism endpoint receives each recipient entered on the Withdraw page and each address typed into a recipient search or new contact. That lookup finds accounts of the crypto card ether.fi Cash.

### Withdrawals to other chains

A separate unsigned list switches on withdrawals through Across, a bridge. Across receives the amount and route for a quote and later the [transaction hash](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/wallet-features/src/flows/withdraw/bridgeOutQuote.ts#L294-L307). The wallet reads the payout through a public endpoint of the destination chain, which the settings cannot change. If Across cannot complete the transfer, your refund waits in a [single-use escrow](https://etherscan.io/address/0xF13702e9Acf36C65a69ff896738d9a6cb9155028#code) that only your account can empty.

### Savings

A second portal with the same enclaves holds sUSDS, Sky's savings token. The MultiStepExecutor contract converts DAI through USDS into sUSDS shares and deposits them in that portal in one transaction. Moving out reverses the process. Both amounts are public. Withdrawing the entire position reveals the same share amount again.

A third portal holds steakUSDC, shares of Steakhouse's Prime USDC vault on the lending protocol Morpho. DAI moves in through Maker's swap contract (PSM) in one transaction. The wallet moves savings only [between the two vaults](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/privacy.md?plain=1#L54) and your own DAI balance.

### ETH

ETH sent to a deposit address is wrapped and escrowed in a WETH portal with its own L2 token. The app only deposits and withdraws ETH, while payments use DAI. A withdrawal unwraps the WETH and pays ETH to the recipient in one transaction. By 31 December 2026 the portal had taken only 33 deposits for a withdrawal to hide among.

### Names

A registered name publishes your Aztec address and keys on Ethereum. ENS-compatible wallets resolve it to a deposit address through a resolver operator. The only operator today is Aztec Labs. It can link deposits to your name. zk.money's [terms](https://docs.zk.money/terms) come from another company, Obsidion Labs Limited, and let it revoke any name.

### Resolver

For ENS lookups, the resolver operator derives each deposit address from a secret shared with the recipient. Desktop derives its own deposit addresses on your device. The onchain Resolver checks a zk proof on every lookup. The operator cannot redirect payments. Aztec Labs can still [replace the Resolver](#upgrades-and-governance).

### Migration from v5

Balances of the frozen v5 deployment move here through refunds. The wallet directs refunds of v5 notes and unclaimed deposits to a migration contract. It deposits each refund into the v6 portal for the same account. You can instead withdraw v5 balances to Ethereum.

### Recovery

If Aztec Labs disappears, Desktop [no longer shows or sends your balance](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#app-without-the-contract-list). Your passkey can still sign. You then need your own Aztec and Ethereum nodes, a saved copy of the [contract list](https://cdn.zk.money/manifest/v6/v6-prod/releases.json), an enclave on an AWS account and your own client. Desktop ships only the portals and the code of your account. We [replayed](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#withdraw-without-aztec-labs) an enclave registration and past payouts and simulated the fee. We started no enclave and ran no whole withdrawal.

After a [freeze of the portals](#upgrades-and-governance) you need your own client and an archive node of the old network or [a snapshot](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#refund-v6-notes-after-a-freeze) of it. A refund publishes recipient and amount on Ethereum.

### Late withdrawals

You can [recover the funds](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L180-L196) of a late withdrawal that converts DAI or adds ETH, of a [stuck savings move](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L146-L149) and of a failed transfer through Across. A recovery publishes the amount together with the Ethereum account that owns your name.

### Fees

A DAI sweep pays {{depositFee}}, an sUSDS sweep {{susdsDepositFee}} and an ETH sweep {{wethDepositFee}}. A sweep that claims a name pays {{registrationSweepFee}}. A name you pick costs [3.75 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/fees.md?plain=1#L8-L13) on top.

A DAI withdrawal pays [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/constants/index.ts#L542) to its relayer and [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/core/src/constants/index.ts#L712-L715) toward Aztec fees. An ETH withdrawal pays 0.00007 ETH toward Aztec fees. Conversions, added ETH, bridging and faster payouts [cost extra](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/withdraw.md?plain=1#L57-L66).

### Gas on Aztec

A sponsor pays the gas of your transactions on Aztec if you hold a registered name or a voucher from a registered account. Desktop stalls if the sponsor runs out of funds or fees exceed its allowance. A different client can [pay directly](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-independent-fee-options) in Aztec's fee token, Fee Juice. Bridging Fee Juice from Ethereum publicly links the funding transaction to the Aztec account.

### Limits

DAI deposits share {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits share {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}. ETH deposits share {{wethDepositLimit}}, refilling over {{wethDepositRefillTime}}.

The contracts cap DAI deposits, payments and withdrawals at {{transactionAmountCap}} each. Desktop stops at [5,000 dollars](https://github.com/aztec-labs-eng/zkmoney/blob/68246549410ec9b3a631207c8a2efc1176776363/packages/docs/content/limits.md?plain=1#L20-L23). sUSDS deposits and withdrawals are capped at {{susdsTransactionAmountCap}} each, ETH ones at {{wethTransactionAmountCap}}.

### Anonymity set

The chart traces each deposit to the address that funded it. It leaves out deposits without a single traceable funder and counts each migration from v5 as one depositor. Moves out of savings do not count, because the mover already holds funds in zk.money.

The rating counts only [depositors of at least 200 DAI](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-anonymity.md) and leaves out migrations, which name no funder.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [enclave build](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image) rebuilds the approved image, whose PCR0 hash the TeeRegistry holds. The wallet files of Desktop [rebuild from public source](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-build.md). The v5 recovery client has [its own recipe](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoney/verificationSteps-recovery.md#rebuild-the-recovery-client).
