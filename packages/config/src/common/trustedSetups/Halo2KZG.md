Trusted setup for KZG commitments over the BN254 curve, used by Halo2 proofs. It is the state of the Perpetual Powers of Tau ceremony after contribution 0084, converted to the Halo2 format by Axiom.

The state rests on 65 contributions, 0001 to 0058 and 0078 to 0084. Contribution 0078 [continues from 0058](https://github.com/privacy-scaling-explorations/perpetualpowersoftau#note-on-chain-fork), which leaves out 0059 to 0077.

- Ceremony with the list of contributors: [Perpetual Powers of Tau](https://github.com/privacy-scaling-explorations/perpetualpowersoftau#readme)
- Converted files, named after the ceremony file `challenge_0085`: [kzg_bn254_8.srs](https://axiom-crypto.s3.amazonaws.com/challenge_0085/kzg_bn254_8.srs)

The last 128 bytes of each file hold the setup point `[tau]_2`. The deployed OpenVM verifiers embed the same point, negated, in their final pairing check.
