import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
import { cn } from '~/utils/cn'
import { optionToRange } from '~/utils/range/range'
import type { CensusSnapshot } from '../../census/types'
import {
  POST_QUANTUM_ACTIVITY_ID,
  POST_QUANTUM_DASHBOARD_ID,
  POST_QUANTUM_TVS_CHART_RANGE_ARGS,
} from '../postQuantumConstants'
import { PostQuantumActivityChart } from './PostQuantumActivityChart'
import { PostQuantumHeadline } from './PostQuantumHeadline'
import { PostQuantumMigrated } from './PostQuantumMigrated'
import { PostQuantumTables } from './PostQuantumTables'
import { PostQuantumTvsChart } from './PostQuantumTvsChart'

/**
 * What relies on quantum-vulnerable cryptography today, as the other ETHBEAT
 * dashboards show a sector: value secured and activity side by side, then the
 * affected contracts and the projects they belong to.
 */
export function PostQuantumDashboard({
  data,
  census,
}: {
  data: PostQuantumPageData
  census: CensusSnapshot
}) {
  return (
    <section id={POST_QUANTUM_DASHBOARD_ID} aria-label="PQ readiness dashboard">
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 lg:grid-cols-2">
          <PrimaryCard>
            <PostQuantumTvsChart
              range={optionToRange(...POST_QUANTUM_TVS_CHART_RANGE_ARGS)}
              rangeLabel={POST_QUANTUM_TVS_CHART_RANGE_ARGS[0]}
            />
          </PrimaryCard>
          <PrimaryCard id={POST_QUANTUM_ACTIVITY_ID} className="scroll-mt-4">
            <PostQuantumActivityChart census={census} />
          </PrimaryCard>
        </div>
        {/* With no migrated project the card is one sentence, so it sits
            beside the contracts. A list of them takes the full width. */}
        <div
          className={cn(
            'grid gap-4',
            data.migrated.length === 0 && 'lg:grid-cols-3',
          )}
        >
          <PrimaryCard
            className={cn(data.migrated.length === 0 && 'lg:col-span-2')}
          >
            <PostQuantumHeadline summary={data.summary} />
          </PrimaryCard>
          <PostQuantumMigrated
            migrated={data.migrated}
            summary={data.summary}
          />
        </div>
      </div>
      <PostQuantumTables entries={data.entries} />
    </section>
  )
}
