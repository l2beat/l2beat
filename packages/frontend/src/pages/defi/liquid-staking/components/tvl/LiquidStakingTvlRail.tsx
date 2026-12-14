import { formatCurrency } from '@l2beat/shared-pure'
import type { ReactNode } from 'react'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import type { ChartUnit } from '~/components/chart/types'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { trackScrollFades } from '~/components/ScrollWithGradient'
import { useBreakpoint } from '~/hooks/useBreakpoint'
import { CheckIcon } from '~/icons/Check'
import type {
  StakingCompanies,
  StakingCompanyShare,
} from '~/server/features/defi/liquid-staking/getStakingCompanies'
import type {
  CompleteTvlBreakdown,
  TvlBreakdown,
} from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { formatPercent } from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'
import {
  COMPANY_COLOR,
  getCompanyNote,
  StakingCompaniesCredit,
  StakingCompanyDetails,
} from '../StakingCompanies'
import {
  CompaniesVariantSwitcher,
  useCompaniesVariant,
} from './companiesVariant'
import { formatShare, shareOf } from './liquidStakingTvlFormat'
import { inUnit, type TvlLayer } from './liquidStakingTvlLayers'

const OTHER_STAKED_COLOR =
  'color-mix(in oklab, var(--secondary) 50%, transparent)'
/**
 * Rows of the staked breakdown. Under the chart they join the list's grid;
 * beside it they scroll, inset so the rows' hover fill isn't cut, with the
 * scrollbar's room kept in every group so the values line up.
 */
const ROW_GROUP =
  'flex flex-col gap-0.5 md:max-lg:contents lg:-mx-1.5 lg:overflow-y-auto lg:px-1.5 lg:scrollbar-gutter-stable'

export function LiquidStakingTvlRail({
  layers,
  latest,
  stakingCompanies,
  unit,
  visibleKeys,
  showAllSelected,
  onToggleLayer,
  onToggleAll,
}: {
  /** The Staked view's layers, whatever the view. */
  layers: TvlLayer[]
  /** In ETH. */
  latest: CompleteTvlBreakdown | undefined
  /** The largest stakers outside the protocols, part of Other stakers. */
  stakingCompanies: StakingCompanies | undefined
  unit: ChartUnit
  visibleKeys: string[]
  showAllSelected: boolean
  onToggleLayer: (layer: TvlLayer) => void
  onToggleAll: () => void
}) {
  // Below lg the chart's legend toggles the layers, so the rows only show
  // the numbers.
  const breakpoint = useBreakpoint()
  const isToggleable =
    breakpoint === undefined || ['lg', 'xl', '2xl'].includes(breakpoint)
  const inChosenUnit = latest && inUnit(latest, unit)
  const protocolLayers = layers.filter((layer) => layer.role === 'protocol')
  const liquidColors = protocolLayers.slice(0, 3).map((layer) => layer.fill)
  const companies =
    latest && stakingCompanies
      ? fitCompanies(
          stakingCompanies.companies,
          shareOf(latest.others, latest.staked) ?? 0,
        )
      : []
  // PREVIEW ONLY: which way the companies are shown, chosen on the page.
  const variant = useCompaniesVariant()
  const ranked = variant === 'ranked' || variant === 'ranked-bars'
  const othersLayer = layers.find((layer) => layer.role === 'others')
  // Unticking Other stakers takes the companies out with it.
  const othersOn =
    !isToggleable || !othersLayer || visibleKeys.includes(othersLayer.key)
  const renderRow = (layer: TvlLayer) => (
    <ShareRow
      key={layer.key}
      active={!isToggleable || visibleKeys.includes(layer.key)}
      onClick={isToggleable ? () => onToggleLayer(layer) : undefined}
      swatch={
        isToggleable ? (
          <CheckSwatch
            checked={visibleKeys.includes(layer.key)}
            fill={layer.fill}
            stroke={layer.stroke}
            dashed={!!layer.strokeDasharray}
          />
        ) : (
          <Swatch
            className={cn(
              layer.stroke && 'border',
              layer.strokeDasharray && 'border-dashed',
            )}
            style={{ backgroundColor: layer.fill, borderColor: layer.stroke }}
          />
        )
      }
      label={layer.label}
      value={inChosenUnit && layer.value(inChosenUnit)}
      unit={unit}
      share={formatShare(latest && layer.value(latest), latest?.staked)}
    />
  )
  // Flat stripes in the bar's order: a blend turns into its middle colour
  // at this size.
  const liquidSwatch =
    liquidColors.length > 1
      ? `linear-gradient(to right, ${liquidColors
          .map((color, i) => {
            const step = 100 / liquidColors.length
            return `${color} ${i * step}% ${(i + 1) * step}%`
          })
          .join(', ')})`
      : (liquidColors[0] ?? 'var(--brand)')

  return (
    <div className="flex min-w-0 flex-col gap-4 border-divider p-4 max-lg:order-last max-lg:border-t md:px-6 md:py-5 lg:border-r">
      {latest && latest.supply !== null && (
        <div>
          <Heading>ETH supply share</Heading>
          <ShareBar
            label={`ETH supply breakdown: ${formatShare(latest.liquid, latest.supply)} liquid staking, ${formatShare(latest.others, latest.supply)} other stakers, ${formatShare(latest.notStaked, latest.supply)} not staked`}
            layers={protocolLayers}
            latest={latest}
            total={latest.supply}
          />
          <div className="mt-2 flex flex-col gap-0.5">
            <ShareRow
              swatch={<Swatch style={{ background: liquidSwatch }} />}
              label="Liquid staking"
              value={inChosenUnit?.liquid}
              unit={unit}
              share={formatShare(latest.liquid, latest.supply)}
            />
            <ShareRow
              swatch={
                <Swatch style={{ backgroundColor: OTHER_STAKED_COLOR }} />
              }
              label="Other stakers"
              value={inChosenUnit?.others}
              unit={unit}
              share={formatShare(latest.others, latest.supply)}
            />
            <ShareRow
              swatch={<Swatch className="bg-surface-secondary" />}
              label="Not staked"
              value={inChosenUnit?.notStaked}
              unit={unit}
              share={formatShare(latest.notStaked, latest.supply)}
            />
          </div>
        </div>
      )}

      <div className="flex flex-col border-divider border-t pt-3 lg:min-h-0 lg:flex-1">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Heading className="mb-0">Staked ETH share</Heading>
          <button
            type="button"
            onClick={onToggleAll}
            className="cursor-pointer font-medium text-[11px] text-secondary leading-none transition-colors hover:text-primary max-lg:hidden"
          >
            {showAllSelected ? 'Hide protocols' : 'Show protocols'}
          </button>
        </div>

        {ranked && latest ? (
          <RankedBreakdown
            latest={latest}
            inChosenUnit={inChosenUnit}
            unit={unit}
            protocolLayers={protocolLayers}
            othersRow={othersLayer && renderRow(othersLayer)}
            companies={companies}
            othersOn={othersOn}
            isToggleable={isToggleable}
            renderRow={renderRow}
            withMeters={variant === 'ranked-bars'}
          />
        ) : (
          <>
            {latest && (
              <ShareBar
                label={`Staked ETH breakdown: ${formatShare(latest.liquid, latest.staked)} liquid staking, ${formatShare(latest.others, latest.staked)} other stakers${companies.length > 0 ? `, of which ${companies.map((company) => `${company.name} ${formatPercent(company.share)}`).join(', ')}` : ''}`}
                layers={protocolLayers}
                companies={companies}
                latest={latest}
                total={latest.staked}
              />
            )}
            <div className="mt-2 flex flex-col gap-0.5 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-8 lg:min-h-0 lg:flex-1">
              {/* Beside the chart, the protocols fill the height the chart sets
              and scroll in it, so adding one doesn't stretch the card. With
              no height of their own (basis 0), they never set it. */}
              <div
                ref={trackScrollFades}
                className={cn(ROW_GROUP, 'lg:min-h-24 lg:flex-1 lg:basis-0')}
              >
                {protocolLayers.map(renderRow)}
                {variant === 'grouped' && (
                  <div className="lg:mt-0.5 lg:border-divider lg:border-t lg:pt-1">
                    {othersLayer && renderRow(othersLayer)}
                    {companies.length > 0 && (
                      <CompanyRows
                        companies={companies}
                        inChosenUnit={inChosenUnit}
                        unit={unit}
                        dimmed={!othersOn}
                      />
                    )}
                  </div>
                )}
              </div>
              {variant !== 'grouped' && (
                <div
                  className={cn(
                    ROW_GROUP,
                    'lg:mt-0.5 lg:border-divider lg:border-t lg:pt-1',
                    // In the two-column grid the companies stay under their row.
                    companies.length > 0 &&
                      'md:max-lg:col-start-1 md:max-lg:flex',
                  )}
                >
                  {layers
                    .filter((layer) => layer.role !== 'protocol')
                    .map(renderRow)}
                  {companies.length > 0 && (
                    <div
                      className="ml-1.5 flex flex-col gap-0.5 border-divider border-l pl-2.5"
                      aria-label="Largest companies among other stakers"
                    >
                      {companies.map((company) => (
                        <ShareRow
                          key={company.id}
                          swatch={
                            <Swatch
                              style={{ backgroundColor: COMPANY_COLOR }}
                            />
                          }
                          label={<CompanyLabel company={company} />}
                          value={
                            inChosenUnit?.staked != null
                              ? company.share * inChosenUnit.staked
                              : null
                          }
                          unit={unit}
                          share={formatPercent(company.share)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
        {stakingCompanies && companies.length > 0 && (
          <StakingCompaniesCredit
            stakingCompanies={stakingCompanies}
            className="mt-2"
          />
        )}
      </div>
      <CompaniesVariantSwitcher />
    </div>
  )
}

function Heading({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-2 font-semibold text-[11px] text-secondary uppercase leading-none tracking-[0.06em]',
        className,
      )}
    >
      {children}
    </div>
  )
}

/**
 * The protocols, then the companies among the other stakers, then the rest
 * of them, as shares of `total`.
 */
function ShareBar({
  label,
  layers,
  companies = [],
  latest,
  total,
}: {
  label: string
  layers: TvlLayer[]
  /** As shares of `total`. */
  companies?: CompanyShare[]
  latest: CompleteTvlBreakdown
  total: number
}) {
  const othersShare = shareOf(latest.others, total)
  const companiesShare = companies.reduce(
    (sum, company) => sum + company.share,
    0,
  )
  return (
    <div
      className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-surface-secondary"
      role="img"
      aria-label={label}
    >
      {layers.map((layer) => (
        <Segment
          key={layer.key}
          share={shareOf(layer.value(latest), total)}
          color={layer.fill}
        />
      ))}
      {companies.map((company) => (
        <Tooltip key={company.id}>
          <TooltipTrigger asChild>
            <div
              className="h-full"
              style={{
                width: `${company.share * 100}%`,
                backgroundColor: COMPANY_COLOR,
              }}
            />
          </TooltipTrigger>
          <TooltipContent className="max-w-72">
            <StakingCompanyDetails company={company} share={company.share} />
          </TooltipContent>
        </Tooltip>
      ))}
      <Segment
        share={
          othersShare !== undefined ? othersShare - companiesShare : undefined
        }
        color={OTHER_STAKED_COLOR}
      />
    </div>
  )
}

interface CompanyShare extends StakingCompanyShare {
  /** Of the ETH staked, cut to the room the other stakers leave. */
  share: number
}

/**
 * The largest first, each cut to the room still left among the other
 * stakers, as their data and ours are not read at the same moment.
 */
function fitCompanies(
  companies: StakingCompanyShare[],
  room: number,
): CompanyShare[] {
  const fitted: CompanyShare[] = []
  let left = room
  for (const company of companies) {
    if (left <= 0) break
    const share = Math.min(company.stakedEthShare, left)
    fitted.push({ ...company, share })
    left -= share
  }
  return fitted
}

/** The name, with what it is and how it is counted in a tooltip. */
function CompanyLabel({ company }: { company: CompanyShare }) {
  const note = getCompanyNote(company)
  return (
    <Tooltip>
      <TooltipTrigger className="-my-0.5 truncate py-0.5 text-left">
        {company.name}
        {note && <span className="font-normal"> {note}</span>}
      </TooltipTrigger>
      <TooltipContent className="max-w-72">
        <StakingCompanyDetails company={company} share={company.share} />
      </TooltipContent>
    </Tooltip>
  )
}

function Segment({
  share,
  color,
}: {
  share: number | undefined
  color: string
}) {
  if (!share || share <= 0) return null
  return (
    <div
      className="h-full"
      style={{ width: `${share * 100}%`, backgroundColor: color }}
    />
  )
}

function Swatch({
  className,
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span
      className={cn('size-2 shrink-0 rounded-[2px]', className)}
      style={style}
    />
  )
}

/**
 * A swatch that reads as a checkbox, so the rows show that they toggle
 * layers: filled and ticked when the layer is drawn, an empty outline when
 * it is hidden.
 */
function CheckSwatch({
  checked,
  fill,
  stroke,
  dashed,
}: {
  checked: boolean
  fill: string
  /** Set for the translucent layers, whose tick takes the text colour. */
  stroke: string | undefined
  dashed: boolean
}) {
  const edge = stroke ?? fill
  return (
    <span
      className={cn(
        'flex size-3.5 shrink-0 items-center justify-center rounded-[3px] border-[1.5px]',
        dashed && 'border-dashed',
      )}
      style={{
        borderColor: edge,
        backgroundColor: checked ? fill : 'transparent',
        color: stroke ? 'var(--primary)' : 'white',
      }}
    >
      {checked && <CheckIcon className="size-3" strokeWidth={2.5} />}
    </span>
  )
}

function ShareRow({
  swatch,
  label,
  value,
  unit,
  share,
  active = true,
  onClick,
}: {
  swatch: ReactNode
  label: ReactNode
  value: number | null | undefined
  unit: ChartUnit
  share: string | undefined
  active?: boolean
  onClick?: () => void
}) {
  // The box stays at full strength, so an unticked one stays visible.
  const dimmed = !active && 'opacity-50'
  const content = (
    <>
      <span className="flex min-w-0 items-center gap-1.5">
        {swatch}
        {/* The padding, taken back by the margin, keeps descenders inside
            the clip: at this line height they reach below the line. */}
        <span
          className={cn(
            '-my-0.5 truncate py-0.5 font-medium text-label-value-13 text-primary',
            dimmed,
          )}
        >
          {label}
        </span>
      </span>
      <span
        className={cn(
          'flex shrink-0 items-baseline gap-2 whitespace-nowrap tabular-nums',
          dimmed,
        )}
      >
        {value != null ? (
          <span className="font-semibold text-label-value-13 text-primary">
            {formatCurrency(value, unit)}
          </span>
        ) : (
          <NoDataBadge />
        )}
        {share !== undefined && (
          <span className="min-w-[38px] text-right font-medium text-label-value-12 text-secondary">
            {share}
          </span>
        )}
      </span>
    </>
  )
  if (!onClick) {
    return (
      <div className="flex items-center justify-between gap-2 py-1">
        {content}
      </div>
    )
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="-mx-1.5 flex w-[calc(100%+12px)] cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-1 text-left transition-colors hover:bg-surface-secondary"
    >
      {content}
    </button>
  )
}

// PREVIEW ONLY from here: the variants' own parts.

/** The companies indented under Other stakers, as in the PR. */
function CompanyRows({
  companies,
  inChosenUnit,
  unit,
  dimmed,
}: {
  companies: CompanyShare[]
  inChosenUnit: TvlBreakdown | undefined
  unit: ChartUnit
  dimmed: boolean
}) {
  return (
    <div
      className="ml-1.5 flex flex-col gap-0.5 border-divider border-l pl-2.5"
      aria-label="Largest companies among other stakers"
    >
      {companies.map((company) => (
        <CompanyRow
          key={company.id}
          company={company}
          inChosenUnit={inChosenUnit}
          unit={unit}
          active={!dimmed}
        />
      ))}
    </div>
  )
}

function CompanyRow({
  company,
  inChosenUnit,
  unit,
  active = true,
  boxed = false,
}: {
  company: CompanyShare
  inChosenUnit: TvlBreakdown | undefined
  unit: ChartUnit
  active?: boolean
  /** In the checkbox column of the protocols. */
  boxed?: boolean
}) {
  const swatch = <Swatch style={{ backgroundColor: COMPANY_COLOR }} />
  return (
    <ShareRow
      active={active}
      swatch={
        boxed ? (
          <span className="flex size-3.5 shrink-0 items-center justify-center">
            {swatch}
          </span>
        ) : (
          swatch
        )
      }
      label={<CompanyLabel company={company} />}
      value={
        inChosenUnit?.staked != null
          ? company.share * inChosenUnit.staked
          : null
      }
      unit={unit}
      share={formatPercent(company.share)}
    />
  )
}

type RankedItem =
  | { kind: 'protocol'; key: string; share: number; layer: TvlLayer }
  | { kind: 'company'; key: string; share: number; company: CompanyShare }

/**
 * The protocols and the companies in one ranking, in the bar and the list,
 * with the rest of the other stakers last and Other stakers as the checkbox
 * that takes them all out.
 */
function RankedBreakdown({
  latest,
  inChosenUnit,
  unit,
  protocolLayers,
  othersRow,
  companies,
  othersOn,
  isToggleable,
  renderRow,
  withMeters,
}: {
  latest: CompleteTvlBreakdown
  inChosenUnit: TvlBreakdown | undefined
  unit: ChartUnit
  protocolLayers: TvlLayer[]
  othersRow: ReactNode
  companies: CompanyShare[]
  othersOn: boolean
  isToggleable: boolean
  renderRow: (layer: TvlLayer) => ReactNode
  withMeters: boolean
}) {
  const total = latest.staked
  const items: RankedItem[] = [
    ...protocolLayers.map(
      (layer): RankedItem => ({
        kind: 'protocol',
        key: layer.key,
        share: shareOf(layer.value(latest), total) ?? 0,
        layer,
      }),
    ),
    ...(othersOn
      ? companies.map(
          (company): RankedItem => ({
            kind: 'company',
            key: company.id,
            share: company.share,
            company,
          }),
        )
      : []),
  ].sort((a, b) => b.share - a.share)
  const companiesShare = companies.reduce((sum, c) => sum + c.share, 0)
  const restShare = othersOn
    ? Math.max((shareOf(latest.others, total) ?? 0) - companiesShare, 0)
    : 0
  const maxShare = Math.max(...items.map((item) => item.share), restShare)
  // Faint bars behind the rows, the largest at full width, so the stakes
  // compare at a glance.
  const meter = (key: string, share: number, color: string, row: ReactNode) => (
    <div key={key} className="relative">
      {withMeters && maxShare > 0 && (
        <div
          className="-inset-x-1.5 pointer-events-none absolute inset-y-px rounded-md"
          style={{
            width: `calc(${(share / maxShare) * 100}% + 12px)`,
            backgroundColor: `color-mix(in oklab, ${color} 16%, transparent)`,
          }}
        />
      )}
      <div className="relative">{row}</div>
    </div>
  )

  return (
    <>
      <div
        className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-surface-secondary"
        role="img"
        aria-label={`Staked ETH breakdown: ${items
          .map(
            (item) =>
              `${item.kind === 'company' ? item.company.name : protocolName(item.layer)} ${formatPercent(item.share)}`,
          )
          .join(
            ', ',
          )}${restShare > 0 ? `, rest of other stakers ${formatPercent(restShare)}` : ''}`}
      >
        {items.map((item) =>
          item.kind === 'protocol' ? (
            <Segment
              key={item.key}
              share={item.share}
              color={item.layer.fill}
            />
          ) : (
            <Tooltip key={item.key}>
              <TooltipTrigger asChild>
                <div
                  className="h-full"
                  style={{
                    width: `${item.share * 100}%`,
                    backgroundColor: COMPANY_COLOR,
                  }}
                />
              </TooltipTrigger>
              <TooltipContent className="max-w-72">
                <StakingCompanyDetails
                  company={item.company}
                  share={item.share}
                />
              </TooltipContent>
            </Tooltip>
          ),
        )}
        <Segment share={restShare} color={OTHER_STAKED_COLOR} />
      </div>
      <div className="mt-2 flex flex-col gap-0.5 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-8 lg:min-h-0 lg:flex-1">
        <div
          ref={trackScrollFades}
          className={cn(ROW_GROUP, 'lg:min-h-24 lg:flex-1 lg:basis-0')}
        >
          {items.map((item) =>
            meter(
              item.key,
              item.share,
              item.kind === 'protocol' ? item.layer.fill : COMPANY_COLOR,
              item.kind === 'protocol' ? (
                renderRow(item.layer)
              ) : (
                <CompanyRow
                  company={item.company}
                  inChosenUnit={inChosenUnit}
                  unit={unit}
                  boxed={isToggleable}
                />
              ),
            ),
          )}
          {restShare > 0 &&
            meter(
              'rest',
              restShare,
              OTHER_STAKED_COLOR,
              <ShareRow
                swatch={
                  isToggleable ? (
                    <span className="flex size-3.5 shrink-0 items-center justify-center">
                      <Swatch style={{ backgroundColor: OTHER_STAKED_COLOR }} />
                    </span>
                  ) : (
                    <Swatch style={{ backgroundColor: OTHER_STAKED_COLOR }} />
                  )
                }
                label="Rest of other stakers"
                value={
                  inChosenUnit?.staked != null
                    ? restShare * inChosenUnit.staked
                    : null
                }
                unit={unit}
                share={formatPercent(restShare)}
              />,
            )}
        </div>
        <div
          className={cn(
            ROW_GROUP,
            'lg:mt-0.5 lg:border-divider lg:border-t lg:pt-1',
          )}
        >
          {othersRow}
        </div>
      </div>
    </>
  )
}

function protocolName(layer: TvlLayer) {
  return typeof layer.label === 'string' ? layer.label : layer.key
}
