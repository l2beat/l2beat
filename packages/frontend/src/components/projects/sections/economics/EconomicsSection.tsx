import { useMemo, useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { LiquidStakingOverview } from '~/server/features/defi/liquid-staking/getLiquidStakingOverview'
import type { EthSupplyOverview } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { ProjectSection } from '../ProjectSection'
import type { ProjectSectionProps } from '../types'
import { BurnRateTile, OffsetTile } from './BurnTiles'
import {
  type EconomicsRange,
  getFlowRows,
  RANGE_OPTIONS,
  rangeLabel,
  sliceRange,
  summarize,
} from './economics'
import { FlowsTile } from './FlowsTile'
import { LiquidStakingBlock } from './LiquidStakingBlock'
import { PriceTile } from './PriceTile'
import { RecordsTile } from './RecordsTile'
import { StakedShareTile } from './StakedShareTile'
import { StakingTile } from './StakingTile'
import { SupplyTile } from './SupplyTile'

export interface EconomicsSectionProps extends ProjectSectionProps {
  ethSupply: EthSupplyOverview
  /** Absent while DeFi pages are off */
  liquidStaking: LiquidStakingOverview | undefined
}

/*
 * One panel ruled into cells: the divider colour shows through the 1px gaps
 * between them, and every row of every arrangement is filled, so no gap
 * shows as a hole. The arrangement answers to the section's width, which
 * the page's sidebar and gutters leave anywhere from 330px to 1010px.
 *
 * From 600px, wide tiles span both columns and narrow ones pair up with a
 * neighbour of about their height; the burn rate has none, so it runs as a
 * band. From 740px, a zigzag: the supply with the burn on its right, the
 * flows with records and price on their left, staking with its share of
 * the supply on its right.
 */
const BENTO_CLASS_NAME =
  "grid grid-cols-1 gap-px border-divider border-y bg-divider [grid-template-areas:'hero'_'offset'_'rate'_'flows'_'records'_'price'_'staking'_'share'] @min-[600px]/economics:grid-cols-2 @min-[600px]/economics:[grid-template-areas:'hero_hero'_'offset_records'_'rate_rate'_'flows_flows'_'staking_staking'_'share_price'] @min-[740px]/economics:grid-cols-3 @min-[740px]/economics:[grid-template-areas:'hero_hero_offset'_'hero_hero_rate'_'records_flows_flows'_'price_flows_flows'_'staking_staking_share']"

export function EconomicsSection({
  ethSupply,
  liquidStaking,
  ...sectionProps
}: EconomicsSectionProps) {
  const [range, setRange] = useState<EconomicsRange>('all')
  const { days } = ethSupply
  const windowDays = useMemo(() => sliceRange(days, range), [days, range])
  const summary = useMemo(() => summarize(windowDays), [windowDays])
  const summary30d = useMemo(() => summarize(sliceRange(days, '30d')), [days])
  const rows = useMemo(() => getFlowRows(windowDays), [windowDays])
  const label = rangeLabel(range, windowDays)
  const last = days.at(-1)

  return (
    <ProjectSection {...sectionProps} className="pb-0 md:pb-0">
      {/* Charts' server markup stretches to its box until measured, so its
          strokes keep their width and its text and dots stay hidden. */}
      <div className="@container/economics flex flex-col gap-4 [&_[data-unmeasured]_*]:[vector-effect:non-scaling-stroke] [&_[data-unmeasured]_circle]:invisible [&_[data-unmeasured]_text]:invisible">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-label-value-13 text-secondary">
            <span>
              Daily data through {last ? formatTimestamp(last.timestamp) : '–'}{' '}
              UTC
            </span>
            {ethSupply.isStale && (
              <span className="flex items-center gap-1">
                <RoundedWarningIcon className="size-3.5" sentiment="warning" />
                Delayed
              </span>
            )}
          </span>
          <RadioGroup
            name="ethSupplyRange"
            value={range}
            onValueChange={(v) => setRange(v as EconomicsRange)}
            aria-label="Range"
          >
            {RANGE_OPTIONS.map((option) => (
              <RadioGroupItem key={option.value} value={option.value}>
                {option.label}
              </RadioGroupItem>
            ))}
          </RadioGroup>
        </div>

        {/* The cells run to the card's edges under the header; its bottom
            corners clip them from md up, where the card is rounded. */}
        <div className="-mx-4 md:-mx-6">
          <div className={BENTO_CLASS_NAME}>
            <SupplyTile
              days={days}
              windowDays={windowDays}
              summary={summary}
              summary30d={summary30d}
              range={range}
            />
            <OffsetTile summary={summary} rangeLabel={label} />
            <BurnRateTile summary={summary} rangeLabel={label} />
            <FlowsTile rows={rows} rangeLabel={label} />
            <RecordsTile records={ethSupply.records} />
            <PriceTile days={windowDays} rangeLabel={label} />
            <StakingTile
              staking={ethSupply.staking}
              liquidStaking={liquidStaking}
              supply={last?.totalSupply ?? 0}
            />
            <StakedShareTile
              staking={ethSupply.staking}
              from={windowDays[0]?.timestamp ?? 0}
              supply={last?.totalSupply ?? 0}
              rangeLabel={label}
            />
          </div>
        </div>
      </div>
      {liquidStaking && <LiquidStakingBlock liquidStaking={liquidStaking} />}
    </ProjectSection>
  )
}
