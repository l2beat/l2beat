CRISP (Coercion-Resistant Impartial Selection Protocol) is a secret ballot on Interfold, a network for encrypted computation. You lock the network's token FOLD to get voting power, pick an option and send an encrypted ballot. A committee of {{committeeMembers}} members decrypts the totals.

Interfold uses CRISP for its own governance. Anyone else can open a CRISP vote too.

### Architecture

The contract CiphernodeRegistry draws {{committeeMembers}} ciphernodes, the servers that decrypt the result, in a lottery weighted by the tickets they bought. They generate a shared public key for BFV, a fully homomorphic encryption scheme. Each keeps a share of the secret key.

A program in the zkVM OpenVM adds up the encrypted ballots and proves the sum.

Ethereum checks four kinds of zero-knowledge proof for a vote. They cover the committee key, each signed ballot, the sum and its decryption.

### Flow

1. **Lock**: You lock FOLD in the escrow and [activate its voting power](https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/docs/pages/governance.mdx?plain=1#L85) in the app. Leaving takes {{exitWait}} and [works by contract calls alone](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-recovery.md).
2. **Request**: The requester opens a CRISP vote and pays for it.
3. **Vote**: Your browser encrypts the ballot to the committee key and proves that it is well formed and signed by your wallet. The CRISP server stores it on Avail, a data availability network, signs a confirmation and submits the ballot.
4. **Mask**: Anyone can add an encrypted ballot of weight zero for any eligible address. A ballot under an address does not prove that its owner voted. The app sends one with your vote unless you switch it off.
5. **Re-vote**: A later ballot from your wallet replaces the earlier one.
6. **Tally**: The committee decrypts the sum and publishes the total of each option.

### Voting

Interfold governance votes count locked FOLD, FOLD bonded by ciphernode operators and [vesting FOLD](https://github.com/theinterfold/interfold/blob/a2d7e854570e45655111a879179e3813c0202ba5/docs/pages/governance.mdx?plain=1#L68-L74).

### Results

Token weights are public. If your weight exceeds an option's total, everyone sees that you did not put all of it there.

The last private vote ended on 21 October 2026.

### App

By default the app counts a random 99 to 100% of your voting power. A local build removes the trust in Interfold's hosted copy. The repository ships the app's settings only for the testnet Sepolia. A mainnet build needs the settings from the hosted app's code.

### Ciphernodes

Operators register by bonding {{bond}} FOLD and buying tickets with the stablecoin sUSDS. The lottery gives each bond-owner address at most one seat per committee. One group can hold several addresses. In about half of [our simulated draws](https://github.com/l2beat/l2beat/blob/main/packages/config/src/projects/interfold/verificationSteps-tallySetup.md#seats-per-draw), the ten addresses with the most tickets all get a seat. Together they can decrypt the ballots. Interfold does not name the operators.
