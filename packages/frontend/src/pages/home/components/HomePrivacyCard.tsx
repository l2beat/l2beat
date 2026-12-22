import { formatCurrency } from '@l2beat/shared-pure'
import { PrivacyIcon } from '~/icons/pages/Privacy'
import { PrivacyRosetteCell } from '~/pages/privacy/rosette/PrivacyRosetteCell'
import type { HomePrivacyData } from '~/server/features/home/getHomePrivacyData'
import { HOME_CELL_LINK_CLASS } from '../homeStyles'
import { HomeSparkline } from './charts/HomeSparkline'
import { HomeDomainCard, HomeKpiRow } from './HomeDomainCard'
import { HomeKpiTile } from './HomeKpiTile'
import {
  HomeRankedTable,
  HomeRankedValue,
  HomeRankedValueWithChange,
} from './HomeRankedTable'

export function HomePrivacyCard({
  data,
  projectCount,
  className,
}: {
  data: HomePrivacyData
  /** Every privacy project we track, for the link under the ranking. */
  projectCount: number
  className?: string
}) {
  const { tvl, deposits } = data
  return (
    <HomeDomainCard
      title="Privacy"
      icon={<PrivacyIcon aria-hidden />}
      link={{ href: '/privacy', label: `All ${projectCount} projects` }}
      className={className}
    >
      <HomeKpiRow>
        <HomeKpiTile
          label="Value secured"
          value={
            tvl.value !== undefined
              ? formatCurrency(tvl.value, 'usd')
              : undefined
          }
          change={tvl.change}
          chart={
            <HomeSparkline
              label="Value secured"
              series={tvl.chart}
              formatValue={(value) => formatCurrency(value, 'usd')}
            />
          }
        />
        <HomeKpiTile
          label="Deposits"
          value={
            deposits.value !== undefined
              ? formatCurrency(deposits.value, 'usd')
              : undefined
          }
          change={deposits.change}
          chart={
            <HomeSparkline
              label="Deposits"
              series={deposits.chart}
              formatValue={(value) => formatCurrency(value, 'usd')}
            />
          }
        />
      </HomeKpiRow>
      <HomeRankedTable
        title="Top protocols"
        rows={data.topProtocols}
        columns={[
          {
            id: 'privacy',
            header: 'Privacy',
            align: 'center',
            middle: true,
            cell: (protocol) => (
              <PrivacyRosetteCell
                adversaries={protocol.adversaries}
                href={protocol.href}
                isUnderReview={protocol.isUnderReview}
                iconClassName="md:size-6"
                linkClassName={HOME_CELL_LINK_CLASS}
              />
            ),
          },
          {
            id: 'tvl',
            header: 'TVS',
            align: 'right',
            withChange: true,
            cell: (protocol) => (
              <HomeRankedValueWithChange
                value={protocol.tvl}
                change={protocol.tvlChange}
              />
            ),
          },
          {
            id: 'deposited30d',
            header: 'Vol 30d',
            align: 'right',
            minTableWidth: 480,
            cell: (protocol) => (
              <HomeRankedValue value={protocol.deposited30d} />
            ),
          },
        ]}
      />
    </HomeDomainCard>
  )
}
