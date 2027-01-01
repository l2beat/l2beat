import type { ProjectPostQuantumContract } from '@l2beat/config'
import { UnixTime } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  BN254_ADVISORY,
  BN254_FLOWS_PATH,
} from '~/pages/privacy/bn254-flows/bn254Advisory'
import { getFreshnessNote } from '~/pages/privacy/bn254-flows/bn254FlowsCopy'
import { formatNetFlowMarkdown } from '~/pages/privacy/bn254-flows/renderBn254FlowsMarkdown'
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import {
  getPostQuantumSummary,
  getProjectTier,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  getPrimitives,
  type PostQuantumProject,
  type PostQuantumProjects,
} from '~/server/features/post-quantum/getPostQuantumProjects'
import type { PostQuantumTvsChartData } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import {
  bulletList,
  formatCount,
  formatUsd,
  heading,
  joinBlocks,
  link,
  note,
  table,
} from '~/server/markdown/markdown'
import { formatTimestamp } from '~/utils/dates'
import { PQAI_GUIDES } from '../guides'
import { renderPqaiGuidesMarkdown } from '../renderPqaiGuidesMarkdown'
import { formatActivityPeriod, formatPercent, formatShare } from './formatShare'
import {
  getPostQuantumTvsStats,
  type PostQuantumTvsStats,
} from './getPostQuantumTvsStats'
import { listSome } from './listSome'
import {
  formatProgressCount,
  POST_QUANTUM_ACTION_ORDER,
  POST_QUANTUM_ACTIVITY_NOTE,
  POST_QUANTUM_ACTIVITY_TITLE,
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_CHART_RANGE,
  POST_QUANTUM_COUNTDOWN,
  POST_QUANTUM_DESCRIPTION,
  POST_QUANTUM_EVIDENCE_LABELS,
  POST_QUANTUM_INCOMPLETE_SCAN_NOTE,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_PRIMITIVE_NOTES,
  POST_QUANTUM_PROGRESS_DESCRIPTION,
  POST_QUANTUM_PROJECT_TVS_DISCLAIMER,
  POST_QUANTUM_STATUS_LABELS,
  POST_QUANTUM_TIER_LABELS,
} from './postQuantumConstants'
import { POST_QUANTUM_METHODOLOGY } from './postQuantumMethodology'
import type { PostQuantumTvs } from './postQuantumTvs'

const CONTRACT_KIND_LABELS: Record<ProjectPostQuantumContract['kind'], string> =
  {
    ...POST_QUANTUM_KIND_LABELS,
    signerMigration: 'Signer',
  }

export interface PostQuantumMarkdownData {
  projects: PostQuantumProjects
  tvsChart: PostQuantumTvsChartData
  /** Undefined when it could not be read. */
  activity: CurveVerifyingTxs | undefined
  /** Undefined when it could not be read. */
  bn254Tracker: Bn254Tracker | undefined
}

/** The dashboard for agents: the same figures as the page, plus every
 *  affected contract with its address and provenance. */
export function renderPostQuantumMarkdown({
  projects,
  tvsChart,
  activity,
  bn254Tracker,
}: PostQuantumMarkdownData): string {
  return `${joinBlocks([
    heading(1, 'PQAI'),
    POST_QUANTUM_DESCRIPTION,
    `Counting from ${formatTimestamp(POST_QUANTUM_COUNTDOWN.timestamp, { mode: 'datetime' })}: ${POST_QUANTUM_COUNTDOWN.url}`,
    renderPqaiGuidesMarkdown('Guides', PQAI_GUIDES),
    renderTotals(projects, tvsChart),
    renderCryptography(projects),
    renderActivity(activity),
    renderProgress(projects),
    bn254Tracker ? renderBn254Flows(bn254Tracker) : '',
    renderMigrated(projects),
    renderAffected(projects),
    heading(2, 'Methodology'),
    ...POST_QUANTUM_METHODOLOGY.map((block) =>
      joinBlocks([heading(3, block.title), block.body]),
    ),
  ])}\n`
}

function renderTotals(
  projects: PostQuantumProjects,
  tvsChart: PostQuantumTvsChartData,
) {
  const summary = getPostQuantumSummary(projects)
  const totalContracts = sumOf(POST_QUANTUM_ACTION_ORDER, summary.contracts)
  const totalTierTvs = sumOf(POST_QUANTUM_ACTION_ORDER, summary.tvsByTier)
  const everAffected = summary.affectedProjects + summary.migratedProjects

  const newest = getPostQuantumTvsStats(tvsChart.chart)
  const tvsLines = newest
    ? [
        formatAggregateTvsLine(
          newest,
          summary.affectedProjectsWithTvs,
          summary.affectedProjects,
        ),
        ...tvsChart.series.map(
          (series) =>
            `  - ${series.name}: ${formatUsd(newest.values[series.id] ?? 0)}`,
        ),
      ]
    : []

  const tierLines = POST_QUANTUM_ACTION_ORDER.map((tier) => {
    const count = summary.projectsByTier[tier]
    const tvs = summary.tvsByTier[tier]
    const tvsPart =
      totalTierTvs > 0
        ? `, ${formatUsd(tvs)} (${formatPercent(tvs, totalTierTvs)})`
        : ''
    return `  - ${POST_QUANTUM_TIER_LABELS[tier]}: ${count} ${count === 1 ? 'project' : 'projects'}${tvsPart}`
  })

  const contractLines = POST_QUANTUM_ACTION_ORDER.map(
    (kind) =>
      `  - ${POST_QUANTUM_KIND_LABELS[kind]}: ${summary.contracts[kind]} (${formatPercent(summary.contracts[kind], totalContracts)}). ${POST_QUANTUM_KIND_TOOLTIPS[kind]}`,
  )

  const tvsCaveats = [
    summary.staleTvsProjects > 0
      ? `${summary.staleTvsProjects} ${summary.staleTvsProjects === 1 ? "project's value has" : "projects' values have"} stopped updating and count at the last known value.`
      : undefined,
    summary.unavailableTvsProjects > 0
      ? `${summary.unavailableTvsProjects} ${summary.unavailableTvsProjects === 1 ? 'project with tracked TVS has' : 'projects with tracked TVS have'} no recent value and ${summary.unavailableTvsProjects === 1 ? 'is' : 'are'} missing from the sums.`
      : undefined,
  ].filter((caveat): caveat is string => caveat !== undefined)

  return joinBlocks([
    heading(2, 'Totals'),
    [
      ...tvsLines,
      `- Affected projects: ${summary.affectedProjects} of ${summary.reviewedProjects} reviewed (${summary.trackedProjects} listed on ETHBEAT).${summary.reviewedProjects < summary.trackedProjects ? ' Unreviewed projects are not counted as unaffected.' : ''}`,
      '- Projects and project TVS sum by highest-friction migration path (per-project TVS without L2/L3 overlap deduplication):',
      ...tierLines,
      `- Migrated projects: ${summary.migratedProjects} of ${everAffected}`,
      `- Affected contracts and signers by migration path: ${totalContracts}. Shared contracts take their highest-friction classification across projects.`,
      ...contractLines,
    ].join('\n'),
    [
      `Projects are listed by value secured (TVS), highest first. ${POST_QUANTUM_PROJECT_TVS_DISCLAIMER}. A project appears here only after its contracts were reviewed.`,
      ...tvsCaveats,
    ].join(' '),
    `${POST_QUANTUM_BN254_ADVISORY.text} Source: ${POST_QUANTUM_BN254_ADVISORY.url}`,
  ])
}

function formatAggregateTvsLine(
  { usd, timestamp, change }: PostQuantumTvsStats,
  coveredProjects: number,
  affectedProjects: number,
): string {
  let changeText = ''
  if (change) {
    const period =
      change.rangeLabel === POST_QUANTUM_CHART_RANGE
        ? `/ ${change.rangeLabel}`
        : `since ${formatTimestamp(change.since)}`
    changeText = `, ${formatSignedPercent(change.ratio)} ${period}`
  }
  const scope =
    coveredProjects < affectedProjects
      ? `${coveredProjects} of ${affectedProjects} affected projects with tracked TVS`
      : 'affected projects'
  return `- Value affected (${scope}): ${formatUsd(usd)} (L2/L3 canonical overlap counted once${changeText}, synced ${formatTimestamp(timestamp, { mode: 'datetime' })}). Not all of this value is under quantum risk. More precise estimate pending. By type:`
}

function renderCryptography(projects: PostQuantumProjects) {
  const used = getPrimitives(projects.affected.flatMap((p) => p.contracts))
  if (used.length === 0) return ''
  return joinBlocks([
    heading(2, 'Cryptography'),
    bulletList(
      used.map(
        (primitive) =>
          `${primitive}: ${lowerAfterColon(POST_QUANTUM_PRIMITIVE_NOTES[primitive])}`,
      ),
    ),
  ])
}

/** The daily share, with a day without data spelled out as such. */
export function renderActivity(activity: CurveVerifyingTxs | undefined) {
  const intro = joinBlocks([
    heading(2, POST_QUANTUM_ACTIVITY_TITLE),
    `Ethereum mainnet, by UTC day. ${POST_QUANTUM_ACTIVITY_NOTE}`,
  ])
  if (activity === undefined) {
    return joinBlocks([
      intro,
      note('The daily counts could not be read. Try again later.'),
    ])
  }
  const { total, days, daysWithoutData } = activity
  if (total === undefined) {
    return joinBlocks([intro, 'No day has a complete count yet.'])
  }
  return joinBlocks([
    intro,
    bulletList([
      `${formatActivityPeriod(total.completeDays)}, through ${formatTimestamp(total.lastCompleteDay)}: ${formatShare(total.curveVerifyingTransactions, total.transactions)} (${formatCount(total.curveVerifyingTransactions)} of ${formatCount(total.transactions)} transactions)`,
      ...(daysWithoutData > 0
        ? [
            `No data for ${daysWithoutData} of ${days.length} days: missing on Dune, or not read yet. They are left out of the share, not counted as zero.`,
          ]
        : []),
    ]),
    table(
      ['Date', 'Transactions', 'Using selected precompiles'],
      days.map(([timestamp, transactions, curveVerifying]) => [
        UnixTime.toYYYYMMDD(UnixTime(timestamp)),
        transactions === null ? 'no data' : formatCount(transactions),
        transactions === null
          ? 'no data'
          : `${formatCount(curveVerifying)} (${formatShare(curveVerifying, transactions)})`,
      ]),
    ),
  ])
}

/** In brief: the BN254 flows page has every protocol and the charts. */
function renderBn254Flows(tracker: Bn254Tracker) {
  const { valueSecured, flows } = tracker.totals
  const awaiting = 'awaiting data'
  return joinBlocks([
    heading(2, 'BN254 privacy protocols since the advisory'),
    `Deposits and withdrawals of the ${tracker.protocols.length} privacy protocols that verify BN254 proofs, since the ${BN254_ADVISORY.publisher} advisory of ${formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'datetime' })}. Every protocol, the charts and each flow: ${PRODUCTION_ORIGIN}${BN254_FLOWS_PATH}.md`,
    bulletList([
      `Value secured: ${valueSecured !== undefined ? formatUsd(valueSecured) : 'no data'}`,
      `Net flow: ${flows ? formatNetFlowMarkdown(flows) : awaiting}`,
      `Withdrawn: ${flows ? `${formatUsd(flows.withdrawalsUsd)} in ${formatCount(flows.withdrawalsCount)} withdrawals` : awaiting}`,
      `Deposited: ${flows ? `${formatUsd(flows.depositsUsd)} in ${formatCount(flows.depositsCount)} deposits` : awaiting}`,
    ]),
    getFreshnessNote(tracker),
  ])
}

/** The page's feed: each step with its date, as on the projects' own
 *  markdown pages, and where the project stands today. */
function renderProgress({ progress }: PostQuantumProjects) {
  if (progress.length === 0) return ''
  return joinBlocks([
    heading(2, 'Progress'),
    `${formatProgressCount(progress)}. ${POST_QUANTUM_PROGRESS_DESCRIPTION}`,
    bulletList(
      progress.map((step) => {
        const { type, href } = step.evidence
        const url = type === 'update' ? `${PRODUCTION_ORIGIN}${href}` : href
        return [
          `${step.date.slice(0, 'YYYY-MM-DD'.length)}, ${projectLink(step)} (${POST_QUANTUM_STATUS_LABELS[step.status]}): ${step.title}.`,
          step.description,
          link(POST_QUANTUM_EVIDENCE_LABELS[type], url),
        ]
          .filter((part) => part !== undefined)
          .join(' ')
      }),
    ),
  ])
}

function renderMigrated({ migrated }: PostQuantumProjects) {
  if (migrated.length === 0) return ''
  return joinBlocks([
    heading(2, 'Migrated projects'),
    bulletList(
      migrated.map(
        (project) =>
          `${projectLink(project)}: migrated ${formatTimestamp(project.migratedAt ?? 0)}`,
      ),
    ),
  ])
}

function renderAffected({ affected }: PostQuantumProjects) {
  if (affected.length === 0) return ''
  return joinBlocks([
    heading(2, 'Affected projects'),
    ...affected.map((project) =>
      joinBlocks([
        heading(3, projectLink(project)),
        `Type: ${POST_QUANTUM_CATEGORY_LABELS[project.category]}`,
        `Migration path: ${POST_QUANTUM_TIER_LABELS[getProjectTier(project.contracts)]}${project.hasIncompletePrecompileScan ? `. ${POST_QUANTUM_INCOMPLETE_SCAN_NOTE}` : ''}`,
        `TVS: ${formatProjectTvs(project.tvs)}`,
        `Cryptography: ${getPrimitives(project.contracts).join(', ')}`,
        table(
          ['Contract', 'Address', 'Cryptography', 'Action', 'Provenance'],
          project.contracts.map((contract) => [
            contract.name,
            contract.address,
            contract.primitives.join(', '),
            CONTRACT_KIND_LABELS[contract.kind],
            formatProvenance(contract),
          ]),
        ),
      ]),
    ),
  ])
}

function formatProjectTvs(tvs: PostQuantumTvs): string {
  switch (tvs.status) {
    case 'untracked':
      return 'not tracked'
    case 'unavailable':
      return 'tracked, but no recent value'
    case 'synced':
    case 'stale':
      return `${formatUsd(tvs.usd)} (${formatSignedPercent(tvs.change7d)} / 7d)${tvs.status === 'stale' ? ` (${tvs.warning})` : ''}`
  }
}

function formatProvenance(contract: ProjectPostQuantumContract): string {
  switch (contract.kind) {
    case 'signerMigration':
      return contract.actorType === 'eoa'
        ? 'Direct permissioned EOA'
        : contract.actorType === 'multisig'
          ? 'Permissioned multisig'
          : 'Permissioned Gnosis Safe'
    case 'userMigration':
      return contract.blockedBy.length > 0
        ? `Pinned by ${listSome(contract.blockedBy, 3)}`
        : 'Immutable'
    case 'protocolUpgrade': {
      const steps = contract.replacedVia.map((via) => {
        const step = via.field
          ? `Replaced via ${via.parentName}.${via.field}`
          : `Upgraded via ${via.parentName}`
        return via.actors.length > 0
          ? `${step} (${listSome(via.actors, 2)})`
          : step
      })
      if (steps.length > 0) return listSome(steps, 3)
      return contract.mutability === 'replaceable'
        ? 'Protocol cutover'
        : 'Upgradeable'
    }
    case 'unknown':
      return contract.unknownReasons.length > 0
        ? listSome(contract.unknownReasons, 2)
        : 'Unreviewed'
  }
}

function sumOf<K extends string>(
  keys: readonly K[],
  values: Record<K, number>,
) {
  return keys.reduce((sum, key) => sum + values[key], 0)
}

function formatSignedPercent(ratio: number): string {
  const pct = (ratio * 100).toFixed(1)
  return ratio >= 0 ? `+${pct}%` : `${pct}%`
}

function projectLink(
  project: Pick<PostQuantumProject, 'name' | 'href'>,
): string {
  return project.href
    ? `[${project.name}](${PRODUCTION_ORIGIN}${project.href}.md)`
    : project.name
}

function lowerAfterColon(text: string): string {
  if (/^(?:ECDSA|EdDSA|KZG)\b/.test(text)) return text
  return text.charAt(0).toLowerCase() + text.slice(1)
}
