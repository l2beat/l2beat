Lighter's Plonk wrapper over BLS12-381 uses a universal KZG structured reference string: the points `[tau^i]_1` for `i = 0 .. 2^25 + 2` and `[tau]_2`.

The starting point is `challenge_19`, the output of Filecoin's phase 1 powers of tau ceremony over BLS12-381, which had 19 participants in 2019. On 8 December 2026 Lighter added one contribution of its own with a tool built on gnark-crypto's KZG `MpcSetup`, and sealed the result with a fixed public constant instead of a randomness beacon. There was no public call to participate.

The setup is secure if at least one of the 19 Filecoin participants or Lighter discarded their secret.

The ceremony record lists the SHA-256 of each file, but the contribution file and the final SRS are not linked from it, so the chain cannot be replayed from public data yet. The `[tau]_2` point in the deployed verifiers differs from the one in `challenge_19`, which is consistent with an extra contribution after Filecoin's ceremony.

- Ceremony tool, record and verification instructions: <https://github.com/elliottech/lighter-prover/tree/main/gnark-plonky2-verifier/trusted_setup/ceremony>.
- Filecoin phase 1 attestations: <https://github.com/arielgabizon/perpetualpowersoftau>.
- Filecoin phase 2 attestations, which name the location of `challenge_19`: <https://github.com/filecoin-project/phase2-attestations#phase1>.
