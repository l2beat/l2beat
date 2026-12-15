import { poseidon2 } from 'poseidon-lite/poseidon2'

/** Order of the BN254 scalar field, which Poseidon hashes in. */
const FIELD_SIZE =
  21888242871839275222246405745257275088548364400416034343698204186575808495617n

/** Hashing a list blocks the event loop, so it stops after this many nodes. */
const HASHES_PER_TICK = 2_000

/**
 * Reads the leaves of a Privacy Pools list file: a JSON array of the levels
 * of a LeanIMT, leaves first, each node a decimal string. Only the leaves are
 * read, as `getLeanImtRoot` rebuilds the levels above them. Returns undefined
 * for anything else.
 */
export function parseApprovedListFile(file: Uint8Array): bigint[] | undefined {
  let levels: unknown
  try {
    levels = JSON.parse(Buffer.from(file).toString('utf8'))
  } catch {
    return undefined
  }
  const level: unknown = Array.isArray(levels) ? levels[0] : undefined
  if (!Array.isArray(level)) return undefined

  const leaves: bigint[] = []
  for (const node of level) {
    if (typeof node !== 'string' || !/^\d{1,78}$/.test(node)) return undefined
    const leaf = BigInt(node)
    // Two spellings of one field element would count as two leaves.
    if (leaf >= FIELD_SIZE) return undefined
    leaves.push(leaf)
  }
  return leaves
}

/**
 * The root of the LeanIMT over the leaves in the given order: a node is the
 * Poseidon hash of its two children, and a node without a sibling moves up
 * unchanged. Undefined without leaves, which has no root.
 */
export async function getLeanImtRoot(
  leaves: bigint[],
): Promise<bigint | undefined> {
  let level = leaves
  let hashes = 0
  while (level.length > 1) {
    const next: bigint[] = []
    for (let i = 0; i < level.length; i += 2) {
      const left = level[i] as bigint
      const right = level[i + 1]
      if (right === undefined) {
        next.push(left)
        continue
      }
      next.push(poseidon2([left, right]))
      if (++hashes % HASHES_PER_TICK === 0) {
        await new Promise((resolve) => setImmediate(resolve))
      }
    }
    level = next
  }
  return level[0]
}

/**
 * A root is a hash: a Poseidon node, or the single leaf of a one-entry list,
 * which is a label or its hash. A hash falls below this bound once in 2^126
 * tries, so a smaller root was typed in, not built from a list.
 */
const SMALLEST_HASH = 2n ** 128n

/**
 * True for a root that no entry can be proved against, which makes the list
 * empty whatever file is posted with it. A registry that rejects a zero root
 * is emptied by posting 1.
 */
export function isEmptyListRoot(root: bigint): boolean {
  return root < SMALLEST_HASH
}

/** A leaf or root as stored: 32 bytes of hex. */
export function toFieldHex(value: bigint): string {
  return `0x${value.toString(16).padStart(64, '0')}`
}

/** What the indexer knows of a list between two of its updates. */
export interface ApprovedListState {
  /** Leaves of the last verified list. */
  leaves: Set<string>
  /** Leaves an update removed that have not come back. */
  off: Set<string>
}

export interface ApprovedListDiff {
  /** Leaves the list has and the last verified list did not. */
  added: string[]
  /** Leaves the last verified list had and the list does not. */
  removed: string[]
  /** Those of `added` that an earlier update had removed. */
  returned: string[]
}

export function emptyApprovedListState(): ApprovedListState {
  return { leaves: new Set(), off: new Set() }
}

/** Compares a verified list with the one before it and moves the state on to it. */
export function diffApprovedList(
  state: ApprovedListState,
  leaves: string[],
): ApprovedListDiff {
  const next = new Set(leaves)
  const added = [...next].filter((leaf) => !state.leaves.has(leaf))
  const removed = [...state.leaves].filter((leaf) => !next.has(leaf))
  const returned = added.filter((leaf) => state.off.has(leaf))

  applyApprovedListDiff(state, { added, removed })
  return { added, removed, returned }
}

/** Replays a stored difference, so the state can be rebuilt without the list files. */
export function applyApprovedListDiff(
  state: ApprovedListState,
  diff: Pick<ApprovedListDiff, 'added' | 'removed'>,
): void {
  for (const leaf of diff.removed) {
    state.leaves.delete(leaf)
    state.off.add(leaf)
  }
  for (const leaf of diff.added) {
    state.leaves.add(leaf)
    state.off.delete(leaf)
  }
}
