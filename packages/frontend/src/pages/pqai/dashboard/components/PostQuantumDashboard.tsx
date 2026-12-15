import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import type { ChartRange } from '~/utils/range/range'
import {
  POST_QUANTUM_CATEGORIES,
  POST_QUANTUM_CHART_RANGE,
} from '../postQuantumConstants'
import { hasTrackedTvs } from '../postQuantumTvs'
import { PostQuantumActivityChart } from './PostQuantumActivityChart'
import { PostQuantumBn254Flows } from './PostQuantumBn254Flows'
import { PostQuantumHeadline } from './PostQuantumHeadline'
import { PostQuantumMethodology } from './PostQuantumMethodology'
import { PostQuantumTables } from './PostQuantumTables'
import { PostQuantumTvsChart } from './PostQuantumTvsChart'

const CARD_CLASS_NAME = 'max-md:border-divider max-md:border-t md:mt-4'

/**
 * What relies on quantum-vulnerable cryptography today, structured like the
 * other summary dashboards: value secured and activity side by side (tabbed
 * on phones), a summary strip, a strip on the BN254 privacy protocols' flows
 * since the advisory, the project table, and where the figures come from.
 */
export function PostQuantumDashboard({
  data,
  activity,
  tvsChartRange,
  bn254Tracker,
  bn254Range,
}: {
  data: PostQuantumPageData
  /** Undefined when it could not be read: the chart says so. */
  activity: CurveVerifyingTxs | undefined
  tvsChartRange: ChartRange
  /** Undefined when its data could not be read: the strip is left out. */
  bn254Tracker: Bn254Tracker | undefined
  bn254Range: ChartRange
}) {
  const tvsCategories = POST_QUANTUM_CATEGORIES.filter((category) =>
    data.entries.some((e) => e.category === category && hasTrackedTvs(e)),
  )
  const tvsChart = (
    <PostQuantumTvsChart
      range={tvsChartRange}
      rangeLabel={POST_QUANTUM_CHART_RANGE}
      categories={tvsCategories}
      coveredProjects={data.summary.affectedProjectsWithTvs}
      affectedProjects={data.summary.affectedProjects}
    />
  )
  const activityChart = <PostQuantumActivityChart activity={activity} />

  return (
    <>
      <div className="grid grid-cols-2 gap-4 max-lg:hidden">
        <PrimaryCard>{tvsChart}</PrimaryCard>
        <PrimaryCard>{activityChart}</PrimaryCard>
      </div>
      <ChartTabs
        className="lg:hidden"
        charts={[tvsChart, activityChart]}
        labels={['Value secured chart', 'Curve-verifying transactions chart']}
      />
      <PrimaryCard className={CARD_CLASS_NAME}>
        <PostQuantumHeadline summary={data.summary} migrated={data.migrated} />
      </PrimaryCard>
      {bn254Tracker && (
        <PrimaryCard className={CARD_CLASS_NAME}>
          <PostQuantumBn254Flows tracker={bn254Tracker} range={bn254Range} />
        </PrimaryCard>
      )}
      {data.entries.length > 0 && (
        <PrimaryCard className={CARD_CLASS_NAME}>
          <PostQuantumTables entries={data.entries} />
        </PrimaryCard>
      )}
      <PrimaryCard className={CARD_CLASS_NAME}>
        <PostQuantumMethodology />
      </PrimaryCard>
    </>
  )
}
