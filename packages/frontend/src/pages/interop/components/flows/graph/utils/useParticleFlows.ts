import { useMemo } from 'react'
import { INTEROP_PAIR_SEPARATOR } from '~/server/features/layer2s/interop/consts'
import type { InteropFlowsGraphData } from '~/server/features/layer2s/interop/getInteropFlowsOverview'
import { getStableFraction } from '~/utils/getStableFraction'
import type { InteropChainWithIcon } from '../../../chain-selector/types'
import { useInteropFlows } from '../../utils/InteropFlowsContext'
import type { FlowsGraphLayout } from './computeGraphLayout'
import { getChainColor } from './getChainColor'
import {
  BIDIRECTIONAL_OFFSET,
  type ConnectionCurve,
  getConnectionCurve,
} from './getConnectionPath'
import { useScaledParticleCounts } from './useScaledParticleCounts'

/** The particles of one flow, as ParticleLayer and drawParticles show them. */
export interface ParticleFlow {
  key: string
  /** Where the source is. The curve is relative to it. */
  x: number
  y: number
  curve: ConnectionCurve
  color: string
  opacity: number
  cycleDuration: number
  /** Share of each cycle spent traveling. The rest is parked at the end. */
  travelShare: number
  /** When each particle first leaves the source, in seconds. */
  begins: number[]
}

/**
 * Particles move at a constant speed across the graph: the longest visible
 * flow takes BASE_DURATION_S, and shorter flows take proportionally less time
 * (based on the straight-line src→dst distance, which closely approximates
 * the mildly-curved bezier path).
 *
 * To render a fractional count (e.g. 2.5), we ceil to 3 particles,
 * each cycling with period `3/R` (= 3/2.5 × travelDuration). Each
 * particle travels the path for `travelDuration`, then stays hidden
 * for the remainder of the cycle. This way the visible density is
 * exactly 2.5 on average and the emission rate is exactly R/s —
 * two flows with slightly different volumes are always visually distinct.
 */
export function useParticleFlows(
  { flows, chainData }: InteropFlowsGraphData,
  visibleChainIds: string[],
  layout: FlowsGraphLayout,
  interopChains: InteropChainWithIcon[],
  center: number,
  baseDollarsPerParticle: number | undefined,
): ParticleFlow[] {
  const { highlightedChains } = useInteropFlows()
  const { flowsParticles } = useScaledParticleCounts(
    visibleChainIds,
    chainData,
    flows,
    baseDollarsPerParticle,
  )

  return useMemo(
    () =>
      flows.flatMap((flow) => {
        const src = layout.get(flow.srcChain)
        const dst = layout.get(flow.dstChain)
        if (!src || !dst) return []

        const flowKey = `${flow.srcChain}${INTEROP_PAIR_SEPARATOR}${flow.dstChain}`
        const particles = flowsParticles.get(flowKey)
        if (!particles || particles.exactCount <= 0) return []

        const highlighted = highlightedChains.every(
          (chain) => chain === flow.srcChain || chain === flow.dstChain,
        )
        const { exactCount, travelDuration } = particles

        // Stretch cycleDuration so that the emission rate is exact
        const count = Math.max(1, Math.ceil(exactCount))
        const cycleDuration = (count / exactCount) * travelDuration
        const particleInterval = cycleDuration / count
        const initialOffset = getStableFraction(flowKey) * particleInterval

        return {
          key: `${flowKey}-${exactCount}-${travelDuration}`,
          x: src.x,
          y: src.y,
          curve: getConnectionCurve(
            { x: 0, y: 0 },
            { x: dst.x - src.x, y: dst.y - src.y },
            center - src.x,
            center - src.y,
            BIDIRECTIONAL_OFFSET,
          ),
          color: getChainColor(interopChains, flow.srcChain),
          opacity: highlighted ? 1 : 0.15,
          cycleDuration,
          travelShare: exactCount / count,
          // Positive delays, so particles emerge from the source one by one
          // over the first cycle instead of appearing mid-path.
          begins: Array.from(
            { length: count },
            (_, i) => initialOffset + i * particleInterval,
          ),
        }
      }),
    [flows, flowsParticles, layout, interopChains, highlightedChains, center],
  )
}
