Trusted setup 2026-12-01.1 for the Groth16 wrapper of the Risc0 v3.2.0 STARK verify circuit. The deployed `RiscZeroGroth16Verifier` v3.2.0 uses its verifying key, which replaced the v3.1.0 key after the circuit fixes of GHSA-2hwm-f3w3-mqh4.

Phase 1 is the `ppot_0080_23.ptau` file of the [Perpetual Powers of Tau ceremony](https://github.com/privacy-ethereum/perpetualpowersoftau) used for v3.1.0. The verifying key's alpha and beta equal those of the v3.1.0 verifier.

The final proving key that the v3.2.0 prover image downloads lists two phase 2 entries: a contribution named "1st Contributor Name" and a beacon named "Final Beacon phase2". Both names are the placeholders of the ceremony script in the risc0 repository, which also fixes the beacon value. No ceremony announcement, contributor list or attestation is published.

- Proving key used by the v3.2.0 prover image: <https://github.com/risc0/risc0/blob/31f6d18c3aac6032f2d1730f9886af3c2724ad6d/groth16_proof/docker/prover.Dockerfile>.
- Ceremony script with the placeholder name and beacon: <https://github.com/risc0/risc0/blob/31f6d18c3aac6032f2d1730f9886af3c2724ad6d/groth16_proof/scripts/run_ceremony.sh>.
- Proving key: <https://artifacts.risczero.net/zkey/2026-12-01.1/stark_verify_final.zkey.gz>.
- Advisory that introduced the setup: <https://github.com/risc0/risc0/security/advisories/GHSA-2hwm-f3w3-mqh4>.
