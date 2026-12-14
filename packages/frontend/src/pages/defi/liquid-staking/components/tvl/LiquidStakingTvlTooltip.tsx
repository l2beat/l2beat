import { formatCurrency } from '@l2beat/shared-pure'
import type { ChartUnit } from '~/components/chart/types'
import {
  ChartTooltipRow,
  ChartTooltipTitle,
  ChartTooltipWrapper,
} from '~/components/core/chart/ChartTooltip'
import {
  TooltipHeader,
  TooltipRow,
} from '~/components/core/tooltip/TooltipParts'
import type { TvlBreakdown } from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { formatTimestamp } from '~/utils/dates'
import { formatShare } from './liquidStakingTvlFormat'
import { type TvlLayer, type TvlScope, VIEWS } from './liquidStakingTvlLayers'

const MAX_PROTOCOL_ROWS = 10
/** PREVIEW ONLY: with the companies drawn too, fewer of each. */
const MAX_MIXED_PROTOCOL_ROWS = 3
const MAX_MIXED_COMPANY_ROWS = 3

export function LiquidStakingTvlTooltip({
  row,
  layers,
  unit,
  scope,
}: {
  /** In the chosen unit. */
  row: TvlBreakdown
  /** The layers the chart draws. */
  layers: TvlLayer[]
  unit: ChartUnit
  scope: TvlScope
}) {
  const drawn = layers.flatMap((layer) => {
    const value = layer.value(row)
    return value !== null ? [{ key: layer.key, role: layer.role, value }] : []
  })
  if (drawn.length === 0) return null
  const protocols = drawn
    .filter(({ role }) => role === 'protocol')
    .sort((a, b) => b.value - a.value)
  // PREVIEW ONLY: the companies, when the chart draws them.
  const companies = drawn
    .filter(({ role }) => role === 'company')
    .sort((a, b) => b.value - a.value)
  const mixed = protocols.length > 0 && companies.length > 0
  const maxProtocols = mixed ? MAX_MIXED_PROTOCOL_ROWS : MAX_PROTOCOL_ROWS
  const shown = protocols.slice(0, maxProtocols)
  const hidden = protocols.slice(maxProtocols)
  const maxCompanies = mixed ? MAX_MIXED_COMPANY_ROWS : companies.length
  const shownCompanies = companies.slice(0, maxCompanies)
  const hiddenCompanies = companies.slice(maxCompanies)
  const others = drawn.find(({ role }) => role === 'others')
  const notStaked = drawn.find(({ role }) => role === 'notStaked')

  const base = VIEWS[scope].protocolShareOf
  const total = base.value(row)
  // Against the supply, the supply leads and splits into staked and not.
  const supply = scope === 'supply' ? row.supply : null
  return (
    <ChartTooltipWrapper>
      {/* PREVIEW ONLY: wider with the companies, so "Coinbase excl. cbETH"
          stays on one line. */}
      <div
        className={
          companies.length > 0
            ? 'flex w-[220px] flex-col [@media(min-width:600px)]:w-[300px]'
            : 'flex w-[220px] flex-col [@media(min-width:600px)]:w-64'
        }
      >
        <ChartTooltipTitle>
          {formatTimestamp(row.timestamp, { mode: 'date' })}
        </ChartTooltipTitle>
        {supply !== null ? (
          <TooltipHeader
            className="mt-3"
            label="ETH supply"
            value={formatCurrency(supply, unit)}
          />
        ) : (
          total !== null && (
            <TooltipHeader
              className="mt-3"
              label={base.label}
              value={formatCurrency(total, unit)}
            />
          )
        )}
        <div className="mt-2 flex flex-col gap-2">
          {supply !== null && total !== null && (
            <TooltipRow label={base.label}>
              <Value value={total} total={supply} unit={unit} />
            </TooltipRow>
          )}
          {shown.map(({ key, value }) => (
            <Row key={key} name={key} value={value} total={total} unit={unit} />
          ))}
          {hidden.length > 0 && (
            <TooltipRow
              label={`+${hidden.length} more`}
              labelClassName="text-secondary"
            >
              <Value
                value={hidden.reduce((sum, { value }) => sum + value, 0)}
                total={total}
                unit={unit}
              />
            </TooltipRow>
          )}
          {companies.length > 0 && (
            <div
              className={
                shown.length > 0
                  ? 'flex flex-col gap-2 border-divider border-t pt-2'
                  : 'flex flex-col gap-2'
              }
            >
              {shownCompanies.map(({ key, value }) => (
                <Row
                  key={key}
                  name={key}
                  value={value}
                  total={row.staked}
                  unit={unit}
                />
              ))}
              {hiddenCompanies.length > 0 && (
                <TooltipRow
                  label={`+${hiddenCompanies.length} more`}
                  labelClassName="text-secondary"
                >
                  <Value
                    value={hiddenCompanies.reduce(
                      (sum, { value }) => sum + value,
                      0,
                    )}
                    total={row.staked}
                    unit={unit}
                  />
                </TooltipRow>
              )}
            </div>
          )}
          {others && (
            <div className="border-divider border-t pt-2">
              <Row
                name={others.key}
                value={others.value}
                total={row.staked}
                unit={unit}
              />
            </div>
          )}
          {notStaked && (
            <div className="border-divider border-t pt-2">
              <Row
                name={notStaked.key}
                value={notStaked.value}
                total={row.supply}
                unit={unit}
              />
            </div>
          )}
        </div>
      </div>
    </ChartTooltipWrapper>
  )
}

interface RowValue {
  value: number
  /** What the value is a share of. */
  total: number | null
  unit: ChartUnit
}

function Row({ name, ...value }: RowValue & { name: string }) {
  return (
    <ChartTooltipRow name={name} gap="gap-x-3" wrapLabel={false}>
      <Value {...value} />
    </ChartTooltipRow>
  )
}

function Value({ value, total, unit }: RowValue) {
  const share = formatShare(value, total)
  return (
    <span className="flex items-baseline gap-1 whitespace-nowrap">
      <span className="font-medium text-label-value-15 text-primary tabular-nums">
        {formatCurrency(value, unit)}
      </span>
      {share !== undefined && (
        <span className="font-medium text-label-value-13 text-secondary tabular-nums">
          {share}
        </span>
      )}
    </span>
  )
}
