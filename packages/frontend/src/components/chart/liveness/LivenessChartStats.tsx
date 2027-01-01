import type { TrackedTxsConfigSubtype, UnixTime } from '@l2beat/shared-pure'
import compact from 'lodash/compact'
import { Fragment } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import { ChartStats, ChartStatsItem } from '~/components/core/chart/ChartStats'
import { env } from '~/env'
import { AnomalyIndicator } from '~/pages/layer2s/liveness/components/AnomalyIndicator'
import { DurationCell } from '~/pages/layer2s/liveness/components/table/DurationCell'
import type { LivenessAnomaly } from '~/server/features/layer2s/liveness/types'
import { cn } from '~/utils/cn'

export function LivenessChartStats({
  stats,
  anomalies,
  anomaliesAsOf,
  isLoading,
  configuredSubtypes,
  isArchived,
}: {
  stats:
    | Partial<
        Record<'stateUpdates' | 'batchSubmissions' | 'proofSubmissions', number>
      >
    | undefined
  anomalies: LivenessAnomaly[]
  anomaliesAsOf: UnixTime
  configuredSubtypes: TrackedTxsConfigSubtype[]
  isLoading: boolean
  isArchived: boolean
}) {
  const elements = compact([
    configuredSubtypes.includes('batchSubmissions') && (
      <ChartStatsItem
        isLoading={isLoading}
        label="Avg tx data submission interval"
      >
        {stats?.batchSubmissions && (
          <DurationCell durationInSeconds={stats?.batchSubmissions} />
        )}
      </ChartStatsItem>
    ),
    configuredSubtypes.includes('proofSubmissions') && (
      <ChartStatsItem
        isLoading={isLoading}
        label="Avg proof submission interval"
      >
        {stats?.proofSubmissions && (
          <DurationCell durationInSeconds={stats?.proofSubmissions} />
        )}
      </ChartStatsItem>
    ),
    configuredSubtypes.includes('stateUpdates') && (
      <ChartStatsItem isLoading={isLoading} label="Avg state update interval">
        {stats?.stateUpdates && (
          <DurationCell durationInSeconds={stats?.stateUpdates} />
        )}
      </ChartStatsItem>
    ),
    !isArchived && (
      <ChartStatsItem key="anomalies" label="Anomalies in the past 30 days">
        {env.CLIENT_SIDE_TRACKED_TXS_OUTAGE ? (
          <NoDataBadge />
        ) : (
          <AnomalyIndicator
            anomalies={anomalies}
            anomaliesAsOf={anomaliesAsOf}
          />
        )}
      </ChartStatsItem>
    ),
  ])

  return (
    <ChartStats
      className={cn(
        'mt-4',
        elements.length === 1 && 'lg:grid-cols-1',
        elements.length === 2 && 'lg:grid-cols-2',
        elements.length === 3 && 'md:grid-cols-[repeat(3,auto)] lg:grid-cols-3',
        elements.length === 4 && 'lg:grid-cols-4',
      )}
    >
      {elements.map((element, index) => (
        <Fragment key={index}>{element}</Fragment>
      ))}
    </ChartStats>
  )
}
