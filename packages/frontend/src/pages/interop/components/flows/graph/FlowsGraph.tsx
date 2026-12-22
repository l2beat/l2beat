import { useMemo } from 'react'
import type { InteropFlowsGraphData } from '~/server/features/layer2s/interop/getInteropFlowsOverview'
import type { InteropChainWithIcon } from '../../chain-selector/types'
import { BackgroundRoads } from './BackgroundRoads'
import { ChainBubblesLayer } from './ChainBubblesLayer'
import { FlowsLogo } from './FlowsLogo'
import { ParticleLayer } from './ParticleLayer'
import { computeGraphLayout } from './utils/computeGraphLayout'
import type { DenseGeometry } from './utils/denseLayout'

interface FlowsGraphProps {
  interopChains: InteropChainWithIcon[]
  visibleChainIds: string[]
  data: InteropFlowsGraphData
  size: number
  isSmallScreen: boolean
  dense: DenseGeometry | undefined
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
  dense,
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
        dense?.circleRadius,
      ),
    [
      visibleChainIds,
      data.chainData,
      size,
      isSmallScreen,
      topChainId,
      dense?.circleRadius,
    ],
  )

  const center = size / 2

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      overflow="visible"
    >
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
      <ParticleLayer
        flows={data.flows}
        chainData={data.chainData}
        visibleChainIds={visibleChainIds}
        layout={layout}
        interopChains={interopChains}
        centerX={center}
        centerY={center}
        isSmallScreen={isSmallScreen}
        baseDollarsPerParticle={baseDollarsPerParticle}
      />
      <ChainBubblesLayer
        interopChains={interopChains}
        layout={layout}
        chainData={data.chainData}
        isSmallScreen={isSmallScreen}
        center={center}
        dense={dense}
        linkChains={linkChains}
      />
    </svg>
  )
}
