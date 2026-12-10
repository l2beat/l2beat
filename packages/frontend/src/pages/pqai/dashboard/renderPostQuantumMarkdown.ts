import { formatCurrency } from '@l2beat/shared-pure'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import {
  POST_QUANTUM_BN254_ADVISORY,
  POST_QUANTUM_CATEGORY_LABELS,
  POST_QUANTUM_COUNTDOWN,
  POST_QUANTUM_PRIMITIVE_NOTES,
  POST_QUANTUM_TAB_LABELS,
  POST_QUANTUM_TAB_NOTES,
  POST_QUANTUM_TABS,
} from '~/pages/pqai/dashboard/postQuantumConstants'
import { getPostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  getPrimitives,
  type PostQuantumContractKind,
  type PostQuantumProject,
  type PostQuantumProjects,
} from '~/server/features/post-quantum/getPostQuantumProjects'
import { formatTimestamp } from '~/utils/dates'
import {
  POST_QUANTUM_DESCRIPTION,
  POST_QUANTUM_KIND_LABELS,
  POST_QUANTUM_KIND_TOOLTIPS,
  POST_QUANTUM_PROJECT_TVS_DISCLAIMER,
  POST_QUANTUM_TVS_DISCLAIMER,
} from './postQuantumConstants'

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
  /** The activity chart as markdown, placed ahead of the project lists. */
  activity: string,
): string {
  const summary = getPostQuantumSummary(projects)
  const total =
    summary.contracts.notUpgradeable +
    summary.contracts.upgradeable +
    summary.contracts.safe

  const lines: string[] = [
    '## PQ smart contract readiness',
    '',
    POST_QUANTUM_DESCRIPTION,
    '',
    `Counting from ${formatTimestamp(POST_QUANTUM_COUNTDOWN.timestamp, { mode: 'datetime' })}: ${POST_QUANTUM_COUNTDOWN.url}`,
    '',
    '### Totals',
    '',
    `- Affected projects: ${summary.affectedProjects} of ${summary.trackedProjects} ETHBEAT-tracked projects`,
    `- Migrated projects: ${summary.migratedProjects} of ${summary.affectedProjects + summary.migratedProjects}`,
    `- Affected contracts: ${total} (a contract several projects share counts once)`,
    `- ${POST_QUANTUM_KIND_LABELS.notUpgradeable}: ${summary.contracts.notUpgradeable} (${share(summary.contracts.notUpgradeable, total)}). ${POST_QUANTUM_KIND_TOOLTIPS.notUpgradeable}.`,
    `- ${POST_QUANTUM_KIND_LABELS.upgradeable}: ${summary.contracts.upgradeable} (${share(summary.contracts.upgradeable, total)}). ${POST_QUANTUM_KIND_TOOLTIPS.upgradeable}.`,
    `- Safes: ${summary.contracts.safe} (${share(summary.contracts.safe, total)}). ${POST_QUANTUM_KIND_TOOLTIPS.safe}.`,
    '',
    `${POST_QUANTUM_TVS_DISCLAIMER}.`,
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

  for (const tab of POST_QUANTUM_TABS) {
    const onTab = projects.affected.filter((p) => p.tabs.includes(tab))
    if (onTab.length === 0) continue
    // A project on two tabs has its contracts under the first only.
    const inTab = onTab.filter((p) => p.tabs[0] === tab)
    const elsewhere = onTab.filter((p) => p.tabs[0] !== tab)
    lines.push(
      '',
      `### ${POST_QUANTUM_TAB_LABELS[tab]}`,
      '',
      POST_QUANTUM_TAB_NOTES[tab],
    )
    if (elsewhere.length > 0) {
      lines.push(
        '',
        `Listed above with their contracts: ${elsewhere.map((p) => p.name).join(', ')}.`,
      )
    }
    for (const project of inTab) {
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
