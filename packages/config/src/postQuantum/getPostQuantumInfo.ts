import {
  type ContractMutabilityOutput,
  type EntryParameters,
  isAlias,
  isBurnAddress,
} from '@l2beat/discovery'
import { ChainSpecificAddress, UnixTime } from '@l2beat/shared-pure'
import { isMultisigLike } from '../discovery/utils'
import type {
  PostQuantumMechanismRef,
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
 * Lists the contracts and final permissioned actors of a project whose
 * security relies on cryptography that is not post-quantum secure.
 *
 * Non-actor contracts are classified from `@l2beat/discovery`'s 3-valued
 * mutability analysis (`ContractMutabilityOutput`), producing four honest
 * action buckets (`userMigration`, `protocolUpgrade`, `signerMigration`,
 * `unknown`) with verifiable provenance.
 */
export function getPostQuantumInfo(
  entries: EntryParameters[],
  patch: PostQuantumPatch,
  mutabilityByAddress?: Map<ChainSpecificAddress, ContractMutabilityOutput>,
): ProjectPostQuantum {
  const contracts = new Map<string, EntryParameters>()
  const eoas = new Map<string, EntryParameters>()
  const nameByLower = new Map<string, string>()

  for (const entry of entries) {
    const key = entry.address.toLowerCase()
    if (!nameByLower.has(key)) {
      nameByLower.set(key, entry.name ?? shortAddress(entry.address))
    }
    if (entry.type === 'Contract') {
      if (!contracts.has(key)) contracts.set(key, entry)
    } else if (entry.type === 'EOA') {
      if (!eoas.has(key)) eoas.set(key, entry)
    }
  }

  const excluded = new Set<string>()
  for (const address of patch.exclude) {
    assertKnown(contracts, eoas, address, 'exclude')
    excluded.add(address.toLowerCase())
  }
  const included = new Map<string, PostQuantumPrimitive[]>()
  for (const { address, primitives } of patch.include) {
    assertKnown(contracts, eoas, address, 'include')
    if (primitives.length === 0) {
      throw new Error(`pq.json: include of ${address} names no primitive`)
    }
    if (excluded.has(address.toLowerCase())) {
      throw new Error(`pq.json: ${address} is both included and excluded`)
    }
    included.set(address.toLowerCase(), primitives)
  }

  const mutabilityByLower = new Map<string, ContractMutabilityOutput>()
  if (mutabilityByAddress !== undefined) {
    for (const [addr, mut] of mutabilityByAddress) {
      mutabilityByLower.set(addr.toLowerCase(), mut)
    }
  }

  const resolveName = (addr: ChainSpecificAddress): string =>
    nameByLower.get(addr.toLowerCase()) ?? shortAddress(addr)

  const hasIncompletePrecompileScan = entries.some(
    (entry) =>
      entry.type === 'Contract' &&
      entry.values?.['$precompilesIncomplete'] === true,
  )

  const result: ProjectPostQuantumContract[] = []

  // 1. Contracts (non-actor contracts + permissioned Safes and custom multisigs)
  for (const [key, entry] of contracts) {
    if (excluded.has(key)) continue
    const scanned = getScannedPrimitives(entry)
    const primitives = sortPrimitives([
      ...scanned,
      ...(included.get(key) ?? []),
    ])
    if (primitives.length === 0) continue

    const isSafe = entry.proxyType === SAFE_PROXY_TYPE
    // A Safe matters to a project only through what it is allowed to do.
    if (isSafe && !holdsPermission(entry)) continue

    const name = entry.name ?? ChainSpecificAddress.address(entry.address)

    if (isSafe) {
      result.push({
        address: entry.address,
        name,
        primitives,
        kind: 'signerMigration',
        actorType: 'safe',
      })
      continue
    }

    // Permissioned custom ECDSA multisigs (e.g. NXV, SecurityCouncil, OneSigMultisig)
    // require signer rotation / migration rather than contract-code migration.
    if (
      isMultisigLike(entry) &&
      holdsPermission(entry) &&
      primitives.every((p) => p === 'ECDSA')
    ) {
      result.push({
        address: entry.address,
        name,
        primitives,
        kind: 'signerMigration',
        actorType: 'multisig',
      })
      continue
    }

    const mutability = mutabilityByLower.get(key)
    const hasShellPrecompiles = hasVulnerableShellPrecompiles(
      entry.values?.['$proxyShellPrecompiles'],
    )

    result.push(
      classifyNonActorContract(
        entry,
        name,
        primitives,
        mutability,
        hasShellPrecompiles,
        resolveName,
      ),
    )
  }

  const allAddresses = new Set(entries.map((e) => e.address.toLowerCase()))

  // 2. Direct permissioned EOAs (final permissioned actors not behind a Safe),
  //    excluding burn/zero addresses and L1->L2 contract aliases.
  for (const [key, entry] of eoas) {
    if (excluded.has(key)) continue
    const extraIncluded = included.get(key)
    if (
      extraIncluded === undefined &&
      (isBurnAddress(entry.address) || isAlias(entry.address, allAddresses))
    ) {
      continue
    }
    const hasDirectPerm = hasDirectNonMemberPermission(entry)
    if (!hasDirectPerm && extraIncluded === undefined) continue

    const primitives = sortPrimitives(['ECDSA', ...(extraIncluded ?? [])])
    const name = entry.name ?? ChainSpecificAddress.address(entry.address)
    result.push({
      address: entry.address,
      name,
      primitives,
      kind: 'signerMigration',
      actorType: 'eoa',
    })
  }

  return {
    contracts: result,
    ...(hasIncompletePrecompileScan
      ? { hasIncompletePrecompileScan: true }
      : {}),
    ...(patch.since !== undefined
      ? { sinceTimestamp: UnixTime(patch.since) }
      : {}),
    ...(patch.migratedAt !== undefined
      ? { migratedAt: UnixTime(patch.migratedAt) }
      : {}),
  }
}

function classifyNonActorContract(
  entry: EntryParameters,
  name: string,
  primitives: PostQuantumPrimitive[],
  mutability: ContractMutabilityOutput | undefined,
  hasShellPrecompiles: boolean,
  resolveName: (addr: ChainSpecificAddress) => string,
): ProjectPostQuantumContract {
  if (mutability === undefined) {
    return {
      address: entry.address,
      name,
      primitives,
      kind: 'unknown',
      mutability: 'unknown',
      unknownReasons: [{ kind: 'missingMutabilityAnalysis' }],
    }
  }

  if (mutability.verdict === 'upgradeable') {
    // If the immutable proxy shell itself executes any vulnerable precompile
    // (including ecrecover), an implementation upgrade cannot remove it.
    if (hasShellPrecompiles) {
      return {
        address: entry.address,
        name,
        primitives,
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: [{ kind: 'proxyShellPrecompile' }],
      }
    }

    return {
      address: entry.address,
      name,
      primitives,
      kind: 'protocolUpgrade',
      mutability: 'upgradeable',
      replacedVia: [
        {
          parentAddress: entry.address,
          parentName: name,
          actors: (mutability.actors ?? []).map(resolveName),
        },
      ],
    }
  }

  if (mutability.verdict === 'replaceable') {
    const replacedVia: PostQuantumMechanismRef[] = (
      mutability.replacedVia ?? []
    ).map((step) => ({
      parentAddress: step.via,
      parentName: resolveName(step.via),
      ...(step.operation !== 'upgrade' ? { field: step.field } : {}),
      actors: (step.actors ?? []).map(resolveName),
    }))
    const settlements = (mutability.settlements ?? []).map((s) =>
      s.trigger ? `${s.bound} (${s.trigger})` : s.bound,
    )
    return {
      address: entry.address,
      name,
      primitives,
      kind: 'protocolUpgrade',
      mutability: 'replaceable',
      replacedVia,
      ...(settlements.length > 0 ? { settlements } : {}),
    }
  }

  if (mutability.verdict === 'immutable') {
    return {
      address: entry.address,
      name,
      primitives,
      kind: 'userMigration',
      mutability: 'immutable',
      blockedBy: (mutability.blockedBy ?? []).map(resolveName),
    }
  }

  return {
    address: entry.address,
    name,
    primitives,
    kind: 'unknown',
    mutability: 'unknown',
    unknownReasons: mutability.reasons ?? [],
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

function hasVulnerableShellPrecompiles(value: unknown): boolean {
  if (!Array.isArray(value)) return false
  return value.some((p) => PRECOMPILE_PRIMITIVES[String(p)] !== undefined)
}

function sortPrimitives(
  primitives: PostQuantumPrimitive[],
): PostQuantumPrimitive[] {
  return PRIMITIVE_ORDER.filter((p) => primitives.includes(p))
}

function holdsPermission(entry: EntryParameters): boolean {
  return (
    (entry.receivedPermissions?.length ?? 0) > 0 ||
    (entry.directlyReceivedPermissions?.length ?? 0) > 0
  )
}

function hasDirectNonMemberPermission(entry: EntryParameters): boolean {
  const direct = [
    ...(entry.receivedPermissions ?? []).filter(
      (p) => (p.via ?? []).length === 0,
    ),
    ...(entry.directlyReceivedPermissions ?? []),
  ]
  return direct.some((p) => p.role !== 'member')
}

function shortAddress(address: ChainSpecificAddress): string {
  const raw = ChainSpecificAddress.address(address)
  return `${raw.slice(0, 6)}...${raw.slice(-4)}`
}

function assertKnown(
  contracts: Map<string, EntryParameters>,
  eoas: Map<string, EntryParameters>,
  address: string,
  list: string,
): void {
  const key = address.toLowerCase()
  if (!contracts.has(key) && !eoas.has(key)) {
    throw new Error(
      `pq.json: ${list} names ${address}, which is not a contract in discovery`,
    )
  }
}
