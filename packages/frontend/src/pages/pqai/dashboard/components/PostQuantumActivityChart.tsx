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
import { formatShare } from '../formatShare'
import {
  POST_QUANTUM_ACTIVITY_NOTE,
  POST_QUANTUM_ACTIVITY_TITLE,
  POST_QUANTUM_CHART_CLASS_NAME,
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
  /** Percent of the day's transactions; null for a day without data. */
  inEvm: number | null
  transactions: number | null
}

/**
 * Mainnet activity next to the value secured: the share of each day's
 * transactions in which a contract verified an elliptic curve or RSA. A day
 * without a complete count breaks the line, and the figure averages the
 * complete days only.
 */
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
    <div className="flex flex-col gap-3">
      <ChartCardHeader
        title="Curve-verifying txs"
        subtitle={
          total
            ? `${total.completeDays}-day average in EVM`
            : 'daily share in EVM'
        }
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
          total
            ? formatShare(total.curveVerifyingTransactions, total.transactions)
            : undefined
        }
        valueLabel={
          total
            ? `through ${formatTimestamp(total.lastCompleteDay)}`
            : undefined
        }
        meta={
          activity === undefined && (
            <span className="text-label-value-13 text-secondary">
              The daily counts could not be read. Try again later.
            </span>
          )
        }
      />
      <ChartContainer
        data={rows}
        meta={chartMeta}
        isPlaceholderData={false}
        milestones={MILESTONES}
        className={POST_QUANTUM_CHART_CLASS_NAME}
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
  )
}
