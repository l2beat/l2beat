CRISP (Coercion-Resistant Impartial Selection Protocol) is a secret ballot on Interfold, a network for encrypted computation. You lock the network's token FOLD to get voting power, pick an option and send an encrypted ballot. A committee of {{committeeMembers}} members decrypts the totals. Any {{decryptionThreshold}} of them can together decrypt every ballot.

Interfold uses CRISP for its own governance. A multisig has to approve each passed proposal and can also act without a vote. Anyone else can open a CRISP vote too.

### Architecture

The Interfold contract coordinates each vote. The contract CiphernodeRegistry draws {{committeeMembers}} ciphernodes, the servers that decrypt the result, in a lottery weighted by the tickets they bought. They generate a shared public key for BFV, a lattice-based fully homomorphic encryption scheme. Each keeps a share of the secret key.

A program in the zkVM OpenVM adds up the encrypted ballots and proves the sum. The committee decrypts the sum that the contract accepted.

### Proofs

Ethereum checks four kinds of proof for a vote. They cover the committee key, each signed ballot, the sum and its decryption. All rely on the BN254 curve. The escrow that holds your FOLD checks no proofs. All but the sum proof use the trusted setup Aztec Ignition with 176 participants. The sum proof uses the [Perpetual Powers of Tau with 65 contributions](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-tallySetup.md#trusted-setup-of-the-tally).

### Flow

1. **Lock**: You lock FOLD in the escrow and [activate its voting power](https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/docs/pages/governance.mdx?plain=1#L85) in the app. Leaving takes {{exitWait}} and [works by contract calls alone](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-recovery.md).
2. **Request**: The requester opens a CRISP vote and pays for it. Voting power is fixed at that moment.
3. **Vote**: Your browser encrypts the ballot to the committee key and proves that it is well formed and signed by your wallet. The CRISP server stores it on Avail, a data availability network, signs a confirmation and submits the ballot.
4. **Mask**: Anyone can add an encrypted ballot of weight zero for any eligible address. Onchain it looks like a vote. A ballot under an address does not prove that its owner voted. The app sends one with your vote unless you switch it off.
5. **Re-vote**: A later ballot from your wallet replaces the earlier one.
6. **Tally**: The committee decrypts the sum and publishes the total of each option.

### Voting

Interfold governance votes count locked FOLD, FOLD bonded by ciphernode operators and [vesting FOLD](https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/docs/pages/governance.mdx?plain=1#L68-L74). Other CRISP votes can use an address list, built from token holders or supplied by the requester. A list counts only once a passed vote or one of Interfold's multisigs has posted its Merkle root.

A second CRISP program takes ballots on the layer 2 Aztec and has run no vote yet. Its voters register an address with a [ZKPassport proof](https://github.com/theinterfold/CRISP/blob/5f3ddfd895fa968a46df8928039c913a9f62a754/extensions/aztec/contracts/crisp_aztec/src/identity.nr#L4-L15) of their ID document. Anyone who has read its chip, such as the issuing state, can link it to that address.

### Results

Each voter counts by token weight or equally. With equal weights only a unanimous result reveals a choice. Token weights are public. If your weight exceeds an option's total, everyone sees that you did not put all of it there.

The last private vote ended on 21 October 2026. The [present proposal contract](https://etherscan.io/address/0x39c19c224a7B3F444a3C117605096ca9F1FC82ed#events) dates from 30 November and has run none.

### App

By default the app counts a random 99 to 100% of your voting power. Totals then match no balance exactly. A local build removes the trust in Interfold's hosted copy. The repository ships the app's settings only for the testnet Sepolia. A mainnet build needs the settings from the hosted app's code.

### Ciphernodes

Operators register by bonding {{bond}} FOLD and buying tickets with the stablecoin sUSDS. The lottery gives each bond-owner address at most one seat per committee. One group can hold several addresses. On 25 December 2026, 27 addresses owned the 35 active operators. In about half of [our simulated draws](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-tallySetup.md#seats-per-draw), the ten addresses with the most tickets all get a seat. Together they can decrypt the ballots. Interfold [launched](https://blog.theinterfold.com/network-alpha-mainnet/) with an initial operator set in August 2026 and does not name the operators.
