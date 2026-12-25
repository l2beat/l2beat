import { useMemo } from 'react'
import type { InteropFlowsGraphData } from '~/server/features/layer2s/interop/getInteropFlowsOverview'
import type { InteropChainWithIcon } from '../../chain-selector/types'
import { BackgroundRoads } from './BackgroundRoads'
import { ChainBubblesLayer } from './ChainBubblesLayer'
import { FlowsLogo } from './FlowsLogo'
import { ParticleLayer } from './ParticleLayer'
import { computeGraphLayout } from './utils/computeGraphLayout'
import { useParticleCanvas } from './utils/useParticleCanvas'
import { useParticleFlows } from './utils/useParticleFlows'

interface FlowsGraphProps {
  interopChains: InteropChainWithIcon[]
  visibleChainIds: string[]
  data: InteropFlowsGraphData
  size: number
  isSmallScreen: boolean
  baseDollarsPerParticle?: number
  topChainId?: string
  linkChains?: boolean
}

export function FlowsGraph({
  interopChains,
  visibleChainIds,
  data,
  size,
  isSmallScreen,
  baseDollarsPerParticle,
  topChainId,
  linkChains,
}: FlowsGraphProps) {
  const layout = useMemo(
    () =>
      computeGraphLayout(
        visibleChainIds,
        data.chainData,
        size,
        isSmallScreen,
        topChainId,
      ),
    [visibleChainIds, data.chainData, size, isSmallScreen, topChainId],
  )

  const center = size / 2
  const particleRadius = isSmallScreen ? 1.5 : 2
  const particleFlows = useParticleFlows(
    data,
    visibleChainIds,
    layout,
    interopChains,
    center,
    baseDollarsPerParticle,
  )
  const { svgRef, canvasHostRef, isOnCanvas } = useParticleCanvas(
    particleFlows,
    size,
    particleRadius,
  )

  const svgProps = {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    overflow: 'visible',
  }

  // Bubbles cover the ends of each particle's path, so they need an <svg> of
  // their own, above the canvas.
  return (
    <div className="relative shrink-0">
      <svg ref={svgRef} {...svgProps}>
        <BackgroundRoads
          chainIds={visibleChainIds}
          layout={layout}
          centerX={center}
          centerY={center}
        />
        <FlowsLogo
          centerX={center}
          centerY={center}
          isSmallScreen={isSmallScreen}
        />
        {!isOnCanvas && (
          <ParticleLayer
            flows={particleFlows}
            particleRadius={particleRadius}
          />
        )}
      </svg>
      <div
        ref={canvasHostRef}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <svg {...svgProps} className="absolute inset-0">
        <ChainBubblesLayer
          interopChains={interopChains}
          layout={layout}
          chainData={data.chainData}
          isSmallScreen={isSmallScreen}
          linkChains={linkChains}
        />
      </svg>
    </div>
  )
}
