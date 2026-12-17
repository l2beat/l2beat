/**
 * The examples the widgets show, outside the components so that the markdown
 * version renders the same ones as text.
 */

import { formatNumberWithCommas } from '@l2beat/shared-pure'
import {
  ADRS_TYPE_NAME,
  type AdrsType,
  adrsChain,
  adrsEnc,
  adrsFors,
  adrsForsPrf,
  adrsKeys,
  adrsNode,
  adrsPk,
  adrsRoots,
  adrsSurrogate,
  adrsWotsPrf,
} from './crypto/address'
import { concatBytes } from './crypto/bytes'
import {
  CHAIN_LENGTH,
  COUNTER_LEN,
  FORS_TREES,
  MESSAGE_LEN,
  N,
  RANDOMIZER_LEN,
  SIG_SIZE,
  TREE_OPENING_SIZE,
  V,
} from './crypto/constants'
import { forsTreeIndex } from './crypto/fors'
import { keccak256 } from './crypto/keccak'
import {
  bottomOffset,
  forsOffset,
  middleOffset,
  topOffset,
} from './crypto/serialization'
import type { VerifyTrace } from './crypto/trace'
import { otsKeyOfIndex } from './crypto/types'

/** A toy WOTS+C key: 8 chains of 4 positions, whose codewords sum to 14. */
export const CHAIN_TOY = {
  target: 14,
  first: [2, 1, 3, 2, 0, 3, 1, 2],
  second: [1, 3, 2, 1, 3, 2, 0, 2],
}

/** Codewords with every digit at least `floor`'s, other than the signed ones. */
export function forgeableCodewords(floor: number[], signed: number[][]) {
  const same = (a: number[]) => (s: number[]) => s.every((x, i) => x === a[i])
  let count = 0
  const walk = (i: number, acc: number[], sum: number) => {
    if (i === floor.length) {
      if (sum === CHAIN_TOY.target && !signed.some(same(acc))) count++
      return
    }
    for (let x = floor[i] ?? 0; x <= 3; x++) walk(i + 1, [...acc, x], sum + x)
  }
  walk(0, [], 0)
  return count
}

/** Words with every digit at least `floor`'s, codewords or not, other than `floor`. */
export function raisedWords(floor: number[]) {
  return floor.reduce((p, x) => p * (4 - x), 1) - 1
}

/** A toy FORS instance: 4 trees of 8 leaves. */
export const FORS_TOY = { trees: 4, leaves: 8, height: 3 }

/** "60%" at 10% and above, "1 in 17" below. */
export function chanceText(chance: number) {
  if (chance === 0) return '0'
  if (chance === 1) return '1, every digest'
  if (chance >= 0.1) return `${Math.round(chance * 100)}%`
  return `1 in ${formatNumberWithCommas(Math.round(1 / chance))}`
}

/** The siblings a Merkle path carries for `leaf`, from the bottom: `floor(leaf / 2^z) xor 1`. */
export function pathSiblings(leaf: number, height: number) {
  return Array.from({ length: height }, (_, z) => Math.floor(leaf / 2 ** z) ^ 1)
}

export type PartId = 'randomizer' | 'fors' | 'bottom' | 'middle' | 'top'

/** The parts of a 5,646-byte signature, in order. */
export const SIGNATURE_PARTS: {
  id: PartId
  name: string
  offset: number
  size: number
  holds: string
}[] = [
  {
    id: 'randomizer',
    name: 'Randomizer R',
    offset: 0,
    size: RANDOMIZER_LEN,
    holds:
      'Hashed with the public key, parameter frame and message into the 32-byte digest. Ground by the signer until the top leaf lands in its kept subtree.',
  },
  {
    id: 'fors',
    name: 'FORS openings',
    offset: forsOffset,
    size: FORS_TREES * TREE_OPENING_SIZE,
    holds:
      '16 openings of 198 bytes, tree 0 first: the 18-byte secret of the leaf the digest picked, then its 10 siblings (180 bytes) from the bottom up.',
  },
  {
    id: 'bottom',
    name: 'Bottom layer',
    offset: bottomOffset,
    size: middleOffset - bottomOffset,
    holds:
      'The 4-byte counter, 36 chain values (648 bytes), and 5 siblings (90 bytes). Signs the FORS public key.',
  },
  {
    id: 'middle',
    name: 'Middle layer',
    offset: middleOffset,
    size: topOffset - middleOffset,
    holds:
      'The 4-byte counter, 36 chain values (648 bytes), and 5 siblings (90 bytes). Signs the bottom tree’s root.',
  },
  {
    id: 'top',
    name: 'Top layer',
    offset: topOffset,
    size: SIG_SIZE - topOffset,
    holds:
      'The 4-byte counter, 36 chain values (648 bytes), and 18 siblings (324 bytes), with the top 8 replaced by surrogates in the standard profile. Signs the middle tree’s root.',
  },
]

/** A public key, a message and a signature. */
export interface SignedMessage {
  publicKey: Uint8Array
  message: Uint8Array
  signature: Uint8Array
}

export interface Tamper {
  id: string
  label: string
  /** What the bit is, for the markdown version. */
  description: string
  apply?: <T extends SignedMessage>(input: T) => T
}

function flip(field: keyof SignedMessage, byte: number) {
  return <T extends SignedMessage>(input: T): T => {
    const bytes = input[field].slice()
    bytes[byte] = (bytes[byte] ?? 0) ^ 1
    return { ...input, [field]: bytes }
  }
}

const CHAINS_START = COUNTER_LEN
const PATH_START = COUNTER_LEN + V * N

/** One bit flipped in each part verification reads. */
export const TAMPERS: Tamper[] = [
  { id: 'none', label: 'Nothing', description: 'Nothing changed' },
  {
    id: 'message',
    label: 'The message',
    description: 'The last bit of the 36-byte message',
    apply: flip('message', MESSAGE_LEN - 1),
  },
  {
    id: 'randomizer',
    label: 'R',
    description: 'A bit of the 18-byte randomizer R',
    apply: flip('signature', 0),
  },
  {
    id: 'fors',
    label: 'A FORS secret',
    description: 'A bit of the secret that FORS tree 5 reveals',
    apply: flip('signature', forsOffset + 5 * TREE_OPENING_SIZE),
  },
  {
    id: 'bottomCounter',
    label: 'The bottom counter',
    description: 'The last bit of the bottom counter',
    apply: flip('signature', bottomOffset + COUNTER_LEN - 1),
  },
  {
    id: 'bottomChain',
    label: 'A bottom chain value',
    description: 'A bit of chain 7 of the bottom layer',
    apply: flip('signature', bottomOffset + CHAINS_START + 7 * N),
  },
  {
    id: 'middlePath',
    label: 'A middle sibling',
    description: 'A bit of the third sibling on the middle path',
    apply: flip('signature', middleOffset + PATH_START + 2 * N),
  },
  {
    id: 'topChain',
    label: 'A top chain value',
    description: 'A bit of chain 9 of the top layer',
    apply: flip('signature', topOffset + CHAINS_START + 9 * N),
  },
  {
    id: 'root',
    label: 'PK.root',
    description: 'The last bit of PK.root, in the 36-byte public key',
    apply: flip('publicKey', 2 * N - 1),
  },
]

export interface AddressExample {
  type: AdrsType
  name: string
  what: string
  adrs: Uint8Array
  /** What the last two words mean for this type. */
  words: [string, string]
}

const FORS_TREE = 5
const NODE_HEIGHT = 3
const FORS_NODE_HEIGHT = 4

/** One real 22-byte address of each of the 10 types, from a verification. */
export function addressExamples(trace: VerifyTrace): AddressExample[] {
  const fields = trace.fields
  if (!fields) return []
  const idx = fields.idx
  const bottom = otsKeyOfIndex('bottom', idx)
  const middle = otsKeyOfIndex('middle', idx)
  const top = otsKeyOfIndex('top', idx)
  const digits = trace.layers[0]?.digits ?? []
  const chain = Math.max(
    digits.findIndex((d) => d < CHAIN_LENGTH - 1),
    0,
  )
  const position = digits[chain] ?? 0
  const leaf = fields.leaves[FORS_TREE] ?? 0
  const examples: Omit<AddressExample, 'name'>[] = [
    {
      type: 'wotsHash',
      what: `Step ${position} to ${position + 1} along chain ${chain} of the bottom one-time key. The verifier makes this call while walking the chain.`,
      adrs: adrsChain(bottom, chain, position),
      words: ['Chain', 'Position'],
    },
    {
      type: 'wotsPk',
      what: 'The Merkle leaf of the bottom one-time key, hashed from its 36 chain ends.',
      adrs: adrsPk(bottom),
      words: ['Word 2', 'Word 3'],
    },
    {
      type: 'tree',
      what: `The node at height ${NODE_HEIGHT} of middle tree ${formatNumberWithCommas(middle.tree)} above the middle key’s leaf.`,
      adrs: adrsNode(
        'middle',
        middle.tree,
        NODE_HEIGHT,
        middle.leaf >> NODE_HEIGHT,
      ),
      words: ['Height', 'Index'],
    },
    {
      type: 'forsTree',
      what: `The node at height ${FORS_NODE_HEIGHT} above leaf ${leaf} of FORS tree ${FORS_TREE}. Its index counts across all 16 trees.`,
      adrs: adrsFors(
        idx,
        FORS_NODE_HEIGHT,
        forsTreeIndex(FORS_TREE, FORS_NODE_HEIGHT, leaf >> FORS_NODE_HEIGHT),
      ),
      words: ['Height', 'Index'],
    },
    {
      type: 'forsRoots',
      what: `The FORS public key of instance ${formatNumberWithCommas(idx)}, hashed from its 16 roots.`,
      adrs: adrsRoots(idx),
      words: ['Word 2', 'Word 3'],
    },
    {
      type: 'wotsPrf',
      what: 'Derives all 36 chain starts of the bottom key in one SHAKE256 call (648 bytes). Only the signer makes this call.',
      adrs: adrsWotsPrf(bottom),
      words: ['Word 2', 'Word 3'],
    },
    {
      type: 'forsPrf',
      what: `Derives all 1,024 leaf secrets of FORS tree ${FORS_TREE} in one SHAKE256 call (18,432 bytes), addressed by the tree’s first leaf. Only the signer makes this call.`,
      adrs: adrsForsPrf(idx, forsTreeIndex(FORS_TREE, 0, 0)),
      words: ['Word 2', 'First leaf'],
    },
    {
      type: 'wotsEnc',
      what: 'The top key’s WOTS+C encoding of the middle root with its 4-byte counter. Added by leanSPHINCS.',
      adrs: adrsEnc(top),
      words: ['Word 2', 'Word 3'],
    },
    {
      type: 'surrogate',
      what: 'Derives the 8 surrogate sibling hashes above the kept height-10 subtree of the top tree in one SHAKE256 call (standard profile). Only key generation makes this call.',
      adrs: adrsSurrogate(),
      words: ['Word 2', 'Word 3'],
    },
    {
      type: 'keys',
      what: 'Derives P (18 bytes) and SK.prf (32 bytes) from SK.seed and the pruning profile in one SHAKE256 call. Only key generation makes this call.',
      adrs: adrsKeys(),
      words: ['Word 2', 'Word 3'],
    },
  ]
  return examples.map((e) => ({ ...e, name: ADRS_TYPE_NAME[e.type] }))
}

/** The message a frame transaction signs for `text`: EIP-8141 pads its
 *  32-byte hash with 4 trailing zero bytes to 36 bytes. */
export function frameMessage(text: string) {
  return concatBytes(
    keccak256(new TextEncoder().encode(text)),
    new Uint8Array(4),
  )
}
