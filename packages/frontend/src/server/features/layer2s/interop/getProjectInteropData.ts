import type { Project } from '@l2beat/config'
import { projectIdToChain } from '@l2beat/config/build/global/chainMap'
import type { ProjectId } from '@l2beat/shared-pure'
import type { InteropChainWithIcon } from '~/pages/interop/components/chain-selector/types'
import { MAX_DEFAULT_SELECTED_CHAINS } from '~/pages/interop/components/flows/consts'
import { mapInteropChainsToWithIcons } from '~/pages/interop/utils/mapInteropChainsToWithIcons'
import type { SsrHelpers } from '~/trpc/server'
import { manifest } from '~/utils/Manifest'
import { getInteropFlows } from './getInteropFlows'
import { getInteropChains } from './utils/getInteropChains'

export interface ProjectInteropData {
  chainId: string
  canonicalProtocolId: string | undefined
  interopChains: InteropChainWithIcon[]
  protocols: {
    id: string
    slug: string
    name: string
    iconUrl: string
  }[]
  defaultSelectedChains: string[]
  summary: {
    volume: number
    transferCount: number
    protocols: {
      items: {
        id: string
        /** Of the protocol page; undefined only if the protocol is not among the tracked ones. */
        slug: string | undefined
        name: string
        iconUrl: string
        volume: number
      }[]
      remainingCount: number
    }
    tokens: {
      items: {
        id: string
        symbol: string
        iconUrl: string
        volume: number
      }[]
      remainingCount: number
    }
  }
}

export async function getProjectInteropData(
  projectId: ProjectId,
  interopProjects: Project<'interopConfig'>[],
  helpers: SsrHelpers,
): Promise<ProjectInteropData | undefined> {
  const interopChains = mapInteropChainsToWithIcons(
    manifest,
    getInteropChains().filter((chain) => !chain.isUpcoming),
  )

  const projectChainId = projectIdToChain(projectId)
  const currentInteropChain = interopChains.find(
    (chain) => chain.id === projectChainId,
  )
  if (!currentInteropChain) return undefined

  const orderedInteropChains = [
    currentInteropChain,
    ...interopChains.filter((chain) => chain.id !== currentInteropChain.id),
  ]
  const defaultSelectedChains = orderedInteropChains
    .map((chain) => chain.id)
    .slice(0, MAX_DEFAULT_SELECTED_CHAINS)
  const allSelectedChains = orderedInteropChains.map((chain) => chain.id)
  const protocols = interopProjects.map((protocol) => ({
    id: protocol.id,
    slug: protocol.slug,
    name: protocol.interopConfig.name ?? protocol.name,
    iconUrl: manifest.getUrl(`/icons/${protocol.slug}.png`),
  }))
  const protocolIds = protocols.map((protocol) => protocol.id)
  const protocolSlugs = new Map<string, string>(
    protocols.map((p) => [p.id, p.slug]),
  )
  const [summaryInteropFlows] = await Promise.all([
    getInteropFlows({
      chains: allSelectedChains,
      protocolIds,
      anchorChain: currentInteropChain.id,
    }),
    // The flows section's default query. Without it the server renders the
    // section empty, and it grows once the data loads, moving every fragment
    // target below it.
    helpers.queryClient.prefetchQuery(
      helpers.trpc.interop.flows.queryOptions({
        chains: defaultSelectedChains,
        protocolIds,
      }),
    ),
  ])
  const currentChainData = summaryInteropFlows.chainData.find(
    (chain) => chain.chainId === currentInteropChain.id,
  )

  const canonicalProtocolId = interopProjects.some(
    (protocol) => protocol.id === projectId,
  )
    ? projectId
    : undefined

  return {
    chainId: currentInteropChain.id,
    canonicalProtocolId,
    interopChains: orderedInteropChains,
    protocols,
    defaultSelectedChains,
    summary: {
      volume: currentChainData?.totalVolume ?? 0,
      transferCount:
        (currentChainData?.transfersIn ?? 0) +
        (currentChainData?.transfersOut ?? 0),
      protocols: {
        items: (currentChainData?.topProtocols ?? []).map((protocol) => ({
          id: protocol.id,
          slug: protocolSlugs.get(protocol.id),
          name: protocol.name,
          iconUrl: protocol.iconUrl,
          volume: protocol.volume,
        })),
        remainingCount: Math.max(
          (currentChainData?.protocolCount ?? 0) -
            (currentChainData?.topProtocols.length ?? 0),
          0,
        ),
      },
      tokens: {
        items: (currentChainData?.topTokens ?? []).map((token) => ({
          id: token.id,
          symbol: token.symbol,
          iconUrl: token.iconUrl,
          volume: token.volume,
        })),
        remainingCount: Math.max(
          (currentChainData?.tokenCount ?? 0) -
            (currentChainData?.topTokens.length ?? 0),
          0,
        ),
      },
    },
  }
}
