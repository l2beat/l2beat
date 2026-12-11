import { ProjectId, UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { env } from '~/env'
import { getDb } from '~/server/database'
import { generateTimestamps } from '~/server/features/utils/generateTimestamps'
import { ps } from '~/server/projects'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import { ChartRange } from '~/utils/range/range'
import type {
  PrivacyAnonymitySetHistoryPoint,
  PrivacyAnonymitySetHoldingDurationPoint,
} from './anonymity-set/calculateAnonymitySets'
import {
  getPrivacyAnonymitySetCoverage,
  type PrivacyAnonymitySetCoverage,
} from './anonymity-set/getPrivacyAnonymitySetCoverage'
import {
  getPrivacyAnonymitySetSeries,
  type PrivacyAnonymitySetProject,
  type PrivacyAnonymitySetSeries,
} from './anonymity-set/getPrivacyAnonymitySetSeries'
import {
  getPrivacyAnonymitySetConfigurations,
  getPrivacyAnonymitySetSyncStatus,
} from './anonymity-set/getPrivacyAnonymitySetSync'
import {
  HOLDING_DURATIONS,
  loadAnonymitySetCharts,
} from './anonymity-set/loadAnonymitySetCharts'

export const PrivacyAnonymitySetChartParams = v.object({
  projectId: v.string(),
  range: ChartRange,
})

export type PrivacyAnonymitySetChartParams = v.infer<
  typeof PrivacyAnonymitySetChartParams
>

export interface PrivacyAnonymitySetChartResponse {
  series: Pick<
    PrivacyAnonymitySetSeries,
    'id' | 'label' | 'compactLabel' | 'iconUrl' | 'minimumAmount'
  >[]
  history: PrivacyAnonymitySetHistoryPoint[]
  holdingDuration: PrivacyAnonymitySetHoldingDurationPoint[]
  /** Expected remaining depositors per series if elliptic curves break. */
  ellipticCurveBreak?: {
    history: PrivacyAnonymitySetHistoryPoint[]
    holdingDuration: PrivacyAnonymitySetHoldingDurationPoint[]
  }
  /** Labels of configured series excluded from the charts while their history is indexed. */
  syncingLabels: string[]
  coverage?: PrivacyAnonymitySetCoverage
  syncedUntil: number | undefined
}

const cache = new FrontendInMemoryCache('getPrivacyAnonymitySetChart')

export async function getPrivacyAnonymitySetChart(
  params: PrivacyAnonymitySetChartParams,
): Promise<PrivacyAnonymitySetChartResponse> {
  const project = await ps.getProject({
    id: ProjectId(params.projectId),
    select: ['privacyInfo'],
  })
  if (!project) return emptyResponse()

  const series = getPrivacyAnonymitySetSeries(project)
  if (series.length === 0) return emptyResponse()

  const currentDay = UnixTime.toStartOf(UnixTime.now(), 'day')
  const snapshot = env.MOCK
    ? getMockResponse(project, series, currentDay)
    : await cache.get(
        {
          key: [
            'privacy-anonymity-set-chart',
            project.id,
            currentDay.toString(),
          ],
          ttl: 10 * UnixTime.MINUTE,
          staleWhileRevalidate: 15 * UnixTime.MINUTE,
        },
        () => getPrivacyAnonymitySetSnapshot(project, series, currentDay),
      )

  return selectPrivacyAnonymitySetChartRange(
    orderAnonymitySetSeriesByCurrentSize(snapshot),
    params.range,
  )
}

async function getPrivacyAnonymitySetSnapshot(
  project: PrivacyAnonymitySetProject,
  series: PrivacyAnonymitySetSeries[],
  currentDay: UnixTime,
): Promise<PrivacyAnonymitySetChartResponse> {
  const db = getDb()
  const configurations = await getPrivacyAnonymitySetConfigurations(db, series)
  const { syncedSeries, syncingLabels } = getPrivacyAnonymitySetSyncStatus(
    series,
    configurations,
    currentDay,
  )
  if (syncedSeries.length === 0) {
    return {
      ...emptyResponse(),
      syncingLabels,
    }
  }

  const firstSeriesDay = UnixTime.toStartOf(
    Math.min(...syncedSeries.map((item) => item.sinceTimestamp)),
    'day',
  )
  const holdingEndpoint = currentDay
  if (holdingEndpoint < firstSeriesDay) {
    return {
      ...emptyResponse(),
      series: toResponseSeries(syncedSeries),
      syncingLabels,
      syncedUntil: holdingEndpoint,
    }
  }

  const historyEndpoints = generateTimestamps(
    [UnixTime(firstSeriesDay), UnixTime(holdingEndpoint)],
    'day',
  )
  const [{ history, holdingDuration, ellipticCurveBreak }, coverage] =
    await Promise.all([
      loadAnonymitySetCharts(
        syncedSeries,
        historyEndpoints,
        (from, to) =>
          db.privacyAnonymitySetEvent.getSenderDaysByProjectIds(
            [project.id],
            from,
            to,
          ),
        project.privacyInfo.anonymitySetEllipticCurveBreak?.passRate,
      ),
      getPrivacyAnonymitySetCoverage(db, project, currentDay),
    ])

  const trimmedHistory = trimLeadingEmptyAnonymitySetHistory(history)
  const trimmedCount = history.length - trimmedHistory.length

  return {
    series: toResponseSeries(syncedSeries),
    history: trimmedHistory,
    holdingDuration,
    ...(ellipticCurveBreak && {
      ellipticCurveBreak: {
        history: ellipticCurveBreak.history.slice(trimmedCount),
        holdingDuration: ellipticCurveBreak.holdingDuration,
      },
    }),
    syncingLabels,
    ...(coverage && { coverage }),
    syncedUntil: holdingEndpoint,
  }
}

/**
 * Charts list series and assign colors in response order, so ranking by the
 * latest (current) value puts the top line first in the legend and keeps
 * colors the same across ranges and between the history and holding charts.
 */
export function orderAnonymitySetSeriesByCurrentSize(
  snapshot: PrivacyAnonymitySetChartResponse,
): PrivacyAnonymitySetChartResponse {
  const [, ...currentSizes] = snapshot.history.at(-1) ?? [0]
  const order = snapshot.series
    .map((_, index) => index)
    .toSorted((a, b) => (currentSizes[b] ?? 0) - (currentSizes[a] ?? 0))
  const reorderValues = <T extends [number, ...number[]]>([
    key,
    ...values
  ]: T) => [key, ...order.map((index) => values[index] ?? 0)] as T

  return {
    ...snapshot,
    series: order.flatMap((index) => snapshot.series[index] ?? []),
    history: snapshot.history.map(reorderValues),
    holdingDuration: snapshot.holdingDuration.map(reorderValues),
    ...(snapshot.ellipticCurveBreak && {
      ellipticCurveBreak: {
        history: snapshot.ellipticCurveBreak.history.map(reorderValues),
        holdingDuration:
          snapshot.ellipticCurveBreak.holdingDuration.map(reorderValues),
      },
    }),
  }
}

export function trimLeadingEmptyAnonymitySetHistory(
  history: PrivacyAnonymitySetHistoryPoint[],
): PrivacyAnonymitySetHistoryPoint[] {
  const firstNonZeroIndex = history.findIndex(([, ...values]) =>
    values.some((value) => value !== 0),
  )

  return firstNonZeroIndex === -1 ? [] : history.slice(firstNonZeroIndex)
}

export function selectPrivacyAnonymitySetChartRange(
  snapshot: PrivacyAnonymitySetChartResponse,
  requested: ChartRange,
): PrivacyAnonymitySetChartResponse {
  // The snapshot already ends at the latest complete UTC day, so only the
  // start of the range is applied. The requested end is derived from the
  // current hour and would drop that day's point shortly after midnight.
  const from = requested[0]
  if (from === null) return snapshot

  const fromDay = UnixTime.toStartOf(from, 'day')
  return {
    ...snapshot,
    history: snapshot.history.filter(([timestamp]) => timestamp >= fromDay),
    ...(snapshot.ellipticCurveBreak && {
      ellipticCurveBreak: {
        ...snapshot.ellipticCurveBreak,
        history: snapshot.ellipticCurveBreak.history.filter(
          ([timestamp]) => timestamp >= fromDay,
        ),
      },
    }),
  }
}

function toResponseSeries(series: PrivacyAnonymitySetSeries[]) {
  return series.map(({ id, label, compactLabel, iconUrl, minimumAmount }) => ({
    id,
    label,
    compactLabel,
    iconUrl,
    minimumAmount,
  }))
}

function emptyResponse(): PrivacyAnonymitySetChartResponse {
  return {
    series: [],
    history: [],
    holdingDuration: [],
    syncingLabels: [],
    syncedUntil: undefined,
  }
}

function getMockResponse(
  project: PrivacyAnonymitySetProject,
  series: PrivacyAnonymitySetSeries[],
  endpoint: UnixTime,
): PrivacyAnonymitySetChartResponse {
  const start = endpoint - 365 * UnixTime.DAY
  const endpoints = generateTimestamps([UnixTime(start), endpoint], 'day')

  const history: PrivacyAnonymitySetHistoryPoint[] = endpoints.map(
    (timestamp, index) => [
      timestamp,
      ...series.map((_, seriesIndex) =>
        Math.round((seriesIndex + 1) * 20 + index * 0.5),
      ),
    ],
  )
  const holdingDuration: PrivacyAnonymitySetHoldingDurationPoint[] =
    HOLDING_DURATIONS.map((days) => [
      days,
      ...series.map((_, seriesIndex) =>
        Math.round((seriesIndex + 1) * days * 0.8),
      ),
    ])
  const passRate = project.privacyInfo.anonymitySetEllipticCurveBreak?.passRate
  const scaleMock = (value: number) => Math.round(value * 0.4)

  return {
    series: toResponseSeries(series),
    history,
    holdingDuration,
    ...(passRate !== undefined && {
      ellipticCurveBreak: {
        history: history.map(([timestamp, ...values]) => [
          timestamp,
          ...values.map(scaleMock),
        ]),
        holdingDuration: holdingDuration.map(([days, ...values]) => [
          days,
          ...values.map(scaleMock),
        ]),
      },
    }),
    syncingLabels: [],
    ...(project.privacyInfo.anonymitySet?.type === 'partially-attributed' && {
      coverage: { attributed: 90, total: 100 },
    }),
    syncedUntil: endpoint,
  }
}
