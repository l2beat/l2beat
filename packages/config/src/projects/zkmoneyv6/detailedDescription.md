zk.money lets you deposit DAI, pay contacts by name and withdraw to Ethereum. Payments on Aztec, a privacy rollup on Ethereum, hide who pays whom and how much. You can also move DAI into sUSDS savings and hold ETH.

Portals on Ethereum hold the funds. Every withdrawal and refund needs a zk proof and the signature of a registered enclave, an isolated program on AWS Nitro. Aztec Labs controls names and the contract lists that the released wallet uses.

### Architecture

A withdrawal is a message from Aztec. Once it is proven and signed, anyone can submit it to the portal. For a plain DAI withdrawal, the message fixes the recipient and the tip. Whoever submits it decides who receives the tip.

### Flow

1. **Deposit**: You send DAI, USDC or USDT to a deposit address (SIPA). Anyone can then move the funds into the portal, which holds them as DAI. Sender and amount are public. Reusing the address links deposits. Aztec credits you with private notes.
2. **Pay**: The wallet reads your contact's Aztec address from the name registry and sends a private transfer. The public sees encrypted notes and the hashes that mark notes as spent (nullifiers). Your contact sees who paid.
3. **Withdraw**: You burn private notes on Aztec. A relayer submits the proven withdrawal on Ethereum, which shows recipient and amount. The same transaction can [pay USDC or USDT](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/wallet-features/src/flows/withdraw/withdrawGateway.ts#L635-L663). A payout in ETH goes through a swap escrow.

### Keys

Accounts sign with a passkey. The wallet creates it in Windows Hello, on a security key or in a syncing manager on its list, such as Apple's, Google's or 1Password's. Losing the last passkey can lock you out of your account.

Passkeys are tied to auth.zk.money. The desktop app (Desktop) serves that site's permission file itself, which lets a passkey sign without a public server. We checked this in a [browser test](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-a-registered-passkey).

### App

Desktop lets you replace the Ethereum endpoint (Alchemy by default), the Aztec nodes and the enclave. The account service, which signs each name claim, and the screening of each recipient stay with Aztec Labs. The XMTP messaging network, which carries payment requests and contacts by QR code or link, receives your account's key ID.

PublicNode's Optimism endpoint receives each DAI withdrawal recipient and each address typed into a recipient search or new contact. The wallet checks there for ether.fi Cash accounts.

### Withdrawals to other chains

A separate unsigned list switches on withdrawals through Across, a bridge. Across receives the amount and route for a quote and the [transaction hash](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/wallet-features/src/flows/withdraw/bridgeOutQuote.ts#L278-L291). The wallet reads the payout through a public endpoint of the destination chain, which the settings cannot change.

### Savings

A second portal holds sUSDS, Sky's savings token, and uses the same enclaves. The SkyEscrow contract converts DAI through USDS into sUSDS shares and deposits them in that portal. Moving out reverses the process. Both amounts appear publicly under one escrow address. Withdrawing the entire position reveals the same share amount again.

A third portal holds steakUSDC, shares of Steakhouse's Prime USDC vault on the lending protocol Morpho. DAI moves in through Maker's swap contract (PSM) in one transaction. The wallet moves savings only [between the two vaults](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/docs/content/savings.md?plain=1#L28-L31) and your own DAI balance.

### ETH

ETH sent to a deposit address is wrapped and escrowed in a WETH portal with its own L2 token. The app only deposits and withdraws ETH, while payments use DAI. A withdrawal unwraps the WETH and pays ETH to the recipient in one transaction. By 24 December 2026 the portal had 25 deposits, which leaves a withdrawal few others to hide among.

### Names

A registered name publishes your Aztec address and keys on Ethereum. ENS-compatible wallets resolve it to a deposit address through a resolver operator. The only operator today is Aztec Labs, which can link deposits to your name.

### Resolver

For ENS lookups, the resolver operator derives each deposit address from a secret shared with the recipient. Desktop derives its own deposit addresses on your device. The onchain Resolver checks a zk proof on every lookup, which stops the operator from redirecting payments. Aztec Labs can still [replace the Resolver](#upgrades-and-governance).

### Migration from v5

Balances of the frozen v5 deployment move here through refunds. The wallet directs refunds of v5 notes and unclaimed deposits to a migration contract. It deposits each refund into the v6 portal for the same account. You can instead withdraw v5 balances to Ethereum.

### Exits

If a withdrawal is delayed, Desktop offers manual submission for a plain DAI payout after [an hour waiting for Ethereum settlement](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/front-core/src/core/services/bridge/withdrawalPhases.ts#L61-L121). You need ETH for gas.

After a [freeze of the portals](#upgrades-and-governance), a refund publishes recipient and amount on Ethereum.

### Fees

A DAI sweep pays {{depositFee}}, an sUSDS sweep {{susdsDepositFee}} and an ETH sweep {{wethDepositFee}}. A sweep that claims a name pays {{registrationSweepFee}}. A name you pick costs [3.75 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/docs/content/fees.md?plain=1#L8-L11) on top. A DAI withdrawal pays {{withdrawalFee}} toward Aztec fees and [0.1 DAI](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/core/src/constants/index.ts#L542) to its relayer. An ETH withdrawal pays [0.00007 ETH](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/core/src/constants/index.ts#L708) toward Aztec fees.

Gas sponsorship requires a registered name or a voucher from a registered account. Desktop stalls if the sponsor runs out of funds or fees exceed its allowance. A different client can [pay directly](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-recovery.md#check-independent-fee-options) in Aztec's fee token, Fee Juice. Bridging Fee Juice from Ethereum publicly links the funding transaction to the Aztec account.

### Limits

DAI deposits share {{depositLimit}} of capacity, refilling over {{depositRefillTime}}. sUSDS deposits share {{susdsDepositLimit}}, refilling over {{susdsDepositRefillTime}}. ETH deposits share {{wethDepositLimit}}, refilling over {{wethDepositRefillTime}}.

The contracts cap DAI deposits, payments and withdrawals at {{transactionAmountCap}} each. Desktop stops at [5,000 dollars](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/packages/docs/content/limits.md?plain=1#L22). sUSDS deposits and withdrawals are capped at {{susdsTransactionAmountCap}} each, ETH ones at {{wethTransactionAmountCap}}.

### Anonymity set

The chart and the rating count differently. The rating [traces each deposit to its funder](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-anonymity.md) and leaves out migrations from v5, which name no funder.

Deposit addresses come from three generations of factories. The chart traces depositors through the first generation's addresses and counts each address of the later ones as one depositor. It also counts each migration as one depositor. Moves out of savings do not count, because the mover already holds funds in zk.money.

### Source verification

The [token verification steps](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zkmoneyv6/verificationSteps-token.md) compare a fresh source build with the DAI and sUSDS L2 contracts pinned by their Ethereum portals. The [verifier steps](/zk-catalog/barretenberg#verifiers) regenerate the keys and Solidity verifiers of the refund and resolver circuits. The [enclave build](https://github.com/aztec-labs-eng/zkmoney-public/blob/f90b3f24ad4dbe936070c6abc38bffea047006ba/README.md#reproduce-the-enclave-image) rebuilds the approved image, whose PCR0 hash the TeeRegistry holds. The Desktop release [rebuilds from its own workflow](https://github.com/aztec-labs-eng/zkmoney/blob/9213be557b5ebe906f739a0dac3032f38d554070/.github/workflows/release-web-wallet-desktop.yml), the v5 recovery client included.
