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
import { getMarketCapUsd } from '~/server/features/eth-supply/supplyWindow'
import type { EthSupplyDay } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { COLORS } from './economics'
import { formatSignedShare, formatUsdPrice } from './format'
import { Figure, Tile, type TileArea, TileChart, TileTitle, TYPE } from './ui'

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
}: {
  area: TileArea
  days: EthSupplyDay[]
  rangeLabel: string
}) {
  const latest = days.findLast((p) => p.ethPriceUsd !== null)

  if (!latest || latest.ethPriceUsd === null) {
    return (
      <Tile area={area} label="ETH price">
        <TileTitle meta={rangeLabel}>ETH price</TileTitle>
        <div className="font-medium text-label-value-14 text-secondary">
          No price data
        </div>
      </Tile>
    )
  }

  const price = latest.ethPriceUsd
  const change = getChange(days)
  const marketCap = `${formatCurrency(getMarketCapUsd(latest, price), 'usd')} market cap`

  return (
    <Tile area={area} label="ETH price">
      <TileTitle meta={rangeLabel}>ETH price</TileTitle>
      <Figure
        value={formatUsdPrice(price)}
        after={
          change !== null ? (
            <span className={TYPE.value}>{formatSignedShare(change, 1)}</span>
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

/** Over the whole window, so none when its first or last day has no price. */
function getChange(days: EthSupplyDay[]): number | null {
  const first = days[0]?.ethPriceUsd
  const last = days.at(-1)?.ethPriceUsd
  return days.length > 1 && first && last ? last / first - 1 : null
}
