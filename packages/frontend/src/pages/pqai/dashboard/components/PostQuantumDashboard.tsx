import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { ChartRange } from '~/utils/range/range'
import type { CensusSnapshot } from '../../census/types'
import {
  POST_QUANTUM_ACTIVITY_ID,
  POST_QUANTUM_DASHBOARD_ID,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from '../postQuantumConstants'
import { PostQuantumActivityChart } from './PostQuantumActivityChart'
import { PostQuantumHeadline } from './PostQuantumHeadline'
import { PostQuantumTables } from './PostQuantumTables'
import { PostQuantumTvsChart } from './PostQuantumTvsChart'

/**
 * What relies on quantum-vulnerable cryptography today, structured like the
 * other ETHBEAT summary dashboards: value secured and activity side by side
 * (tabbed on mobile), a compact contract summary strip, then the project tables.
 */
export function PostQuantumDashboard({
  data,
  census,
  tvsChartRange,
}: {
  data: PostQuantumPageData
  census: CensusSnapshot
  tvsChartRange: ChartRange
}) {
  const tvsChart = (
    <PostQuantumTvsChart
      range={tvsChartRange}
      rangeLabel={POST_QUANTUM_TVS_CHART_RANGE_ARGS[0]}
    />
  )
  const activityChart = <PostQuantumActivityChart census={census} />

  return (
    <section id={POST_QUANTUM_DASHBOARD_ID} aria-label="PQ readiness dashboard">
      <div className="grid grid-cols-2 gap-4 max-lg:hidden">
        <PrimaryCard>{tvsChart}</PrimaryCard>
        <PrimaryCard id={POST_QUANTUM_ACTIVITY_ID} className="scroll-mt-4">
          {activityChart}
        </PrimaryCard>
      </div>
      <ChartTabs
        className="lg:hidden"
        charts={[tvsChart, activityChart]}
        labels={['Value secured chart', 'Curve-verifying transactions chart']}
      />
      <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
        <PostQuantumHeadline summary={data.summary} migrated={data.migrated} />
      </PrimaryCard>
      <PostQuantumTables entries={data.entries} />
    </section>
  )
}
