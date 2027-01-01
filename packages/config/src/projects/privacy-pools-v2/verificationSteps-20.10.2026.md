Privacy Pools v2 uses 27 Groth16 circuits: `deposit`, `ragequit` and `transact_NxM` for 1 to 5 spent notes (N) and 1 to 5 created notes (M). The PoolVault holds the deposit and ragequit verifier addresses and routes each transact proof to the verifier registered for its (N, M). Each verifier contract hard-codes its verification key. The steps below tie the deployed bytecode to the published circuit sources and ceremony keys.

Steps, all on monorepo commit `61fac03acd1fc306164ddc234f7fac4147d04493`, two commits after tag `v1.0.2`, whose circuit sources, `.r1cs` files and keys are those of release `v1.0.0`:

1. Compile every main circuit under `packages/circuits/circuits/main` with circom 2.2.3, `--O1`, circomlib 2.0.5 and `@zk-kit/binary-merkle-root.circom` 2.0.0, the toolchain `circomkit.json` and `package.json` pin. The sha256 of each produced `.r1cs` equals the committed `packages/circuits/build/<circuit>/<circuit>.r1cs` (Git LFS).
2. Download the circuit tarballs and `transcript.json` of release `v1.0.0` and check them against `circuits-v1.0.0-SHA256SUMS.txt`. The sha256 of each `groth16_pkey.zkey` equals the hash in `packages/circuits/CEREMONY.md` and the transcript's `finalZkeyHash`.
3. Download the phase 1 file `ppot_0080_18.ptau` (Perpetual Powers of Tau contribution 80, sha256 `9693220206afab749e3d88d4ab5fdf5d36120ea102e7e587ccea0e7a5208e711`).
4. Run `snarkjs zkey verify <circuit>.r1cs ppot_0080_18.ptau <circuit>.zkey` (snarkjs 0.7.5) for all 27 circuits. Each key verifies with 500 contributions and the beacon contribution 501. For `deposit`, the 500 contribution hashes equal the transcript's `serverContributionHash` values in order and contribution 501 equals its `finalContributionHash`.
5. Read the runtime bytecode of the 27 verifiers the PoolVault names at block 26235496 and check that every coordinate of `vk_alpha_1`, `vk_beta_2`, `vk_gamma_2`, `vk_delta_2` and `IC` in the committed `groth16_vkey.json` appears in it as a PUSH constant (values with leading zero bytes use shorter pushes). All 27 match.
6. Build `packages/contracts/src/verifiers/VerifierArtifacts.sol` with `forge build` under `packages/contracts/foundry.toml` (solc 0.8.32, via-IR, 10,000 optimizer runs, EVM version prague). The runtime bytecode of each verifier equals the deployed one, metadata hash included.

## Contributors

The transcript names participants only as `participant-0001` and so on. The ceremony page let them publish a record of each contribution as a GitHub gist under their own account.

1. Search [public gists](https://gist.github.com/search?q=ppv2-ceremony+deposit) for `ppv2-ceremony` and the name of a circuit.
2. Compare `circuit`, `index` and `h_k` of each gist with `circuitId`, `contributionIndex` and `clientContributionHash` in `transcript.json`.

On 25 December 2026 we read the first pages of results for all 27 circuits. All 1,080 records matched the transcript. They came from 220 accounts, and each account stood for one participant. The circuit with the fewest had 40 accounts. A sample of ten gists dated from 9 to 13 July 2026, during the ceremony.
