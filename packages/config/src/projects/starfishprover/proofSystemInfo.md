## Description

Tacit Starfish settles on Ethereum in blocks of private spends. Every block needs two proofs of the same block program, one made with Ziren and one with SP1 Hypercube. A break of one proof system alone does not let an invalid block through. Both proofs run the same program code, so an error in that code would pass both.

## Proof system

### Spend proofs

A user proves each spend on their own device with a custom circuit built on [Plonky3](https://github.com/Plonky3/Plonky3) over the KoalaBear field. The proof shows that the spent notes exist and belong to the user, and that no value is created. It uses only hashes and needs no trusted setup.

### Block proofs

The block program checks every spend proof and computes the new state. It is compiled for two zkVMs:

- **[Ziren](https://github.com/ProjectZKM/Ziren)** proves MIPS programs. Tacit uses its own [fork](https://github.com/z0r0z/Ziren). The last proof is a STARK over KoalaBear with Keccak commitments. Ethereum checks it directly, in several transactions because of its size. It uses no elliptic curves and needs no trusted setup.
- **[SP1 Hypercube](https://github.com/succinctlabs/sp1) v6.1.0** proves RISC-V programs. The last proof is a Groth16 proof over BN254. Its verifying key comes from the Tacit Praxis ceremony, not from Succinct's, so Starfish does not use Succinct's verifiers.
