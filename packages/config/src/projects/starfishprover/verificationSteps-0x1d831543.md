The verifier is generated from a proof of a block, so the steps start from the proof that Tacit published. Tacit states that any proof of the same program gives the same verifier; this was not tested with a second proof. This follows step 5 of [Tacit's guide](https://github.com/z0r0z/tacit/blob/9f78cac5322710d0b896d764cec8005bb0f30778/docs/REPRODUCE-BETA.md). It runs on Linux x86-64 and took about 25 minutes on 4 cores with 7 GB of memory.

1. Install Rust with the `nightly-2026-09-17` toolchain, Go 1.25 or newer, libclang (`libclang-dev` on Ubuntu), Foundry 1.10.1, a Python virtual environment with `pycryptodome`, and solc 0.8.30.

```
foundryup -i v1.10.1
python3 -m venv venv && venv/bin/pip install pycryptodome
curl -sSL -o solc-0.8.30 https://github.com/ethereum/solidity/releases/download/v0.8.30/solc-static-linux && chmod +x solc-0.8.30
sha256sum solc-0.8.30   # f3e987dc6ecebd4bd350c48edcbc320b46cf9e3109bd3fc3d88f1acaf4c428f7
```

2. Clone the three sources: the Tacit repository, Tacit's Ziren fork and the verifier generator.

```
git clone https://github.com/z0r0z/tacit && git -C tacit checkout 9f78cac5322710d0b896d764cec8005bb0f30778
git clone --branch starfish-beta https://github.com/z0r0z/Ziren ziren-fork   # commit 9dad0989406fb25943e8ffd2945a7abc8e5b321f
git clone --branch starfish-beta https://github.com/z0r0z/OPSuccinct op      # commit 1e2856b8f7470f6d719f186c670dd1006ed6bbcf
```

3. Build the generator's proof exporter.

```
cd op && RUSTUP_TOOLCHAIN=nightly-2026-09-17 cargo build --release -p ziren-shrink-export --features machine --example export_fixture && cd ..
```

4. Generate the verifier from the published proof in `contracts/starfish/programs/ziren-beta-proof/shrink`. The script builds it twice from clean directories, checks that the two builds are identical and that the verifier holds the program key and the recursion root of the fork, then deploys it on a local chain at its Ethereum addresses.

```
cd tacit/contracts/starfish
ALLOW_FORGE_VERSION=1 bash programs/install-forge-deps.sh
OP=$PWD/../../../op VENV=$PWD/../../../venv SOLC=$PWD/../../../solc-0.8.30 \
EXP=$PWD/../../../op/target/release/examples/export_fixture \
FORK_VK_ROOT=$PWD/../../../ziren-fork/crates/verifier/bn254-vk/vk_root.bin \
bash programs/ziren-entry.sh programs/ziren-beta-proof/shrink ../../../entry-out
```

5. The script prints `ziren-entry: matches` and `entry_codehash 0x1d831543c2e89f721e87e93e5c22a50377c7b40db86c7c1e19812c3abf1322de`, which is the code hash of the verifier on Ethereum:

```
cast keccak $(cast code 0x000000000001a133bB85ca514d60EF5A62ACbeEa --rpc-url <ETHEREUM_RPC>)
```

The verifier relies on 41 more contracts: a WHIR verifier, a closing module and its driver, a proof cache, a kernel table and 36 kernels. Deploying the build on a local chain with `DeployTacitBlocksV2.s.sol:deployZiren()`, as the script does, puts each of them at its Ethereum address with the same code hash as on Ethereum.
