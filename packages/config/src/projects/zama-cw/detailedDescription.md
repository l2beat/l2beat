You wrap USDC into cUSDC, pay with it on Ethereum and unwrap it to get USDC back. cUSDC keeps balances and payment amounts encrypted.

Two groups of operators run the protocol. {{coprocessorSignerCount}} coprocessors compute on encrypted amounts. {{kmsSignerCount}} decryption operators, which Zama calls the key management service (KMS), share the key that decrypts them. Decrypting takes {{kmsKeyThreshold}} of them. Unwrapping needs signatures from {{kmsThreshold}}.

![Zama Confidential Tokens architecture](/images/architecture/zama.png#center)

### Architecture

The tokens follow [ERC-7984](https://eips.ethereum.org/EIPS/eip-7984) and use fully homomorphic encryption (FHE), which lets contracts compute on encrypted amounts. One FHE key pair protects every balance and amount. Wallets encrypt amounts with its public key.

### Flow

1. **Wrap**: You deposit a token into its confidential wrapper, such as USDC into cUSDC. Your address and the amount are public.
2. **Transfer**: The app encrypts the amount. Coprocessors update the balances. If your balance is too low, the transfer can succeed on Ethereum with zero tokens sent. Check your decrypted balance in the app afterwards.
3. **Unwrap**: The wrapper marks the amount for public decryption. Anyone can submit the signed result to release USDC to the chosen recipient. An open payout does not expire. If a pause or a freeze by USDC's issuer Circle stopped your payout, choose Finalize under Activity once it ends.

### App

Before every transaction, the app sends your address to Zama, which has the analytics company [Elliptic](https://www.zama.org/legal/zama-app-privacy-notice) screen it. Zama keeps the results for ten years. The app sends encrypted amounts and decryption requests through Zama's relay to the Gateway, a separate blockchain. Other clients need an [API key](https://docs.zama.org/protocol/sdk/guides/relayer-api-keys) for the relay. The relay also tells the app which two public files to use for encryption. The app compares them with hashes on Ethereum, which it reads through Zama's own server. In vaults with a campaign of the reward service Merkl, the deposit form [shares your vault balance](https://www.zama.org/post/confidential-rewards-with-merkl-are-now-available-to-claim) with it. Turn off "Eligible for ZAMA rewards" to prevent that.

### Yield vaults

Vault deposits are batched. You join the open batch with an encrypted amount. After about {{minBatchAgeHours}} hours the batch total is unwrapped publicly and deposited into the vault, on Morpho or a platform like [Plume, NUVA or Yuzu](https://www.zama.org/post/confidential-yield-is-now-available-for-plume-nuva-and-yuzu). The vault shares are then wrapped. Each depositor claims an encrypted share. Plume [checks your address](https://www.zama.org/legal/zama-app-privacy-notice) before it accepts a deposit, and its vault tokens [can be frozen or seized](https://www.zama.org/legal/zama-app-terms). The app also joins other vaults' batches with encrypted zero amounts as decoys to hide which vault you joined.

### Swaps

A swap is a sealed-bid auction on ConfidentialSwap. It locks your tokens in the swap contract's escrow until it settles or you reclaim them. It hides your real order among decoys. Approved market makers quote all of them. Only one is approved today. The winner is public, sees the real order and must settle it within a time window.

### Decryption operators

The [operators](https://docs.zama.org/protocol/addresses/mainnet/core#operator-staking) are Zama, Dfns, Figment, Fireblocks, InfStones, Unit410, LayerZero, Ledger, Omakase, Stake Capital, OpenZeppelin, Etherscan and Conduit. Each holds a share of the FHE secret key and a key that signs results for Ethereum. [Zama's docs](https://docs.zama.org/protocol/protocol/overview/kms) say that independent custodians hold encrypted fragments of each share, which a quorum of them can restore. An onchain access list (ACL) decides which account can request decryption of an amount. Your app collects {{userDecryptionThreshold}} answers before it shows your own balance. {{kmsKeyThreshold}} would be enough to decrypt it. [Zama states](https://docs.zama.org/protocol/protocol/overview/kms) that the operators run in AWS Nitro enclaves. ZamaGovMultisigB, one of the governance multisigs, [published the hashes](https://etherscan.io/tx/0xd89e2d7a3ac00675c42cc5cdcb2197470eac4865e55382eff1285f0c1fcf0c97#eventlog) of their images on Ethereum. No one outside can rebuild them, and Ethereum checks only the operators' signatures. Removing an operator onchain leaves its key share intact.

### Trusted setup

The proofs that come with encrypted amounts rest on a trusted setup. Up to {{kmsSignerCount}} decryption operators each added a secret in turn. The setup is safe if at least one of them erased it. We found [no public transcript](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zama-cw/verificationSteps-recovery.md#effect-of-a-forged-input).

### Coprocessors

[Artifact, Blockscape, Luganodes, P2P and Zama](https://github.com/zama-ai/protocol-registry/blob/944485d168957ae5857e675281eec0329c7fb9ff/mainnet.md#operator-staking) run the coprocessors, which compute on ciphertexts and check every encrypted input. Ethereum accepts any input that {{coprocessorThreshold}} of {{coprocessorSignerCount}} of them sign. Each coprocessor stores the ciphertexts in a public bucket, such as [Zama's](https://coprocessor-1.mainnet.zama.org/). The Gateway, an L3 on Arbitrum, relays decryption requests and publishes who reads which balance and when. If all copies of a ciphertext disappear, even the decryption operators cannot recover that balance.

### Recovery

Your wallet's key is all you need to save. Every unwrap needs the signatures of {{kmsThreshold}} of the {{kmsSignerCount}} decryption operators. [Without them](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zama-cw/verificationSteps-recovery.md#unwrap-without-the-operators) the deposits stay locked until governance names new ones. New operators cannot decrypt old balances.

If Zama's relay stops, your own client can pay the Gateway itself. [One address](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/zama-cw/verificationSteps-recovery.md#check-a-caller-paid-withdrawal) paid the Gateway itself and unwrapped 10 USDC. No released app offers this. The wallet that pays also signs every request. That publicly links all accounts it serves.

### Fees

Users pay Ethereum gas. Zama's relay pays [Gateway gas in ETH](https://github.com/zama-ai/protocol-apps/blob/85eef95c797da20875fe7eeae7f8d212d760486f/docs/zama-token.md?plain=1#L97-L117) and approves the Gateway's payment contract to spend the token ZAMA. Each input verification request costs {{inputPrice}} ZAMA. Each decryption request costs {{decryptionPrice}} ZAMA. Transferring and then unwrapping with separate encrypted amounts takes two input verifications and one decryption.
