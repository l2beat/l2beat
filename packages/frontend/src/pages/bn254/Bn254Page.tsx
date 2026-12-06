import { formatCurrency } from '@l2beat/shared-pure'
import type { ReactNode } from 'react'
import { StatCard } from '~/components/chart/stats/StatCard'
import { StatsGrid } from '~/components/chart/stats/StatsGrid'
import { MainPageHeader } from '~/components/MainPageHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { TableSectionHeader } from '~/components/table/TableSectionHeader'
import type { AppLayoutProps } from '~/layouts/AppLayout'
import { AppLayout } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import type {
  Bn254BucketTotal,
  Bn254Exposure,
} from '~/server/features/bn254/buildBn254Exposure'
import { BN254_DESCRIPTION, BN254_SECTIONS, BN254_TITLE } from './bn254Copy'
import {
  Bn254PrivacyTable,
  Bn254ProverTable,
  Bn254ScalingTable,
} from './components/Bn254Tables'

interface Props extends AppLayoutProps {
  exposure: Bn254Exposure
}

export function Bn254Page({ exposure, ...props }: Props) {
  const { totals } = exposure
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <MainPageHeader description={BN254_DESCRIPTION}>
          {BN254_TITLE}
        </MainPageHeader>
        <section aria-label="Totals" className="max-md:mt-4 max-md:px-4">
          <StatsGrid>
            <Stat title="Total value secured" total={totals.all} />
            <Stat
              title={BN254_SECTIONS.immutablePrivacy.title}
              total={totals.immutablePrivacy}
            />
            <Stat
              title={BN254_SECTIONS.upgradeablePrivacy.title}
              total={totals.upgradeablePrivacy}
            />
            <Stat title={BN254_SECTIONS.scaling.title} total={totals.scaling} />
          </StatsGrid>
          {totals.staleProjects > 0 && (
            <p className="mt-2 text-label-value-13 text-secondary">
              {totals.staleProjects === 1
                ? 'One project has'
                : `${totals.staleProjects} projects have`}{' '}
              out-of-date value data, counted at its last known value and marked
              in the tables.
            </p>
          )}
        </section>
        <div className="mt-4 flex flex-col md:gap-4">
          <Section
            {...BN254_SECTIONS.immutablePrivacy}
            count={exposure.immutablePrivacy.length}
          >
            <Bn254PrivacyTable entries={exposure.immutablePrivacy} />
          </Section>
          <Section
            {...BN254_SECTIONS.upgradeablePrivacy}
            count={exposure.upgradeablePrivacy.length}
          >
            <Bn254PrivacyTable entries={exposure.upgradeablePrivacy} />
          </Section>
          <Section {...BN254_SECTIONS.scaling} count={exposure.scaling.length}>
            <Bn254ScalingTable entries={exposure.scaling} />
          </Section>
          <Section
            {...BN254_SECTIONS.otherProvers}
            count={exposure.otherProvers.length}
          >
            <Bn254ProverTable entries={exposure.otherProvers} />
          </Section>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}

function Stat({ title, total }: { title: string; total: Bn254BucketTotal }) {
  return (
    <StatCard
      title={title}
      isLoading={false}
      className="p-2 md:p-4 lg:py-5"
      footer={
        <span className="mt-1 text-label-value-13 text-secondary">
          {total.projects === 1 ? '1 project' : `${total.projects} projects`}
        </span>
      }
    >
      <div className="whitespace-nowrap font-semibold text-heading-18 tabular-nums tracking-[-0.02em] md:text-heading-24">
        {formatCurrency(total.tvs, 'usd')}
      </div>
    </StatCard>
  )
}

function Section({
  title,
  description,
  count,
  children,
}: {
  title: string
  description: string
  count: number
  children: ReactNode
}) {
  return (
    <PrimaryCard className="flex min-w-0 flex-col border-divider max-md:border-b">
      <TableSectionHeader
        title={title}
        description={description}
        count={count}
      />
      <div className="min-w-0">{children}</div>
    </PrimaryCard>
  )
}
