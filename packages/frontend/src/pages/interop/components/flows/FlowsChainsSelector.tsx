import { ChainsMultiSelect } from '../chain-selector/ChainsMultiSelect'
import type { InteropChainWithIcon } from '../chain-selector/types'
import { MIN_SELECTED_CHAINS } from './consts'
import { useInteropFlows } from './utils/InteropFlowsContext'

export function FlowsChainsSelector({
  allChains,
}: {
  allChains: InteropChainWithIcon[]
}) {
  const {
    selectedChains,
    pinnedChainId,
    toggleChainSelection,
    selectAllChains,
    deselectAllChains,
  } = useInteropFlows()

  return (
    <ChainsMultiSelect
      allChains={allChains}
      selectedChains={selectedChains}
      pinnedChainId={pinnedChainId}
      onToggle={toggleChainSelection}
      onSelectAll={selectAllChains}
      onDeselectAll={deselectAllChains}
      min={MIN_SELECTED_CHAINS}
    />
  )
}
