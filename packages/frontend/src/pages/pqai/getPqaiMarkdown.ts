import {
  getPostQuantumSummary,
  type PostQuantumSummary,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import { getCachedPostQuantumProjects } from '~/server/features/post-quantum/getPostQuantumProjects'
import { getPostQuantumTvsChart } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import { getBn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import {
  bulletList,
  heading,
  joinBlocks,
  link,
  note,
  table,
} from '~/server/markdown/markdown'
import { optionToRange } from '~/utils/range/range'
import { getCensus, getFullDayTotals } from './census/getCensus'
import type { CensusSnapshot } from './census/types'
import {
  ACCOUNT_GUIDANCE,
  APP_PATTERNS,
  IMMUTABLE_RISK,
  IMMUTABLE_TODAY,
} from './content/guidance'
import {
  BN254_FLOWS_PATH,
  BN254_WARNING,
  INTRO,
  METHODOLOGY,
  NEW_STACK_CARDS,
  THREAT_MAP,
} from './content/prose'
import {
  DECISIONS_DUE,
  TRACKER_ITEMS,
  TRACKER_UPDATED_AT,
  type TrackerStatus,
} from './content/tracker'
import {
  COSTS_DRAFT_NOTE,
  COSTS_SCRIPTS_URL,
  getCosts,
  getCostsSnapshot,
} from './costs/getCosts'
import {
  POST_QUANTUM_ACTIVITY_NOTE,
  POST_QUANTUM_ACTIVITY_TITLE,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from './dashboard/postQuantumConstants'
import { renderPostQuantumMarkdown } from './dashboard/renderPostQuantumMarkdown'
import {
  formatCount,
  formatCountOf,
  formatEventDate,
  formatShare,
  formatSpan,
  formatWindow,
} from './format'
import { PQAI_DESCRIPTION } from './getPqaiData'
import { absoluteLinks, linkList, sources } from './markdownLinks'

const STATUS_LABEL: Record<TrackerStatus, string> = {
  scheduled: 'Scheduled for Hegotá',
  considered: 'Considered for Hegotá',
  draft: 'Draft',
  declined: 'Declined for Hegotá',
  later: 'After Hegotá',
}

export async function getPqaiMarkdown() {
  const [projects, tvsChart, bn254Tracker] = await Promise.all([
    getCachedPostQuantumProjects(),
    getPostQuantumTvsChart({
      range: optionToRange(...POST_QUANTUM_TVS_CHART_RANGE_ARGS),
    }),
    getBn254Tracker().catch(() => undefined),
  ])
  const summary = getPostQuantumSummary(projects)
  // The dashboard's links are absolute already; the article's are not.
  return `${joinBlocks([
    heading(1, 'PQAI'),
    PQAI_DESCRIPTION,
    renderPostQuantumMarkdown(
      projects,
      tvsChart,
      renderActivity(getCensus()),
      bn254Tracker,
    ),
    absoluteLinks(renderArticle(summary)),
  ])}\n`
}

function renderArticle(summary: PostQuantumSummary) {
  return joinBlocks([
    heading(2, 'Moving Ethereum off elliptic curves'),
    INTRO,
    note(
      `${BN254_WARNING} Track live outflows in our [BN254 flows tracker](${BN254_FLOWS_PATH}).`,
    ),
    renderThreatMap(),
    renderGuidance(summary),
    renderNewStack(),
    renderTracker(),
    heading(2, 'How we measure'),
    ...METHODOLOGY.map((block) =>
      joinBlocks([heading(3, block.title), block.body]),
    ),
  ])
}

function renderThreatMap() {
  return joinBlocks([
    heading(2, 'What breaks, and what survives'),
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

function renderNewStack() {
  return joinBlocks([
    heading(2, 'How the new stack works'),
    'Moving accounts off secp256k1 takes two pieces working together: frame transactions decouple validation from secp256k1, and leanSPHINCS supplies the hash-based signature clients verify natively.',
    bulletList(
      NEW_STACK_CARDS.map(
        (card) =>
          `**${card.title}** (${card.role}): ${card.summary} ${link(card.cta, absoluteLinks(card.href))}.`,
      ),
    ),
    renderCosts(),
  ])
}

function renderTracker() {
  return joinBlocks([
    heading(2, 'What core developers are building'),
    `Protocol upgrades planned for Hegotá (the upgrade after Glamsterdam) and future forks, as of ${formatEventDate(TRACKER_UPDATED_AT)}.`,
    note(
      "Hegotá's scope is not final. All Core Devs Execution is set to ratify it on December 17, 2026, and no mainnet date is agreed.",
    ),
    ...TRACKER_ITEMS.map((item) =>
      joinBlocks([
        heading(
          3,
          `${item.title} (${item.refs.map((r) => r.label).join(', ')})`,
        ),
        `**Status:** ${STATUS_LABEL[item.status]}${item.statusNote ? `, ${item.statusNote}` : ''}`,
        item.summary,
        item.explainer
          ? `${link(item.explainer.label, absoluteLinks(item.explainer.href))}.`
          : '',
        `**Latest:** ${item.latest}`,
        sources([...item.refs, ...item.sources]),
      ]),
    ),
    heading(3, 'Decisions due'),
    bulletList(
      DECISIONS_DUE.map(
        (event) =>
          `**${formatEventDate(event.date)}: ${event.title}.** ${event.description} ${sources(event.sources)}`,
      ),
    ),
  ])
}

function renderCosts() {
  const c = getCostsSnapshot()
  return joinBlocks([
    heading(3, 'What a post-quantum signature costs'),
    note(COSTS_DRAFT_NOTE),
    `Without aggregation. The leanSPHINCS column uses the frozen leanSPHINCS parameters, Glamsterdam's gas prices and the gas target Sepolia runs with Glamsterdam (half the 200M limit in its config). ${link('Scripts', COSTS_SCRIPTS_URL)}.`,
    table(
      ['', 'secp256k1', 'leanSPHINCS', 'Note', 'Sources'],
      getCosts().map((cost) => [
        cost.label,
        cost.today,
        cost.withPq,
        cost.note ?? '',
        linkList(cost.sources),
      ]),
    ),
    `A plain ETH transfer from a minimal leanSPHINCS account uses three frames: a PROOF frame, a VERIFY frame, and a SENDER frame. Because a transaction pays whichever is larger of its standard execution gas and its frame-byte floor, carrying ${formatCount(c.signatureBytes.leanSphincs)} bytes of signature triggers the floor:`,
    table(
      ['Term', 'Gas'],
      [
        ...c.pqTransfer.terms.map((term) => [
          term.label,
          formatCount(term.gas),
        ]),
        ['**Total**', `**${formatCount(c.pqTransfer.total)}**`],
      ],
    ),
    `Its standard gas, the ${formatCount(c.pqTransfer.verificationGas)} gas leanSPHINCS check included, comes to ${formatCount(c.pqTransfer.standardGas)}. ${
      c.pqTransfer.maxInMempool === c.pqTransfer.total
        ? "Even an account check at the public mempool's 100,000 gas cap on validation stays under the floor, so the cost is the same."
        : `With an account check at the public mempool's 100,000 gas cap on validation, standard gas stays under the floor and raising the VERIFY execution limit lengthens its RLP encoding, bringing the floor to ${formatCount(c.pqTransfer.maxInMempool)} gas.`
    } Assumes a public key with no zero bytes and a recipient that exists but was not yet touched.`,
  ])
}

function renderActivity(census: CensusSnapshot) {
  const { coverage, transactions } = census
  const fullDay = getFullDayTotals(census)
  const useFullDays = fullDay.transactions > 0
  const span = coverage.toTimestamp - coverage.fromTimestamp
  const window = formatWindow(coverage.fromTimestamp, coverage.toTimestamp)
  const fullDayWindow =
    fullDay.firstDay && fullDay.lastDay
      ? `${formatEventDate(fullDay.firstDay)} to ${formatEventDate(fullDay.lastDay)}`
      : window

  return joinBlocks([
    heading(3, POST_QUANTUM_ACTIVITY_TITLE),
    `Our own scan of Ethereum mainnet. ${POST_QUANTUM_ACTIVITY_NOTE}`,
    coverage.complete && useFullDays
      ? `Covers ${fullDay.days} full UTC days, ${fullDayWindow} (full scan blocks ${formatCount(coverage.fromBlock)} to ${formatCount(coverage.toBlock)}, ${window}).`
      : note(
          `Partial data. Covers ${formatSpan(span)} of blocks, ${window} (blocks ${formatCount(coverage.fromBlock)} to ${formatCount(coverage.toBlock)}). The scan is filling ${coverage.targetDays} days, newest first, and these numbers change as it goes.`,
        ),
    bulletList(
      useFullDays
        ? [
            `Transactions across ${fullDay.days} full UTC days: ${formatCount(fullDay.transactions)}`,
            `Verifying an elliptic curve or RSA in the EVM (${fullDay.days}-day average): ${formatCount(fullDay.withPreQuantum)} (${formatShare(fullDay.withPreQuantum, fullDay.transactions)})`,
          ]
        : [
            `Transactions scanned: ${formatCount(transactions.total)}`,
            `Verifying an elliptic curve or RSA in the EVM: ${formatCount(transactions.withPreQuantum)} (${formatShare(transactions.withPreQuantum, transactions.total)})`,
          ],
    ),
    'By day, full UTC days only. The share also moves with the mix of onchain activity.',
    census.daily.length === 0
      ? 'The scan covers no full UTC day yet.'
      : table(
          [
            'Date',
            'Transactions',
            'Verifying elliptic curves or RSA in the EVM',
          ],
          census.daily.map((day) => [
            day.date,
            formatCount(day.transactions),
            `${formatCount(day.withPreQuantum)} (${formatShare(day.withPreQuantum, day.transactions)})`,
          ]),
        ),
  ])
}

function renderGuidance(summary: PostQuantumSummary) {
  return joinBlocks([
    heading(2, 'What accounts and apps can do'),
    heading(3, 'Accounts'),
    ...ACCOUNT_GUIDANCE.map((account) =>
      joinBlocks([
        heading(4, account.account),
        bulletList([
          `**Signs with:** ${account.signsWith}`,
          `**After Hegotá:** ${account.path}`,
          `**Today:** ${account.now}`,
        ]),
        sources(account.sources),
      ]),
    ),
    heading(3, 'Apps'),
    ...APP_PATTERNS.map((pattern) => {
      const count = pattern.primitive
        ? `${formatCountOf(summary.projectsByPrimitive[pattern.primitive] ?? 0, 'affected project')} relying on ${pattern.primitive}`
        : ''
      return joinBlocks([
        heading(4, `If your contract ${lowerFirst(pattern.title)}`),
        bulletList([
          `**Examples:** ${pattern.examples}`,
          ...(count ? [`**On the dashboard:** ${count}`] : []),
          `**Risk:** ${pattern.risk}`,
          `**Today:** ${pattern.today}`,
          ...(pattern.later ? [`**Later:** ${pattern.later}`] : []),
        ]),
        sources(pattern.sources),
      ])
    }),
    heading(4, 'If your contract can’t be upgraded'),
    bulletList([
      `**On the dashboard:** ${formatCountOf(summary.projectsNeedingRedeploy, 'affected project')} classified as requiring user migration`,
      `**Risk:** ${IMMUTABLE_RISK}`,
      `**Today:** ${IMMUTABLE_TODAY}`,
    ]),
  ])
}

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1)
}
