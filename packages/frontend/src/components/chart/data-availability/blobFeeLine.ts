import { scaleLog } from 'd3-scale'
import { useMemo } from 'react'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import type { ChartYAxis } from '~/components/core/chart/TimeSeriesChart'
import type { BlobFeeChartPoint } from '~/server/features/data-availability/throughput/getBlobFeeChart'
import { formatGwei } from '~/utils/formatFee'
import { decadesOf, logScaleOf } from '~/utils/logScale'

/**
 * The blob base fee over a throughput chart's buckets, on an axis of its own.
 * Given before its data has loaded, so the legend lists it from the first
 * paint and does not shift later
 */
export interface BlobFeeLine {
  data: BlobFeeChartPoint[] | undefined
  /** Held by the caller, so the line stays on or off as its charts swap */
  shown: boolean
  onToggle: () => void
}

export const BLOB_FEE_KEY = 'blobFee'

export const BLOB_FEE_META = {
  label: 'Blob base fee',
  color: 'var(--chart-orange)',
  indicatorType: { shape: 'line' },
} satisfies ChartMeta[string]

/** The fee of each bucket, and the axis it is drawn on */
export function useBlobFeeLine(data: BlobFeeChartPoint[] | undefined) {
  return useMemo(() => {
    // The fee runs from thousandths of a gwei to tens within a month: on a
    // linear axis a spike flattens the rest into the baseline
    const scale = logScaleOf(data?.flatMap(([, avg]) => avg ?? []) ?? [])
    const axis: ChartYAxis = {
      scale: scaleLog,
      domain: [10 ** scale.min, 10 ** scale.max],
      ticks: decadesOf(scale),
      format: formatGwei,
      unit: ' gwei',
    }
    const byTimestamp = new Map(
      data?.map(([timestamp, avg, max]) => [timestamp, { avg, max }]),
    )
    return { axis, byTimestamp }
  }, [data])
}

/**
 * The legend's shown keys with the fee line's added, and a click handler that
 * sends a click on the fee line to its holder
 */
export function withBlobFeeLegend(
  blobFee: BlobFeeLine | undefined,
  dataKeys: string[],
  toggleDataKey: (key: string) => void,
) {
  return {
    dataKeys: blobFee?.shown ? [...dataKeys, BLOB_FEE_KEY] : dataKeys,
    onItemClick: (key: string) =>
      key === BLOB_FEE_KEY ? blobFee?.onToggle() : toggleDataKey(key),
  }
}

/** The average, and the peak when it stands out from it: a spike lasts minutes and an average hides it */
export function formatBlobFee(avg: number | null, max: number | null) {
  if (avg === null) return 'No data'
  const peak = max !== null && max > avg * 2 ? ` (peak ${formatGwei(max)})` : ''
  return `${formatGwei(avg)} gwei${peak}`
}
