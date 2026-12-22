import { pluralize } from '@l2beat/shared-pure'
import { useState } from 'react'
import type { AuditsReadingMode } from '~/components/audits/AuditsReadingMode'
import { formatDuration } from '~/components/audits/auditsTimeline'
import { NotApplicableBadge } from '~/components/badge/NotApplicableBadge'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import type { AuditsProjectTimeline } from '~/server/features/audits/types'
import { formatTimestamp } from '~/utils/dates'
import { AuditsChartReadings } from './AuditsChartReadings'
import { AuditsCoverageChart } from './AuditsCoverageChart'

interface Props {
  timeline: AuditsProjectTimeline
}

export function AuditsTimelineSection({ timeline }: Props) {
  const interval = timeline.auditInterval
  // The two readings of the page's headline; the third is on another scale.
  const [shown, setShown] = useState<AuditsReadingMode[]>([
    'protocolOnly',
    'relaxed',
  ])
  const histories = timeline.coverageHistories
  return (
    <div className="flex flex-col gap-4">
      <ChartStats className="lg:grid-cols-3">
        <ChartStatsItem
          label="Latest audit"
          tooltip="The newest dated report among the project's audits: its own reports, whether or not they matched the deployed code, and the matched reports of its stack. Library audits and matches of unrelated projects are not counted."
        >
          {timeline.latestAudit && (
            <>
              {formatTimestamp(timeline.latestAudit.timestamp)}
              <SecondLine>
                {timeline.latestAudit.auditor} ·{' '}
                {formatDuration(timeline.to - timeline.latestAudit.timestamp)}{' '}
                ago
              </SecondLine>
            </>
          )}
        </ChartStatsItem>
        <ChartStatsItem
          label="Average audit interval"
          tooltip="The project's life since its launch or its first own audit, whichever came first, divided by the number of its dated audit reports since then, own and stack. Library audits and matches of unrelated projects are not counted."
        >
          {interval !== null && (
            <>
              {formatDuration(interval.average)}
              <SecondLine>
                {interval.audits} {pluralize(interval.audits, 'audit')} since{' '}
                {formatTimestamp(interval.start)}
              </SecondLine>
            </>
          )}
        </ChartStatsItem>
        <ChartStatsItem
          label="Average upgrade interval"
          tooltip="The project's life since its launch divided by the number of code changes to its critical contracts, as measured by ossification. State changes are not counted."
        >
          {timeline.averageUpgradeInterval !== null ? (
            <>
              {formatDuration(timeline.averageUpgradeInterval)}
              <SecondLine>
                {timeline.criticalChanges.length}{' '}
                {pluralize(timeline.criticalChanges.length, 'upgrade')}
                {timeline.launch !== null &&
                  ` since ${formatTimestamp(timeline.launch)}`}
              </SecondLine>
            </>
          ) : timeline.hasOssification ? (
            'No upgrades'
          ) : (
            <NotApplicableBadge />
          )}
        </ChartStatsItem>
      </ChartStats>
      {histories !== undefined && (
        <>
          <p className="text-paragraph-15 md:text-paragraph-16">
            Lines of the critical contracts not covered by the audits published
            by then.
          </p>
          <AuditsChartReadings shown={shown} setShown={setShown} />
          <AuditsCoverageChart
            series={shown.map((mode) => ({ mode, history: histories[mode] }))}
          />
        </>
      )}
    </div>
  )
}

function SecondLine({ children }: { children: React.ReactNode }) {
  return (
    <span className="block font-normal text-secondary text-xs">{children}</span>
  )
}
