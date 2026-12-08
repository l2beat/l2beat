import type { EntryParameters } from '@l2beat/discovery'
import { ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import type {
  PostQuantumPrimitive,
  ProjectPostQuantum,
  ProjectPostQuantumContract,
} from '../types'
import type { PostQuantumPatch } from './PostQuantumPatch'

/** modexp is deliberately missing: on its own it is field arithmetic, used by
 *  hash-based verifiers as much as by RSA. */
const PRECOMPILE_PRIMITIVES: Record<string, PostQuantumPrimitive> = {
  ecrecover: 'ECDSA',
  bn254Add: 'BN254',
  bn254Mul: 'BN254',
  bn254Pairing: 'BN254',
  kzgPointEvaluation: 'KZG',
  bls12G1Add: 'BLS12-381',
  bls12G1Msm: 'BLS12-381',
  bls12G2Add: 'BLS12-381',
  bls12G2Msm: 'BLS12-381',
  bls12PairingCheck: 'BLS12-381',
  bls12MapFpToG1: 'BLS12-381',
  bls12MapFp2ToG2: 'BLS12-381',
  p256Verify: 'P-256',
}

const PRIMITIVE_ORDER: PostQuantumPrimitive[] = [
  'BN254',
  'BLS12-381',
  'KZG',
  'P-256',
  'P-384',
  'STARK curve',
  'Ed25519',
  'ECDSA',
]

const SAFE_PROXY_TYPE = 'gnosis safe'

/**
 * Lists the contracts of a project whose security relies on cryptography that
 * is not post-quantum secure.
 *
 * The base list is every contract that calls an elliptic-curve or pairing
 * precompile. The patch removes the ones a reviewer found not to matter and
 * adds the ones the bytecode scan cannot see.
 *
 * @param entries every entry of the project, with permissions attached
 */
export function getPostQuantumInfo(
  entries: EntryParameters[],
  patch: PostQuantumPatch,
): ProjectPostQuantum {
  const contracts = new Map<string, EntryParameters>()
  for (const entry of entries) {
    if (entry.type !== 'Contract') continue
    const key = entry.address.toLowerCase()
    if (!contracts.has(key)) contracts.set(key, entry)
  }

  const excluded = new Set<string>()
  for (const address of patch.exclude) {
    assertKnown(contracts, address, 'exclude')
    excluded.add(address.toLowerCase())
  }
  const included = new Map<string, PostQuantumPrimitive[]>()
  for (const { address, primitives } of patch.include) {
    assertKnown(contracts, address, 'include')
    if (primitives.length === 0) {
      throw new Error(`pq.json: include of ${address} names no primitive`)
    }
    if (excluded.has(address.toLowerCase())) {
      throw new Error(`pq.json: ${address} is both included and excluded`)
    }
    included.set(address.toLowerCase(), primitives)
  }

  const upgradeable = getUpgradeableAddresses(entries)

  const result: ProjectPostQuantumContract[] = []
  for (const [key, entry] of contracts) {
    if (excluded.has(key)) continue
    const primitives = sortPrimitives([
      ...getScannedPrimitives(entry),
      ...(included.get(key) ?? []),
    ])
    if (primitives.length === 0) continue

    const isSafe = entry.proxyType === SAFE_PROXY_TYPE
    // A Safe matters to a project only through what it is allowed to do.
    if (isSafe && !holdsPermission(entry)) continue

    result.push({
      address: entry.address,
      name: entry.name ?? ChainSpecificAddress.address(entry.address),
      primitives,
      kind: isSafe
        ? 'safe'
        : upgradeable.has(key)
          ? 'upgradeable'
          : 'notUpgradeable',
    })
  }

  return {
    contracts: result,
    ...(patch.since !== undefined
      ? { sinceTimestamp: UnixTime(patch.since) }
      : {}),
    ...(patch.migratedAt !== undefined
      ? { migratedAt: UnixTime(patch.migratedAt) }
      : {}),
  }
}

function getScannedPrimitives(entry: EntryParameters): PostQuantumPrimitive[] {
  const precompiles = entry.values?.['$precompiles']
  if (!Array.isArray(precompiles)) return []
  return precompiles.flatMap((precompile) => {
    const primitive = PRECOMPILE_PRIMITIVES[String(precompile)]
    return primitive === undefined ? [] : [primitive]
  })
}

function sortPrimitives(
  primitives: PostQuantumPrimitive[],
): PostQuantumPrimitive[] {
  return PRIMITIVE_ORDER.filter((p) => primitives.includes(p))
}

/** A contract is upgradeable when some actor holds an upgrade permission over
 *  it, directly (a ProxyAdmin) or through others. A verifier that an admin can
 *  swap for another one is not: discovery does not model that as an upgrade. */
function getUpgradeableAddresses(entries: EntryParameters[]): Set<string> {
  const result = new Set<string>()
  for (const entry of entries) {
    const permissions = [
      ...(entry.receivedPermissions ?? []),
      ...(entry.directlyReceivedPermissions ?? []),
    ]
    for (const permission of permissions) {
      if (permission.permission === 'upgrade') {
        result.add(permission.from.toLowerCase())
      }
    }
  }
  return result
}

function holdsPermission(entry: EntryParameters): boolean {
  return (
    (entry.receivedPermissions?.length ?? 0) > 0 ||
    (entry.directlyReceivedPermissions?.length ?? 0) > 0
  )
}

function assertKnown(
  contracts: Map<string, EntryParameters>,
  address: string,
  list: string,
): void {
  if (!contracts.has(address.toLowerCase())) {
    throw new Error(
      `pq.json: ${list} names ${address}, which is not a contract in discovery`,
    )
  }
}
