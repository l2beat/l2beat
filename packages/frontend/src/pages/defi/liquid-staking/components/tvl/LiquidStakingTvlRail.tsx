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
import type { CompleteTvlBreakdown } from '~/server/features/defi/liquid-staking/liquidStakingTvlBreakdown'
import { formatPercent } from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'
import { formatCompanyName, formatEthStaked } from '../../liquidStakingMetrics'
import {
  COMPANY_COLOR,
  getCompanyNote,
  StakingCompaniesCredit,
  StakingCompanyDetails,
} from '../StakingCompanies'
import { CompaniesVariantSwitcher } from './companiesVariant'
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
  companyColors,
  onlyOthers = false,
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
  /** PREVIEW ONLY: each company's layer colour, when the chart draws them. */
  companyColors?: Record<string, string>
  /** PREVIEW ONLY: in the Other stakers view, the list leaves out the protocols. */
  onlyOthers?: boolean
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
  const companies = latest && stakingCompanies ? stakingCompanies.companies : []
  const companySegments = latest
    ? fitCompanies(companies, shareOf(latest.others, latest.staked) ?? 0)
    : []
  // PREVIEW ONLY: with the companies drawn, one list, Other stakers ticking
  // the companies and the rest together.
  const othersLayer = layers.find((layer) => layer.role === 'others')
  const othersOn =
    !isToggleable || !othersLayer || visibleKeys.includes(othersLayer.key)
  const colorOf = (company: StakingCompanyShare) =>
    companyColors?.[company.id] ?? COMPANY_COLOR
  const restShare = Math.max(
    (latest ? (shareOf(latest.others, latest.staked) ?? 0) : 0) -
      companySegments.reduce((sum, company) => sum + company.barShare, 0),
    0,
  )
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
            totalLabel="ETH supply"
            showNotStaked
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
            hidden={onlyOthers}
            onClick={onToggleAll}
            className="cursor-pointer font-medium text-[11px] text-secondary leading-none transition-colors hover:text-primary max-lg:hidden"
          >
            {showAllSelected ? 'Hide protocols' : 'Show protocols'}
          </button>
        </div>

        {latest && (
          <ShareBar
            label={`Staked ETH breakdown: ${formatShare(latest.liquid, latest.staked)} liquid staking, ${formatShare(latest.others, latest.staked)} other stakers${companySegments.length > 0 ? `, of which ${companySegments.map((company) => `${formatCompanyName(company)} ${formatPercent(company.barShare)}${company.token ? ` outside ${company.token.name}` : ''}`).join(', ')}` : ''}`}
            layers={protocolLayers}
            companies={companySegments}
            colorOf={colorOf}
            latest={latest}
            total={latest.staked}
            totalLabel="staked ETH"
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
            {!onlyOthers && protocolLayers.map(renderRow)}
            {companyColors && (
              <div
                className={cn(
                  !onlyOthers &&
                    'lg:mt-0.5 lg:border-divider lg:border-t lg:pt-1',
                )}
              >
                {othersLayer && renderRow(othersLayer)}
                <div
                  className="ml-1.5 flex flex-col gap-0.5 border-divider border-l pl-2.5"
                  aria-label="Other stakers"
                >
                  {companies.map((company) => (
                    <ShareRow
                      key={company.id}
                      active={othersOn}
                      swatch={
                        <Swatch style={{ backgroundColor: colorOf(company) }} />
                      }
                      label={<CompanyLabel company={company} />}
                      value={
                        inChosenUnit?.staked != null
                          ? company.stakedEthShare * inChosenUnit.staked
                          : null
                      }
                      unit={unit}
                      share={formatPercent(company.stakedEthShare)}
                    />
                  ))}
                  <ShareRow
                    active={othersOn}
                    swatch={
                      <Swatch
                        className="border border-dashed"
                        style={{
                          backgroundColor: OTHER_STAKED_COLOR,
                          borderColor: 'var(--secondary)',
                        }}
                      />
                    }
                    label="Rest"
                    value={
                      inChosenUnit?.staked != null
                        ? restShare * inChosenUnit.staked
                        : null
                    }
                    unit={unit}
                    share={formatPercent(restShare)}
                  />
                </div>
              </div>
            )}
          </div>
          {!companyColors && (
            <div
              className={cn(
                ROW_GROUP,
                'lg:mt-0.5 lg:border-divider lg:border-t lg:pt-1',
                // In the two-column grid the companies stay under their row.
                companies.length > 0 && 'md:max-lg:col-start-1 md:max-lg:flex',
              )}
            >
              {layers
                .filter((layer) => layer.role !== 'protocol')
                .map(renderRow)}
              {companies.length > 0 && (
                <div
                  className="ml-1.5 flex flex-col gap-0.5 border-divider border-l pl-2.5"
                  aria-label="Largest staking companies"
                >
                  {companies.map((company) => (
                    <ShareRow
                      key={company.id}
                      swatch={
                        <Swatch style={{ backgroundColor: COMPANY_COLOR }} />
                      }
                      label={<CompanyLabel company={company} />}
                      value={
                        inChosenUnit?.staked != null
                          ? company.stakedEthShare * inChosenUnit.staked
                          : null
                      }
                      unit={unit}
                      share={formatPercent(company.stakedEthShare)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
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
 * The protocols, then the companies' parts outside their tokens among the
 * other stakers, then the rest of them (and, of the supply, what isn't
 * staked), as shares of `total`. Each slice names itself in a tooltip.
 */
function ShareBar({
  label,
  layers,
  companies = [],
  colorOf = () => COMPANY_COLOR,
  latest,
  total,
  totalLabel,
  showNotStaked = false,
}: {
  label: string
  layers: TvlLayer[]
  /** As shares of `total`. */
  companies?: CompanySegment[]
  colorOf?: (company: CompanySegment) => string
  latest: CompleteTvlBreakdown
  total: number
  /** What the shares are of, e.g. "staked ETH". */
  totalLabel: string
  showNotStaked?: boolean
}) {
  const companiesEth = companies.reduce(
    (sum, company) => sum + company.barShare * total,
    0,
  )
  const slice = (name: ReactNode, value: number | null | undefined) =>
    value != null && (
      <SliceDetails
        name={name}
        value={value}
        share={value / total}
        totalLabel={totalLabel}
      />
    )
  const rest = latest.others - companiesEth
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
          details={slice(layer.label, layer.value(latest))}
        />
      ))}
      {companies.map((company) => (
        <Segment
          key={company.id}
          share={company.barShare}
          color={colorOf(company)}
          details={
            <StakingCompanyDetails
              company={company}
              barShare={company.barShare}
            />
          }
        />
      ))}
      <Segment
        share={shareOf(rest, total)}
        color={OTHER_STAKED_COLOR}
        details={slice(
          companies.length > 0 ? 'Rest of other stakers' : 'Other stakers',
          rest,
        )}
      />
      {showNotStaked && (
        <Segment
          share={shareOf(latest.notStaked, total)}
          color="var(--surface-secondary)"
          details={slice('Not staked', latest.notStaked)}
        />
      )}
    </div>
  )
}

/** A slice's tooltip: its name, its ETH and its share. */
function SliceDetails({
  name,
  value,
  share,
  totalLabel,
}: {
  name: ReactNode
  /** In ETH. */
  value: number
  share: number
  totalLabel: string
}) {
  return (
    <>
      <div className="font-medium">{name}</div>
      <p className="mt-1">
        {formatEthStaked(value)}: {formatPercent(share)} of {totalLabel}
      </p>
    </>
  )
}

interface CompanySegment extends StakingCompanyShare {
  /**
   * Of the ETH staked, its part outside its token, cut to the room the
   * other stakers leave.
   */
  barShare: number
}

/**
 * The largest first, each part outside its token cut to the room still left
 * among the other stakers, as their data and ours are not read at the same
 * moment. A token has its own segment, so none is counted twice.
 */
function fitCompanies(
  companies: StakingCompanyShare[],
  room: number,
): CompanySegment[] {
  const fitted: CompanySegment[] = []
  let left = room
  for (const company of companies) {
    if (left <= 0) break
    if (company.outsideTokenShare <= 0) continue
    const barShare = Math.min(company.outsideTokenShare, left)
    fitted.push({ ...company, barShare })
    left -= barShare
  }
  return fitted
}

/** The name, with what it is and its stake in a tooltip. */
function CompanyLabel({ company }: { company: StakingCompanyShare }) {
  const note = getCompanyNote(company)
  return (
    <Tooltip>
      <TooltipTrigger className="-my-0.5 truncate py-0.5 text-left">
        {formatCompanyName(company)}
        {note && <span className="font-normal"> {note}</span>}
      </TooltipTrigger>
      <TooltipContent className="max-w-72">
        <StakingCompanyDetails company={company} />
      </TooltipContent>
    </Tooltip>
  )
}

function Segment({
  share,
  color,
  details,
}: {
  share: number | undefined
  color: string
  /** Shown in a tooltip on hover or tap. */
  details?: ReactNode
}) {
  if (!share || share <= 0) return null
  const segment = (
    <div
      className="h-full"
      style={{ width: `${share * 100}%`, backgroundColor: color }}
    />
  )
  if (!details) return segment
  return (
    <Tooltip>
      <TooltipTrigger asChild>{segment}</TooltipTrigger>
      <TooltipContent className="max-w-72">{details}</TooltipContent>
    </Tooltip>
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
