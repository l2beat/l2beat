import { useMemo } from 'react'
import { ChartCardHeader } from '~/components/chart/ChartCardHeader'
import { ChartContainer } from '~/components/core/chart/ChartContainer'
import type { ChartMeta } from '~/components/core/chart/ChartContext'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipValue,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import { TimeSeriesChart } from '~/components/core/chart/TimeSeriesChart'
import { tinted } from '~/components/core/chart/tint'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { InfoIcon } from '~/icons/Info'
import { BN254_ADVISORY_MILESTONE } from '~/pages/privacy/bn254-flows/bn254Advisory'
import { formatSnapshotTimestamp } from '~/utils/dates'
import type { CensusSnapshot } from '../../census/types'
import {
  formatCount,
  formatEventDate,
  formatShare,
  formatSpan,
} from '../../format'
import {
  POST_QUANTUM_ACTIVITY_NOTE,
  POST_QUANTUM_ACTIVITY_TITLE,
  POST_QUANTUM_MILESTONE,
} from '../postQuantumConstants'

const chartMeta = {
  inEvm: {
    label: 'Verify curves or RSA in the EVM',
    color: 'var(--chart-ethereum)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

const MILESTONES = [POST_QUANTUM_MILESTONE, BN254_ADVISORY_MILESTONE]

interface Row {
  timestamp: number
  inEvm: number
  transactions: number
}

/**
 * Mainnet activity next to the value secured: the share of each day's
 * transactions in which a contract verified an elliptic curve or RSA. From our
 * own scan (`scripts/pq-census`), so it ends where the scan does.
 */
export function PostQuantumActivityChart({
  census,
}: {
  census: CensusSnapshot
}) {
  const { coverage, daily } = census
  const rows = useMemo(
    () =>
      daily.map(
        (day): Row => ({
          timestamp: Date.parse(`${day.date}T00:00:00Z`) / 1000,
          inEvm:
            day.transactions > 0
              ? (day.withPreQuantum / day.transactions) * 100
              : 0,
          transactions: day.transactions,
        }),
      ),
    [daily],
  )
  const { fullDayTotal, fullDayWithPq } = useMemo(
    () =>
      daily.reduce(
        (acc, day) => ({
          fullDayTotal: acc.fullDayTotal + day.transactions,
          fullDayWithPq: acc.fullDayWithPq + day.withPreQuantum,
        }),
        { fullDayTotal: 0, fullDayWithPq: 0 },
      ),
    [daily],
  )
  const lastDay = daily.at(-1)?.date

  const infoText = `${
    !coverage.complete
      ? `Partial data: ${formatSpan(coverage.toTimestamp - coverage.fromTimestamp)} of ${coverage.targetDays} days scanned. `
      : ''
  }${POST_QUANTUM_ACTIVITY_NOTE}`

  return (
    <div className="flex flex-col gap-3">
      <ChartCardHeader
        title="Curve-verifying txs"
        subtitle="daily share in EVM"
        accessory={
          <Tooltip>
            <TooltipTrigger aria-label="About this chart">
              <InfoIcon className="size-4 fill-link" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[320px]">
              {infoText}
            </TooltipContent>
          </Tooltip>
        }
        value={
          fullDayTotal > 0
            ? formatShare(fullDayWithPq, fullDayTotal)
            : undefined
        }
        valueLabel={lastDay ? `through ${formatEventDate(lastDay)}` : undefined}
      />
      <ChartContainer
        data={rows}
        meta={chartMeta}
        isPlaceholderData={false}
        milestones={MILESTONES}
        clickableMilestones
        className="h-[172px] min-h-[172px] md:h-[196px] md:min-h-[196px] 2xl:h-[210px] 2xl:min-h-[210px]"
      >
        <TimeSeriesChart
          data={rows}
          ariaLabel={POST_QUANTUM_ACTIVITY_TITLE}
          series={[
            {
              key: 'inEvm',
              ...tinted(chartMeta.inEvm.color),
              isolatedDots: {},
            },
          ]}
          yAxis={{ domain: 'zero', format: (value) => `${value}%` }}
          renderTooltip={(row) => (
            <ChartTooltipWrapper>
              <ChartTooltipTitle className="mb-2">
                {formatSnapshotTimestamp(row.timestamp, 'day')}
              </ChartTooltipTitle>
              <ChartTooltipRow name="inEvm">
                <ChartTooltipValue
                  value={row.inEvm}
                  format={(value) => `${value.toFixed(1)}%`}
                />
              </ChartTooltipRow>
              <p className="mt-1 text-label-value-13 text-secondary">
                of {formatCount(row.transactions)} transactions
              </p>
            </ChartTooltipWrapper>
          )}
        />
      </ChartContainer>
    </div>
  )
}
