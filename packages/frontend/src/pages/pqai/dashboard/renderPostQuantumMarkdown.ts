import { formatCurrency } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_COUNTDOWN,
  POST_QUANTUM_DESCRIPTION,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_PRIMITIVE_NOTES,
  POST_QUANTUM_PROJECT_TVS_DISCLAIMER,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { getPostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  getPrimitives,
  type PostQuantumContractKind,
  type PostQuantumProject,
  type PostQuantumProjects,
} from '~/server/features/post-quantum/getPostQuantumProjects'
import type { PostQuantumTvsChartData } from '~/server/features/post-quantum/getPostQuantumTvsChart'
import { formatTimestamp } from '~/utils/dates'

const KIND_LABELS: Record<PostQuantumContractKind, string> = {
  notUpgradeable: POST_QUANTUM_KIND_LABELS.notUpgradeable,
  upgradeable: POST_QUANTUM_KIND_LABELS.upgradeable,
  safe: 'Safe',
}

/** The dashboard as a section of `/pqai.md`, for agents: the same figures as
 *  the page, plus every affected contract with its address, which the page
 *  only counts. */
export function renderPostQuantumMarkdown(
  projects: PostQuantumProjects,
  tvsChart: PostQuantumTvsChartData,
  /** The activity chart as markdown, placed ahead of the project lists. */
  activity: string,
): string {
  const summary = getPostQuantumSummary(projects)
  const total =
    summary.contracts.notUpgradeable +
    summary.contracts.upgradeable +
    summary.contracts.safe

  const syncedPoints = tvsChart.chart.filter(
    (point): point is [number, number] => point[1] !== null,
  )
  const oldestTvs = syncedPoints.at(0)?.[1]
  const newestPoint = syncedPoints.at(-1)
  const everAffected = summary.affectedProjects + summary.migratedProjects
  const tvsSummaryLine = newestPoint
    ? formatAggregateTvsLine(
        newestPoint[1],
        oldestTvs,
        newestPoint[0],
        summary.affectedProjectsWithTvs,
        summary.affectedProjects,
      )
    : undefined

  const lines: string[] = [
    '## PQ smart contract readiness',
    '',
    POST_QUANTUM_DESCRIPTION,
    '',
    `Counting from ${formatTimestamp(POST_QUANTUM_COUNTDOWN.timestamp, { mode: 'datetime' })}: ${POST_QUANTUM_COUNTDOWN.url}`,
    '',
    '### Totals',
    '',
    ...(tvsSummaryLine ? [tvsSummaryLine] : []),
    `- Affected projects: ${summary.affectedProjects} of ${summary.reviewedProjects} reviewed (${summary.trackedProjects} listed on ETHBEAT${summary.reviewedProjects < summary.trackedProjects ? ', unreviewed projects are not counted as unaffected' : ''})`,
    `- Migrated projects: ${summary.migratedProjects} of ${everAffected}`,
    `- Affected contracts: ${total} (a contract several projects share counts once)`,
    `- ${POST_QUANTUM_KIND_LABELS.notUpgradeable}: ${summary.contracts.notUpgradeable} (${share(summary.contracts.notUpgradeable, total)}). ${POST_QUANTUM_KIND_TOOLTIPS.notUpgradeable}`,
    `- ${POST_QUANTUM_KIND_LABELS.upgradeable}: ${summary.contracts.upgradeable} (${share(summary.contracts.upgradeable, total)}). ${POST_QUANTUM_KIND_TOOLTIPS.upgradeable}`,
    `- Safes: ${summary.contracts.safe} (${share(summary.contracts.safe, total)}). ${POST_QUANTUM_KIND_TOOLTIPS.safe}`,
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
      lines.push(
        '',
        `#### ${projectLink(project)}`,
        '',
        `Type: ${POST_QUANTUM_CATEGORY_LABELS[project.category]}`,
        '',
        `TVS: ${project.tvsUsd === undefined ? 'not tracked' : formatCurrency(project.tvsUsd, 'usd')}`,
        '',
        `Cryptography: ${getPrimitives(project.contracts).join(', ')}`,
        '',
        '| Contract | Address | Cryptography | Fix |',
        '| --- | --- | --- | --- |',
      )
      for (const contract of project.contracts) {
        lines.push(
          `| ${escapeCell(contract.name)} | ${contract.address} | ${contract.primitives.join(', ')} | ${KIND_LABELS[contract.kind]} |`,
        )
      }
    }
  }

  return lines.join('\n')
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
  return `- Value secured (${scope}): ${formatCurrency(latestUsd, 'usd')} (L2/L3 canonical overlap counted once${change}, synced ${formatTimestamp(syncedUntil, { mode: 'datetime' })}). Not all of this value is under quantum risk. More precise estimate pending.`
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
