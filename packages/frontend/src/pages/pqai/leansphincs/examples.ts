/**
 * The examples the widgets show, outside the components so that the markdown
 * version renders the same ones as text.
 */

import { formatCount } from '../format'
import {
  ADRS_TYPE_FIPS_NAME,
  type AdrsType,
  adrsChain,
  adrsEnc,
  adrsFors,
  adrsFprf,
  adrsNode,
  adrsPk,
  adrsPrf,
  adrsRoots,
} from './crypto/address'
import {
  COUNTER_LEN,
  FORS_TREES,
  N,
  RANDOMIZER_LEN,
  SIG_SIZE,
  TREE_OPENING_SIZE,
} from './crypto/constants'
import { forsTreeIndex } from './crypto/fors'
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
  return `1 in ${formatCount(Math.round(1 / chance))}`
}

/** The siblings a Merkle path carries for `leaf`, from the bottom: `floor(leaf / 2^z) xor 1`. */
export function pathSiblings(leaf: number, height: number) {
  return Array.from({ length: height }, (_, z) => Math.floor(leaf / 2 ** z) ^ 1)
}

export type PartId = 'randomizer' | 'fors' | 'bottom' | 'middle' | 'top'

/** The parts of a signature, in order. */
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
    holds: 'Hashed with the message into the digest.',
  },
  {
    id: 'fors',
    name: 'FORS openings',
    offset: forsOffset,
    size: FORS_TREES * TREE_OPENING_SIZE,
    holds:
      '24 openings of 176 bytes, tree 0 first: the secret of the leaf the digest picked, then its 10 siblings from the bottom up.',
  },
  {
    id: 'bottom',
    name: 'Bottom layer',
    offset: bottomOffset,
    size: middleOffset - bottomOffset,
    holds:
      'The counter, 4 bytes, the 64 chain values, 1,024 bytes, and 8 siblings, 128 bytes. Signs the FORS public key.',
  },
  {
    id: 'middle',
    name: 'Middle layer',
    offset: middleOffset,
    size: topOffset - middleOffset,
    holds:
      'The counter, 4 bytes, the 64 chain values, 1,024 bytes, and 8 siblings, 128 bytes. Signs the bottom tree’s root.',
  },
  {
    id: 'top',
    name: 'Top layer',
    offset: topOffset,
    size: SIG_SIZE - topOffset,
    holds:
      'The counter, 4 bytes, the 64 chain values, 1,024 bytes, and 10 siblings, 160 bytes. Signs the middle tree’s root.',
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
const PATH_START = COUNTER_LEN + 64 * N

/** One bit flipped in each part verification reads. */
export const TAMPERS: Tamper[] = [
  { id: 'none', label: 'Nothing', description: 'Nothing changed' },
  {
    id: 'message',
    label: 'The message',
    description: 'The last bit of the message',
    apply: flip('message', 31),
  },
  {
    id: 'randomizer',
    label: 'R',
    description: 'A bit of the randomizer R',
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
    description: 'The last bit of PK.root, in the public key',
    apply: flip('publicKey', N + 15),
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

/** One real address of each type, from a verification. */
export function addressExamples(trace: VerifyTrace): AddressExample[] {
  const fields = trace.fields
  if (!fields) return []
  const idx = fields.idx
  const bottom = otsKeyOfIndex('bottom', idx)
  const middle = otsKeyOfIndex('middle', idx)
  const top = otsKeyOfIndex('top', idx)
  const digits = trace.layers[0]?.digits ?? []
  const chain = Math.max(
    digits.findIndex((d) => d < 3),
    0,
  )
  const position = digits[chain] ?? 0
  const leaf = fields.leaves[FORS_TREE] ?? 0
  const examples: Omit<AddressExample, 'name'>[] = [
    {
      type: 'wotsHash',
      what: `The step of chain ${chain} of the bottom one-time key from position ${position} to ${position + 1}. The verifier makes this call while walking the chain.`,
      adrs: adrsChain(bottom, chain, position),
      words: ['Chain', 'Position'],
    },
    {
      type: 'wotsPk',
      what: 'The leaf of the bottom one-time key, from its 64 chain ends.',
      adrs: adrsPk(bottom),
      words: ['Word 6', 'Word 7'],
    },
    {
      type: 'tree',
      what: `The node at height ${NODE_HEIGHT} of middle tree ${formatCount(middle.tree)} above the middle key’s leaf.`,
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
      what: `The node at height ${FORS_NODE_HEIGHT} above leaf ${leaf} of FORS tree ${FORS_TREE}. Its index counts across the 24 trees.`,
      adrs: adrsFors(
        idx,
        FORS_NODE_HEIGHT,
        forsTreeIndex(FORS_TREE, FORS_NODE_HEIGHT, leaf >> FORS_NODE_HEIGHT),
      ),
      words: ['Height', 'Index'],
    },
    {
      type: 'forsRoots',
      what: `The FORS public key of instance ${formatCount(idx)}, from its 24 roots.`,
      adrs: adrsRoots(idx),
      words: ['Word 6', 'Word 7'],
    },
    {
      type: 'wotsPrf',
      what: `The start of chain ${chain} of the bottom key, from SK.seed. Only the signer makes this call.`,
      adrs: adrsPrf(bottom, chain),
      words: ['Chain', 'Word 7'],
    },
    {
      type: 'forsPrf',
      what: `The secret of leaf ${leaf} of FORS tree ${FORS_TREE}, from SK.seed. Only the signer makes this call.`,
      adrs: adrsFprf(idx, forsTreeIndex(FORS_TREE, 0, leaf)),
      words: ['Word 6', 'Index'],
    },
    {
      type: 'wotsEnc',
      what: 'The top key’s encoding of the middle root with its counter. FIPS 205 has no such type.',
      adrs: adrsEnc(top),
      words: ['Word 6', 'Word 7'],
    },
  ]
  return examples.map((e) => ({ ...e, name: ADRS_TYPE_FIPS_NAME[e.type] }))
}
