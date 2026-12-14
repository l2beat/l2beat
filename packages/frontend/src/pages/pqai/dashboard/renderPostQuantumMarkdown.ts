import type { ProjectPostQuantumContract } from '@l2beat/config'
import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  POST_QUANTUM_ACTION_ORDER,
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_COUNTDOWN,
  POST_QUANTUM_DESCRIPTION,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_PRIMITIVE_NOTES,
  POST_QUANTUM_PROJECT_TVS_DISCLAIMER,
  POST_QUANTUM_TIER_LABELS,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import {
  BN254_ADVISORY,
  BN254_FLOWS_PATH,
} from '~/pages/privacy/bn254-flows/bn254Advisory'
import { getFreshnessNote } from '~/pages/privacy/bn254-flows/bn254FlowsCopy'
import { formatNetFlowMarkdown } from '~/pages/privacy/bn254-flows/renderBn254FlowsMarkdown'
import {
  formatUnknownReason,
  getPostQuantumSummary,
  getProjectTier,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  getPrimitives,
  type PostQuantumContractKind,
  type PostQuantumProject,
  type PostQuantumProjects,
} from '~/server/features/post-quantum/getPostQuantumProjects'
import type { PostQuantumTvsChartData } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { formatTimestamp } from '~/utils/dates'

const KIND_LABELS: Record<PostQuantumContractKind, string> = {
  userMigration: POST_QUANTUM_KIND_LABELS.userMigration,
  unknown: POST_QUANTUM_KIND_LABELS.unknown,
  protocolUpgrade: POST_QUANTUM_KIND_LABELS.protocolUpgrade,
  signerMigration: 'Signer',
}

/** The dashboard as a section of `/pqai.md`, for agents: the same figures as
 *  the page, plus every affected contract with its address and provenance. */
export function renderPostQuantumMarkdown(
  projects: PostQuantumProjects,
  tvsChart: PostQuantumTvsChartData,
  /** The activity chart as markdown, placed ahead of the project lists. */
  activity: string,
  /** The BN254 privacy protocols' flows, absent when they cannot be read. */
  bn254Tracker: Bn254Tracker | undefined,
): string {
  const summary = getPostQuantumSummary(projects)
  const totalContracts = POST_QUANTUM_ACTION_ORDER.reduce(
    (sum, k) => sum + summary.contracts[k],
    0,
  )
  const totalTierTvs = POST_QUANTUM_ACTION_ORDER.reduce(
    (sum, k) => sum + summary.tvsByTier[k],
    0,
  )

  const syncedPoints = tvsChart.chart.flatMap(([timestamp, values]) =>
    values ? [{ timestamp, values }] : [],
  )
  const oldestTvs = syncedPoints.at(0)
  const newestTvs = syncedPoints.at(-1)
  const everAffected = summary.affectedProjects + summary.migratedProjects
  const tvsLines = newestTvs
    ? [
        formatAggregateTvsLine(
          sumValues(newestTvs.values),
          oldestTvs && sumValues(oldestTvs.values),
          newestTvs.timestamp,
          summary.affectedProjectsWithTvs,
          summary.affectedProjects,
        ),
        ...tvsChart.series.map(
          (series) =>
            `  - ${series.name}: ${formatCurrency(newestTvs.values[series.id] ?? 0, 'usd')}`,
        ),
      ]
    : []

  const tierLines = POST_QUANTUM_ACTION_ORDER.map((tier) => {
    const count = summary.projectsByTier[tier]
    const tvs = summary.tvsByTier[tier]
    const tvsPart =
      totalTierTvs > 0
        ? `, ${formatCurrency(tvs, 'usd')} (${share(tvs, totalTierTvs)})`
        : ''
    return `  - ${POST_QUANTUM_TIER_LABELS[tier]}: ${count} ${count === 1 ? 'project' : 'projects'}${tvsPart}`
  })

  const contractLines = POST_QUANTUM_ACTION_ORDER.map(
    (kind) =>
      `- ${POST_QUANTUM_KIND_LABELS[kind]}: ${summary.contracts[kind]} (${share(summary.contracts[kind], totalContracts)}). ${POST_QUANTUM_KIND_TOOLTIPS[kind]}`,
  )

  const lines: string[] = [
    '## PQ smart contract readiness',
    '',
    POST_QUANTUM_DESCRIPTION,
    '',
    `Counting from ${formatTimestamp(POST_QUANTUM_COUNTDOWN.timestamp, { mode: 'datetime' })}: ${POST_QUANTUM_COUNTDOWN.url}`,
    '',
    '### Totals',
    '',
    ...tvsLines,
    `- Affected projects: ${summary.affectedProjects} of ${summary.reviewedProjects} reviewed (${summary.trackedProjects} listed on ETHBEAT${summary.reviewedProjects < summary.trackedProjects ? ', unreviewed projects are not counted as unaffected' : ''})`,
    '- Projects and project TVS sum by highest-friction migration path (per-project TVS without L2/L3 overlap deduplication):',
    ...tierLines,
    `- Migrated projects: ${summary.migratedProjects} of ${everAffected}`,
    `- Affected contracts and signers by migration path: ${totalContracts} (shared contracts take their highest-friction classification across projects)`,
    ...contractLines,
    '',
    `Projects are listed by value secured (TVS), highest first. ${POST_QUANTUM_PROJECT_TVS_DISCLAIMER}. A project appears here only after its contracts were reviewed.`,
    '',
    `${POST_QUANTUM_BN254_ADVISORY.text} Source: ${POST_QUANTUM_BN254_ADVISORY.url}`,
  ]

  const used = getPrimitives(projects.affected.flatMap((p) => p.contracts))
  if (used.length > 0) {
    lines.push('', '### Cryptography', '')
    for (const primitive of used) {
      lines.push(`- ${primitive}: ${POST_QUANTUM_PRIMITIVE_NOTES[primitive]}`)
    }
  }

  lines.push('', activity)

  if (bn254Tracker) {
    lines.push('', ...renderBn254Flows(bn254Tracker))
  }

  if (projects.migrated.length > 0) {
    lines.push('', '### Migrated projects', '')
    for (const project of projects.migrated) {
      lines.push(
        `- ${projectLink(project)}: migrated ${formatTimestamp(project.migratedAt ?? 0)}`,
      )
    }
  }

  if (projects.affected.length > 0) {
    lines.push('', '### Affected projects')
    for (const project of projects.affected) {
      const tier = getProjectTier(project.contracts)
      lines.push(
        '',
        `#### ${projectLink(project)}`,
        '',
        `Type: ${POST_QUANTUM_CATEGORY_LABELS[project.category]}`,
        '',
        `Migration path: ${POST_QUANTUM_TIER_LABELS[tier]}${project.hasIncompletePrecompileScan ? ' (note: at least one contract hit dynamic jump tables during precompile scanning)' : ''}`,
        '',
        `TVS: ${project.tvsUsd === undefined ? 'not tracked' : `${formatCurrency(project.tvsUsd, 'usd')}${project.tvsChange7d === undefined ? '' : ` (${formatSignedPercent(project.tvsChange7d)} / 7d)`}`}`,
        '',
        `Cryptography: ${getPrimitives(project.contracts).join(', ')}`,
        '',
        '| Contract | Address | Cryptography | Action | Provenance |',
        '| --- | --- | --- | --- | --- |',
      )
      for (const contract of project.contracts) {
        lines.push(
          `| ${escapeCell(contract.name)} | ${contract.address} | ${contract.primitives.join(', ')} | ${KIND_LABELS[contract.kind]} | ${escapeCell(formatProvenance(contract))} |`,
        )
      }
    }
  }

  return lines.join('\n')
}

function formatProvenance(contract: ProjectPostQuantumContract): string {
  if (contract.kind === 'signerMigration') {
    if (contract.actorType === 'eoa') return 'Direct permissioned EOA'
    if (contract.actorType === 'multisig') return 'Permissioned multisig'
    return 'Permissioned Gnosis Safe'
  }
  if (contract.kind === 'userMigration') {
    const roots = contract.blockedBy ?? []
    return roots.length > 0
      ? `Pinned by ${roots.slice(0, 3).join(', ')}${roots.length > 3 ? ` +${roots.length - 3} more` : ''}`
      : 'Immutable'
  }
  if (contract.kind === 'protocolUpgrade') {
    const vias = contract.replacedVia ?? []
    const mechanisms =
      vias.length > 0
        ? vias
            .slice(0, 3)
            .map((via) => {
              const step = via.field
                ? `Replaced via ${via.parentName}.${via.field}`
                : `Upgraded via ${via.parentName}`
              const actors =
                via.actors.length > 0
                  ? ` (${via.actors.slice(0, 2).join(', ')})`
                  : ''
              return `${step}${actors}`
            })
            .join(', ') + (vias.length > 3 ? ` +${vias.length - 3} more` : '')
        : contract.mutability === 'replaceable'
          ? 'Protocol cutover'
          : 'Upgradeable'
    const settle =
      contract.settlements && contract.settlements.length > 0
        ? `, settle: ${contract.settlements.join(', ')}`
        : ''
    return `${mechanisms}${settle}`
  }
  const reasons = contract.unknownReasons ?? []
  return reasons.length > 0
    ? reasons.slice(0, 2).map(formatUnknownReason).join(', ')
    : 'Unreviewed'
}

function formatAggregateTvsLine(
  latestUsd: number,
  oldestUsd: number | undefined,
  syncedUntil: number,
  coveredProjects: number,
  affectedProjects: number,
): string {
  const change =
    oldestUsd !== undefined && oldestUsd > 0
      ? `, ${formatSignedPercent(latestUsd / oldestUsd - 1)} / ${POST_QUANTUM_TVS_CHART_RANGE_ARGS[0]}`
      : ''
  const scope =
    coveredProjects < affectedProjects
      ? `${coveredProjects} of ${affectedProjects} affected projects with tracked TVS`
      : 'affected projects'
  return `- Value secured (${scope}): ${formatCurrency(latestUsd, 'usd')} (L2/L3 canonical overlap counted once${change}, synced ${formatTimestamp(syncedUntil, { mode: 'datetime' })}). Not all of this value is under quantum risk. More precise estimate pending. By type:`
}

/** In brief: the BN254 flows page has every protocol and the charts. */
function renderBn254Flows(tracker: Bn254Tracker): string[] {
  const { valueSecured, flows } = tracker.totals
  const awaiting = 'awaiting data'
  return [
    '### BN254 privacy protocols since the advisory',
    '',
    `Deposits and withdrawals of the ${tracker.protocols.length} privacy protocols that verify BN254 proofs, since the ${BN254_ADVISORY.publisher} advisory of ${formatTimestamp(BN254_ADVISORY.timestamp, { mode: 'datetime' })}. Every protocol, the charts and each flow: ${PRODUCTION_ORIGIN}${BN254_FLOWS_PATH}.md`,
    '',
    `- Value secured: ${valueSecured !== undefined ? formatCurrency(valueSecured, 'usd') : 'no data'}`,
    `- Net flow: ${flows ? formatNetFlowMarkdown(flows) : awaiting}`,
    `- Withdrawn: ${flows ? `${formatCurrency(flows.withdrawalsUsd, 'usd')} in ${formatInteger(flows.withdrawalsCount)} withdrawals` : awaiting}`,
    `- Deposited: ${flows ? `${formatCurrency(flows.depositsUsd, 'usd')} in ${formatInteger(flows.depositsCount)} deposits` : awaiting}`,
    '',
    getFreshnessNote(tracker),
  ]
}

function sumValues(values: Record<string, number>): number {
  return Object.values(values).reduce((a, b) => a + b, 0)
}

function formatSignedPercent(ratio: number): string {
  const pct = (ratio * 100).toFixed(1)
  return ratio >= 0 ? `+${pct}%` : `${pct}%`
}

function projectLink(project: PostQuantumProject): string {
  return project.href
    ? `[${project.name}](${PRODUCTION_ORIGIN}${project.href}.md)`
    : project.name
}

function share(count: number, total: number): string {
  return total === 0 ? '0%' : `${((count / total) * 100).toFixed(1)}%`
}

function escapeCell(text: string): string {
  return text.replaceAll('|', '\\|')
}
