import { formatCurrency } from '@l2beat/shared-pure'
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
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { formatUsdPrice } from '~/utils/economicsFormat'
import { formatSignedShare } from '~/utils/formatShare'
import { COLORS } from './economics'
import { Figure, Tile, type TileArea, TileChart, TileEmpty, TYPE } from './ui'

const META = {
  ethPriceUsd: {
    label: 'ETH price',
    color: COLORS.price,
    indicatorType: { shape: 'line' },
  },
} satisfies ChartMeta

/** The latest price and market cap over a chart of the window. */
export function PriceTile({
  area,
  days,
  rangeLabel,
  changePeriod,
}: {
  area: TileArea
  days: EthSupplyDay[]
  rangeLabel: string
  /** As "30d" in "+5.2% / 30d" */
  changePeriod: string
}) {
  const latest = days.findLast((p) => p.ethPriceUsd !== null)

  if (!latest || latest.ethPriceUsd === null) {
    return (
      <Tile area={area} title="ETH price" meta={rangeLabel}>
        <TileEmpty>No price data</TileEmpty>
      </Tile>
    )
  }

  const price = latest.ethPriceUsd
  const change = getChange(days)
  const marketCap = `${formatCurrency(price * latest.supplyAtStart, 'usd')} market cap`

  return (
    <Tile area={area} title="ETH price" meta={rangeLabel}>
      <Figure
        value={formatUsdPrice(price)}
        after={
          change !== null ? (
            <span className={TYPE.value}>
              {formatSignedShare(change, 1)}{' '}
              <span className="text-secondary">/ {changePeriod}</span>
            </span>
          ) : undefined
        }
        sub={
          latest === days.at(-1)
            ? marketCap
            : `${marketCap}${DOT_SEPARATOR}${formatTimestamp(latest.timestamp)}`
        }
      />
      <TileChart className="min-h-[140px]">
        <ChartContainer
          meta={META}
          data={days}
          isPlaceholderData={false}
          size="fill"
        >
          <TimeSeriesChart
            data={days}
            series={[
              { key: 'ethPriceUsd', ...tinted(COLORS.price), isolatedDots: {} },
            ]}
            ariaLabel={`ETH price, ${rangeLabel}`}
            yAxis={{
              domain: 'auto',
              format: (v) => formatCurrency(v, 'usd'),
            }}
            referenceDots={[
              {
                x: latest.timestamp,
                y: price,
                r: 4,
                fill: COLORS.price,
                stroke: 'var(--surface-primary)',
                strokeWidth: 2,
              },
            ]}
            renderTooltip={(row) => (
              <ChartTooltipWrapper>
                <ChartTooltipTitle className="mb-3">
                  {formatTimestamp(row.timestamp)}
                </ChartTooltipTitle>
                <ChartTooltipRow name="ethPriceUsd">
                  <ChartTooltipValue
                    value={row.ethPriceUsd}
                    format={formatUsdPrice}
                  />
                </ChartTooltipRow>
              </ChartTooltipWrapper>
            )}
          />
        </ChartContainer>
      </TileChart>
    </Tile>
  )
}

function getChange(days: EthSupplyDay[]): number | null {
  const first = days[0]?.ethPriceUsd
  const last = days.at(-1)?.ethPriceUsd
  return days.length > 1 && first && last ? last / first - 1 : null
}
