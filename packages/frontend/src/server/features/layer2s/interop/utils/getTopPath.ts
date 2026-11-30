import { INTEROP_CHAINS } from '@l2beat/config'
import { getInteropChainHref } from '~/pages/interop/utils/getInteropChainHref'
import { ps } from '~/server/projects'
import { manifest } from '~/utils/Manifest'
import type { InteropFlowData } from './getFlows'

export type InteropTopPathChain = {
  id: string
  name: string
  iconUrl: string
  /** Chains without a page of their own are shown without a link. */
  href: string | undefined
}

export type InteropTopPathData = {
  chainA: InteropTopPathChain
  chainB: InteropTopPathChain
  volume: number
}

export async function getTopPath(
  flows: InteropFlowData[] | undefined,
): Promise<InteropTopPathData | undefined> {
  const path = pickTopPath(flows)
  if (!path) return undefined

  const l2Projects = await ps.getProjects({ where: ['scalingInfo'] })
  const l2ProjectSlugById = new Map(l2Projects.map((p) => [p.id, p.slug]))
  const toChain = (id: string): InteropTopPathChain => {
    const chain = INTEROP_CHAINS.find((c) => c.id === id)
    return {
      id,
      name: chain?.name ?? id,
      iconUrl: manifest.getUrl(`/icons/${chain?.iconSlug ?? id}.png`),
      // A chain with volume on the path is live, never upcoming.
      href: getInteropChainHref({ id }, l2ProjectSlugById),
    }
  }

  return {
    chainA: toChain(path.chainA),
    chainB: toChain(path.chainB),
    volume: path.volume,
  }
}

function pickTopPath(flows: InteropFlowData[] | undefined) {
  const paths = new Map<
    string,
    { chainA: string; chainB: string; volume: number }
  >()

  for (const flow of flows ?? []) {
    if (flow.volume === 0) continue

    const [firstChain, secondChain] = [flow.srcChain, flow.dstChain].toSorted()
    const key = `${firstChain}-${secondChain}`
    const current = paths.get(key)

    paths.set(key, {
      chainA: current?.chainA ?? flow.srcChain,
      chainB: current?.chainB ?? flow.dstChain,
      volume: (current?.volume ?? 0) + flow.volume,
    })
  }

  return Array.from(paths.values()).toSorted((a, b) => b.volume - a.volume)[0]
}
