Trusted setup for KZG commitments over the BN254 curve, used by Halo2 proofs. It is the state of the Perpetual Powers of Tau ceremony after 84 contributions, converted to the Halo2 format by Axiom.

- Ceremony with the list of contributors: [Perpetual Powers of Tau](https://github.com/privacy-scaling-explorations/perpetualpowersoftau#readme)
- Converted files, named after the ceremony file `challenge_0085`: [kzg_bn254_8.srs](https://axiom-crypto.s3.amazonaws.com/challenge_0085/kzg_bn254_8.srs)

The last 128 bytes of each file hold the setup point `[tau]_2`. The deployed OpenVM verifiers embed the same point, negated, in their final pairing check.
