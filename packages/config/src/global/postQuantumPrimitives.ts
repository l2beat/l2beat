/**
 * Cryptography a contract can rely on that a quantum computer breaks, curves
 * first and plain signatures last: the order a contract and the dashboard
 * list them in.
 */
export const POST_QUANTUM_PRIMITIVES = [
  'BN254',
  'BLS12-381',
  'KZG',
  'P-256',
  'P-384',
  'STARK curve',
  'Ed25519',
  'ECDSA',
] as const
export type PostQuantumPrimitive = (typeof POST_QUANTUM_PRIMITIVES)[number]
