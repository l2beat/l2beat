import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { CustomLink } from '~/components/link/CustomLink'
import type {
  StakingCompanies,
  StakingCompanyShare,
} from '~/server/features/defi/liquid-staking/getStakingCompanies'
import { formatPercent } from '~/utils/calculatePercentageChange'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  formatCompanyName,
  formatEthStaked,
  INFERRED_STAKE_NOTE,
  STAKALYTICS_CREDIT,
  STAKALYTICS_URL,
} from '../liquidStakingMetrics'

/** One neutral colour for every company: the protocols keep the colours. */
export const COMPANY_COLOR = 'var(--secondary)'

/** "incl. cbETH" when the company's own token is listed on its own. */
export function getCompanyNote(company: StakingCompanyShare) {
  return company.token ? `incl. ${company.token.name}` : undefined
}

/**
 * The companies in one wrapping line, for where there is no bar to split:
 * "BitMine 12.1% · treasury company", each with its ETH in a tooltip.
 */
export function StakingCompaniesSummary({
  stakingCompanies,
  className,
}: {
  stakingCompanies: StakingCompanies
  className?: string
}) {
  return (
    <div className={className}>
      <p className="font-medium text-label-value-13 text-primary">
        Largest companies that stake
      </p>
      <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-label-value-13">
        {stakingCompanies.companies.map((company) => (
          <li key={company.id}>
            <Tooltip>
              <TooltipTrigger className="flex items-center gap-1.5 text-left">
                <span
                  className="size-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: COMPANY_COLOR }}
                />
                <span>
                  <span className="font-medium text-primary">
                    {formatCompanyName(company)}
                  </span>{' '}
                  {company.token && (
                    <span className="text-primary">
                      {getCompanyNote(company)}{' '}
                    </span>
                  )}
                  <span className="font-semibold text-primary tabular-nums">
                    {formatPercent(company.stakedEthShare)}
                  </span>
                  <span className="text-primary">
                    {DOT_SEPARATOR}
                    {company.kind}
                  </span>
                </span>
              </TooltipTrigger>
              <TooltipContent className="max-w-72">
                <StakingCompanyDetails company={company} />
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
      <StakingCompaniesCredit
        stakingCompanies={stakingCompanies}
        className="mt-1.5"
      />
    </div>
  )
}

/** A company's tooltip: what it is and its stake. */
export function StakingCompanyDetails({
  company,
  barShare,
}: {
  company: StakingCompanyShare
  /** Of the ETH staked, its slice in a bar, outside its token. */
  barShare?: number
}) {
  const bar = barShare !== undefined ? formatPercent(barShare) : undefined
  return (
    <>
      <p className="font-medium">{formatCompanyName(company)}</p>
      <p className="text-primary first-letter:uppercase">{company.kind}</p>
      <p className="mt-1">
        {formatEthStaked(company.eth)}: {formatPercent(company.stakedEthShare)}{' '}
        of staked ETH
      </p>
      {company.inferredEth > 0 && (
        <p>{formatEthStaked(company.inferredEth)} of it inferred</p>
      )}
      {company.token && (
        <p>
          {formatEthStaked(company.token.eth)} of it behind {company.token.name}
        </p>
      )}
      {bar !== undefined && bar !== formatPercent(company.stakedEthShare) && (
        <p>
          This slice: {bar} of staked ETH
          {company.token &&
            `, excl. ${company.token.name}, which has its own slice, so it isn't counted twice`}
        </p>
      )}
    </>
  )
}

/**
 * Where the companies come from, credited as the data's licence asks, under
 * the note for the `*` when a company has it.
 */
export function StakingCompaniesCredit({
  stakingCompanies,
  className,
}: {
  stakingCompanies: StakingCompanies
  className?: string
}) {
  const hasInferred = stakingCompanies.companies.some(
    (company) => company.inferredEth > 0,
  )
  return (
    <div className={cn('text-label-value-12 text-secondary', className)}>
      {hasInferred && <p>* {INFERRED_STAKE_NOTE}</p>}
      <p>
        Companies:{' '}
        <CustomLink href={STAKALYTICS_URL}>{STAKALYTICS_CREDIT}</CustomLink>, CC
        BY 4.0, data to{' '}
        {formatTimestamp(stakingCompanies.timestamp, { mode: 'date' })}
      </p>
    </div>
  )
}
