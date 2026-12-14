import {
  bulletList,
  heading,
  joinBlocks,
  note,
  table,
} from '~/server/markdown/markdown'
import { absoluteLinks, linkList, sources } from '../markdownLinks'
import {
  type Block,
  INTRO,
  LEVELS,
  type Level,
  type Question,
  SPEC_LINK,
  type WidgetId,
} from './content'
import { PEERDAS_DESCRIPTION } from './getPeerDasData'
import { blobpoolBandwidth, computePathSteps, formatBinaryBytes } from './math'

let cached: string | undefined

/** Every level, ungated, with each widget as text and each quiz with its answers. */
export function getPeerDasMarkdown() {
  cached ??= build()
  return cached
}

function build() {
  return `${joinBlocks([
    heading(1, 'Post-Quantum PeerDAS (EIP-8479)'),
    PEERDAS_DESCRIPTION,
    INTRO,
    note(
      `On the page, each level ends with a short check-in quiz that opens the next layer (or you can unlock all six levels at once). This version includes every level and every quiz with its answers. ${linkList([SPEC_LINK])}.`,
    ),
    bulletList(
      LEVELS.map(
        (level, i) => `**Level ${i + 1}: ${level.title}.** ${level.summary}`,
      ),
    ),
    ...LEVELS.map((level, i) => levelMarkdown(level, i + 1)),
  ])}\n`
}

function levelMarkdown(level: Level, number: number) {
  return joinBlocks([
    heading(2, `Level ${number}: ${level.title}`),
    ...level.blocks.map(blockMarkdown),
    ...(level.quiz
      ? [heading(3, `Quiz ${number}`), ...level.quiz.map(questionMarkdown)]
      : []),
  ])
}

function blockMarkdown(block: Block): string {
  switch (block.kind) {
    case 'prose':
      return absoluteLinks(block.text)
    case 'heading':
      return heading(3, block.text)
    case 'stats':
      return bulletList(
        block.items.map((s) => `**${s.label}:** ${s.value}, ${s.note}.`),
      )
    case 'table':
      return table(block.headers, block.rows)
    case 'callout':
      return note(`**${block.title}.** ${absoluteLinks(block.text)}`)
    case 'widget':
      return widgetMarkdown(block.widget)
    case 'sources':
      return sources(block.sources)
  }
}

function questionMarkdown(question: Question, i: number) {
  return joinBlocks([
    `**${i + 1}. ${question.prompt}**`,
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

function widgetMarkdown(id: WidgetId): string {
  switch (id) {
    case 'polyErasure':
      return onPage(
        'an interactive polynomial erasure-coding plot for both a straight line (2 raw points extended to 4) and a parabola (3 raw points extended to 6). Erasing up to half the points still pins down the unique curve via Lagrange interpolation, erasing more than half spawns conflicting ghost curves, and moving a parity point off-curve shows why codeword binding matters.',
      )
    case 'fakeBlobAttack':
      return onPage(
        'an interactive 16-group PeerDAS column strip comparing an honest Reed–Solomon codeword with a malicious 128-cell garbage blob. Sampling columns passes Merkle verification for both, while enabling the LeanDA STARK rejects the garbage blob before block inclusion.',
      )
    case 'merklePath': {
      const steps = computePathSteps(42)
      const bits = steps.map((s) => s.bit).join('')
      return onPage(
        `an interactive depth-7 Merkle path explorer for columns 0–127. For column 42 (bits LSB-to-MSB ${bits}), cell 42 sits in the systematic half (0–63) and its level-6 sibling is right_root (cells 64–127).`,
      )
    }
    case 'rsPlayground':
      return onPage(
        'an interactive 4-point Reed–Solomon playground (v0..v3) showing how α0 = v0 − 2v1 + v2 and α1 = v1 − 2v2 + v3 fold into one check f(z) = α0 + α1·z, alongside grinding security bars for 1-check vs 2-check GF(2^128) (57.5 / 115 / 230 bits) and leanVM’s 1-check GF(2^192) (179 bits).',
      )
    case 'batchInspector':
      return onPage(
        'an interactive block-aggregation inspector tracing single-tx batches, cross-rollup multi-tx batches (> 6 blobs in one LeanDA STARK), and cross-tx commitment deduplication through EIP-8141, EIP-8288, and the CL bid.',
      )
    case 'bandwidthCliff': {
      const at63 = blobpoolBandwidth(6, 63)
      const at64 = blobpoolBandwidth(6, 64)
      return onPage(
        `a Sparse Blobpool bandwidth calculator comparing eth/70 KZG against eth/76 PQ PeerDAS. For 6 blobs at 63 cells, PQ PeerDAS sends ${formatBinaryBytes(at63.pqTotalBytes)} (+${at63.deltaPct.toFixed(1)}% vs KZG's ${formatBinaryBytes(at63.kzgTotalBytes)}). At 64 cells, Merkle paths drop to 0 B (${formatBinaryBytes(at64.pqTotalBytes)} vs KZG's ${formatBinaryBytes(at64.kzgTotalBytes)}, ${at64.deltaPct.toFixed(1)}%).`,
      )
    }
  }
}
