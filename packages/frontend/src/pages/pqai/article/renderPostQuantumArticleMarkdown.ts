import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { BN254_FLOWS_PATH } from '~/pages/privacy/bn254-flows/bn254Advisory'
import type { PostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  absolutizeLinks,
  bulletList,
  heading,
  joinBlocks,
  link,
  note,
  table,
} from '~/server/markdown/markdown'
import {
  COST_FIGURES,
  COSTS_NOTE,
  PQ_TRANSFER_EXPLAINER,
  PQ_TRANSFER_TABLE,
} from './content/costs'
import {
  ACCOUNT_GUIDANCE,
  APP_PATTERNS,
  IMMUTABLE_RISK,
  IMMUTABLE_TODAY,
} from './content/guidance'
import {
  ARTICLE_TITLE,
  BN254_TRACKER_CTA,
  BN254_WARNING,
  FURTHER_READING,
  INTRO,
  NEW_STACK,
  NEW_STACK_LEAD,
  THREAT_MAP,
  THREATS_LEAD,
} from './content/prose'
import {
  DECISIONS_DUE,
  ROADMAP_LEAD,
  TRACKER_ITEMS,
  TRACKER_UPDATED_AT,
  type TrackerStatus,
} from './content/tracker'
import { formatGuideDate } from './formatGuideDate'
import { linkList, sources, tableOf } from './markdownSources'

const STATUS_LABELS: Record<TrackerStatus, string> = {
  scheduled: 'Scheduled',
  considered: 'Considered',
  draft: 'Draft',
  declined: 'Declined',
  later: 'Later upgrade',
}

/** The guide under the dashboard, for /pqai.md. Its site paths are resolved
 *  against `pageUrl`, since the markdown is read elsewhere. */
export function renderPostQuantumArticleMarkdown(
  summary: PostQuantumSummary,
  pageUrl: string,
) {
  return absolutizeLinks(
    joinBlocks([
      heading(2, ARTICLE_TITLE),
      `Guide, updated ${formatGuideDate(TRACKER_UPDATED_AT)}.`,
      INTRO,
      note(`${BN254_WARNING} ${link(BN254_TRACKER_CTA, BN254_FLOWS_PATH)}.`),
      renderThreats(),
      renderGuidance(summary),
      renderNewStack(),
      renderRoadmap(),
      heading(3, 'Further reading'),
      bulletList(FURTHER_READING),
    ]),
    pageUrl,
  )
}

function renderThreats() {
  return joinBlocks([
    heading(3, 'What breaks, and what survives'),
    THREATS_LEAD,
    table(
      [
        'Cryptography',
        'Status',
        'Where it is used',
        'Why it matters',
        'Path forward',
      ],
      THREAT_MAP.map((row) => [
        row.primitive,
        row.statusLabel,
        row.whereUsed,
        row.whatBreaks,
        row.replacement,
      ]),
    ),
  ])
}

function renderGuidance(summary: PostQuantumSummary) {
  return joinBlocks([
    heading(3, 'What accounts and apps can do'),
    heading(4, 'Accounts'),
    ...ACCOUNT_GUIDANCE.map((account) =>
      joinBlocks([
        heading(5, account.account),
        bulletList([
          `**Signs with:** ${account.signsWith}`,
          `**Today:** ${account.now}`,
          `**After Bogotá:** ${account.path}`,
        ]),
        sources(account.sources),
      ]),
    ),
    heading(4, 'Apps'),
    ...APP_PATTERNS.map((pattern) => {
      const count = pattern.primitive
        ? `**On the dashboard:** ${projects(summary.projectsByPrimitive[pattern.primitive] ?? 0)} relying on ${pattern.primitive}`
        : undefined
      return joinBlocks([
        heading(5, `If your contract ${lowerFirst(pattern.title)}`),
        bulletList([
          `**Examples:** ${pattern.examples}`,
          ...(count ? [count] : []),
          `**What to do:** ${pattern.actionShort}`,
          `**Risk:** ${pattern.risk}`,
          `**Today:** ${pattern.today}`,
          ...(pattern.later ? [`**Later:** ${pattern.later}`] : []),
        ]),
        sources(pattern.sources),
      ])
    }),
    heading(5, 'If your contract can’t be upgraded'),
    bulletList([
      `**On the dashboard:** ${projects(summary.projectsNeedingRedeploy)} needing user migration`,
      `**Risk:** ${IMMUTABLE_RISK}`,
      `**Today:** ${IMMUTABLE_TODAY}`,
    ]),
  ])
}

function renderNewStack() {
  return joinBlocks([
    heading(3, 'How the new stack works'),
    NEW_STACK_LEAD,
    bulletList(
      NEW_STACK.map(
        (piece) =>
          `**${piece.title}** (${piece.role}): ${piece.summary} ${piece.guide ? `${link(piece.guide.label, piece.guide.href)}. ` : ''}${sources(piece.sources)}`,
      ),
    ),
    heading(4, 'What a post-quantum signature costs'),
    `Without signature aggregation. ${COSTS_NOTE}`,
    table(
      ['', 'secp256k1', 'leanSPHINCS', 'Note', 'Sources'],
      COST_FIGURES.map((figure) => [
        figure.label,
        withUnit(figure.today, figure.unit),
        withUnit(figure.withPq, figure.unit),
        figure.note ?? '',
        linkList(figure.sources),
      ]),
    ),
    PQ_TRANSFER_EXPLAINER,
    tableOf(PQ_TRANSFER_TABLE),
  ])
}

const IN_ACTIVE_SCOPE: TrackerStatus[] = ['scheduled', 'considered', 'draft']

function renderRoadmap() {
  const renderItems = (items: typeof TRACKER_ITEMS) =>
    items.map((item) =>
      joinBlocks([
        heading(
          5,
          `${item.title} (${item.refs.map((ref) => ref.label).join(', ')})`,
        ),
        `**Status:** ${STATUS_LABELS[item.status]}${item.statusNote ? `, ${item.statusNote}` : ''}`,
        item.summary,
        `**Latest:** ${item.latest}`,
        sources([...item.refs, ...item.sources]),
      ]),
    )
  return joinBlocks([
    heading(3, 'What core developers are building'),
    ROADMAP_LEAD,
    heading(4, 'Dates ahead'),
    bulletList(
      DECISIONS_DUE.map(
        (event) =>
          `**${formatGuideDate(event.date)}: ${event.title}.** ${event.description} ${sources(event.sources)}`,
      ),
    ),
    heading(4, 'Scheduled scope and active drafts'),
    ...renderItems(
      TRACKER_ITEMS.filter((i) => IN_ACTIVE_SCOPE.includes(i.status)),
    ),
    heading(4, 'Later upgrades and declined'),
    ...renderItems(
      TRACKER_ITEMS.filter((i) => !IN_ACTIVE_SCOPE.includes(i.status)),
    ),
  ])
}

function projects(count: number) {
  return `${count} affected ${count === 1 ? 'project' : 'projects'}`
}

function withUnit(value: number, unit: string | undefined) {
  return unit
    ? `${formatNumberWithCommas(value)} ${unit}`
    : formatNumberWithCommas(value)
}

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1)
}
