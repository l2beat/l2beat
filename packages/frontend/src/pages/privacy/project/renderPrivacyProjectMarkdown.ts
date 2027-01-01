import { assertUnreachable } from '@l2beat/shared-pure'
import compact from 'lodash/compact'
import { anonymitySetCoverageNote } from '~/components/projects/sections/sectionCopy'
import { ANONYMITY_SET_WINDOW_DAYS } from '~/server/features/privacy/anonymity-set/calculateAnonymitySets'
import type { PrivacyAnonymitySetSummary } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSummaries'
import type { ProjectPrivacyEntry } from '~/server/features/privacy/project/getPrivacyProjectEntry'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import {
  formatChange,
  formatCount,
  formatUsd,
  NO_DATA,
} from '~/server/markdown/markdown'
import {
  getProjectStatusWarnings,
  renderProjectMarkdown,
} from '~/server/markdown/renderProjectMarkdown'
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
): string {
  return renderProjectMarkdown({
    name: entry.name,
    pagePath: `/privacy/projects/${entry.slug}`,
    summary: {
      warnings: [
        ...getProjectStatusWarnings({
          archivedAt: entry.archivedAt,
          underReviewStatus: entry.isUnderReview ? 'config' : undefined,
        }),
        ...compact([
          entry.warnings.emergency,
          entry.warnings.red?.text,
          entry.warnings.yellow,
        ]),
      ],
      facts: [
        { label: 'Privacy promise', value: entry.promise },
        ...getFacts(entry),
      ],
      risks: entry.isUnderReview ? [] : entry.sovereignty,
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
    !entry.isUnderReview &&
      entry.referenceApp && {
        label: REFERENCE_APP.title,
        value: formatReferenceApp(entry.referenceApp),
      },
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

function formatRelayerLabel({
  title,
  period,
}: {
  title: string
  period?: string
}) {
  return period ? `${title} ${period}` : title
}
