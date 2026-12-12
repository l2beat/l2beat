import { useEffect, useRef, useState } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ChartTabs } from '~/pages/layer2s/summary/components/ChartTabs'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import type { ChartRange } from '~/utils/range/range'
import type { CensusSnapshot } from '../../census/types'
import {
  POST_QUANTUM_ACTIVITY_ID,
  POST_QUANTUM_CATEGORIES,
  POST_QUANTUM_DASHBOARD_ID,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from '../postQuantumConstants'
import { PostQuantumActivityChart } from './PostQuantumActivityChart'
import { PostQuantumHeadline } from './PostQuantumHeadline'
import { PostQuantumTables } from './PostQuantumTables'
import { PostQuantumTvsChart } from './PostQuantumTvsChart'

const ACTIVITY_HASHES = new Set([`#${POST_QUANTUM_ACTIVITY_ID}`, '#census'])

/**
 * What relies on quantum-vulnerable cryptography today, structured like the
 * other ETHBEAT summary dashboards: value secured and activity side by side
 * (tabbed on mobile), a compact contract summary strip, then the project table.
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
  const [mobileChart, setMobileChart] = useState<'tvs' | 'activity'>('tvs')
  // Read before child effects (e.g. TableFilters' useQueryParam) can strip the hash.
  const initialHashRef = useRef(
    typeof window !== 'undefined' ? window.location.hash : '',
  )

  useEffect(() => {
    const syncFromHash = (hash = window.location.hash) => {
      if (ACTIVITY_HASHES.has(hash)) {
        setMobileChart('activity')
      }
    }
    syncFromHash(initialHashRef.current || window.location.hash)
    const onHashChange = () => syncFromHash()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const tvsCategories = POST_QUANTUM_CATEGORIES.filter((category) =>
    data.entries.some((e) => e.category === category && e.tvsUsd !== undefined),
  )
  const tvsChart = (
    <PostQuantumTvsChart
      range={tvsChartRange}
      rangeLabel={POST_QUANTUM_TVS_CHART_RANGE_ARGS[0]}
      categories={tvsCategories}
    />
  )
  const activityChart = <PostQuantumActivityChart census={census} />

  return (
    <section id={POST_QUANTUM_DASHBOARD_ID} aria-label="PQ readiness dashboard">
      <div id={POST_QUANTUM_ACTIVITY_ID} className="scroll-mt-4">
        <span id="census" className="block scroll-mt-4" aria-hidden />
        <div className="grid grid-cols-2 gap-4 max-lg:hidden">
          <PrimaryCard>{tvsChart}</PrimaryCard>
          <PrimaryCard>{activityChart}</PrimaryCard>
        </div>
        <ChartTabs
          className="lg:hidden"
          charts={[tvsChart, activityChart]}
          labels={['Value secured chart', 'Curve-verifying transactions chart']}
          value={mobileChart}
          onValueChange={setMobileChart}
        />
      </div>
      <PrimaryCard className="max-md:border-divider max-md:border-t md:mt-4">
        <PostQuantumHeadline summary={data.summary} migrated={data.migrated} />
      </PrimaryCard>
      <PostQuantumTables entries={data.entries} />
    </section>
  )
}
