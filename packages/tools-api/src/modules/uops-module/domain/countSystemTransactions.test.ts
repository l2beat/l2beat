import { expect } from 'earl'
import { countSystemTransactions } from './countSystemTransactions'

// Why: the explorer must leave out the transactions that `assessCount` in
// packages/backend subtracts, block by block.
describe(countSystemTransactions.name, () => {
  it('counts one from the given block for SubtractOneSinceBlock', () => {
    const count = countSystemTransactions({
      type: 'SubtractOneSinceBlock',
      blockNumber: 5,
    })

    expect(count(4)).toEqual(0)
    expect(count(5)).toEqual(1)
  })

  it('uses the last step at or below the block for SubtractSinceBlocks', () => {
    const count = countSystemTransactions({
      type: 'SubtractSinceBlocks',
      steps: [
        { blockNumber: 100, count: 2 },
        { blockNumber: 1, count: 1 },
      ],
    })

    expect(count(0)).toEqual(0)
    expect(count(99)).toEqual(1)
    expect(count(100)).toEqual(2)
  })
})
