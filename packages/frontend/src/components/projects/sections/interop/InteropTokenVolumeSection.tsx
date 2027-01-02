import { useQuery } from '@tanstack/react-query'
import partition from 'lodash/partition'
import { useMemo } from 'react'
import { Skeleton } from '~/components/core/Skeleton'
import { ProjectIconList } from '~/components/ProjectIconList'
import type { InteropChainWithIcon } from '~/pages/interop/components/chain-selector/types'
import {
  EMBEDDED_FLOWS_DOLLARS_PER_PARTICLE,
  MAX_DEFAULT_SELECTED_CHAINS,
  MIN_SELECTED_CHAINS,
  MIN_SELECTED_PROTOCOLS,
} from '~/pages/interop/components/flows/consts'
import { FlowsChainsSelector } from '~/pages/interop/components/flows/FlowsChainsSelector'
import { FlowsParticleLegend } from '~/pages/interop/components/flows/FlowsParticleLegend'
import { FlowsGraphPanel } from '~/pages/interop/components/flows/graph/FlowsGraphPanel'
import { useScaledParticleCounts } from '~/pages/interop/components/flows/graph/utils/useScaledParticleCounts'
import { MultipleChainsStats } from '~/pages/interop/components/flows/selection-panel/MultipleChainsStats'
import { SingleChainStats } from '~/pages/interop/components/flows/selection-panel/SingleChainStats'
import {
  InteropFlowsProvider,
  useInteropFlows,
} from '~/pages/interop/components/flows/utils/InteropFlowsContext'
import { UNRELIABLE_PRICE_NOTICE } from '~/pages/interop/token/getInteropTokenNotices'
import { useInteropTokenDashboard } from '~/pages/interop/token/InteropTokenDashboardContext'
import type { InteropTokenDashboardData } from '~/server/features/layer2s/interop/getInteropTokenData'
import { useTRPC } from '~/trpc/React'
import { ProjectSection } from '../ProjectSection'
import type { ProjectSectionProps } from '../types'

export interface InteropTokenVolumeSectionProps extends ProjectSectionProps {
  tokenId: string
  interopChains: InteropChainWithIcon[]
  isPriceUnreliable: boolean
  /** Pins the flows to the older snapshot the page shows; otherwise the latest is used. */
  snapshotTimestamp: number | undefined
}

export function InteropTokenVolumeSection({
  tokenId,
  interopChains,
  isPriceUnreliable,
  snapshotTimestamp,
  ...sectionProps
}: InteropTokenVolumeSectionProps) {
  const { data } = useInteropTokenDashboard()
  const protocols = data?.entries ?? []
  const sortedChains = useMemo(
    () => sortChainsByFlowVolume(interopChains, data?.flows ?? []),
    [interopChains, data?.flows],
  )
  const defaultSelectedChains = useMemo(
    () =>
      sortedChains
        .slice(0, MAX_DEFAULT_SELECTED_CHAINS)
        .map((chain) => chain.id),
    [sortedChains],
  )

  // Flows are drawn by USD volume, which is zero everywhere without a price.
  if (isPriceUnreliable) {
    return (
      <ProjectSection {...sectionProps}>
        <div className="rounded-lg bg-surface-secondary px-4 py-3 font-medium text-label-value-14 text-secondary">
          {UNRELIABLE_PRICE_NOTICE}
        </div>
      </ProjectSection>
    )
  }

  return (
    <ProjectSection {...sectionProps}>
      <InteropFlowsProvider
        key={defaultSelectedChains.join(',')}
        chains={sortedChains}
        protocols={protocols}
        defaultSelectedChains={defaultSelectedChains}
      >
        <Content
          tokenId={tokenId}
          snapshotTimestamp={snapshotTimestamp}
          interopChains={sortedChains}
        />
      </InteropFlowsProvider>
    </ProjectSection>
  )
}

function Content({
  tokenId,
  snapshotTimestamp,
  interopChains,
}: {
  tokenId: string
  snapshotTimestamp: number | undefined
  interopChains: InteropChainWithIcon[]
}) {
  const trpc = useTRPC()
  const { selectedChains, selectedProtocols, highlightedChains } =
    useInteropFlows()
  const hasEnoughChains = selectedChains.length >= MIN_SELECTED_CHAINS
  const hasEnoughProtocols = selectedProtocols.length >= MIN_SELECTED_PROTOCOLS
  const { data, isLoading } = useQuery(
    trpc.interop.flows.queryOptions(
      {
        chains: selectedChains,
        protocolIds: selectedProtocols,
        tokenId,
        snapshotTimestamp,
      },
      { enabled: hasEnoughChains && hasEnoughProtocols },
    ),
  )

  const activeIds = new Set<string>(
    (data?.chainData ?? [])
      .filter((chain) => chain.totalVolume > 0)
      .map((chain) => chain.chainId),
  )
  const [activeChains, inactiveChains] = partition(
    interopChains.filter((chain) => selectedChains.includes(chain.id)),
    (chain) => activeIds.has(chain.id),
  )

  const shouldShowInactiveChainsInfo =
    !!data && inactiveChains.length > 0 && !isLoading

  const visibleHighlightedChains = isLoading
    ? highlightedChains
    : highlightedChains.filter((chainId) => activeIds.has(chainId))
  const chainA = interopChains.find((c) => c.id === visibleHighlightedChains[0])
  const chainB =
    visibleHighlightedChains.length === 2
      ? interopChains.find((c) => c.id === visibleHighlightedChains[1])
      : undefined
  const { dollarsPerParticle } = useScaledParticleCounts(
    selectedChains,
    data?.chainData,
    data?.flows,
    EMBEDDED_FLOWS_DOLLARS_PER_PARTICLE,
  )

  return (
    <div className="flex flex-col gap-4">
      {/* One control over a centred graph: it sits on the graph's axis. */}
      <div className="mx-auto">
        <FlowsChainsSelector allChains={interopChains} />
      </div>
      <FlowsGraphPanel
        activeChains={activeChains}
        data={data}
        hasEnoughChains={hasEnoughChains}
        hasEnoughProtocols={hasEnoughProtocols}
        isLoading={isLoading}
        baseDollarsPerParticle={EMBEDDED_FLOWS_DOLLARS_PER_PARTICLE}
      />
      {!isLoading && data && (
        <FlowsParticleLegend
          layout="inline"
          className="justify-center text-center text-label-value-13 max-lg:order-3"
          totalVolume={data.stats.totalVolume}
          dollarsPerParticle={dollarsPerParticle}
        />
      )}
      {shouldShowInactiveChainsInfo && (
        <div className="flex min-h-6 w-full items-center justify-center gap-1.5 max-lg:order-3">
          {isLoading ? (
            <Skeleton className="h-4 w-40 md:h-5" />
          ) : (
            <>
              <span className="text-label-value-13 text-secondary">
                No transfers in the last 24 hours for
                {inactiveChains.length <= 3 &&
                  ` ${inactiveChains.map((chain) => chain.name).join(', ')}`}
              </span>
              {inactiveChains.length > 3 && (
                <ProjectIconList
                  projects={inactiveChains}
                  title="Chains without transfers"
                />
              )}
            </>
          )}
        </div>
      )}
      {chainA && (
        <div className="grid grid-cols-1 gap-2 max-lg:order-3 md:grid-cols-2 md:grid-rows-2 md:[&>*:first-child]:row-span-2">
          {visibleHighlightedChains.length === 1 && (
            <SingleChainStats
              chainId={chainA.id}
              selectedChains={selectedChains}
              tokenId={tokenId}
              snapshotTimestamp={snapshotTimestamp}
              hideTopProtocols
            />
          )}
          {visibleHighlightedChains.length === 2 && chainB && (
            <MultipleChainsStats
              chainIdA={chainA.id}
              chainIdB={chainB.id}
              selectedChains={selectedChains}
              tokenId={tokenId}
              snapshotTimestamp={snapshotTimestamp}
              hideTopProtocols
            />
          )}
        </div>
      )}
    </div>
  )
}

function sortChainsByFlowVolume(
  chains: InteropChainWithIcon[],
  flows: InteropTokenDashboardData['flows'],
): InteropChainWithIcon[] {
  const volumePerChain = new Map<string, number>()
  for (const flow of flows) {
    volumePerChain.set(
      flow.srcChain,
      (volumePerChain.get(flow.srcChain) ?? 0) + flow.volume,
    )
    volumePerChain.set(
      flow.dstChain,
      (volumePerChain.get(flow.dstChain) ?? 0) + flow.volume,
    )
  }
  return chains.toSorted(
    (a, b) => (volumePerChain.get(b.id) ?? 0) - (volumePerChain.get(a.id) ?? 0),
  )
}
