import { formatInteger } from '@l2beat/shared-pure'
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
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import { formatSnapshotTimestamp, formatTimestamp } from '~/utils/dates'
import { formatActivityPeriod, formatShare } from '../formatShare'
import {
  POST_QUANTUM_ACTIVITY_NOTE,
  POST_QUANTUM_ACTIVITY_TITLE,
  POST_QUANTUM_CHART_CLASS_NAME,
  POST_QUANTUM_MILESTONE,
} from '../postQuantumConstants'

const chartMeta = {
  inEvm: {
    label: 'Txs using selected elliptic-curve or RSA-related precompiles',
    color: 'var(--chart-ethereum)',
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

const MILESTONES = [POST_QUANTUM_MILESTONE, BN254_ADVISORY_MILESTONE]

interface Row {
  timestamp: number
  /** Percent of the day's transactions; null for a day without data. */
  inEvm: number | null
  transactions: number | null
}

/** Each point is a daily share. The headline pools transactions across complete days. */
export function PostQuantumActivityChart({
  activity,
}: {
  /** Undefined when it could not be read. */
  activity: CurveVerifyingTxs | undefined
}) {
  const total = activity?.total
  const rows = useMemo(
    () =>
      // Without a complete day the chart shows its no-data state.
      activity?.total
        ? activity.days.map(
            ([timestamp, transactions, curveVerifying]): Row => ({
              timestamp,
              inEvm:
                transactions === null || transactions === 0
                  ? null
                  : (curveVerifying / transactions) * 100,
              transactions,
            }),
          )
        : [],
    [activity],
  )

  const infoText = [
    activity && activity.daysWithoutData > 0
      ? `No data for ${activity.daysWithoutData} of ${activity.days.length} days.`
      : undefined,
    POST_QUANTUM_ACTIVITY_NOTE,
  ]
    .filter((text) => text !== undefined)
    .join(' ')

  return (
    // Side by side, the header and the chart fill the card's shared rows.
    <div className="flex h-full flex-col gap-3 lg:contents">
      <ChartCardHeader
        className="lg:contents"
        title="Txs using cryptographic precompiles"
        // Under the figure, as on the value card.
        meta={
          <span className="inline-flex items-center gap-1 text-label-value-13 text-secondary">
            {total
              ? formatActivityPeriod(total.completeDays)
              : activity === undefined
                ? 'The daily counts could not be read. Try again later.'
                : 'Daily share of transactions'}
            <Tooltip>
              <TooltipTrigger
                aria-label="About this chart"
                className="inline-flex"
              >
                <InfoIcon className="size-3.5 fill-link" />
              </TooltipTrigger>
              <TooltipContent className="max-w-[320px]">
                {infoText}
              </TooltipContent>
            </Tooltip>
          </span>
        }
        value={
          total
            ? formatShare(total.curveVerifyingTransactions, total.transactions)
            : undefined
        }
        valueLabel={
          total
            ? `through ${formatTimestamp(total.lastCompleteDay)}`
            : undefined
        }
      />
      {/* At the card's foot, level with the value chart's axis. */}
      <div className="mt-auto lg:row-start-3">
        <ChartContainer
          data={rows}
          meta={chartMeta}
          isPlaceholderData={false}
          milestones={MILESTONES}
          className={POST_QUANTUM_CHART_CLASS_NAME}
          // As tall as the value chart's legend, so the plots are level.
          legend
        >
          <TimeSeriesChart
            data={rows}
            ariaLabel={POST_QUANTUM_ACTIVITY_TITLE}
            series={[
              {
                key: 'inEvm',
                ...tinted(chartMeta.inEvm.color),
                // A day between two gaps has no line to show it.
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
                {row.transactions !== null && (
                  <p className="mt-1 text-label-value-13 text-secondary">
                    of {formatInteger(row.transactions)} transactions
                  </p>
                )}
              </ChartTooltipWrapper>
            )}
          />
        </ChartContainer>
      </div>
    </div>
  )
}
