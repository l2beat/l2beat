import type { ZkCatalogTag } from '../types'
import { BN254_ADVISORY } from './bn254Advisory'

export type ZkCatalogTagType =
  (typeof ZkCatalogTagType)[keyof typeof ZkCatalogTagType]

export const ZkCatalogTagType = {
  Arithmetization: 'Arithmetization',
  curve: 'curve',
  Fflonk: 'Fflonk',
  Field: 'Field',
  Groth16: 'Groth16',
  ISA: 'ISA',
  Other: 'Other',
  PCS: 'PCS',
  Plonk: 'Plonk',
  STARK: 'STARK',
} as const

export const zkCatalogTags = [
  // STARK
  {
    id: 'Stwo',
    type: ZkCatalogTagType.STARK,
    name: 'Stwo',
    description:
      'State of the art implementation of Circle STARK zkVM, created by Starkware to prove Cairo programs, including state transition of Starknet.',
  },
  {
    id: 'Airbender',
    type: ZkCatalogTagType.STARK,
    name: 'Airbender',
    description:
      'zkVM STARK proving system operating on RISC-V ISA, developed by Matter Labs.',
  },
  {
    id: 'Boojum',
    type: ZkCatalogTagType.STARK,
    name: 'Boojum',
    description:
      'zkVM STARK proving system developed by Matter Labs for proving state transition of ZKsync Era.',
  },
  {
    id: 'Plonky3',
    type: ZkCatalogTagType.STARK,
    name: 'Plonky3',
    description:
      'Toolkit that implements a set of primitives for STARK-based zkVMs developed by Polygon Zero team.',
  },
  {
    id: 'PIL-STARK',
    type: ZkCatalogTagType.STARK,
    name: 'PIL-STARK',
    description:
      'zkVM STARK proving system that works with Polynomial Identity Language (PIL) developed by Polygon Zero team.',
  },
  {
    id: 'Stone',
    type: ZkCatalogTagType.STARK,
    name: 'Stone',
    description:
      'zkVM STARK proving system developed by Starkware for Cairo programs, including state transition of Starknet.',
  },
  {
    id: 'ZkvmProver',
    type: ZkCatalogTagType.STARK,
    name: 'zkvm-prover',
    description:
      'zkVM STARK proving system developed by Scroll for openvm programs, including state transition of Scroll.',
  },
  {
    id: 'RISC0',
    type: ZkCatalogTagType.STARK,
    name: 'Risc0',
    description:
      'zkVM STARK proving system developed by RISC ZERO for RISC-V programs.',
  },
  {
    id: 'Ziren',
    type: ZkCatalogTagType.STARK,
    name: 'Ziren',
    description:
      'zkVM STARK proving system developed by ZKM for MIPS programs, whose final proof is hash-based (WHIR over Keccak).',
  },
  // ISA
  {
    id: 'EraVM',
    type: ZkCatalogTagType.ISA,
    name: 'EraVM',
    description: 'Instruction language for ZKsync Era virtual machine.',
  },
  {
    id: 'RISCV32',
    type: ZkCatalogTagType.ISA,
    name: 'RISC-V 32bit',
    description:
      'Free and open-source universal 32-bit ISA used across a variety of hardware and software.',
  },
  {
    id: 'RISCV64',
    type: ZkCatalogTagType.ISA,
    name: 'RISC-V 64bit',
    description:
      'Free and open-source universal 64-bit ISA used across a variety of hardware and software.',
  },
  {
    id: 'ZkASM',
    type: ZkCatalogTagType.ISA,
    name: 'zkASM',
    description: 'Instruction language for Polygon zkEVM virtual machine.',
  },
  {
    id: 'CASM',
    type: ZkCatalogTagType.ISA,
    name: 'Cairo ASM',
    description: 'Instruction language for Cairo VM developed by Starkware.',
  },
  {
    id: 'EVM',
    type: ZkCatalogTagType.ISA,
    name: 'EVM',
    description: 'Instruction language for Ethereum VM.',
  },
  {
    id: 'OpenVM',
    type: ZkCatalogTagType.ISA,
    name: 'OpenVM',
    description:
      'Extensible instruction set for OpenVM zkVM developed by Axiom.',
  },
  {
    id: 'AVM',
    type: ZkCatalogTagType.ISA,
    name: 'AVM',
    description:
      'VM that executes the public part of Aztec L2 transactions, conceptually similar to EVM.',
  },
  // Plonk
  {
    id: 'Bellman',
    type: ZkCatalogTagType.Plonk,
    name: 'Bellman',
    description:
      'Bellman Rust library for Plonk proving system, originally developed for ZCash.',
  },
  {
    id: 'Gnark',
    type: ZkCatalogTagType.Plonk,
    name: 'Gnark',
    description:
      'Consensys implementation of Plonk proving system written in Go.',
  },
  {
    id: 'Halo2',
    type: ZkCatalogTagType.Plonk,
    name: 'Halo2',
    description:
      'Rust implementation of Halo2 SNARK proving system, originally developed for ZCash.',
  },
  {
    id: 'Zksync',
    type: ZkCatalogTagType.Plonk,
    name: 'Zksync',
    description:
      'Matter Labs Rust implementation of Plonk proving system, originally developed for ZKsync Lite (old ZKsync).',
  },
  {
    id: 'Lighter_BLS12_381',
    type: ZkCatalogTagType.Plonk,
    name: 'Lighter BLS12-381',
    description:
      "Lighter's gnark Plonk final wrap over BLS12-381, used by Lighter on Ethereum and Robinhood Chain.",
  },
  {
    id: 'linea',
    type: ZkCatalogTagType.Plonk,
    name: 'Linea',
    description:
      'Prover system of Linea written in Go, includes Vortex polynomial commitment and Arcane compiler.',
  },
  {
    id: 'Plonky2',
    type: ZkCatalogTagType.Plonk,
    name: 'Plonky2',
    description:
      'Toolkit for developing transparent SNARKs based on PLONK and FRI developed by Polygon Zero team.',
  },
  {
    id: 'AztecV1',
    type: ZkCatalogTagType.Plonk,
    name: 'AztecV1',
    description:
      'First version of Aztec implementation of Plonk proving system, originally developed for zk.money (AZTEC v1).',
  },
  {
    id: 'Jellyfish',
    type: ZkCatalogTagType.Plonk,
    name: 'Jellyfish',
    description:
      'Open-source toolkit of various cryptographic primitives, including an implementation of Plonk SNARK, developed in Rust by Espresso Systems.',
  },
  {
    id: 'UltraHonk',
    type: ZkCatalogTagType.Plonk,
    name: 'UltraHonk',
    description:
      'A KZG-based PLONKish proving system featuring many optimizations, including a sumcheck argument over a boolean hypercube. Developed by Aztec as a part of Barretenberg library.',
  },
  {
    id: 'CHONK',
    type: ZkCatalogTagType.Plonk,
    name: 'CHONK',
    description:
      'PLONKish proving system, designed for client-side proving. Includes sumcheck argument over a hypercube, HyperNova-like folding schemes and GoblinPlonk EC operation optimization over Grumpkin curve. Developed by Aztec as a part of Barretenberg library.',
  },
  // Fflonk
  {
    id: 'Zksync',
    type: ZkCatalogTagType.Fflonk,
    name: 'Zksync',
    description:
      'Matter Labs Rust implementation of Fflonk improvement over standard Plonk proving system.',
  },
  {
    id: 'Snarkjs',
    type: ZkCatalogTagType.Fflonk,
    name: 'Snarkjs',
    description:
      'Circom / iden3 implementation of Fflonk improvement over standard Plonk proving system written in JS.',
  },
  // Groth16
  {
    id: 'Arkworks',
    type: ZkCatalogTagType.Groth16,
    name: 'Arkworks',
    description: 'Arkworks implementation of Groth16 written in Rust.',
  },
  {
    id: 'Gnark',
    type: ZkCatalogTagType.Groth16,
    name: 'Gnark',
    description:
      'Consensys implementation of Groth16 proving system written in Go.',
  },
  {
    id: 'SP1_v6_0_0',
    type: ZkCatalogTagType.Groth16,
    name: 'SP1 v6.0.0',
    description: "Succinct's Groth16 final wrap circuit for SP1 zkVM v6.0.0",
  },
  {
    id: 'SP1_v6_1_0',
    type: ZkCatalogTagType.Groth16,
    name: 'SP1 v6.1.0',
    description: "Succinct's Groth16 final wrap circuit for SP1 zkVM v6.1.0",
  },
  {
    id: 'Risc0_v3_1_0',
    type: ZkCatalogTagType.Groth16,
    name: 'Risc0 v3.1.0',
    description:
      "RISC Zero's Groth16 final wrap circuit for risc0 v3.1.0, proven with snarkjs.",
  },
  {
    id: 'Risc0_v3_2_0',
    type: ZkCatalogTagType.Groth16,
    name: 'Risc0 v3.2.0',
    description:
      "RISC Zero's Groth16 final wrap circuit for risc0 v3.2.0, proven with snarkjs.",
  },
  {
    id: 'Snarkjs',
    type: ZkCatalogTagType.Groth16,
    name: 'Snarkjs',
    description:
      'Circom / iden3 implementation of Groth16 proving system written in JS.',
  },
  {
    id: 'EthSnarks',
    type: ZkCatalogTagType.Groth16,
    name: 'EthSnarks',
    description:
      'EthSnarks implementation of Groth16 proving system written in C++.',
  },
  {
    id: 'websnark',
    type: ZkCatalogTagType.Groth16,
    name: 'websnark',
    description:
      'Fast browser-native ZK SNARK prover written in WASM by Tornado Cash team.',
  },
  // Curve
  {
    id: 'BN254',
    type: ZkCatalogTagType.curve,
    name: 'BN254',
    description:
      "BN254, aka BN256, aka alt_bn128 pairing-friendly 254-bit prime field Weierstrass elliptic curve. It is the curve of Ethereum's pairing precompile (EIP-197).",
    warning: `${BN254_ADVISORY} Anyone who can break the curve can forge proofs that a BN254 verifier accepts.`,
  },
  {
    id: 'BW6-761',
    type: ZkCatalogTagType.curve,
    name: 'BW6-761',
    description:
      'Pairing-friendly 761-bit prime field elliptic curve introduced by Housni and Guillevic.',
  },
  {
    id: 'BLS12-377',
    type: ZkCatalogTagType.curve,
    name: 'BLS12-377',
    description:
      'Pairing-friendly 377-bit prime field Weierstrass elliptic curve.',
  },
  {
    id: 'BLS12-381',
    type: ZkCatalogTagType.curve,
    name: 'BLS12-381',
    description:
      'Pairing-friendly 381-bit prime field Weierstrass elliptic curve with a 255-bit scalar field. Ethereum supports its operations natively through the EIP-2537 precompiles.',
  },
  {
    id: 'BLS12-446',
    type: ZkCatalogTagType.curve,
    name: 'BLS12-446',
    description:
      'Pairing-friendly 446-bit prime field Weierstrass elliptic curve with a 299-bit scalar field, used by Zama.',
  },
  {
    id: 'Grumpkin',
    type: ZkCatalogTagType.curve,
    name: 'Grumpkin',
    description:
      'Curve that forms a curve cycle together with BN254, which allows highly efficient recursive proof composition by switching between these two curves.',
  },
  {
    id: 'Pallas',
    type: ZkCatalogTagType.curve,
    name: 'Pallas',
    description:
      'Prime-order 255-bit curve designed by the Electric Coin Company that forms the Pasta curve cycle together with Vesta. It is not pairing-friendly, so it is used with transparent polynomial commitments such as IPA.',
  },
  {
    id: 'Vesta',
    type: ZkCatalogTagType.curve,
    name: 'Vesta',
    description:
      'Prime-order 255-bit curve that forms the Pasta curve cycle together with Pallas. Its scalar field is the base field of Pallas, which allows efficient recursive proof composition by switching between the two curves.',
  },
  // Field
  {
    id: 'Mersenne31',
    type: ZkCatalogTagType.Field,
    name: 'Mersenne31',
    description: 'Prime field of order p = 2**31 - 1.',
  },
  {
    id: 'Goldilocks',
    type: ZkCatalogTagType.Field,
    name: 'Goldilocks',
    description: 'Prime field of order p = 2**64 - 2**32 + 1.',
  },
  {
    id: 'BabyBear',
    type: ZkCatalogTagType.Field,
    name: 'Baby Bear',
    description: 'Prime field of order p = 15 * 2**27 + 1.',
  },
  {
    id: 'KoalaBear',
    type: ZkCatalogTagType.Field,
    name: 'Koala Bear',
    description: 'Prime field of order p = 2**31 - 2**24 + 1.',
  },
  {
    id: 'felt252',
    type: ZkCatalogTagType.Field,
    name: 'felt252',
    description: 'Prime field of order p = 2**251 + 17 * 2**192 + 1.',
  },
  {
    id: 'Proth120',
    type: ZkCatalogTagType.Field,
    name: 'Proth120',
    description: 'Prime field of order p = 7 * 2**120 + 1.',
  },
  // PCS
  {
    id: 'KZG',
    type: ZkCatalogTagType.PCS,
    name: 'KZG',
    description:
      'Polynomial commitment scheme that requires a universal trusted setup, introduced by Kate, Zaverucha and Goldberg.',
  },
  {
    id: 'IPA',
    type: ZkCatalogTagType.PCS,
    name: 'IPA',
    description:
      'Inner product argument polynomial commitment scheme based on the discrete logarithm assumption. It requires no trusted setup, at the cost of verifier time linear in the circuit size.',
  },
  // Arithmetization
  {
    id: 'Plonkish',
    type: ZkCatalogTagType.Arithmetization,
    name: 'Plonkish',
    description:
      'General name for PLONK-like arithmetizations, i.e. value matrix with polynomial constraints, custom gates and lookup arguments.',
  },
  {
    id: 'R1CS',
    type: ZkCatalogTagType.Arithmetization,
    name: 'R1CS',
    description:
      'Rank 1 constraint system defined by a set of quadratic conditions on the circuit input.',
  },
  {
    id: 'AIR',
    type: ZkCatalogTagType.Arithmetization,
    name: 'AIR',
    description:
      'Algebraic intermediate representation that encodes a valid VM execution trace with polynomials.',
  },
  {
    id: 'eAIR',
    type: ZkCatalogTagType.Arithmetization,
    name: 'eAIR',
    description:
      'Extended algebraic intermediate representation introduced by Polygon Zero for eSTARK.',
  },
  // Other
  {
    id: 'CustomCircuits',
    type: ZkCatalogTagType.Other,
    name: 'App-specific circuits',
    description: 'This project uses custom app-specific ZK circuits.',
  },
  {
    id: 'TfheZkPok',
    type: ZkCatalogTagType.Other,
    name: 'tfhe-zk-pok',
    description:
      "Zama's Rust library for zero-knowledge proofs that an amount is encrypted correctly with TFHE. It needs a universal trusted setup.",
  },
] as const satisfies ZkCatalogTag[]

type AnyZkCatalogTag = (typeof zkCatalogTags)[number]

export const ZK_CATALOG_TAGS: {
  [T in keyof typeof ZkCatalogTagType]: {
    [K in Extract<AnyZkCatalogTag, { type: T }>['id']]: ZkCatalogTag
  }
} = zkCatalogTags.reduce((acc, zkCatalogTag) => {
  if (!acc[zkCatalogTag.type]) acc[zkCatalogTag.type] = {}
  acc[zkCatalogTag.type][zkCatalogTag.id] = zkCatalogTag
  return acc
  // biome-ignore lint/suspicious/noExplicitAny: needed any
}, {} as any)
