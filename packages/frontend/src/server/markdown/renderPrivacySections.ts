// biome-ignore-all lint/plugin/dotSeparator: Markdown for agents, which is not wrapped by us
import type { PartySource, ProjectParties } from '@l2beat/config'
import compact from 'lodash/compact'
import {
  getPartyHolder,
  getPartyImprovements,
  getPartyStep,
  IMPROVEMENTS,
  PARTY_PROPERTIES,
  PARTY_RATING_LINK,
  PARTY_SCOPE_LABEL,
} from '~/components/parties/partyDetails'
import type { PartiesSectionProps } from '~/components/projects/sections/parties/PartiesSection'
import type { PrivacyAdviceSectionProps } from '~/components/projects/sections/privacy/PrivacyAdviceSection'
import type { PrivacyAssetsBreakdownSectionProps } from '~/components/projects/sections/privacy/PrivacyAssetsBreakdownSection'
import type { PrivacyComplianceSectionProps } from '~/components/projects/sections/privacy/PrivacyComplianceSection'
import { ADVICE, getWaitInstruction } from '~/pages/privacy/adviceUi'
import {
  COMPLIANCE,
  getComplianceLayerLabel,
} from '~/pages/privacy/complianceUi'
import { PRIVACY_METHODOLOGY_PATH } from '~/pages/privacy/methodology/paths'
import {
  formatBucketLabel,
  getPrivacyAssetsTotals,
  PRIVACY_ASSETS_BREAKDOWN_HEADERS as HEADERS,
} from '~/pages/privacy/project/components/assets-breakdown/privacyAssetsBreakdown'
import {
  getCheckedAppSourceLabel,
  getReferenceAppDelivery,
  getReferenceAppSince,
  getReferenceAppSource,
  REFERENCE_APP,
} from '~/pages/privacy/referenceAppUi'
import type { PrivacyBucket } from '~/server/features/privacy/types'
import type { PrivacyReferenceApp } from '~/server/features/privacy/utils/getPrivacyReferenceApp'
import {
  bulletList,
  formatCount,
  formatUsd,
  heading,
  joinBlocks,
  link,
  numberedList,
  table,
  withSentiment,
} from './markdown'

/** The reference app first, then the other apps checked against it, like the HTML. */
function renderReferenceApps(app: PrivacyReferenceApp) {
  const source = getReferenceAppSource(app)
  const version = app.version ? ` v${app.version}` : ''
  const meta = [
    getReferenceAppSince(app),
    source.commit
      ? `${source.label} ${link(source.commit.label, source.commit.href)}`
      : source.label,
  ]
  const delivery = getReferenceAppDelivery(app)
  const check =
    delivery.check &&
    (delivery.check.value
      ? `${delivery.check.label}: ${delivery.check.value}`
      : delivery.check.label)
  const deliveryMeta = [
    ...delivery.parts.flatMap((part) => [
      `${part.label}: ${part.description}`,
      part.href && link(REFERENCE_APP.rebuildLink, part.href),
    ]),
    check,
  ]
  return joinBlocks([
    `**${REFERENCE_APP.listTitle}**`,
    bulletList([
      `**${link(app.name, app.url)}**${version} (${REFERENCE_APP.referenceChip}): ${joinMeta([...meta, ...deliveryMeta])}`,
      ...app.checkedApps.map((checkedApp) => {
        const meta = [
          checkedApp.fix && `${REFERENCE_APP.fixLabel}: ${checkedApp.fix}`,
          link(getCheckedAppSourceLabel(checkedApp), checkedApp.source),
        ]
        return `**${checkedApp.name}** (${REFERENCE_APP.checkedChip}): ${checkedApp.finding} ${joinMeta(meta)}`
      }),
    ]),
    link(REFERENCE_APP.methodologyLink, REFERENCE_APP.methodologyHref),
  ])
}

/** Secondary details separated by dots, like the HTML's grey line. */
function joinMeta(parts: (string | undefined)[]) {
  return parts.filter(Boolean).join(' · ')
}

export function renderPrivacyAdvice({
  steps,
  waitWindowDays,
}: Pick<PrivacyAdviceSectionProps, 'steps' | 'waitWindowDays'>) {
  return joinBlocks([
    `${ADVICE.intro} ${link(ADVICE.methodologyLink, ADVICE.methodologyHref)}`,
    numberedList(
      steps.map((step) =>
        [
          `**${step.name}**`,
          step.outside ? `(${ADVICE.outsideLabel})` : '',
          step.text,
          step.randomWait ? getWaitInstruction(waitWindowDays) : '',
        ]
          .filter(Boolean)
          .join(' '),
      ),
    ),
  ])
}

/**
 * Where the project stands on privacy and on funds, for the protocol and the
 * reference app apart when they differ, then what a user can prove, like the
 * HTML.
 */
export function renderPrivacyCompliance({
  compliance,
  referenceAppLabel,
}: Pick<PrivacyComplianceSectionProps, 'compliance' | 'referenceAppLabel'>) {
  const { disclosure } = compliance
  return joinBlocks([
    compliance.description,
    ...compliance.ladders.flatMap((ladder) =>
      ladder.layers.flatMap((layer) => {
        const label = layer.id
          ? `${ladder.label}, ${getComplianceLayerLabel(layer.id, referenceAppLabel)}`
          : ladder.label
        return layer.rungs.map((rung) =>
          joinBlocks([
            `**${label}:** ${rung.label}. ${rung.description}`,
            bulletList(
              rung.powers.map(({ text, source }) =>
                'url' in source
                  ? `${text} ${link(source.title, source.url)}`
                  : text,
              ),
            ),
          ]),
        )
      }),
    ),
    disclosure
      ? joinBlocks([
          `**${COMPLIANCE.disclosureLabel}:** ${disclosure.label}. ${disclosure.description} ${COMPLIANCE.disclosureTool} ${link(disclosure.tool.name, disclosure.tool.url)}.`,
          renderSources([disclosure.source]),
        ])
      : `**${COMPLIANCE.disclosureLabel}:** ${COMPLIANCE.noDisclosure}`,
  ])
}

export function renderParties(
  {
    parties,
    referenceApp,
    software,
    hasAdvice,
    isUnderReview,
  }: Pick<
    PartiesSectionProps,
    'parties' | 'referenceApp' | 'software' | 'hasAdvice' | 'isUnderReview'
  >,
  level: number,
) {
  return joinBlocks([
    `**${PARTY_SCOPE_LABEL}:** ${parties.scope}`,
    link(PARTY_RATING_LINK, PRIVACY_METHODOLOGY_PATH),
    hasAdvice
      ? `We assume you follow the privacy steps${referenceApp ? ' with the reference app' : ''}.`
      : '',
    isUnderReview ? '' : renderImprovements(parties),
    referenceApp ? renderReferenceApps(referenceApp) : '',
    software ? joinBlocks(['**Software**', software]) : '',
    ...parties.slices.map((slice) =>
      joinBlocks([
        heading(level, `${slice.label}: ${slice.value}`),
        getPartyHolder(slice),
        ...slice.cells.flatMap((cell) => [
          `**${PARTY_PROPERTIES[cell.property]}** ${withSentiment(cell.text, cell.sentiment)}`,
          renderSources(cell.sources ?? []),
        ]),
      ]),
    ),
  ])
}

function renderImprovements(parties: ProjectParties) {
  const changes = getPartyImprovements(parties).flatMap((role) => [
    ...(role.from === role.to
      ? []
      : [`**${role.label}:** ${getPartyStep(role)}`]),
    ...[...role.next, ...role.later].map(({ powers, text, start }) => {
      const colours = powers.map(
        ({ property, from, to }) =>
          `${PARTY_PROPERTIES[property]} (${from} to ${to})`,
      )
      const change = `**${role.label}** ${colours.join(', ')}: ${text}`
      return start ? `${IMPROVEMENTS.start}: ${change}` : change
    }),
  ])
  if (changes.length === 0) return ''
  return joinBlocks([
    `**${IMPROVEMENTS.title}**`,
    `${IMPROVEMENTS.intro} ${link(IMPROVEMENTS.report.title, IMPROVEMENTS.report.url)}.`,
    bulletList(changes),
  ])
}

function renderSources(sources: PartySource[]) {
  const links = sources.flatMap((source) =>
    'url' in source ? [link(source.title, source.url)] : [],
  )
  if (links.length === 0) return ''
  return joinBlocks(['**Sources**', bulletList(links)])
}

/** The breakdown table with every bucket row expanded, since markdown cannot fold them. */
export function renderPrivacyAssetsBreakdown({
  assets,
  showTvl,
}: Pick<PrivacyAssetsBreakdownSectionProps, 'assets' | 'showTvl'>) {
  const columns = getAssetsBreakdownColumns({
    showBuckets: assets.some((asset) => asset.bucketCount > 1),
    showTvl,
  })
  const rows: AssetsBreakdownRow[] = [
    ...assets.flatMap((asset) => [
      { name: asset.symbol, bucketCount: asset.bucketCount, metrics: asset },
      ...(asset.bucketCount > 1
        ? asset.buckets.map((bucket) => ({
            name: `${asset.symbol}: ${formatBucketLabel(bucket.label)}`,
            metrics: bucket,
          }))
        : []),
    ]),
    { name: 'Total', metrics: getPrivacyAssetsTotals(assets) },
  ]

  return table(
    columns.map((column) => column.header),
    rows.map((row) => columns.map((column) => column.cell(row))),
  )
}

interface AssetsBreakdownRow {
  name: string
  /** Only asset rows have one; bucket and total rows leave the cell empty, like the HTML. */
  bucketCount?: number
  metrics: Pick<
    PrivacyBucket,
    'deposits' | 'depositedValueUsd' | 'totalValueUsd'
  >
}

interface AssetsBreakdownColumn {
  header: string
  cell: (row: AssetsBreakdownRow) => string
}

/** Same visibility rules as the HTML table. */
function getAssetsBreakdownColumns(options: {
  showBuckets: boolean
  showTvl: boolean
}): AssetsBreakdownColumn[] {
  return compact([
    { header: HEADERS.asset, cell: (row) => row.name },
    options.showBuckets && {
      header: HEADERS.buckets,
      cell: (row) =>
        row.bucketCount === undefined ? '' : String(row.bucketCount),
    },
    depositsColumn(HEADERS.deposits7d, 'last7d'),
    depositsColumn(HEADERS.deposits30d, 'last30d'),
    depositsColumn(HEADERS.depositsTotal, 'total'),
    options.showTvl && {
      header: HEADERS.valueLocked,
      cell: (row) => formatValueLocked(row.metrics.totalValueUsd),
    },
  ])
}

function depositsColumn(
  header: string,
  period: keyof PrivacyBucket['deposits'],
): AssetsBreakdownColumn {
  return {
    header,
    cell: ({ metrics }) =>
      formatDeposits(
        metrics.deposits[period],
        metrics.depositedValueUsd[period],
      ),
  }
}

function formatDeposits(count: number, valueUsd: number) {
  return `${formatCount(count)} (${formatUsd(valueUsd)})`
}

function formatValueLocked(valueUsd: number | null) {
  return valueUsd === null ? '—' : formatUsd(valueUsd)
}
