import {
  bulletList,
  heading,
  joinBlocks,
  note,
  table,
} from '~/server/markdown/markdown'
import { formatCount, formatEventDate } from '../format'
import { absoluteLinks, linkList, sources } from '../markdownLinks'
import {
  CHECKLIST,
  CHECKLIST_SOURCES,
  CONTRACT_VERIFIERS,
  DEVNETS,
  DEVNETS_NOTE,
  EXAMPLE_SOURCES,
  EXAMPLES,
  EXAMPLES_INTRO,
  FIELD_SOURCES,
  FIELDS_INTRO,
  FLAGS,
  FRAME_FIELDS,
  FRAME_FIELDS_NOTE,
  FRAME_TX_FIELDS,
  GAS_NOTE,
  GAS_RULES,
  GAS_SOURCES,
  INTRO,
  LIFECYCLE,
  LIFECYCLE_INTRO,
  LIFECYCLE_SOURCES,
  MEMPOOL_ALLOWED,
  MEMPOOL_BANNED,
  MEMPOOL_INTRO,
  MEMPOOL_LIMITS,
  MEMPOOL_PREFIXES,
  MEMPOOL_PREFIXES_NOTE,
  MEMPOOL_SOURCES,
  MODES,
  OPCODES,
  OPCODES_INTRO,
  OPCODES_NOTE,
  OPCODES_SNIPPET,
  OPCODES_SOURCES,
  OPEN_QUESTIONS,
  PQ_TRANSFER,
  PREFIX_NOTE,
  PROOF_RATIONALE,
  PROOF_SOURCES,
  PROOFS_INTRO,
  PROTOCOL_VERIFIERS,
  PROTOCOL_VERIFIERS_NOTE,
  SPEC_SOURCE,
  STATUS,
  TIMELINE,
  TODAY_FIELDS,
} from './content'
import { flagsLabel, prefixLength, targetLabel } from './frames'
import { FRAME_TRANSACTIONS_DESCRIPTION } from './getFrameTransactionsData'

export function getFrameTransactionsMarkdown() {
  return `${joinBlocks([
    heading(1, 'Frame transactions'),
    FRAME_TRANSACTIONS_DESCRIPTION,
    absoluteLinks(INTRO),
    note(`${STATUS} ${linkList([SPEC_SOURCE])}.`),

    heading(2, 'Transaction lifecycle'),
    LIFECYCLE_INTRO,
    'Frames usually run in this order: PROOF frames, then VERIFY frames, then SENDER and DEFAULT frames. The validation prefix ends at the frame that approves payment, whatever its mode: a new account’s deploy runs in a DEFAULT frame before it, and a SENDER frame can run before payment is approved.',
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
    table(
      ['Flag', 'Bits', 'Meaning'],
      FLAGS.map((f) => [f.name, f.bits, f.meaning]),
    ),
    sources(LIFECYCLE_SOURCES),

    heading(2, 'Walkthroughs'),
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

    heading(2, 'Proof frames'),
    PROOFS_INTRO,
    table(
      ['Protocol verifier', 'Address', 'Key', 'Proof', 'Gas'],
      PROTOCOL_VERIFIERS.map((v) => [
        v.name,
        v.address,
        v.key,
        v.proof,
        formatCount(v.gas),
      ]),
    ),
    PROTOCOL_VERIFIERS_NOTE,
    CONTRACT_VERIFIERS,
    heading(3, 'Design rationale'),
    bulletList(
      PROOF_RATIONALE.map((item) => `**${item.title}.** ${item.body}`),
    ),
    sources(PROOF_SOURCES),

    heading(2, 'Public mempool rules'),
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
    heading(3, 'Allowed reads'),
    bulletList(MEMPOOL_ALLOWED),
    heading(3, 'Banned in validation'),
    bulletList(MEMPOOL_BANNED),
    sources(MEMPOOL_SOURCES),

    heading(2, 'Wallet and app checklist'),
    bulletList(CHECKLIST.map((item) => `**${item.title}.** ${item.body}`)),
    sources(CHECKLIST_SOURCES),

    heading(2, 'New opcodes'),
    OPCODES_INTRO,
    table(
      ['Opcode', 'Name', 'Gas', 'What it does'],
      OPCODES.map((o) => [o.code, `\`${o.name}\``, o.gas, o.does]),
    ),
    `\`\`\`yul\n${OPCODES_SNIPPET}\n\`\`\``,
    OPCODES_NOTE,
    sources(OPCODES_SOURCES),

    heading(2, 'Transaction format changes'),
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

    heading(2, 'Gas'),
    heading(3, 'Charged on top of what frames use'),
    table(
      ['Charge', 'Gas'],
      GAS_RULES.map((r) => [r.charge, r.gas]),
    ),
    heading(3, 'A post-quantum ETH transfer'),
    table(
      ['Term', 'Gas', 'Share'],
      [
        ...PQ_TRANSFER.terms.map((t) => [
          t.label,
          formatCount(t.gas),
          `${((t.gas / PQ_TRANSFER.total) * 100).toFixed(1)}%`,
        ]),
        ['**Total**', `**${formatCount(PQ_TRANSFER.total)}**`, '**100%**'],
      ],
    ),
    GAS_NOTE,
    sources(GAS_SOURCES),

    heading(2, 'Open questions'),
    ...OPEN_QUESTIONS.map((q) =>
      joinBlocks([
        heading(3, q.title),
        `**Where it stands:** ${q.status}. ${absoluteLinks(q.body)}`,
        sources(q.sources),
      ]),
    ),

    heading(2, 'Timeline and devnets'),
    bulletList(
      TIMELINE.map(
        (event) =>
          `**${formatEventDate(event.date)}: ${event.title}.** ${event.description} ${sources(event.sources)}`,
      ),
    ),
    heading(3, 'Devnets'),
    table(
      ['Devnet', 'Launched', 'Status', 'Adds', 'Sources'],
      DEVNETS.map((d) => [
        d.name,
        d.launched ? formatEventDate(d.launched) : '',
        d.status,
        d.adds,
        linkList([...(d.spec ? [d.spec] : []), ...d.sources]),
      ]),
    ),
    DEVNETS_NOTE,
  ])}\n`
}

function fieldList(fields: string[]) {
  return fields.map((f) => `\`${f}\``).join(', ')
}
