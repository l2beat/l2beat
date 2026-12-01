import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { InfoIcon } from '~/icons/Info'
import type { LiquidStakingStatsEntry } from '~/server/features/defi/liquid-staking/getLiquidStakingEntries'
import {
  formatOperatorUnit,
  getLargestCompany,
  type LiquidStakingOperator,
  type LiquidStakingOperators,
  NAME_SOURCES,
  operatorUnitName,
} from '~/server/features/defi/liquid-staking/getLiquidStakingOperators'
import type { LiquidStakingEthStaked } from '~/server/features/defi/liquid-staking/getLiquidStakingSummary'
import type {
  StakingCompanies,
  StakingCompanyShare,
} from '~/server/features/defi/liquid-staking/getStakingCompanies'
import { formatPercent } from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { generateAccessibleColors } from '~/utils/generateColors'
import {
  CONSENSUS_THRESHOLDS,
  ETH_STAKED_TITLE,
  ETH_STAKED_TOOLTIP,
  formatEthStaked,
  formatEthStakedWithUsd,
  STAKED_ETH_BAR_NOTE,
  STAKED_ETH_BAR_SOURCE,
} from '../liquidStakingMetrics'

const OTHER_STAKERS_LABEL = 'Other stakers'
/** One neutral colour for every company: the protocols keep the colours. */
const COMPANY_COLOR = 'var(--secondary)'
const STAKALYTICS_URL = 'https://pintail.xyz/staking/treemap/'
const LIDO_ID = 'lido'
/** The block under the pointer keeps its colour while the rest of the bar fades. */
const HIGHLIGHT_ON_HOVER =
  'transition-opacity group-hover/bar:opacity-40 hover:opacity-100'
/** Marks a share read from a token's supply rather than from validators. */
const TOKEN_SHARE_HATCH =
  'repeating-linear-gradient(135deg, transparent 0 3px, rgb(255 255 255 / 0.45) 3px 5px)'

interface Segment {
  id: string
  name: string
  share: number
  color: string
  operators?: LiquidStakingOperators
}

/** A company's block, as wide as the room the protocols leave allows. */
interface CompanyBlock extends StakingCompanyShare {
  share: number
}

type StakedEthBarEntry = Pick<
  LiquidStakingStatsEntry,
  'id' | 'name' | 'shortName' | 'stakedEthShare' | 'operators'
>

/** The liquid staking page's card: the ETH staked over its split. */
export function StakedEthBreakdown({
  entries,
  ethStaked,
  companies,
}: {
  entries: StakedEthBarEntry[]
  ethStaked: LiquidStakingEthStaked
  companies?: StakingCompanies
}) {
  return (
    <PrimaryCard className="max-md:border-divider max-md:border-b md:mt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <div className="flex items-center gap-1.5">
          <h2 className="font-semibold text-heading-20 leading-6 tracking-[-0.01em]">
            {ETH_STAKED_TITLE}
          </h2>
          <Tooltip>
            <TooltipTrigger className="translate-y-px">
              <InfoIcon className="size-3.5" />
            </TooltipTrigger>
            <TooltipContent className="max-w-80">
              <p>
                {ETH_STAKED_TOOLTIP} The bar splits it between the liquid
                staking protocols below and the largest companies that stake.
              </p>
              <p className="mt-2">{STAKED_ETH_BAR_SOURCE}</p>
              <p className="mt-2">{STAKED_ETH_BAR_NOTE}</p>
            </TooltipContent>
          </Tooltip>
        </div>
        <p className="text-label-value-14 text-secondary">
          <span className="font-semibold text-primary">
            {formatEthStakedWithUsd(ethStaked.value, ethStaked.valueUsd)}
          </span>{' '}
          as of {formatTimestamp(ethStaked.timestamp, { mode: 'date' })}
        </p>
      </div>
      <StakedEthBar
        entries={entries}
        ethStaked={ethStaked}
        companies={companies}
      />
    </PrimaryCard>
  )
}

/**
 * The share of staked ETH of each protocol on one bar, marked where a share
 * of stake starts to matter, with a legend and the ETH each mark takes.
 */
export function StakedEthBar({
  entries,
  ethStaked,
  companies,
  className,
}: {
  className?: string
  /** In the order of the page's charts, so each colour matches its line. */
  entries: StakedEthBarEntry[]
  ethStaked: LiquidStakingEthStaked
  /** The largest stakers outside the protocols, after them on the bar. */
  companies?: StakingCompanies
}) {
  // Colours by position in the full list, as the charts pick them.
  const colors = generateAccessibleColors(entries.length)
  // Protocols whose validators we can read are sized by those validators'
  // balance, so the slice equals the sum of its operators; the rest by the ETH
  // their token stands for.
  const segments: Segment[] = entries
    .flatMap((entry, i) => {
      const share =
        entry.operators?.stakedEthShare ?? entry.stakedEthShare?.value
      return share !== undefined
        ? [
            {
              id: entry.id,
              name: entry.shortName ?? entry.name,
              share,
              color: colors[i] ?? 'var(--secondary)',
              operators: entry.operators,
            },
          ]
        : []
    })
    // Lido always starts the bar; the rest keep the charts' order.
    .sort((a, b) => Number(b.id === LIDO_ID) - Number(a.id === LIDO_ID))
  const trackedShare = Math.min(
    segments.reduce((sum, segment) => sum + segment.share, 0),
    1,
  )
  const companyBlocks = fitCompanies(
    companies?.companies ?? [],
    1 - trackedShare,
  )
  const otherShare = Math.max(
    0,
    1 -
      trackedShare -
      companyBlocks.reduce((sum, company) => sum + company.share, 0),
  )

  return (
    <div className={className}>
      <StakeBar
        segments={segments}
        companies={companyBlocks}
        otherShare={otherShare}
      />

      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-label-value-13">
        {segments.map((segment) => (
          <LegendItem
            key={segment.id}
            color={segment.color}
            name={segment.name}
            share={segment.share}
            detail={
              segment.operators
                ? formatOperatorUnit(
                    segment.operators.unit,
                    segment.operators.operatorCount,
                  )
                : 'validators unknown'
            }
          />
        ))}
        {companyBlocks.map((company) => (
          <LegendItem
            key={company.id}
            color={COMPANY_COLOR}
            name={company.name}
            share={company.share}
            detail={company.kind}
          />
        ))}
        <LegendItem
          color="var(--surface-tertiary)"
          name={OTHER_STAKERS_LABEL}
          share={otherShare}
          muted
        />
      </ul>

      <OperatorsNote segments={segments} />
      {companies && companyBlocks.length > 0 && (
        <CompaniesNote timestamp={companies.timestamp} />
      )}

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 border-divider border-t pt-3 text-label-value-13">
        {CONSENSUS_THRESHOLDS.map((threshold) => (
          <li key={threshold.fraction}>
            <Tooltip>
              <TooltipTrigger className="flex items-center gap-1.5 text-left">
                <span className="font-bold text-primary">
                  {threshold.fraction}
                </span>
                <span className="font-medium">{threshold.title}</span>
                <span className="whitespace-nowrap text-secondary">
                  {formatEthStaked(ethStaked.value * threshold.share)}
                </span>
                <InfoIcon className="size-3" />
              </TooltipTrigger>
              <TooltipContent className="max-w-72">
                {threshold.description}
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StakeBar({
  segments,
  companies,
  otherShare,
}: {
  segments: Segment[]
  companies: CompanyBlock[]
  otherShare: number
}) {
  const label = [
    ...segments.map(
      (segment) => `${segment.name} ${formatPercent(segment.share)}`,
    ),
    ...companies.map(
      (company) => `${company.name} ${formatPercent(company.share)}`,
    ),
    `${OTHER_STAKERS_LABEL} ${formatPercent(otherShare)}`,
  ].join(', ')

  return (
    // The labels sit above the bar; the marks run through it.
    <div className="relative mt-3 pt-6">
      <div
        role="img"
        aria-label={`Share of staked ETH: ${label}`}
        className="group/bar flex h-3 w-full overflow-hidden rounded bg-surface-tertiary"
      >
        {segments.map((segment) =>
          segment.operators ? (
            <OperatorSegments
              key={segment.id}
              segment={segment}
              operators={segment.operators}
            />
          ) : (
            <Tooltip key={segment.id}>
              <TooltipTrigger
                asChild
                disabledOnTouch
                aria-label={`${segment.name}: ${formatPercent(segment.share)}`}
              >
                <div
                  className={cn(
                    'h-full border-surface-primary border-r last:border-r-0',
                    HIGHLIGHT_ON_HOVER,
                  )}
                  style={{
                    width: `${segment.share * 100}%`,
                    backgroundColor: segment.color,
                    backgroundImage: TOKEN_SHARE_HATCH,
                  }}
                />
              </TooltipTrigger>
              <TooltipContent className="max-w-72">
                <p>
                  {segment.name}: {formatPercent(segment.share)} of staked ETH
                </p>
                <p className="text-secondary">
                  From the token's supply. Its validators cannot be identified
                  onchain.
                </p>
              </TooltipContent>
            </Tooltip>
          ),
        )}
        {companies.map((company) => (
          <CompanySegment key={company.id} company={company} />
        ))}
        {otherShare > 0 && (
          <Tooltip>
            <TooltipTrigger
              asChild
              disabledOnTouch
              aria-label={`${OTHER_STAKERS_LABEL}: ${formatPercent(otherShare)}`}
            >
              {/* Fills the rest, so rounding never leaves a gap at the end. */}
              <div className="h-full flex-1" />
            </TooltipTrigger>
            <TooltipContent className="max-w-72">
              {OTHER_STAKERS_LABEL}: {formatPercent(otherShare)} of staked ETH.
              {companies.length > 0
                ? ' Everyone else, such as solo stakers, smaller companies and stake no source ties to a company with confidence.'
                : ' Everyone who stakes outside the protocols listed here, such as solo stakers, exchanges and other staking services.'}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
      {CONSENSUS_THRESHOLDS.map((threshold) => (
        <div
          key={threshold.fraction}
          aria-hidden
          className="-translate-x-1/2 pointer-events-none absolute top-0 bottom-0 flex flex-col items-center"
          style={{ left: `${threshold.share * 100}%` }}
        >
          <span className="whitespace-nowrap font-medium text-label-value-12 text-secondary leading-4">
            <span className="font-bold text-primary">{threshold.fraction}</span>
            <span className="max-md:hidden"> {threshold.title}</span>
          </span>
          <span className="mt-0.5 w-0 flex-1 border-primary border-l border-dashed" />
        </div>
      ))}
    </div>
  )
}

/**
 * A protocol's slice split between the operators that run its validators, by
 * their part of the protocol's stake on the beacon chain.
 */
/**
 * Below this part of the bar an operator is a sliver, so the smallest are
 * drawn as one block: a divider every pixel would read as a pattern.
 */
const MIN_OPERATOR_WIDTH = 0.003
/** Narrower than this, a divider is left out on small screens. */
const MIN_OPERATOR_WIDTH_MOBILE = 0.01

function OperatorSegments({
  segment,
  operators,
}: {
  segment: Segment
  operators: LiquidStakingOperators
}) {
  const blocks = getOperatorBlocks(segment, operators)
  return (
    <div
      className="flex h-full border-surface-primary border-r last:border-r-0"
      style={{ width: `${segment.share * 100}%` }}
    >
      {blocks.map((block, i) => (
        <Tooltip key={block.name}>
          <TooltipTrigger
            asChild
            disabledOnTouch
            aria-label={`${block.name}, ${segment.name}: ${formatPercent(block.stakedEthShare)} of staked ETH`}
          >
            <div
              className={cn(
                'h-full',
                HIGHLIGHT_ON_HOVER,
                // A line between operators, in the card's colour.
                i > 0 && 'border-surface-primary border-l',
                i > 0 &&
                  segment.share * block.protocolShare <
                    MIN_OPERATOR_WIDTH_MOBILE &&
                  'max-md:border-l-0',
              )}
              style={{
                width: `${block.protocolShare * 100}%`,
                backgroundColor: segment.color,
              }}
            />
          </TooltipTrigger>
          <TooltipContent className="max-w-72">
            <p className="font-medium">{block.name}</p>
            <p className="text-secondary">{block.description}</p>
            {block.nameSource && (
              <p className="text-secondary">{NAME_SOURCES[block.nameSource]}</p>
            )}
            <p className="mt-1">
              {formatEthStaked(block.eth)} in {formatCount(block.validators)}{' '}
              validators: {formatPercent(block.stakedEthShare)} of staked ETH
            </p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

interface OperatorBlock extends LiquidStakingOperator {
  description: string
}

/**
 * The operators wide enough to draw alone, then the rest as one block,
 * together with the protocol's own row of its smallest operators.
 */
function getOperatorBlocks(
  segment: Segment,
  operators: LiquidStakingOperators,
): OperatorBlock[] {
  const unit = operatorUnitName(operators.unit)
  const describe = (operator: LiquidStakingOperator) =>
    operator.operatorCount
      ? `${formatCount(operator.operatorCount)} ${segment.name} operators with active validators`
      : `${segment.name} ${unit}`
  const wide = operators.operators.filter(
    (operator) =>
      !operator.rest &&
      segment.share * operator.protocolShare >= MIN_OPERATOR_WIDTH,
  )
  const narrow = operators.operators.filter(
    (operator) => !wide.includes(operator),
  )
  const blocks = wide.map((operator) => ({
    ...operator,
    description: describe(operator),
  }))
  if (narrow.length === 0) return blocks
  const count = narrow.reduce((sum, o) => sum + (o.operatorCount ?? 1), 0)
  const sum = (
    key: 'eth' | 'validators' | 'protocolShare' | 'stakedEthShare',
  ) => narrow.reduce((total, operator) => total + operator[key], 0)
  const plural = operatorUnitName(operators.unit, true)
  return [
    ...blocks,
    {
      name:
        wide.length === 0
          ? `All ${segment.name} ${plural}`
          : `Smaller ${plural}`,
      description: `${formatOperatorUnit(operators.unit, count)}, too small to show one by one`,
      named: false,
      eth: sum('eth'),
      validators: sum('validators'),
      protocolShare: sum('protocolShare'),
      stakedEthShare: sum('stakedEthShare'),
      operatorCount: count,
    },
  ]
}

/** When the operators were read, and the largest company across protocols. */
function OperatorsNote({ segments }: { segments: Segment[] }) {
  const traced = segments.flatMap((segment) =>
    segment.operators
      ? [{ name: segment.name, operators: segment.operators }]
      : [],
  )
  const largest = getLargestCompany(traced)
  const first = traced[0]
  if (!largest || !first) return null

  return (
    <p className="mt-2 text-label-value-13 text-secondary leading-5">
      Protocols split by the operators that run their validators, from the
      beacon chain on{' '}
      {formatTimestamp(first.operators.timestamp, { mode: 'date' })}. The
      largest named operator across them, {largest.name} (
      {largest.protocols.join(', ')}), runs{' '}
      {formatPercent(largest.stakedEthShare)} of staked ETH.
    </p>
  )
}

/** The largest first, each cut to the room still left on the bar. */
function fitCompanies(
  companies: StakingCompanyShare[],
  room: number,
): CompanyBlock[] {
  const blocks: CompanyBlock[] = []
  let left = room
  for (const company of companies) {
    if (left <= 0) break
    const share = Math.min(company.stakedEthShare, left)
    blocks.push({ ...company, share })
    left -= share
  }
  return blocks
}

function CompanySegment({ company }: { company: CompanyBlock }) {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        disabledOnTouch
        aria-label={`${company.name}: ${formatPercent(company.share)}`}
      >
        <div
          className={cn(
            'h-full border-surface-primary border-r',
            HIGHLIGHT_ON_HOVER,
          )}
          style={{
            width: `${company.share * 100}%`,
            backgroundColor: COMPANY_COLOR,
          }}
        />
      </TooltipTrigger>
      <TooltipContent className="max-w-72">
        <p className="font-medium">{company.name}</p>
        <p className="text-secondary first-letter:uppercase">{company.kind}</p>
        <p className="mt-1">
          {formatEthStaked(company.eth)}: {formatPercent(company.share)} of
          staked ETH
        </p>
        {company.withoutToken && (
          <p className="text-secondary">
            Without the ETH behind {company.withoutToken}, shown on its own.
          </p>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

/** Where the companies come from, credited as the data's licence asks. */
function CompaniesNote({ timestamp }: { timestamp: number }) {
  return (
    <p className="mt-1 text-label-value-13 text-secondary leading-5">
      Companies from <CustomLink href={STAKALYTICS_URL}>Stakalytics</CustomLink>{' '}
      (CC BY 4.0) on {formatTimestamp(timestamp, { mode: 'date' })}, counting
      only stake tied to them by contracts or recorded evidence, so each is a
      floor.
    </p>
  )
}

function formatCount(value: number) {
  return value.toLocaleString('en-US')
}

function LegendItem({
  color,
  name,
  share,
  detail,
  muted,
}: {
  color: string
  name: string
  share: number
  detail?: string
  muted?: boolean
}) {
  return (
    <li className="flex items-center gap-1.5">
      <span
        className="size-2.5 shrink-0 rounded-sm"
        style={{ backgroundColor: color }}
      />
      <span className={cn('font-medium', muted && 'text-secondary')}>
        {name}
      </span>
      <span className="text-secondary">
        {formatPercent(share)}
        {detail && ` · ${detail}`}
      </span>
    </li>
  )
}
