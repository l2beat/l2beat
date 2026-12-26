import { formatCurrency } from '@l2beat/shared-pure'
import type { FlowsGraphChainData } from '~/server/features/layer2s/interop/getInteropFlowsOverview'
import { cn } from '~/utils/cn'
import type { InteropChainWithIcon } from '../../chain-selector/types'
import { useInteropFlows } from '../utils/InteropFlowsContext'

interface Props {
  chains: InteropChainWithIcon[]
  chainData: FlowsGraphChainData[]
}

/** Names and net flows of the graph's chains, for when they don't fit on it. */
export function ChainsLegend({ chains, chainData }: Props) {
  const { highlightedChains, pinnedChainId, toggleHighlightedChain } =
    useInteropFlows()
  const dataById = new Map(chainData.map((data) => [data.chainId, data]))
  const sortedChains = [...chains].sort(
    (a, b) =>
      (dataById.get(b.id)?.totalVolume ?? 0) -
      (dataById.get(a.id)?.totalVolume ?? 0),
  )

  return (
    <div className="w-full">
      <div className="mb-1 px-1 font-bold text-label-value-12 uppercase">
        Net flow by chain
      </div>
      <ul className="grid w-full grid-cols-2 gap-x-2">
        {sortedChains.map((chain) => {
          const netFlow = dataById.get(chain.id)?.netFlow ?? 0
          const isHighlighted = highlightedChains.includes(chain.id)
          return (
            <li key={chain.id} className="min-w-0">
              <button
                type="button"
                aria-pressed={isHighlighted}
                // The pinned chain always stays highlighted
                disabled={chain.id === pinnedChainId}
                onClick={() => toggleHighlightedChain(chain.id)}
                className={cn(
                  'flex min-h-8 w-full cursor-pointer items-center gap-1.5 rounded-sm px-1 text-left text-label-value-12 disabled:cursor-default',
                  isHighlighted && 'bg-brand text-white',
                )}
              >
                <img src={chain.iconUrl} alt="" className="size-4 shrink-0" />
                <span className="min-w-0 font-medium">{chain.name}</span>
                <span
                  className={cn(
                    'ml-auto shrink-0 font-medium',
                    !isHighlighted &&
                      (netFlow > 0 ? 'text-positive' : 'text-negative'),
                  )}
                >
                  {`${netFlow > 0 ? '+' : ''}${formatCurrency(netFlow, 'usd')}`}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
