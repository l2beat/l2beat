import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import type { PostQuantumPageData } from '~/server/features/post-quantum/getPostQuantumPageData'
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
        <PrimaryCard>
          <PostQuantumHeadline summary={data.summary} />
        </PrimaryCard>
        <PostQuantumMigrated migrated={data.migrated} summary={data.summary} />
      </div>
      <PostQuantumTables entries={data.entries} />
    </section>
  )
}
