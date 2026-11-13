import type { PrivacySummaryValue, PrivacyWalkawayTest } from '@l2beat/config'
import { assertUnreachable } from '@l2beat/shared-pure'
import compact from 'lodash/compact'
import { anonymitySetCoverageNote } from '~/components/projects/sections/sectionCopy'
import type { ProjectDetailsSection } from '~/components/projects/sections/types'
import type { RosetteValue } from '~/components/rosette/types'
import { ANONYMITY_SET_WINDOW_DAYS } from '~/server/features/privacy/anonymity-set/calculateAnonymitySets'
import type { PrivacyAnonymitySetSummary } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSummaries'
import type {
  PrivacySummary,
  ProjectPrivacyEntry,
} from '~/server/features/privacy/project/getPrivacyProjectEntry'
import type { PrivacyAdversariesSummary } from '~/server/features/privacy/types'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import { getPrivacyAdversariesSummary } from '~/server/features/privacy/utils/toPrivacyAdversariesSummary'
import {
  formatChange,
  formatCount,
  formatUsd,
  NO_DATA,
  withSentiment,
} from '~/server/markdown/markdown'
import {
  getProjectStatusWarnings,
  type ProjectFact,
  renderProjectMarkdown,
} from '~/server/markdown/renderProjectMarkdown'
import { getProjectPath } from '~/utils/project/getProjectPath'
import type { ZkCatalogSummary } from '../../zk-catalog/v2/project/components/header/ZkCatalogProjectSummary'
import { getProvingStackFacts } from '../../zk-catalog/v2/project/renderZkCatalogProjectMarkdown'
import { PRIVACY_ASSESSMENT } from '../privacyAssessment'
import { PRIVACY_WALKAWAY_TEST_TOOLTIPS } from '../privacyWalkawayTest'
import {
  getReferenceAppDelivery,
  getReferenceAppLabel,
  getReferenceAppNotes,
  REFERENCE_APP,
} from '../referenceAppUi'
import {
  PRIVACY_PROJECT_STATS_COPY as COPY,
  RELAYER_STAT_COPY,
} from './components/privacyProjectStatsCopy'

/** The markdown alternate of the privacy project page, from the entry the HTML page renders. */
export function renderPrivacyProjectMarkdown(
  entry: ProjectPrivacyEntry,
  /** For a privacy protocol that is also in the ZK Catalog. */
  zkCatalog?: { creator?: string; header: ZkCatalogSummary },
): string {
  return renderProjectMarkdown({
    name: entry.name,
    pagePath: getProjectPath(entry.slug),
    summary: {
      warnings: [
        ...getProjectStatusWarnings({
          underReviewStatus: entry.isUnderReview ? 'config' : undefined,
        }),
        ...compact([
          entry.warnings.emergency,
          entry.warnings.red?.text,
          entry.warnings.yellow,
        ]),
      ],
      facts: [
        ...getFacts(entry),
        ...(zkCatalog ? getZkCatalogFacts(entry, zkCatalog) : []),
      ],
      risks: getRiskProfile(entry),
      description: entry.description,
    },
    header: {
      links: entry.projectLinks,
      badges: entry.badges,
      discoUiHref: entry.discoveryHref,
    },
    sections: entry.sections,
    apiLinks: {},
  })
}

/** The stats block at the top of the HTML page, with its copy and its fallbacks. */
function getFacts(entry: ProjectPrivacyEntry) {
  const { summary, hasTvl, bucketCount, assetsCount } = entry
  const hasFlowTracking = bucketCount > 0
  const relayerStat = summary.relayerStat
  const anonymitySet = summary.anonymitySet
  // Same rule as the HTML stats: an unavailable set shows only next to flows.
  const showAnonymitySet =
    anonymitySet !== undefined &&
    (hasFlowTracking || anonymitySet.status !== 'unavailable')
  return compact([
    // Without flow tracking the HTML leaves the stat out instead of showing N/A.
    (hasTvl || hasFlowTracking) && {
      label: COPY.totalValueLocked,
      value: formatTotalValueLocked(entry),
    },
    showAnonymitySet && {
      label: COPY.anonymitySet,
      value: formatAnonymitySet(anonymitySet),
    },
    ...(hasFlowTracking
      ? [
          { label: COPY.assetsTracked, value: formatCount(assetsCount) },
          { label: COPY.bucketsTracked, value: formatCount(bucketCount) },
          {
            label: COPY.deposits7d,
            value: `${formatCount(summary.deposits.last7d)} (${formatChange(summary.deposits.change7d, 'last7d')})`,
          },
          {
            label: COPY.deposits30d,
            value: formatCount(summary.deposits.last30d),
          },
          {
            label: COPY.depositsTotal,
            value: formatCount(summary.deposits.total),
          },
        ]
      : [
          notTrackedFact(
            hasTvl || relayerStat || showAnonymitySet
              ? COPY.untrackedAssetMetrics
              : COPY.untrackedMetrics,
          ),
        ]),
    relayerStat && {
      label: formatRelayerLabel(RELAYER_STAT_COPY[relayerStat.kind]),
      value: formatCount(relayerStat.value),
    },
    ...getProtocolFacts(entry),
  ])
}

/**
 * What the summary of a scaling project that is also a privacy protocol adds
 * to the scaling one: its row of privacy stats and its privacy rosette.
 */
export function getPrivacySummaryMarkdown(
  privacy: PrivacySummary,
  /** The page's own: the adversaries are among them. */
  sections: ProjectDetailsSection[],
): { facts: ProjectFact[]; risk: RosetteValue } {
  return {
    facts: getProtocolFacts(privacy),
    risk: privacyRisk(getPrivacyAdversariesSummary(sections)),
  }
}

/** What the protocol is, apart from its numbers. */
function getProtocolFacts(
  entry: Pick<
    ProjectPrivacyEntry,
    'trackedOn' | 'scalingProjects' | 'attributes' | 'referenceApp'
  >,
) {
  return compact([
    entry.trackedOn.length > 0 && {
      label: 'Tracked on',
      value: entry.trackedOn.map((chain) => chain.name).join(', '),
    },
    entry.scalingProjects.length > 0 && {
      label: 'Runs on',
      value: entry.scalingProjects.map((project) => project.name).join(', '),
    },
    entry.attributes.length > 0 && {
      label: 'Attributes',
      value: entry.attributes.map((attribute) => attribute.label).join(', '),
    },
    entry.referenceApp && {
      label: REFERENCE_APP.title,
      value: formatReferenceApp(entry.referenceApp),
    },
  ])
}

/** What the HTML page takes from the ZK Catalog: the creator under the name, the proving stack in the summary. */
function getZkCatalogFacts(
  entry: ProjectPrivacyEntry,
  zkCatalog: { creator?: string; header: ZkCatalogSummary },
) {
  return compact([
    // "Railgun by Railgun" says nothing
    zkCatalog.creator !== undefined &&
      zkCatalog.creator !== entry.name && {
        label: 'Creator',
        value: zkCatalog.creator,
      },
    ...getProvingStackFacts(zkCatalog.header),
  ])
}

/**
 * The app's name and release, then its delivery, which the HTML shows as
 * symbols, and the notes the HTML shows under the name.
 */
function formatReferenceApp(app: PrivacyReferenceApp) {
  const notes = [
    getReferenceAppDelivery(app).label.toLowerCase(),
    ...getReferenceAppNotes(app),
  ]
  const label = getReferenceAppLabel(app)
  return notes.length > 0 ? `${label} (${notes.join(', ')})` : label
}

/** The text of the badges the HTML shows in place of the value. */
function formatTotalValueLocked({ summary, hasTvl }: ProjectPrivacyEntry) {
  if (!hasTvl) return 'N/A'
  if (summary.totalValueLockedUsd === undefined) return NO_DATA
  return compact([
    formatUsd(summary.totalValueLockedUsd),
    summary.totalValueLockedChange7d !== undefined &&
      `(${formatChange(summary.totalValueLockedChange7d, '7D')})`,
  ]).join(' ')
}

function formatAnonymitySet(anonymitySet: PrivacyAnonymitySetSummary): string {
  switch (anonymitySet.status) {
    case 'available': {
      const value = anonymitySet.series.headlineLabel
        ? `${formatCount(anonymitySet.value)} (${anonymitySet.series.headlineLabel})`
        : formatCount(anonymitySet.value)
      const coverageNote = anonymitySetCoverageNote(
        anonymitySet.coverage,
        ANONYMITY_SET_WINDOW_DAYS,
      )
      return coverageNote ? `${value}. ${coverageNote}` : value
    }
    case 'not-applicable':
      return `N/A. ${anonymitySet.description}`
    case 'too-small':
      return 'Too small. Too few users to track exactly.'
    case 'syncing':
      return 'Syncing'
    case 'unavailable':
      return NO_DATA
    default:
      assertUnreachable(anonymitySet)
  }
}

function notTrackedFact(copy: { title: string; description: string }) {
  return {
    label: copy.title,
    value: `${COPY.notTracked}. ${copy.description}`,
  }
}

/**
 * The four values of the risk profile under the stats. The HTML explains each
 * one on hover; the explanation is kept here, after the sentiment, since the
 * summary has no other place for it.
 */
function getRiskProfile(entry: ProjectPrivacyEntry): RosetteValue[] {
  return [
    privacyRisk(getPrivacyAdversariesSummary(entry.sections)),
    explainedRisk('Trusted setup', entry.trustedSetup),
    explainedRisk(
      'Exit window',
      entry.exitWindow,
      describeWalkawayTest(entry.exitWindow.walkawayTest),
    ),
    explainedRisk('Reproducibility', entry.reproducibility),
  ]
}

function explainedRisk(
  name: string,
  risk: PrivacySummaryValue,
  ...explanations: string[]
): RosetteValue {
  return {
    name,
    value: [
      `${withSentiment(risk.value, risk.sentiment)}.`,
      risk.description,
      ...explanations,
    ]
      .filter((part) => part !== '')
      .join(' '),
  }
}

/**
 * The promise, then the grade against each adversary, one per slice of the
 * HTML rosette. No overall grade: the page gives none, only the summary table
 * sorts by one.
 */
function privacyRisk(adversaries: PrivacyAdversariesSummary): RosetteValue {
  const perAdversary = adversaries.cells.map(
    (cell) => `${cell.label}: ${withSentiment(cell.value, cell.sentiment)}`,
  )
  return {
    name: PRIVACY_ASSESSMENT.title,
    value: `${adversaries.promiseLabel}. ${perAdversary.join('; ')}.`,
  }
}

function describeWalkawayTest(walkawayTest: PrivacyWalkawayTest) {
  return walkawayTest.passed
    ? PRIVACY_WALKAWAY_TEST_TOOLTIPS.passed
    : `${PRIVACY_WALKAWAY_TEST_TOOLTIPS.notPassed} ${walkawayTest.reason}`
}

function formatRelayerLabel({
  title,
  period,
}: {
  title: string
  period?: string
}) {
  return period ? `${title} ${period}` : title
}
