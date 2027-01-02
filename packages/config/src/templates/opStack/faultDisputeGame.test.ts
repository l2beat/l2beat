import { expect } from 'earl'
import {
  getOpStackFullDisputeGameBondCostEther,
  getOpStackMaxCumulativeClockExtension,
} from './faultDisputeGame'

describe(getOpStackFullDisputeGameBondCostEther.name, () => {
  it('includes bonded claims from depth 0 through the maximum depth', () => {
    const fullPathCostEther = getOpStackFullDisputeGameBondCostEther(
      0.08 * 1e18,
      73,
    )

    expect(fullPathCostEther.toFixed(2)).toEqual('691.23')
  })

  it('charges the gas-scheduled move bonds when the init bond is zero', () => {
    const fullPathCostEther = getOpStackFullDisputeGameBondCostEther(0, 73)

    expect(fullPathCostEther.toFixed(2)).toEqual('691.15')
  })
})

describe(getOpStackMaxCumulativeClockExtension.name, () => {
  it('includes every standard extension and both special extensions', () => {
    const maxExtension = getOpStackMaxCumulativeClockExtension(
      73,
      10_800,
      86_400,
    )

    expect(maxExtension).toEqual(874_800)
  })
})
