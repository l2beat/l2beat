import { useEffect, useState } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import {
  type ChartTab,
  ChartTabs,
} from '~/pages/layer2s/summary/components/ChartTabs'
import type { CurveVerifyingTxs } from '~/server/features/post-quantum/getCurveVerifyingTxs'
import type {
  PostQuantumEntry,
  PostQuantumPageData,
} from '~/server/features/post-quantum/getPostQuantumPageData'
import type { Bn254Tracker } from '~/server/features/privacy/bn254-flows/getBn254Tracker'
import { cn } from '~/utils/cn'
import type { ChartRange } from '~/utils/range/range'
import { POST_QUANTUM_PROGRESS_ID } from '../../pqaiPaths'
import {
  POST_QUANTUM_ACTIVITY_CHART_ID,
  POST_QUANTUM_CATEGORIES,
} from '../postQuantumConstants'
import { hasTrackedTvs } from '../postQuantumTvs'
import { PostQuantumActivityChart } from './PostQuantumActivityChart'
import { PostQuantumBn254Flows } from './PostQuantumBn254Flows'
import { PostQuantumHeadline } from './PostQuantumHeadline'
import { PostQuantumProgress } from './PostQuantumProgress'
import { PostQuantumTables } from './PostQuantumTables'
import {
  PostQuantumTvsChart,
  type PostQuantumTvsCoverage,
} from './PostQuantumTvsChart'

const CARD_CLASS_NAME = 'max-md:border-divider max-md:border-t md:mt-4'
/** Rows for the charts' `lg:contents` parts: title, figure, chart. */
const SIDE_BY_SIDE_CARD_CLASS_NAME = 'row-span-3 grid grid-rows-subgrid gap-y-3'

/**
 * What relies on quantum-vulnerable cryptography today, structured like the
 * other summary dashboards: value secured and activity side by side (tabbed
 * on phones), a summary strip, the steps projects have taken, a strip on the
 * BN254 privacy protocols' flows since the advisory, and the project table.
 * The methodology closes the page.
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
      categories={tvsCategories}
      coverage={getTvsCoverage(data.entries)}
    />
  )
  const activityChart = <PostQuantumActivityChart activity={activity} />
  const chartTab = useActivityChartTab()

  return (
    <>
      {/* One anchor for both layouts: side by side the activity chart is in
          view, and on phones the tabs switch to it. */}
      <div id={POST_QUANTUM_ACTIVITY_CHART_ID} className="scroll-mt-4">
        {/* Each card's title, figure and chart rows are shared with the
            other's, so the figures and the plots start level. */}
        <div className="grid grid-cols-2 gap-4 max-lg:hidden">
          <PrimaryCard className={SIDE_BY_SIDE_CARD_CLASS_NAME}>
            {tvsChart}
          </PrimaryCard>
          <PrimaryCard className={SIDE_BY_SIDE_CARD_CLASS_NAME}>
            {activityChart}
          </PrimaryCard>
        </div>
        <ChartTabs
          className="lg:hidden"
          charts={[tvsChart, activityChart]}
          labels={[
            'Value affected chart',
            'Cryptographic precompile use chart',
          ]}
          value={chartTab.value}
          onValueChange={chartTab.onValueChange}
        />
      </div>
      <PrimaryCard className={CARD_CLASS_NAME}>
        <PostQuantumHeadline summary={data.summary} migrated={data.migrated} />
      </PrimaryCard>
      {data.progress.length > 0 && (
        <PrimaryCard
          id={POST_QUANTUM_PROGRESS_ID}
          className={cn(CARD_CLASS_NAME, 'scroll-mt-4')}
        >
          <PostQuantumProgress progress={data.progress} />
        </PrimaryCard>
      )}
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
    </>
  )
}

/** The phone tabs' chart: the activity one whenever a link (the guide's
 *  precompile figure) leads to the charts' anchor. */
function useActivityChartTab() {
  const [value, setValue] = useState<ChartTab>('tvs')
  useEffect(() => {
    const showActivityOnAnchor = () => {
      if (window.location.hash === `#${POST_QUANTUM_ACTIVITY_CHART_ID}`) {
        setValue('activity')
      }
    }
    showActivityOnAnchor()
    window.addEventListener('hashchange', showActivityOnAnchor)
    return () => window.removeEventListener('hashchange', showActivityOnAnchor)
  }, [])
  const onValueChange = (next: ChartTab) => {
    setValue(next)
    // Leaving the anchor's chart drops the anchor, so following the link
    // again changes the hash and switches back.
    if (
      next !== 'activity' &&
      window.location.hash === `#${POST_QUANTUM_ACTIVITY_CHART_ID}`
    ) {
      const { pathname, search } = window.location
      window.history.replaceState(
        window.history.state,
        '',
        `${pathname}${search}`,
      )
    }
  }
  return { value, onValueChange }
}

/** How many affected projects each value view covers: those with tracked TVS. */
function getTvsCoverage(entries: PostQuantumEntry[]): PostQuantumTvsCoverage {
  const count = (list: PostQuantumEntry[]) => ({
    covered: list.filter(hasTrackedTvs).length,
    affected: list.length,
  })
  return {
    all: count(entries),
    ...Object.fromEntries(
      POST_QUANTUM_CATEGORIES.map((category) => [
        category,
        count(entries.filter((e) => e.category === category)),
      ]),
    ),
  } as PostQuantumTvsCoverage
}
