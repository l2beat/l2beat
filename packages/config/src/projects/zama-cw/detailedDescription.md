Zama Confidential Tokens let you send USDC on Ethereum while hiding your balance and payment amounts. You wrap USDC into cUSDC and unwrap it to get USDC back. Anyone can see who pays whom and how much each address wraps and unwraps.

The app sends encrypted amounts through Zama’s relay. Payments depend on the {{coprocessorSignerCount}} coprocessors that process encrypted inputs. Unwrapping needs signatures from {{kmsThreshold}} of the {{kmsSignerCount}} key management service (KMS) operators. Any {{kmsKeyThreshold}} KMS operators together can decrypt every amount. Zama’s governance multisigs can upgrade the contracts immediately.

![Zama Confidential Tokens architecture](/images/architecture/zama.png#center)

### Architecture

The tokens follow [ERC-7984](https://eips.ethereum.org/EIPS/eip-7984) and use fully homomorphic encryption (FHE), which lets contracts compute on encrypted amounts. One FHE key pair protects every balance and amount. Wallets encrypt with its public key, and the coprocessors compute on the ciphertexts without decrypting them. The KMS operators hold the secret key in shares and decrypt on request.

### Flow

1. **Wrap.** You deposit a token into its confidential wrapper, such as USDC into cUSDC. Your address and the amount are public.
2. **Transfer.** Your wallet encrypts the amount. Coprocessors update the balances. If your balance is too low, the transfer can succeed on Ethereum with zero tokens sent. Check the amount received in your wallet.
3. **Unwrap.** The wrapper marks the amount for public decryption. Anyone can submit the signed result to release USDC to the chosen recipient.

### App

Before every write, the app checks the address with Zama's screening service, which refuses fresh addresses. Zama’s [hosted relay requires an API key](https://docs.zama.org/protocol/sdk/guides/relayer-api-keys), including for the SDK’s encryption file lookup. Ethereum publishes the identifiers and digests needed to check copies from another source. A self-run relayer's wallet signs and pays for every request, which publicly links the accounts it serves. The vault deposit form shares the user's vault balance with Merkl for extra rewards, [on by default, opt-out available](https://www.zama.org/post/confidential-rewards-with-merkl-are-now-available-to-claim).

### Yield vaults

Vault deposits are batched. You join the open batch with an encrypted amount. After about {{minBatchAgeHours}} hours the batch total is unwrapped publicly, deposited into the Morpho vault and the shares wrapped back. Each depositor claims an encrypted share. The app also joins other vaults' batches with encrypted zero amounts as decoys to hide which vault the user actually joined.

### Swaps

A swap is a sealed-bid auction on ConfidentialSwap. It locks the user's tokens in the swap contract's escrow until it settles or is reclaimed. Approved market makers quote every order, including decoys. The winner is public, sees the real order and has to settle it within a time window.

### KMS

The [KMS operators](https://docs.zama.org/protocol/protocol-apps/addresses/mainnet/ethereum#operator-staking) are Zama, Dfns, Figment, Fireblocks, InfStones, Unit410, LayerZero, Ledger, Omakase, Stake Capital, OpenZeppelin, Etherscan and Conduit. Each holds a share of the FHE secret key and a key that signs results for Ethereum. The protocol checks an onchain access list (ACL) before requesting decryption for an account. [Zama states](https://docs.zama.org/protocol/protocol/overview/kms) that they run in AWS Nitro enclaves, but Ethereum checks only their signatures. Removing an operator onchain leaves its key share intact.

### Coprocessors

[Artifact, Blockscape, Luganodes, P2P and Zama](https://github.com/zama-ai/protocol-registry/blob/944485d168957ae5857e675281eec0329c7fb9ff/mainnet.md#operator-staking) run the coprocessors, which compute on ciphertexts and check every encrypted input. Ethereum accepts an input signed by {{coprocessorThreshold}} of {{coprocessorSignerCount}} of them, so they are trusted for validity. Zama stores all ciphertexts in a [public bucket](https://coprocessor-1.mainnet.zama.org/). The Zama Gateway, an L3 on Arbitrum, relays decryption requests and publishes who reads which balance and when. If all copies of a ciphertext disappear, even the KMS cannot recover that balance.

### Compliance

Each token's owner, controlled by the multisigs, can block users and check them against the underlying token's denylist, as cUSDC does with USDC's blacklist. It can also appoint a pauser that halts the token, and observers that decrypt all of its balances and amounts. No token has a pauser or an observer. ConfidentialSwap has its own compliance address, set at deployment. Issuers of underlying tokens like USDC can freeze a token's whole escrow.

### Paying the Gateway directly

[One caller](https://github.com/l2beat/l2beat/blob/f14dc1c7fc7debf119d5d5e3cc6f640ee5e9de4a/packages/config/src/projects/zama-cw/verificationSteps-recovery.md#check-a-caller-paid-withdrawal) paid the Gateway fees and received 10 USDC on Ethereum. At the time one coprocessor signature sufficed. We also tested two proofs with the three signatures required today. The wrapper accepted both in simulation. A successful transfer call alone cannot show how much the recipient received.

### Fees

Users pay Ethereum gas. The relayer pays [Gateway gas in ETH](https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/docs/zama-token.md#L97-L117) and approves the Gateway’s payment contract to spend ZAMA. Each input verification request costs {{inputPrice}} ZAMA. Each decryption request costs {{decryptionPrice}} ZAMA. Transferring and then unwrapping with separate encrypted amounts takes two input checks and one public decryption.
