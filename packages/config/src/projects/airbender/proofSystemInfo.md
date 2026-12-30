## Description

Airbender is the most advanced zkVM developed by Matter Labs. It operates on RISC-V ISA and is designed to prove state transition function of [zk stack](https://zkstack.io) chains in combination with [ZKsync OS](https://github.com/matter-labs/zksync-os), but also more general RISC-V programs.

Airbender proofs reach Ethereum in one of two ways: [wrapped into a SNARK](https://github.com/matter-labs/zkos-wrapper), or checked directly by an onchain verifier that needs no SNARK and is thus post-quantum secure. The difference is described in the onchain verification section below.

Airbender initial release [targets 81 bits of security](https://x.com/eth_proofs/status/1942468407896543694). The version that proves ZKsync Era is configured for [100 bits of security](https://github.com/matter-labs/zksync-airbender/blob/b18faac88d4e50c3badb10bd98eab1dc9d50f3a7/circuit_defs/unrolled_circuits/unified_reduced_machine_proth120_2_22/generated/prover_config_sec_100_ethproofs_soundcalc.json).

## Proof system

Airbender implements a rather standard zkVM: AIR constraints, [DEEP-FRI](https://eprint.iacr.org/2019/336) polynomial testing, RISC-V instructions with the program being stored in read-only memory and accessed by lookup arguments, recursive proving. 

Many parts of the stack are optimized for speed and efficiency, including a small field over which the computation trace is generated and a simple degree 2 AIR constraints. The initial release uses the Mersenne31 field. The version that proves ZKsync Era [uses BabyBear](https://github.com/matter-labs/zksync-airbender/blob/b18faac88d4e50c3badb10bd98eab1dc9d50f3a7/docs/philosophy_and_logic.md) and the larger Proth120 field for the last proof, the one verified onchain. It also replaces the FRI-based argument with the GKR protocol and [WHIR](https://eprint.iacr.org/2024/1586). Airbender prover could also be run in application mode without signed multiplication and division operations, thus reducing circuit complexity.

### Recursion circuits

Airbender targets proving batches of size 2**22 (~4 M) clock cycles. The proofs of such batches are pairwise recursively aggregated using zkVM in recursion mode.

### Onchain verification

**With a SNARK wrap.** The final Airbender STARK is [compressed using Boojum compressor](https://github.com/matter-labs/zkos-wrapper) and then wrapped into a Fflonk SNARK with KZG. The KZG commitment is done over BN254 curve and it uses Aztec Ignition trusted setup ceremony, see [below](#trusted-setups) for more details. This path is not quantum resistant, because a quantum computer could break the elliptic curve and forge a proof.

**Without a SNARK wrap.** This is how ZKsync Era uses Airbender since protocol version v34.2. The last recursion layer is proven over the Proth120 field with Keccak256 as the hash function. The `GkrWhirVerifier` contract checks the GKR and WHIR parts of the proof in one transaction of about 5.3M gas. This path relies on hash functions only: it uses no pairings, needs no trusted setup and is plausibly quantum resistant.
