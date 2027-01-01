import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import type { ReactNode } from 'react'
import { Badge } from '~/components/badge/Badge'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import { Skeleton } from '~/components/core/Skeleton'
import { EM_DASH } from '~/consts/characters'
import type { InteropTokenDashboardData } from '~/server/features/layer2s/interop/getInteropTokenData'
import { cn } from '~/utils/cn'
import { InteropNoDataBadge } from '../../components/InteropNoDataBadge'
import { InteropTopPathValue } from '../../components/InteropTopPathValue'
import { TopProtocolsCell } from '../../components/protocols/TopProtocolsCell'
import { AvgDurationCell } from '../../components/table/AvgDurationCell'
import { UNRELIABLE_PRICE_NOTICE } from '../getInteropTokenNotices'

export function InteropTokenSummary({
  data,
  isLoading,
  tokenCategory,
  isPriceUnreliable,
  deploymentsCount,
  unavailableReason,
}: {
  data: InteropTokenDashboardData | undefined
  isLoading: boolean
  tokenCategory: string | null
  isPriceUnreliable: boolean
  deploymentsCount: number
  /** Replaces every interop stat, when the token has no data at all. */
  unavailableReason?: string
}) {
  const token = data?.token
  const usdUnavailableReason =
    unavailableReason ??
    (isPriceUnreliable ? UNRELIABLE_PRICE_NOTICE : undefined)

  return (
    <section
      id="summary"
      data-role="nav-section"
      className="mt-4 flex w-full scroll-mt-[100vh] flex-col border-divider px-4 max-md:border-b max-md:pb-6 md:rounded-lg md:bg-surface-primary md:p-6"
    >
      <div className="grid grid-cols-1 gap-x-3 max-md:gap-y-3 sm:grid-cols-2 sm:max-md:grid-flow-row-dense sm:max-md:gap-x-10 md:max-lg:gap-y-4 lg:grid-cols-3">
        <StatsItem
          title="Category"
          isLoading={isLoading}
          value={<CategoryBadge category={tokenCategory} />}
        />
        <StatsItem
          title="Last 24h volume"
          isLoading={isLoading}
          unavailableReason={usdUnavailableReason}
          value={
            token?.volume !== null && token?.volume !== undefined
              ? formatCurrency(token.volume, 'usd')
              : EM_DASH
          }
        />
        <StatsItem
          title="Last 24h transfer count"
          isLoading={isLoading}
          unavailableReason={unavailableReason}
          value={token ? formatInteger(token.transferCount) : EM_DASH}
        />
        <HorizontalSeparator className="my-1 sm:max-lg:hidden lg:col-span-3 lg:my-4" />
        <StatsItem
          title="Last 24h avg. transfer time"
          isLoading={isLoading}
          unavailableReason={unavailableReason}
          value={
            token?.avgDuration ? (
              <AvgDurationCell
                className="font-bold text-label-value-16"
                splitClassName="flex-row gap-3 text-label-value-16 font-bold max-md:flex-wrap max-md:justify-end md:gap-3"
                averageDuration={token.avgDuration}
              />
            ) : token ? (
              <InteropNoDataBadge size="extraSmall" />
            ) : (
              EM_DASH
            )
          }
        />
        <StatsItem
          title="Last 24h avg. transfer value"
          isLoading={isLoading}
          unavailableReason={usdUnavailableReason}
          value={
            token?.avgValue !== null && token?.avgValue !== undefined
              ? formatCurrency(token.avgValue, 'usd')
              : EM_DASH
          }
        />
        <StatsItem
          title="Last 24h top path"
          className="sm:max-md:col-span-full"
          isLoading={isLoading}
          // The top path is picked by volume, so it needs a reliable price too.
          unavailableReason={usdUnavailableReason}
          value={
            data?.topPath ? (
              <InteropTopPathValue path={data.topPath} />
            ) : (
              EM_DASH
            )
          }
        />
        <HorizontalSeparator className="my-1 sm:max-lg:hidden lg:col-span-3 lg:my-4" />
        <StatsItem
          title="Protocols used"
          href="#interop-protocols"
          isLoading={isLoading}
          unavailableReason={unavailableReason}
          value={
            data?.entries?.length ? (
              <TopProtocolsCell protocols={data.entries} itemsType="default" />
            ) : (
              EM_DASH
            )
          }
        />
        {deploymentsCount > 0 && (
          <StatsItem
            title="Deployments"
            // Without data the page has no sections to link to.
            href={unavailableReason ? undefined : '#onchain-deployments'}
            isLoading={isLoading}
            value={formatInteger(deploymentsCount)}
          />
        )}
      </div>
    </section>
  )
}

function StatsItem({
  title,
  value,
  isLoading,
  href,
  className,
  unavailableReason,
}: {
  title: string
  value: ReactNode
  isLoading: boolean
  href?: string
  className?: string
  /** Shown as a no-data badge instead of the value, which also drops the link. */
  unavailableReason?: string
}) {
  const link = unavailableReason ? undefined : href
  const content = (
    <>
      <span className="shrink-0 font-normal text-label-value-13 text-primary leading-4">
        {title}
      </span>
      <div className="min-w-0 text-right font-bold text-label-value-16 leading-none group-hover:underline md:text-left">
        {isLoading ? (
          <Skeleton className="h-5 w-24" />
        ) : unavailableReason ? (
          <InteropNoDataBadge size="extraSmall" tooltip={unavailableReason} />
        ) : (
          value
        )}
      </div>
    </>
  )
  const itemClassName = cn(
    'flex gap-4 max-md:items-center max-md:justify-between md:flex-col md:gap-3',
    className,
  )

  return link ? (
    <a href={link} className={cn('group', itemClassName)}>
      {content}
    </a>
  ) : (
    <div className={itemClassName}>{content}</div>
  )
}

function CategoryBadge({ category }: { category: string | null }) {
  if (!category) return EM_DASH

  return (
    <Badge
      className="self-start bg-blue-700 font-bold text-white uppercase leading-4"
      size="small"
      padding="small"
    >
      {category}
    </Badge>
  )
}
