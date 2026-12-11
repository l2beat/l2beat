import { type CSSProperties, useMemo, useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { RoundedWarningIcon } from '~/icons/RoundedWarning'
import type { LiquidStakingOverview } from '~/server/features/defi/liquid-staking/getLiquidStakingOverview'
import {
  type EconomicsRange,
  sliceRange,
  summarize,
} from '~/server/features/eth-supply/supplyWindow'
import type { EthSupplyOverview } from '~/server/features/eth-supply/types'
import { formatTimestamp } from '~/utils/dates'
import { LiquidStakingSection } from '../defi/LiquidStakingSection'
import { ProjectSection } from '../ProjectSection'
import type { ProjectSectionProps } from '../types'
import { BurnRateTile, OffsetTile } from './BurnTiles'
import { changePeriod, RANGE_OPTIONS, rangeLabel } from './economics'
import { FlowsTile } from './FlowsTile'
import { PriceTile } from './PriceTile'
import { RecordsTile } from './RecordsTile'
import { StakingTile } from './StakingTile'
import { SupplyTile } from './SupplyTile'
import type { TileArea } from './ui'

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
 * flows with records and price on their left, staking across the bottom.
 */
const ARRANGEMENTS: Record<string, TileArea[][]> = {
  '--areas-1': [
    ['supply'],
    ['offset'],
    ['rate'],
    ['flows'],
    ['records'],
    ['price'],
    ['staking'],
  ],
  '--areas-2': [
    ['supply', 'supply'],
    ['offset', 'records'],
    ['rate', 'rate'],
    ['flows', 'flows'],
    ['price', 'staking'],
  ],
  '--areas-3': [
    ['supply', 'supply', 'offset'],
    ['supply', 'supply', 'rate'],
    ['records', 'flows', 'flows'],
    ['price', 'flows', 'flows'],
    ['staking', 'staking', 'staking'],
  ],
}

const BENTO_STYLE = Object.fromEntries(
  Object.entries(ARRANGEMENTS).map(([name, rows]) => [
    name,
    rows.map((row) => `"${row.join(' ')}"`).join(' '),
  ]),
) as CSSProperties

const BENTO_CLASS_NAME =
  'grid grid-cols-1 gap-px border-divider border-y bg-divider [grid-template-areas:var(--areas-1)] @min-[600px]/economics:grid-cols-2 @min-[600px]/economics:[grid-template-areas:var(--areas-2)] @min-[740px]/economics:grid-cols-3 @min-[740px]/economics:[grid-template-areas:var(--areas-3)]'

export function EconomicsSection({
  ethSupply,
  liquidStaking,
  ...sectionProps
}: EconomicsSectionProps) {
  const [range, setRange] = useState<EconomicsRange>('max')
  const { days } = ethSupply
  const windowDays = useMemo(() => sliceRange(days, range), [days, range])
  const summary = useMemo(() => summarize(windowDays), [windowDays])
  const summary30d = useMemo(() => summarize(sliceRange(days, '30d')), [days])
  const label = rangeLabel(range, windowDays)
  const last = days.at(-1)

  return (
    <ProjectSection
      {...sectionProps}
      // The cells run to the card's bottom edge, unless liquid staking follows
      className={liquidStaking ? undefined : 'pb-0 md:pb-0'}
    >
      <div className="@container/economics flex flex-col gap-4">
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
          <div className={BENTO_CLASS_NAME} style={BENTO_STYLE}>
            <SupplyTile
              area="supply"
              days={windowDays}
              netIssuance={[
                {
                  label: `Net issuance, ${summary30d.days} days`,
                  rate: summary30d.annualizedRate,
                },
                ...(range !== '30d'
                  ? [
                      {
                        label: `Net issuance, ${label}`,
                        rate: summary.annualizedRate,
                      },
                    ]
                  : []),
              ]}
            />
            <OffsetTile area="offset" summary={summary} rangeLabel={label} />
            <BurnRateTile area="rate" summary={summary} rangeLabel={label} />
            <FlowsTile area="flows" days={windowDays} rangeLabel={label} />
            <RecordsTile area="records" records={ethSupply.records} />
            <PriceTile
              area="price"
              days={windowDays}
              rangeLabel={label}
              changePeriod={changePeriod(range, windowDays)}
            />
            <StakingTile
              area="staking"
              staking={ethSupply.staking}
              liquidStaking={liquidStaking}
            />
          </div>
        </div>
      </div>
      {liquidStaking && (
        <LiquidStakingSection
          id="liquid-staking"
          title="Liquid staking"
          nested
          sectionOrder={undefined}
          entries={liquidStaking.entries}
        />
      )}
    </ProjectSection>
  )
}
