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
  formatEthStaked,
  STAKALYTICS_CREDIT,
  STAKALYTICS_URL,
} from '../liquidStakingMetrics'

/** One neutral colour for every company: the protocols keep the colours. */
export const COMPANY_COLOR = 'var(--secondary)'

/** "excl. cbETH" when the company's own token is listed on its own. */
export function getCompanyNote(company: StakingCompanyShare) {
  return company.withoutToken ? `excl. ${company.withoutToken}` : undefined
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
        Largest companies that stake, outside the protocols below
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
                    {company.name}
                  </span>{' '}
                  {company.withoutToken && (
                    <span className="text-primary">
                      {getCompanyNote(company)}{' '}
                    </span>
                  )}
                  <span className="font-semibold text-primary tabular-nums">
                    {formatPercent(company.stakedEthShare)}
                  </span>
                  {company.kind && (
                    <span className="text-secondary">
                      {DOT_SEPARATOR}
                      {company.kind}
                    </span>
                  )}
                </span>
              </TooltipTrigger>
              <TooltipContent className="max-w-72">
                <StakingCompanyDetails
                  company={company}
                  share={company.stakedEthShare}
                  showEth
                />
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

/** A company's tooltip: what it is, its stake and how it is counted. */
export function StakingCompanyDetails({
  company,
  share,
  showEth = false,
}: {
  company: StakingCompanyShare
  /** Of the ETH staked, as shown beside it. */
  share: number
  /** Off where the row beside it already gives its ETH. */
  showEth?: boolean
}) {
  return (
    <>
      <p className="font-medium">{company.name}</p>
      {company.kind && (
        <p className="text-secondary first-letter:uppercase">{company.kind}</p>
      )}
      <p className="mt-1">
        {showEth && `${formatEthStaked(company.eth)}: `}
        {formatPercent(share)} of staked ETH
      </p>
      {company.withoutToken && (
        <p>Without the ETH behind {company.withoutToken}, listed on its own.</p>
      )}
      <p className="mt-1 text-secondary">
        Only stake tied to it by contracts or recorded evidence counts, so this
        is a floor.
      </p>
    </>
  )
}

/** Where the companies come from, credited as the data's licence asks. */
export function StakingCompaniesCredit({
  stakingCompanies,
  className,
}: {
  stakingCompanies: StakingCompanies
  className?: string
}) {
  return (
    <p className={cn('text-label-value-12 text-secondary', className)}>
      Companies:{' '}
      <CustomLink href={STAKALYTICS_URL}>{STAKALYTICS_CREDIT}</CustomLink>, CC
      BY 4.0, data to{' '}
      {formatTimestamp(stakingCompanies.timestamp, { mode: 'date' })}
    </p>
  )
}
