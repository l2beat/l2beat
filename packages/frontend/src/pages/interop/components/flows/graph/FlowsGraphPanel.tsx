import { useRef, useState } from 'react'
import { Skeleton } from '~/components/core/Skeleton'
import { Logo } from '~/components/Logo'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import { CursorClickIcon } from '~/icons/CursorClick'
import type { InteropFlowsGraphData } from '~/server/features/layer2s/interop/getInteropFlowsOverview'
import { cn } from '~/utils/cn'
import type { InteropChainWithIcon } from '../../chain-selector/types'
import { MIN_SELECTED_CHAINS, MIN_SELECTED_PROTOCOLS } from '../consts'
import { useInteropFlows } from '../utils/InteropFlowsContext'
import { ChainsLegend } from './ChainsLegend'
import { FlowsGraph } from './FlowsGraph'
import { FlowsGraphSkeleton } from './FlowsGraphSkeleton'
import { getDenseGeometry } from './utils/denseLayout'

interface FlowsGraphPanelProps {
  activeChains: InteropChainWithIcon[]
  data: InteropFlowsGraphData | undefined
  hasEnoughChains: boolean
  hasEnoughProtocols: boolean
  isLoading: boolean
  baseDollarsPerParticle?: number
  topChainId?: string
  /** Chain bubbles link to their chain page instead of highlighting flows. */
  linkChains?: boolean
  className?: string
  maxSizeClassName?: string
}

export function FlowsGraphPanel({
  activeChains,
  data,
  hasEnoughChains,
  hasEnoughProtocols,
  isLoading,
  baseDollarsPerParticle,
  topChainId,
  linkChains,
  className,
  maxSizeClassName = 'max-w-[max(min(70svh,calc(100svh-20rem)),30rem)]',
}: FlowsGraphPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { width, height } = useResizeObserver({ ref: containerRef })

  const size =
    width && height ? getSteppedSize(Math.min(width, height)) : undefined
  const isSmallScreen = size ? size <= 500 : false

  // The graph is square, but labels of many chains can use the full width
  const rowRef = useRef<HTMLDivElement>(null)
  const [rowWidth, setRowWidth] = useState(0)
  useResizeObserver({
    ref: rowRef,
    onResize: ({ width = 0 }) =>
      setRowWidth(Math.floor(width / RESIZE_STEP) * RESIZE_STEP),
  })
  const showGraph =
    hasEnoughChains && hasEnoughProtocols && !isLoading && !!data
  const { selectedChains } = useInteropFlows()
  // The list has no links, and the home page shows few enough chains without it
  const dense =
    size && !linkChains
      ? getDenseGeometry(
          showGraph ? activeChains.length : selectedChains.length,
          size,
          rowWidth,
        )
      : undefined

  return (
    <div
      className={cn(
        'flex min-h-0 w-full flex-1 flex-col items-center pb-10 max-lg:order-2',
        className,
      )}
    >
      <div
        ref={rowRef}
        className="flex min-h-0 w-full min-w-0 flex-1 items-center justify-center"
      >
        <div
          id="flows-graph"
          className={cn(
            'flex aspect-square max-h-full min-h-0 w-full min-w-0 items-center justify-center',
            maxSizeClassName,
          )}
          ref={containerRef}
        >
          {!size ? (
            <Skeleton className="h-full w-full rounded-lg" />
          ) : !hasEnoughChains ? (
            <SelectionOverlay
              message={`Select at least ${MIN_SELECTED_CHAINS} chains to view the graph`}
            />
          ) : !hasEnoughProtocols ? (
            <SelectionOverlay
              message={`Select at least ${MIN_SELECTED_PROTOCOLS} protocol to view the graph`}
            />
          ) : isLoading || !data ? (
            <FlowsGraphSkeleton
              size={size}
              isSmallScreen={isSmallScreen}
              denseCircleRadius={dense?.circleRadius}
            />
          ) : (
            <FlowsGraph
              interopChains={activeChains}
              visibleChainIds={activeChains.map((chain) => chain.id)}
              data={data}
              size={size}
              isSmallScreen={isSmallScreen}
              dense={dense}
              baseDollarsPerParticle={baseDollarsPerParticle}
              topChainId={topChainId}
              linkChains={linkChains}
            />
          )}
        </div>
      </div>
      {showGraph && dense && !dense.hasLabels && (
        <ChainsLegend chains={activeChains} chainData={data.chainData} />
      )}
    </div>
  )
}

function SelectionOverlay({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <Logo
        animated={false}
        width={88 * 1.5}
        height={36 * 1.5}
        opacity={0.2}
        className="pointer-events-none"
      />
      <div className="pointer-events-none flex items-center justify-center pb-6">
        <div className="flex items-center gap-1.5 rounded-lg border border-divider bg-surface-primary px-3 py-2">
          <CursorClickIcon className="size-3.5 shrink-0 fill-brand-deep" />
          <p className="font-medium text-brand-deep text-label-value-14 leading-none">
            {message}
          </p>
        </div>
      </div>
    </div>
  )
}

const RESIZE_STEP = 50

function getSteppedSize(size: number) {
  const stepped = Math.max(Math.round(size / RESIZE_STEP) * RESIZE_STEP, 350)
  return Math.min(stepped, Math.floor(size))
}
