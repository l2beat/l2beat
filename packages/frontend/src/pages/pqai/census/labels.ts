import type {
  CensusCallerRole,
  CensusKeyHolder,
  CensusPrimitive,
  CensusUpgradeability,
  ExposureCategory,
} from './types'

export const PRIMITIVE_INFO: Record<
  CensusPrimitive,
  { name: string; precompile: string; usedFor: string }
> = {
  secp256k1: {
    name: 'secp256k1',
    precompile: 'ecrecover, or modexp over its fields',
    usedFor:
      'Account signatures: permits, signed orders, multisig owners, oracle and bridge signers',
  },
  bn254: {
    name: 'BN254',
    precompile: 'ecAdd, ecMul, ecPairing, or modexp over its fields',
    usedFor: 'Pairing-based SNARK verifiers, for rollups and privacy apps',
  },
  kzg: {
    name: 'KZG',
    precompile: 'point evaluation',
    usedFor: 'Checks of data posted in blobs',
  },
  p256: {
    name: 'P-256',
    precompile: 'P256VERIFY, or modexp over its fields',
    usedFor: 'Passkeys and secure enclave signers',
  },
  bls12381: {
    name: 'BLS12-381',
    precompile: 'BLS12-381 operations, or modexp over its fields',
    usedFor: 'BLS signatures and proofs',
  },
  rsa: {
    name: 'RSA',
    precompile: 'modexp, 1024-bit modulus or more',
    usedFor: 'RSA signature checks',
  },
  ed25519: {
    name: 'Ed25519',
    precompile: 'modexp, Ed25519 field',
    usedFor: 'Ed25519 math done in Solidity',
  },
}

export const ROLE_INFO: Record<
  CensusCallerRole,
  { name: string; description: string }
> = {
  contract: {
    name: 'Other contracts',
    description:
      'Apps, tokens, bridges, oracles, proof verifiers, and ERC-4337 paymasters',
  },
  eip7702: {
    name: 'EIP-7702 accounts',
    description:
      'EOAs whose delegated code checks signatures, including accounts that later cleared their delegation',
  },
  'smart-account': {
    name: 'ERC-4337 accounts',
    description:
      'Smart-account contracts pointing to an EntryPoint (excluding paymasters)',
  },
  multisig: {
    name: 'Multisigs',
    description: 'Safe-style contracts controlled by a threshold of owners',
  },
  'no-code': {
    name: 'Ephemeral contracts',
    description:
      'Contracts created and self-destructed within a single transaction',
  },
}

export const KEY_HOLDER_LABEL: Record<CensusKeyHolder, string> = {
  user: 'User keys',
  operator: 'Operator key',
  committee: 'Committee keys',
  proof: 'Proof system',
}

export function upgradeableLabel(u: CensusUpgradeability) {
  if (u.upgradeable === undefined) return 'Not assessed yet'
  return u.upgradeable ? 'Yes' : 'No'
}

/** Groups of accounts in the exposure snapshot. */
export const EXPOSURE_INFO: Record<
  ExposureCategory,
  { name: string; key: string }
> = {
  sent: { name: 'Sent a transaction', key: 'Key onchain' },
  delegated: { name: 'EIP-7702 accounts', key: 'Key onchain' },
  bunkerMode: { name: 'Never sent a transaction', key: 'Key not onchain yet' },
  contracts: { name: 'Contracts', key: 'Controlled by their code' },
}
