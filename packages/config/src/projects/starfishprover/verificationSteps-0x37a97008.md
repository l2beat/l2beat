The key in `SP1VerifierPraxis` comes from the Tacit Praxis ceremony, which continues Succinct's SP1 v6.1.0 Groth16 setup. The rebuild below takes the Phase 1 and evaluations files from Succinct's own download and only the final Phase 2 file from Tacit. The seal took 47 minutes and 27 GB of memory, swap included, on a 12-core Mac.

1. Install Go 1.24 or later. Clone the [Tacit repo](https://github.com/z0r0z/tacit) and build its ceremony tool.

```
git clone https://github.com/z0r0z/tacit.git
cd tacit
git checkout f08f0319cce87b83621a0d6d9c3aaaea5764eb2b
cd ceremony-phase2
go build -o tacit-ceremony ./cmd/tacit-ceremony
```

2. Download Succinct's v6.1.0 trusted setup, the archive that the steps for the SP1 v6.1.0 Groth16 key `0x4388a21c` use, and keep its Phase 1 and evaluations files.

```
curl -L https://sp1-circuits.s3-us-east-2.amazonaws.com/v6.1.0-trusted-setup.tar.gz | tar -xzf - trusted-setup/phase1 trusted-setup/evals
shasum -a 256 trusted-setup/phase1 trusted-setup/evals
# 6acd8f6517f1d911a1eb12bdd7f0b817ba9e8fea33e34564c45cd50706976edb  trusted-setup/phase1
# 53373457073ca7cd0756fc1e64a9f0391769bb8870ba1f8d54a678b2a35e4155  trusted-setup/evals
```

3. Download the ceremony's final file, `phase2-282`. Its IPFS CID is in `ceremony-phase2/final/files.json`.

```
curl -L -o phase2-282 https://ipfs.filebase.io/ipfs/QmPHyoX3gVhbrTWiJ7jdsryfVUPMfoVuMUXtk94XMUjKfJ
shasum -a 256 phase2-282
# fae64faf8c14aeda28900a58bf138c4cb8da7e190c4b9aec93e666689a8a0000  phase2-282
```

4. Compute the final randomness from the hash of Bitcoin block 978520 and drand quicknet round 34480294, the first round after that block's header timestamp (20:44:05 UTC). The tool checks the round's signature against drand's quicknet key. Tacit's closing notice named `phase2-282`, its hash and this block on GitHub at 20:40:50 UTC on 2 December 2026, before drand round 34480294 was released at 20:44:06 UTC (a Bitcoin header timestamp is miner-set, while drand rounds release on a fixed 3-second schedule).

```
./tacit-ceremony beacon 0000000000000000000045c787cea7e83e3153616f63aeb069ecdfd994ada214 34480294
# beacon                2637719cbd353e5baa4d63200d1c0f723d4f5ce4ef9a9e2ed2f3251dc093bac3
```

5. Seal the ceremony with that randomness and hash the verifying key. The hash equals `VERIFIER_HASH` of the onchain verifier.

```
./tacit-ceremony seal trusted-setup/phase1 phase2-282 trusted-setup/evals 2637719cbd353e5baa4d63200d1c0f723d4f5ce4ef9a9e2ed2f3251dc093bac3 keys
shasum -a 256 keys/groth16_vk.bin keys/Groth16Verifier.sol
# 37a970087109bf93d0aa5abb39ad925e967e977553713fad35923e9dc67a6654  keys/groth16_vk.bin
# 735d68a63b2e29d5e3962bde304ec48476abcbb15af58bd9ffec308f18188785  keys/Groth16Verifier.sol
```

6. Compare the constants in `keys/Groth16Verifier.sol` with the verified source of `SP1VerifierPraxis` at `0x000000000000fa120efbce808Fb2E21a1fba21f6`: all 37 are equal. Compared with Succinct's SP1 v6.1.0 verifier at `0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2`, only the four delta constants differ, so both keys belong to the same circuit.

This does not check that `phase2-282` descends from Succinct's last file, `phase2-17`, through 265 valid contributions. Tacit's `verify-chain` command checks that, but it needs all 266 files of about 1 GB each.
