import {
  type ContractMutabilityOutput,
  type EntryParameters,
  isAlias,
  isBurnAddress,
  type PrecompileCall,
} from '@l2beat/discovery'
import { assert, ChainSpecificAddress, unique } from '@l2beat/shared-pure'
import { isDeepStrictEqual } from 'util'
import {
  POST_QUANTUM_PRIMITIVES,
  type PostQuantumPrimitive,
} from '../global/postQuantumPrimitives'
import type {
  PostQuantumMechanismRef,
  ProjectPostQuantum,
  ProjectPostQuantumContract,
} from '../types'
import type { PostQuantumPatch } from './PostQuantumPatch'

const PRECOMPILE_PRIMITIVES: Record<
  PrecompileCall['precompile'],
  PostQuantumPrimitive | undefined
> = {
  ecrecover: 'ECDSA',
  // On its own modexp is field arithmetic, used by hash-based verifiers as much as by RSA.
  modexp: undefined,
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

/** The `kind` part of a listed contract. Spelled per variant, because `Omit`
 *  on the union would keep only the fields all variants share. */
type Classification = ProjectPostQuantumContract extends infer C
  ? C extends unknown
    ? Omit<C, 'address' | 'name' | 'primitives'>
    : never
  : never

/**
 * Lists the contracts and permissioned EOAs of a project whose security relies
 * on cryptography that is not post-quantum secure, with who has to act to move
 * each of them off it.
 *
 * The base list is every contract that calls an elliptic-curve or pairing
 * precompile, plus every Gnosis Safe, recognized Safe-fork multisig, and EOA
 * that holds a permission itself: those multisigs act on their owners' ECDSA
 * signatures, and an EOA's key is an ECDSA key. The patch removes the ones a
 * reviewer found not to matter and adds the ones the bytecode scan cannot see.
 *
 * @param entries every entry of the project, with permissions attached
 * @param mutability discovery's verdict for every contract of the project's
 *   cluster, from `computeProjectMutability`
 */
export function getPostQuantumInfo(
  entries: EntryParameters[],
  patch: PostQuantumPatch,
  mutability: ReadonlyMap<ChainSpecificAddress, ContractMutabilityOutput>,
): ProjectPostQuantum {
  const contracts = new Map<ChainSpecificAddress, EntryParameters>()
  const eoas = new Map<ChainSpecificAddress, EntryParameters>()
  const names = new Map<ChainSpecificAddress, string>()
  for (const entry of entries) {
    const byType =
      entry.type === 'Contract'
        ? contracts
        : entry.type === 'EOA'
          ? eoas
          : undefined
    if (byType !== undefined && !byType.has(entry.address)) {
      byType.set(entry.address, entry)
    }
    if (!names.has(entry.address)) {
      names.set(entry.address, entry.name ?? shortAddress(entry.address))
    }
  }
  const nameOf = (address: ChainSpecificAddress) =>
    names.get(address) ?? shortAddress(address)

  const known = (address: ChainSpecificAddress) =>
    contracts.has(address) || eoas.has(address)
  for (const address of patch.exclude) {
    assertKnown(known, address, 'exclude')
  }
  const included = new Map<ChainSpecificAddress, PostQuantumPrimitive[]>()
  for (const { address, primitives } of patch.include) {
    assertKnown(known, address, 'include')
    included.set(address, primitives)
  }

  const result: ProjectPostQuantumContract[] = []
  for (const [address, entry] of contracts) {
    if (patch.exclude.includes(address)) continue
    const name = entry.name ?? ChainSpecificAddress.address(address)

    const isSafe = entry.proxyType === 'gnosis safe'
    if (isSafe || isRecognizedSafeFork(entry)) {
      // A Safe or recognized Safe-fork multisig matters to a project only
      // through what it is allowed to do.
      if (!holdsPermission(entry)) continue
      result.push({
        address,
        name,
        // A Safe or recognized Safe-fork multisig acts on its owners' ECDSA
        // signatures. That holds on every chain, so it does not wait for a
        // bytecode scan to find the call.
        primitives: sortPrimitives([
          'ECDSA',
          ...getScannedPrimitives(entry),
          ...(included.get(address) ?? []),
        ]),
        kind: 'signerMigration',
        actorType: isSafe ? 'safe' : 'multisig',
      })
      continue
    }

    const primitives = sortPrimitives([
      ...getScannedPrimitives(entry),
      ...(included.get(address) ?? []),
    ])
    if (primitives.length === 0) continue

    // The analysis covers every contract of the cluster the entries come from.
    const verdict = mutability.get(address)
    assert(verdict !== undefined, `${address} has no mutability verdict`)
    result.push({
      address,
      name,
      primitives,
      ...classify(address, name, verdict, nameOf),
    })
  }

  const addresses = new Set<string>(entries.map((e) => e.address))
  for (const [address, entry] of eoas) {
    if (patch.exclude.includes(address)) continue
    const extra = included.get(address)
    if (extra === undefined) {
      // Nobody holds the key of a burn address, nor of the L2 alias of an L1
      // contract.
      if (isBurnAddress(address) || isAlias(address, addresses)) continue
      // A multisig member is migrated with its Safe or Safe-fork multisig,
      // which is listed on its own.
      if (!holdsNonMemberPermission(entry)) continue
    }
    result.push({
      address,
      name: entry.name ?? ChainSpecificAddress.address(address),
      primitives: sortPrimitives(['ECDSA', ...(extra ?? [])]),
      kind: 'signerMigration',
      actorType: 'eoa',
    })
  }

  return {
    contracts: result,
    ...(entries.some(
      (e) =>
        e.type === 'Contract' && e.values?.['$precompilesIncomplete'] === true,
    )
      ? { hasIncompletePrecompileScan: true }
      : {}),
    ...(patch.since !== undefined ? { sinceTimestamp: patch.since } : {}),
    ...(patch.migratedAt !== undefined ? { migratedAt: patch.migratedAt } : {}),
  }
}

/**
 * The corrections of a patch that change nothing: an exclude of an address
 * that is not listed without it, and an include that adds nothing to what is
 * listed without it. A Safe or recognized Safe-fork multisig that holds a
 * permission is listed with ECDSA on its own, and one that holds none is not
 * listed even when included.
 *
 * The patch only corrects the derived list, so a correction that corrects
 * nothing is a leftover: it reads as a finding of the review that is not one.
 */
export function getIneffectiveCorrections(
  entries: EntryParameters[],
  patch: PostQuantumPatch,
  mutability: ReadonlyMap<ChainSpecificAddress, ContractMutabilityOutput>,
): { list: 'exclude' | 'include'; address: ChainSpecificAddress }[] {
  const listed = getPostQuantumInfo(entries, patch, mutability)
  const changesNothing = (without: Partial<PostQuantumPatch>) =>
    isDeepStrictEqual(
      getPostQuantumInfo(entries, { ...patch, ...without }, mutability),
      listed,
    )
  return [
    ...patch.exclude
      .filter((address) =>
        changesNothing({ exclude: patch.exclude.filter((a) => a !== address) }),
      )
      .map((address) => ({ list: 'exclude' as const, address })),
    ...patch.include
      .filter((included) =>
        changesNothing({
          include: patch.include.filter((i) => i !== included),
        }),
      )
      .map(({ address }) => ({ list: 'include' as const, address })),
  ]
}

/** A contract counts as upgradeable or replaceable only when discovery can
 *  name an actor who can take each step; anything less stays `unknown`. */
function classify(
  address: ChainSpecificAddress,
  name: string,
  verdict: ContractMutabilityOutput,
  nameOf: (address: ChainSpecificAddress) => string,
): Classification {
  const noUpgradePath: Classification = {
    kind: 'unknown',
    mutability: 'unknown',
    unknownReasons: ['no active onchain upgrade path'],
  }
  switch (verdict.verdict) {
    case 'upgradeable': {
      const actors = unique((verdict.actors ?? []).map(nameOf))
      if (actors.length === 0) return noUpgradePath
      return {
        kind: 'protocolUpgrade',
        mutability: 'upgradeable',
        replacedVia: [{ parentAddress: address, parentName: name, actors }],
      }
    }
    case 'replaceable': {
      const replacedVia = getReplacementPaths(verdict, nameOf)
      if (
        replacedVia.length === 0 ||
        replacedVia.some((path) => path.actors.length === 0)
      ) {
        return noUpgradePath
      }
      return { kind: 'protocolUpgrade', mutability: 'replaceable', replacedVia }
    }
    case 'immutable':
      return {
        kind: 'userMigration',
        mutability: 'immutable',
        blockedBy: (verdict.blockedBy ?? []).map(nameOf),
      }
    case 'unknown':
      return {
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: verdict.reasons ?? [],
      }
  }
}

/** Discovery lists one step per field it replaces the contract through. An
 *  upgrade of the parent is the same step whichever of its fields points at
 *  the contract, so those merge into one. */
function getReplacementPaths(
  verdict: ContractMutabilityOutput,
  nameOf: (address: ChainSpecificAddress) => string,
): PostQuantumMechanismRef[] {
  const paths = new Map<string, PostQuantumMechanismRef>()
  for (const step of verdict.replacedVia ?? []) {
    const field = step.operation === 'overwrite' ? step.field : undefined
    const isRetire = step.operation === 'retire'
    const key = isRetire
      ? `${step.via}::retire`
      : field === undefined
        ? step.via
        : `${step.via}.${field}`
    const path = paths.get(key) ?? {
      parentAddress: step.via,
      parentName: nameOf(step.via),
      ...(field !== undefined ? { field } : {}),
      ...(isRetire ? { operation: 'retire' as const } : {}),
      actors: [],
    }
    path.actors = unique([...path.actors, ...(step.actors ?? []).map(nameOf)])
    paths.set(key, path)
  }
  return [...paths.values()]
}

function getScannedPrimitives(entry: EntryParameters): PostQuantumPrimitive[] {
  const precompiles = entry.values?.['$precompiles']
  if (!Array.isArray(precompiles)) return []
  return precompiles.flatMap((precompile) => {
    const primitive =
      PRECOMPILE_PRIMITIVES[String(precompile) as PrecompileCall['precompile']]
    return primitive === undefined ? [] : [primitive]
  })
}

function sortPrimitives(
  primitives: PostQuantumPrimitive[],
): PostQuantumPrimitive[] {
  return POST_QUANTUM_PRIMITIVES.filter((p) => primitives.includes(p))
}

function isRecognizedSafeFork(entry: EntryParameters): boolean {
  return (
    entry.proxyType === 'NXV proxy' &&
    entry.unverified !== true &&
    entry.template === 'NXV'
  )
}

function holdsPermission(entry: EntryParameters): boolean {
  return (
    (entry.receivedPermissions?.length ?? 0) > 0 ||
    (entry.directlyReceivedPermissions?.length ?? 0) > 0
  )
}

/** Permissions the EOA holds itself, not ones it reaches through a Safe or
 *  Safe-fork multisig it is a member of. */
function holdsNonMemberPermission(entry: EntryParameters): boolean {
  return [
    ...(entry.receivedPermissions ?? []).filter(
      (p) => (p.via ?? []).length === 0,
    ),
    ...(entry.directlyReceivedPermissions ?? []),
  ].some((p) => p.role !== 'member')
}

function shortAddress(address: ChainSpecificAddress): string {
  const raw = ChainSpecificAddress.address(address)
  return `${raw.slice(0, 6)}...${raw.slice(-4)}`
}

function assertKnown(
  known: (address: ChainSpecificAddress) => boolean,
  address: ChainSpecificAddress,
  list: 'exclude' | 'include',
): void {
  if (!known(address)) {
    throw new Error(
      `pq.json: ${list} names ${address}, which is not a contract or EOA in discovery`,
    )
  }
}
