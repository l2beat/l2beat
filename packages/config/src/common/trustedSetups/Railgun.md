Circuit-specific phase 2 for Railgun's 91 Groth16 circuits (parameterised by transaction input and output counts) over the BN254 curve. It [builds on the Hermez ceremony](https://github.com/Railgun-Privacy/circuits-v2/blob/0aa2d13763a9fcfbb7b7ea9c02e004e71f1394bb/scripts/prepare_ceremony#L20-L24) as phase 1, using `powersOfTau28_hez_final_20.ptau`. That file contains 54 Perpetual Powers of Tau contributions and one public randomness beacon. The beacon is not an additional participant.

Every proving key in the [setup archive](https://trusted-setup-hosting.ethbeat.org/privacy/railgun/trusted_setup_railgun.zip) holds the same 20 phase 2 contributions and a beacon. Nineteen contributors left a name. The keys of all 91 circuits match the ones the pool returns from `getVerificationKey`.

Governance replaced the keys of all circuits on 28 July 2025. The earlier keys came from a public ceremony in December 2022 with 328 attestations. The pool no longer uses them.

- Setup archive on IPFS: [QmUsmnK4PFc7zDp2cmC4wBZxYLjNyRgWfs5GNcJJ2uLcpU](https://ipfs.io/ipfs/QmUsmnK4PFc7zDp2cmC4wBZxYLjNyRgWfs5GNcJJ2uLcpU)
- Ceremony of December 2022 on IPFS: [QmWAySHYhaZqioKi1ufrPJC1n1ZVtHP2w4hLA9XqqJCFne](https://ipfs.io/ipfs/QmWAySHYhaZqioKi1ufrPJC1n1ZVtHP2w4hLA9XqqJCFne)
- Phase 1 file (54 contributions and a beacon): <https://github.com/iden3/snarkjs#7-prepare-phase-2>
- Docs overview: [docs.railgun.org](https://docs.railgun.org/wiki/learn/privacy-system/trusted-setup-ceremony)
