/**
 * Perfect binary Merkle trees (`Merkle/Tree.lean`), shared by the hypertree
 * and FORS. Level 0 holds the leaves; the node at level `z + 1` and index `j`
 * hashes the nodes at level `z` and indices `2j` and `2j + 1`, and the node
 * hash receives its position. A node computes its left subtree, then its
 * right subtree, then its own hash.
 */

/** `Position`: a node's level, counted from the leaves, and its index in the level. */
export interface Position {
  level: number
  index: number
}

export type NodeHash<A> = (p: Position, left: A, right: A) => A

/** `node.go`: the node at level `level` and index `j`. */
function nodeGo<A>(
  hash: NodeHash<A>,
  leaves: (j: number) => A,
  level: number,
  j: number,
): A {
  if (level === 0) return leaves(j)
  const left = nodeGo(hash, leaves, level - 1, 2 * j)
  const right = nodeGo(hash, leaves, level - 1, 2 * j + 1)
  return hash({ level, index: j }, left, right)
}

/** `node`: the node at a position, from the `2^level` leaves below it. */
export function node<A>(
  hash: NodeHash<A>,
  leaves: (j: number) => A,
  p: Position,
): A {
  return nodeGo(hash, leaves, p.level, p.index)
}

/** `root`: the root of the tree of height `h`, its node at level `h` and index 0. */
export function root<A>(
  hash: NodeHash<A>,
  leaves: (j: number) => A,
  h: number,
): A {
  return node(hash, leaves, { level: h, index: 0 })
}

/** `Built`: a tree that holds the value of every node. */
export type Built<A> =
  | { kind: 'leaf'; value: A }
  | { kind: 'node'; value: A; left: Built<A>; right: Built<A> }

/** `build`: every node under a position, each computed once, with `node`'s calls. */
export function build<A>(
  hash: NodeHash<A>,
  leaves: (j: number) => A,
  p: Position,
): Built<A> {
  return node<Built<A>>(
    (q, left, right) => ({
      kind: 'node',
      value: hash(q, left.value, right.value),
      left,
      right,
    }),
    (j) => ({ kind: 'leaf', value: leaves(j) }),
    p,
  )
}

/**
 * `Built.path`: the path of leaf `j`, read from a tree built `n` levels above
 * it, from the leaf up. At height `k + 1`, bit `k` of `j` says which child
 * holds the leaf, and the other child is the sibling.
 */
export function builtPath<A>(tree: Built<A>, n: number, j: number): A[] {
  if (n === 0) return []
  if (tree.kind === 'leaf') return Array.from({ length: n }, () => tree.value)
  const bit = Math.floor(j / 2 ** (n - 1)) % 2
  return bit === 0
    ? [...builtPath(tree.left, n - 1, j), tree.right.value]
    : [...builtPath(tree.right, n - 1, j), tree.left.value]
}

/** `ordered`: the two children of a climb step, the left one first. */
export function ordered<A>(p: Position, current: A, sibling: A): [A, A] {
  return p.index % 2 === 0 ? [current, sibling] : [sibling, current]
}

/** `climb`: the node reached from `current` at a position, one sibling per level. */
export function climb<A>(
  hash: NodeHash<A>,
  p: Position,
  current: A,
  siblings: readonly A[],
): A {
  let position = p
  let value = current
  for (const sibling of siblings) {
    const [left, right] = ordered(position, value, sibling)
    position = {
      level: position.level + 1,
      index: Math.floor(position.index / 2),
    }
    value = hash(position, left, right)
  }
  return value
}
