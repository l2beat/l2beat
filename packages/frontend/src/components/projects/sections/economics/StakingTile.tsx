import { useMemo, useState } from 'react'
import { ChartDataIndicator } from '~/components/core/chart/ChartDataIndicator'
import { formatYield } from '~/pages/defi/liquid-staking/formatLiquidStaking'
import { getProjectColors } from '~/pages/defi/liquid-staking/projectColors'
import type { LiquidStakingOverview } from '~/server/features/defi/liquid-staking/getLiquidStakingOverview'
import type { EthSupplyOverview } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { formatEthShort, formatShare } from './format'
import { Figure, Tile, type TileArea, TileTitle, TYPE } from './ui'

const OTHER = 'var(--surface-tertiary)'

interface Part {
  key: string
  name: string
  share: number
  color: string
  icon?: string
}

/**
 * Staked ETH and the network's yield, over the split of the stake across
 * the tracked liquid staking protocols.
 */
export function StakingTile({
  area,
  staking,
  liquidStaking,
}: {
  area: TileArea
  staking: EthSupplyOverview['staking']
  liquidStaking: LiquidStakingOverview | undefined
}) {
  const [focus, setFocus] = useState<string | null>(null)
  const colors = useMemo(
    () => getProjectColors(liquidStaking?.entries ?? []),
    [liquidStaking],
  )

  if (!staking) {
    return (
      <Tile area={area} label="Staking">
        <TileTitle>Staking</TileTitle>
        <div className="font-medium text-label-value-14 text-secondary">
          No staking data
        </div>
      </Tile>
    )
  }

  const parts = getParts(
    liquidStaking?.entries ?? [],
    staking.timestamp,
    colors,
  )

  return (
    <Tile area={area} label="Staking">
      <TileTitle meta={formatTimestamp(staking.timestamp)}>Staking</TileTitle>
      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        <Figure
          label="Staked"
          value={formatEthShort(staking.ethStaked)}
          unit="ETH"
        />
        {staking.networkYield !== null && (
          <Figure
            label="Network yield"
            value={formatYield(staking.networkYield)}
            unit="/ yr"
          />
        )}
      </div>
      {parts && (
        <div className="mt-auto flex flex-col gap-3 pt-1">
          <div className={TYPE.label}>
            Staked ETH by liquid staking protocol
          </div>
          <div
            role="img"
            aria-label={`Staked ETH: ${parts.map((p) => `${p.name} ${formatShare(p.share)}`).join(', ')}`}
            className="flex h-4 gap-[2px]"
          >
            {parts.map((part) => (
              <span
                key={part.key}
                className="h-full min-w-[2px] transition-opacity duration-150 first:rounded-l-[4px] last:rounded-r-[4px]"
                style={{
                  width: `${part.share * 100}%`,
                  backgroundColor: part.color,
                  opacity: focus === null || focus === part.key ? 1 : 0.3,
                }}
              />
            ))}
          </div>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {parts.map((part) => (
              <li
                key={part.key}
                className="flex items-center gap-1.5 whitespace-nowrap"
                onPointerEnter={() => setFocus(part.key)}
                onPointerLeave={() => setFocus(null)}
              >
                <span className="flex items-center gap-1.5 font-medium text-label-value-12 text-primary">
                  <ChartDataIndicator
                    type={{ shape: 'square' }}
                    backgroundColor={part.color}
                  />
                  {part.icon && (
                    <img
                      src={part.icon}
                      alt=""
                      width={14}
                      height={14}
                      className="size-3.5 rounded-full"
                    />
                  )}
                  {part.name}
                </span>
                <span className="font-medium text-label-value-12 tabular-nums">
                  {formatShare(part.share)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Tile>
  )
}

/**
 * The stake split across the protocols, the rest as "Other stakers". None
 * unless every tracked protocol has a share of the tile's day's stake, since
 * a missing one would land in "Other stakers".
 */
function getParts(
  entries: LiquidStakingOverview['entries'],
  timestamp: number,
  colorOf: Map<string, string>,
): Part[] | undefined {
  const protocols: Part[] = []
  for (const entry of entries) {
    const share = entry.stakedEthShare
    if (!share) {
      if (entry.isTracked) return undefined
      continue
    }
    if (share.timestamp !== timestamp) return undefined
    protocols.push({
      key: entry.id,
      name: entry.shortName ?? entry.name,
      share: share.value,
      color: colorOf.get(entry.id) ?? 'var(--secondary)',
      icon: entry.icon,
    })
  }
  if (protocols.length === 0) return undefined
  protocols.sort((a, b) => b.share - a.share)
  const other = 1 - protocols.reduce((sum, p) => sum + p.share, 0)
  if (other < 0) return undefined
  return other > 0
    ? [
        ...protocols,
        { key: 'other', name: 'Other stakers', share: other, color: OTHER },
      ]
    : protocols
}
