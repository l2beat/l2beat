import {
  absolutizeLinks,
  bulletList,
  heading,
  joinBlocks,
  note,
  numberedList,
  table,
} from '~/server/markdown/markdown'
import {
  PQ_TRANSFER_EXPLAINER,
  PQ_TRANSFER_TABLE,
} from '../article/content/costs'
import { EIP_8141_SPEC } from '../article/content/sources'
import { formatGuideDate } from '../article/formatGuideDate'
import { linkList, sources, tableOf } from '../article/markdownSources'
import { getOtherPqaiGuides } from '../guides'
import { FRAME_TRANSACTIONS_PATH } from '../pqaiPaths'
import { renderPqaiGuidesMarkdown } from '../renderPqaiGuidesMarkdown'
import {
  CHECKLIST,
  CHECKLIST_SOURCES,
  MEMPOOL_ALLOWED,
  MEMPOOL_BANNED,
  MEMPOOL_INTRO,
  MEMPOOL_LIMITS,
  MEMPOOL_PREFIXES,
  MEMPOOL_PREFIXES_NOTE,
  MEMPOOL_SOURCES,
  OPCODES_INTRO,
  OPCODES_NOTE,
  OPCODES_SNIPPET,
  OPCODES_SOURCES,
  OPCODES_TABLE,
} from './content/developers'
import { EXAMPLE_SOURCES, EXAMPLES, EXAMPLES_INTRO } from './content/examples'
import {
  GUIDE_DESCRIPTION,
  GUIDE_SECTIONS,
  GUIDE_TITLE,
  INTRO,
  STATUS,
} from './content/guide'
import {
  FLAGS_TABLE,
  FRAME_ORDER,
  FRAME_ORDER_NOTE,
  LIFECYCLE,
  LIFECYCLE_INTRO,
  LIFECYCLE_SOURCES,
  MODES,
  PREFIX_NOTE,
} from './content/lifecycle'
import {
  CONTRACT_VERIFIERS,
  PROOF_RATIONALE,
  PROOF_SOURCES,
  PROOFS_INTRO,
  PROTOCOL_VERIFIERS_NOTE,
  PROTOCOL_VERIFIERS_TABLE,
} from './content/proofs'
import {
  DEVNETS,
  DEVNETS_NOTE,
  FIELD_SOURCES,
  FIELDS_INTRO,
  FRAME_FIELDS,
  FRAME_FIELDS_NOTE,
  FRAME_TX_FIELDS,
  GAS_NOTE,
  GAS_RULES_TABLE,
  GAS_SOURCES,
  OPEN_QUESTIONS,
  TIMELINE,
  TODAY_FIELDS,
} from './content/protocol'
import { flagsLabel, prefixLength, targetLabel } from './frames'

/** The guide for /pqai/frame-transactions.md. Its site paths are resolved
 *  against `pageUrl`, since the markdown is read elsewhere. Sections follow
 *  the page's; the builder, being interactive, is left out. */
export function renderFrameTransactionsMarkdown(pageUrl: string) {
  const s = GUIDE_SECTIONS
  return absolutizeLinks(
    joinBlocks([
      heading(1, GUIDE_TITLE),
      GUIDE_DESCRIPTION,
      INTRO,
      note(`${STATUS} ${linkList([EIP_8141_SPEC])}.`),

      heading(2, s.lifecycle.heading),
      LIFECYCLE_INTRO,
      numberedList(
        FRAME_ORDER.map(
          (step) =>
            `${step.modes.join(' and ')}: ${lowerAfterColon(step.label)}${step.inPrefix ? ' (validation prefix)' : ''}`,
        ),
      ),
      FRAME_ORDER_NOTE,
      bulletList(
        LIFECYCLE.map((step, i) => `**${i + 1}. ${step.title}.** ${step.body}`),
      ),
      PREFIX_NOTE,
      table(
        ['Mode', 'Called by', 'What it does', 'If it fails'],
        MODES.map((m) => [
          `${m.mode} (${m.value})`,
          m.caller,
          m.does,
          m.onFailure,
        ]),
      ),
      tableOf(FLAGS_TABLE),
      sources(LIFECYCLE_SOURCES),

      heading(2, s.examples.heading),
      EXAMPLES_INTRO,
      ...EXAMPLES.map((example) => {
        const prefix = prefixLength(example.frames)
        return joinBlocks([
          heading(3, example.title),
          table(
            ['#', 'Part', 'Mode', 'Target', 'Flags', 'Sends', 'Data'],
            example.frames.map((frame, i) => [
              String(i),
              i < prefix ? 'Validation prefix' : 'Execution',
              frame.mode,
              frame.label ?? targetLabel(frame),
              flagsLabel(frame) ?? '',
              frame.value ? 'ETH' : '',
              frame.data,
            ]),
          ),
          example.explanation,
          `**Mempool:** ${example.mempool}`,
        ])
      }),
      sources(EXAMPLE_SOURCES),

      heading(2, s.proofs.heading),
      PROOFS_INTRO,
      tableOf(PROTOCOL_VERIFIERS_TABLE),
      PROTOCOL_VERIFIERS_NOTE,
      CONTRACT_VERIFIERS,
      heading(3, 'Design rationale'),
      bulletList(
        PROOF_RATIONALE.map((item) => `**${item.title}.** ${item.body}`),
      ),
      sources(PROOF_SOURCES),

      heading(2, s.mempool.heading),
      MEMPOOL_INTRO,
      heading(3, 'Relayed validation prefixes'),
      table(
        ['Validation prefix', 'Frames, in order', 'Payer'],
        MEMPOOL_PREFIXES.map((p) => [
          p.name,
          p.frames.map((f) => `${f.mode}: ${f.label}`).join(', then '),
          p.payer,
        ]),
      ),
      MEMPOOL_PREFIXES_NOTE,
      heading(3, 'Limits'),
      table(
        ['Limit', 'Value'],
        MEMPOOL_LIMITS.map((l) => [l.label, l.value]),
      ),
      heading(3, 'Allowed in validation'),
      bulletList(MEMPOOL_ALLOWED),
      heading(3, 'Banned in validation'),
      bulletList(MEMPOOL_BANNED),
      sources(MEMPOOL_SOURCES),

      heading(2, s.checklist.heading),
      bulletList(CHECKLIST.map((item) => `**${item.title}.** ${item.body}`)),
      sources(CHECKLIST_SOURCES),

      heading(2, s.opcodes.heading),
      OPCODES_INTRO,
      tableOf(OPCODES_TABLE),
      `\`\`\`yul\n${OPCODES_SNIPPET}\n\`\`\``,
      OPCODES_NOTE,
      sources(OPCODES_SOURCES),

      heading(2, s.fields.heading),
      FIELDS_INTRO,
      table(
        ['Today', 'In a frame transaction'],
        TODAY_FIELDS.map((g) => [fieldList(g.fields), g.note ?? 'Kept']),
      ),
      table(
        ['Frame transaction field', 'What it holds'],
        [
          ...FRAME_TX_FIELDS.map((g) => [
            fieldList(g.fields),
            g.note ?? 'As today',
          ]),
          [
            '`frames`',
            `Up to 64, each with ${fieldList(FRAME_FIELDS)}. ${FRAME_FIELDS_NOTE}`,
          ],
        ],
      ),
      sources(FIELD_SOURCES),

      heading(2, s.gas.heading),
      heading(3, 'Charged on top of what frames use'),
      tableOf(GAS_RULES_TABLE),
      heading(3, 'A post-quantum ETH transfer'),
      PQ_TRANSFER_EXPLAINER,
      tableOf(PQ_TRANSFER_TABLE),
      GAS_NOTE,
      sources(GAS_SOURCES),

      heading(2, s.openQuestions.heading),
      ...OPEN_QUESTIONS.map((q) =>
        joinBlocks([
          heading(3, q.title),
          `**Where it stands:** ${q.status}. ${q.body}`,
          sources(q.sources),
        ]),
      ),

      heading(2, s.timeline.heading),
      bulletList(
        TIMELINE.map(
          (event) =>
            `**${formatGuideDate(event.date)}: ${lowerAfterColon(event.title)}.** ${event.description} ${sources(event.sources)}`,
        ),
      ),
      heading(3, 'Devnets'),
      table(
        ['Devnet', 'Launched', 'Status', 'Adds', 'Sources'],
        DEVNETS.map((d) => [
          d.name,
          d.launched ? formatGuideDate(d.launched) : 'Not launched',
          d.status,
          d.adds,
          linkList([...(d.spec ? [d.spec] : []), ...d.sources]),
        ]),
      ),
      DEVNETS_NOTE,
      renderPqaiGuidesMarkdown(
        'More PQAI guides',
        getOtherPqaiGuides(FRAME_TRANSACTIONS_PATH),
      ),
    ]),
    pageUrl,
  )
}

function fieldList(fields: string[]) {
  return fields.map((f) => `\`${f}\``).join(', ')
}

function lowerAfterColon(text: string) {
  if (/^(?:ACDE|Bogotá|EIP-|Hegotá|hegota-|leanSPHINCS|tests-|\d)/.test(text)) {
    return text
  }
  return text.charAt(0).toLowerCase() + text.slice(1)
}
