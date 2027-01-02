import { formatNumberWithCommas } from '@l2beat/shared-pure'
import {
  absolutizeLinks,
  bulletList,
  heading,
  joinBlocks,
  note,
  table,
} from '~/server/markdown/markdown'
import { sources } from '../article/markdownSources'
import { getOtherPqaiGuides } from '../guides'
import { LEANSPHINCS_PATH } from '../pqaiPaths'
import { renderPqaiGuidesMarkdown } from '../renderPqaiGuidesMarkdown'
import {
  type Block,
  GUIDE_DESCRIPTION,
  GUIDE_TITLE,
  HOW_IT_WORKS,
  INTRO,
  LEVELS,
  type Level,
  type Question,
  type WidgetId,
} from './content'
import { coverBits, instanceBits } from './cover'
import { decodeAdrs } from './crypto/address'
import { toHex } from './crypto/bytes'
import {
  AUTOMATED_KEPT_HEIGHT,
  FORS_TREES,
  HEIGHT,
  LOWER_HEIGHT,
  N,
  STANDARD_KEPT_HEIGHT,
  TARGET_SUM,
} from './crypto/constants'
import {
  AUTOMATED_KEYGEN_PERMUTATIONS,
  EXPECTED_TRIALS,
  FLAT_TREE_KEYGEN_PERMUTATIONS,
  KEYGEN_PERMUTATIONS,
  LOWER_TREES_SIGN_PERMUTATIONS,
  secretKeyStateBytes,
} from './crypto/cost'
import { type VerifyTrace, verifyTrace } from './crypto/trace'
import { otsKeyOfIndex } from './crypto/types'
import {
  addressExamples,
  CHAIN_TOY,
  chanceText,
  FORS_TOY,
  forgeableCodewords,
  pathSiblings,
  raisedWords,
  SIGNATURE_PARTS,
  TAMPERS,
} from './examples'
import { pow2 } from './format'
import { KAT } from './kat'
import { VERIFY_COST } from './verifyCost'

/** The guide for /pqai/leansphincs.md: every level, ungated, each widget as
 *  text and each quiz with its answers. Its site paths are resolved against
 *  `pageUrl`, since the markdown is read elsewhere. */
export function renderLeanSphincsMarkdown(pageUrl: string) {
  const trace = verifyTrace(KAT.publicKey, KAT.message, KAT.signature)
  return absolutizeLinks(
    joinBlocks([
      heading(1, GUIDE_TITLE),
      GUIDE_DESCRIPTION,
      INTRO,
      note(
        `On the page, ${HOW_IT_WORKS.charAt(0).toLowerCase()}${HOW_IT_WORKS.slice(1)} This version has every level, and every quiz with its answers.`,
      ),
      bulletList(
        LEVELS.map(
          (level, i) =>
            `**Level ${i + 1}: ${lowerAfterColon(level.title)}.** ${level.summary}`,
        ),
      ),
      ...LEVELS.map((level, i) => levelMarkdown(level, i + 1, trace)),
      renderPqaiGuidesMarkdown(
        'More PQAI guides',
        getOtherPqaiGuides(LEANSPHINCS_PATH),
      ),
    ]),
    pageUrl,
  )
}

function levelMarkdown(level: Level, number: number, trace: VerifyTrace) {
  return joinBlocks([
    heading(2, `Level ${number}: ${lowerAfterColon(level.title)}`),
    ...level.blocks.map((block) => blockMarkdown(block, trace)),
    ...(level.quiz
      ? [heading(3, `Quiz ${number}`), ...level.quiz.map(questionMarkdown)]
      : []),
  ])
}

function lowerAfterColon(text: string) {
  if (/^(?:FORS|leanSPHINCS)\b/.test(text)) return text
  return text.charAt(0).toLowerCase() + text.slice(1)
}

function blockMarkdown(block: Block, trace: VerifyTrace): string {
  switch (block.kind) {
    case 'prose':
      return block.text
    case 'heading':
      return heading(3, block.text)
    case 'stats':
      return bulletList(
        block.items.map((s) => `**${s.label}:** ${s.value}, ${s.note}.`),
      )
    case 'table':
      return table(block.headers, block.rows)
    case 'architecture':
      return block.focus === 'all'
        ? onPage(
            'a stack diagram of the full leanSPHINCS hierarchy from bottom to top. A single Keccak-256 call hashes 120 bytes, combining the 20-byte randomizer R, 40-byte public key, and 60-byte framed message, into a 32-byte digest. That digest picks a FORS instance of 17 trees of 1,024 leaves (3,740 bytes), signed by three stacked layers of WOTS+C one-time keys (2,412 bytes) and Merkle paths of heights 5, 5, and 20 (600 bytes) climbing up to the 20-byte PK.root.',
          )
        : ''
    case 'widget':
      return widgetMarkdown(block.widget, trace)
    case 'sources':
      return sources(block.sources)
  }
}

function questionMarkdown(question: Question, i: number) {
  return joinBlocks([
    heading(4, `${i + 1}. ${question.prompt}`),
    bulletList(
      question.options.map((o) => {
        const text = o.text.replace(/\.$/, '')
        return o.correct
          ? `**${text} (right answer).** ${o.why}`
          : `${text}. ${o.why}`
      }),
    ),
  ])
}

const onPage = (text: string) => `*On the page:* ${text}`
const list = (xs: number[]) => xs.join(', ')

function widgetMarkdown(id: WidgetId, trace: VerifyTrace): string {
  switch (id) {
    case 'lamport':
      return onPage(
        'an interactive 4-bit Lamport key with 8 secret-to-hash pairs (one pair for 0 and one for 1 on each bit). Signing 1010 reveals 4 secrets and matches their public hashes while keeping the other 4 locked behind Keccak. Signing a second message such as 0011 exposes both secrets on bits 0 and 3, letting anyone mix and match them to forge 0010 and 1011.',
      )
    case 'singleChain':
      return onPage(
        'an interactive 16-position Winternitz hash chain (positions 0 to 15). Picking a 4-bit digit d reveals position d while hiding positions below d behind Keccak, and the verifier hashes forward 15 − d times to reach position 15 (the public key end).',
      )
    case 'chainForge': {
      const { target, first, second } = CHAIN_TOY
      const floor = first.map((x, i) => Math.min(x, second[i] ?? x))
      return onPage(
        `a miniature toy key of 8 chains whose codewords sum to ${target}, and its signature of the codeword ${list(first)}. Hashing forward from it reaches ${formatNumberWithCommas(raisedWords(first))} other digit strings. Without the sum rule each of them is a forgery. With it, none is, since raising a digit raises the sum. Once the key also signs ${list(second)}, a forger starts every chain from the lower of the two revealed positions, ${list(floor)}, which sum to ${floor.reduce((s, x) => s + x, 0)}, and ${forgeableCodewords(floor, [first, second])} other codewords summing to ${target} are reachable.`,
      )
    }
    case 'counterSearch':
      return onPage(
        `a live counter search on real Keccak-256 for a value you type, with a histogram of the digit sums it tries. One try in ${formatNumberWithCommas(Math.round(EXPECTED_TRIALS))} sums to ${TARGET_SUM}, on average.`,
      )
    case 'merklePath': {
      const leaf = 6
      return onPage(
        `a Merkle tree of 16 leaves. For leaf ${leaf}, the signature carries the siblings ${list(pathSiblings(leaf, 4))} from the bottom up (numbering nodes from 0 left to right at each level).`,
      )
    }
    case 'hypertreePruning': {
      const flatBytes = (2 ** (HEIGHT + 1) - 1) * N
      return joinBlocks([
        onPage(
          `an interactive comparison of a flat height-${HEIGHT} Merkle tree, the automated 3-layer hypertree (b = ${AUTOMATED_KEPT_HEIGHT}), and the pruned standard hypertree (b = ${STANDARD_KEPT_HEIGHT}), showing what is built at key generation versus on demand at signing.`,
        ),
        table(
          [
            'Mode',
            'Keygen work',
            'Cached tree state',
            'Per-signature tree work',
          ],
          [
            [
              `Standard (b = ${STANDARD_KEPT_HEIGHT})`,
              `${formatNumberWithCommas(KEYGEN_PERMUTATIONS)} perms`,
              `${formatNumberWithCommas(secretKeyStateBytes('standard'))} B`,
              `${formatNumberWithCommas(LOWER_TREES_SIGN_PERMUTATIONS)} perms (2 lower trees)`,
            ],
            [
              `Automated (b = ${AUTOMATED_KEPT_HEIGHT})`,
              `${(AUTOMATED_KEYGEN_PERMUTATIONS / 1e6).toFixed(1)}M perms`,
              `${(secretKeyStateBytes('automated') / 1e6).toFixed(1)} MB`,
              `${formatNumberWithCommas(LOWER_TREES_SIGN_PERMUTATIONS)} perms (2 lower trees)`,
            ],
            [
              'Flat tree (no layers)',
              `~${(FLAT_TREE_KEYGEN_PERMUTATIONS / 1e9).toFixed(0)}B perms`,
              `~${(flatBytes / 1e9).toFixed(1)} GB`,
              '0 lower trees',
            ],
          ],
        ),
      ])
    }
    case 'hypertreeIndex': {
      const idx = trace.fields?.idx ?? 0
      return joinBlocks([
        onPage(
          `a live randomizer R search on real Keccak-256 for any message you type. It compares Standard (b = ${STANDARD_KEPT_HEIGHT}), which grinds R from secret-derived R0 until the first 10 bits of idx are 0000000000, against Automated (b = ${AUTOMATED_KEPT_HEIGHT}), which accepts R0 on the first try using a stand-in root, and splits the ${HEIGHT}-bit index into one key per layer. For the Spec.lean known answer, idx = ${formatNumberWithCommas(idx)} (${idx.toString(2).padStart(HEIGHT, '0')} in ${HEIGHT} bits):`,
        ),
        table(
          ['Layer', 'Tree', 'Leaf', 'Its key signs'],
          (['top', 'middle', 'bottom'] as const).map((layer) => {
            const key = otsKeyOfIndex(layer, idx)
            return [
              layer.charAt(0).toUpperCase() + layer.slice(1),
              formatNumberWithCommas(key.tree),
              formatNumberWithCommas(key.leaf),
              layer === 'bottom'
                ? `The public key of the few-time signature below it, number ${formatNumberWithCommas(idx)}`
                : `The root of ${layer === 'top' ? 'middle' : 'bottom'} tree ${formatNumberWithCommas(otsKeyOfIndex(layer === 'top' ? 'middle' : 'bottom', idx).tree)}`,
            ]
          }),
        ),
      ])
    }
    case 'forsAnatomy':
      return onPage(
        'an interactive diagram of one FORS instance using a demo Keccak-256 digest with bytes 22–26 fixed at idx 42. Each message supplies 17 10-bit leaf picks from the first 170 bits of bytes 0–21 across 17 height-10 Merkle trees, while bytes 27–31 are unused. Selected leaves can overlap, and each tree opening carries one 20-byte secret and 10 siblings, totaling 220 bytes per tree or 3,740 bytes across all 17, whose roots hash under FORS_ROOTS into that instance’s fixed 20-byte FORS public key.',
      )
    case 'forsCover': {
      const { trees, leaves, height } = FORS_TOY
      return joinBlocks([
        onPage(
          `a toy instance of ${trees} trees with ${leaves} leaves each. You sign messages from it, which reveals one secret per tree each time, then try forgeries with random digests.`,
        ),
        table(
          ['Signatures from the toy instance', 'Chance a digest forges'],
          [1, 2, 4, 8, 16].map((r) => [
            String(r),
            chanceText(2 ** -instanceBits(r, trees, height)),
          ]),
        ),
      ])
    }
    case 'lifetime':
      return joinBlocks([
        onPage(
          'Poisson cover-attack estimates across signature counts. The Lean 4 theorems prove 159 bits of single-user SUF-CMA up to 130,687 standard or 33,981,680 automated signing requests.',
        ),
        table(
          [
            'Signatures from one key',
            'Standard estimate (bits)',
            'Automated estimate (bits)',
          ],
          [16, 18, 20, 22, 24, 25, 26, 28].map((e) => [
            pow2(e),
            coverBits(2 ** e, 'standard').toFixed(1),
            coverBits(2 ** e, 'automated').toFixed(1),
          ]),
        ),
      ])
    case 'signatureMap':
      return table(
        ['Part', 'Bytes', 'Offset', 'What it holds'],
        SIGNATURE_PARTS.map((p) => [
          p.name,
          formatNumberWithCommas(p.size),
          formatNumberWithCommas(p.offset),
          p.holds,
        ]),
      )
    case 'verifier':
      return verifierMarkdown(trace)
    case 'signer':
      return onPage(
        'you make a standard-profile key and sign a message of your own in your browser, with the same implementation, and inspect the result in the map and the verifier.',
      )
    case 'addresses':
      return joinBlocks([
        onPage(
          'one real 22-byte compressed address of each of the 10 types, from the Spec.lean known answer.',
        ),
        table(
          ['Code', 'Type', 'What the call computes', 'Address'],
          addressExamples(trace).map((e) => [
            String(decodeAdrs(e.adrs).typeCode),
            `\`${e.name}\``,
            e.what,
            `\`${toHex(e.adrs)}\``,
          ]),
        ),
      ])
    case 'digestBits': {
      const { digest, fields } = trace
      if (!digest || !fields) return ''
      return onPage(
        `the 32-byte Keccak-256 digest of the Spec.lean known answer, \`${toHex(digest)}\`. The first 170 bits of bytes 0–21 hold its ${FORS_TREES} FORS leaves, tree 0 first: ${list(fields.leaves)}. Bits 170–175 of byte 21, bits 176–182 of byte 22, and bits 208–210 of byte 26 are unread, and bytes 27–31 are ignored. The bottom tree is ${formatNumberWithCommas(fields.tree)} and the bottom leaf ${fields.leaf}, so idx = ${formatNumberWithCommas(fields.tree)} × ${2 ** LOWER_HEIGHT} + ${fields.leaf} = ${formatNumberWithCommas(fields.idx)}.`,
      )
    }
    case 'permutations':
      return table(
        ['Part', 'Calls', 'Permutations'],
        [
          ...VERIFY_COST.map((c) => [
            c.label,
            c.detail,
            formatNumberWithCommas(c.permutations),
          ]),
          [
            '**Total**',
            '',
            `**${formatNumberWithCommas(VERIFY_COST.reduce((s, c) => s + c.permutations, 0))}**`,
          ],
        ],
      )
  }
}

function verifierMarkdown(trace: VerifyTrace) {
  return joinBlocks([
    onPage(
      'every step of verifying the Spec.lean known answer, on real values, and what happens when one bit changes.',
    ),
    table(
      ['Layer', 'Counter', 'Digit sum', 'Root it computes'],
      trace.layers.map((l) => [
        l.layer.charAt(0).toUpperCase() + l.layer.slice(1),
        formatNumberWithCommas(l.counter),
        String(l.digitSum),
        l.root ? `\`${toHex(l.root)}\`` : '',
      ]),
    ),
    table(
      ['Bit flipped', 'Verification'],
      TAMPERS.map((t) => {
        if (!t.apply) return [t.description, tamperResult(trace)]
        const input = t.apply(KAT)
        return [
          t.description,
          tamperResult(
            verifyTrace(input.publicKey, input.message, input.signature),
          ),
        ]
      }),
    ),
  ])
}

function tamperResult(trace: VerifyTrace) {
  const permutations = `${formatNumberWithCommas(trace.totals.permutations)} permutations`
  if (trace.valid) return `Valid, ${permutations}`
  if (trace.failedAt === 'root') {
    return `Rejected at the end: the root isn’t PK.root, ${permutations}`
  }
  const failed = trace.layers.at(-1)
  if (!failed) return 'Rejected'
  return `Rejected at the ${failed.layer} layer: digits sum to ${failed.digitSum}, ${permutations}`
}
