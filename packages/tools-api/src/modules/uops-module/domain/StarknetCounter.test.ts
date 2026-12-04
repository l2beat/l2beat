import { type Block, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn } from 'earl'
import type { CountedBlock } from '../types'
import { StarknetCounter } from './StarknetCounter'

describe(StarknetCounter.name, () => {
  describe(StarknetCounter.prototype.countForBlock.name, () => {
    it('should return block with counted operations', () => {
      const mockBlock: Block = createBlock(1)

      const expectedResult: CountedBlock = {
        number: mockBlock.number,
        timestamp: mockBlock.timestamp,
        hash: mockBlock.hash,
        transactions: [
          {
            hash: 'tx1.hash',
            from: 'tx1.from',
            operationsCount: 1,
            type: 'INVOKE',
          },
          {
            hash: 'tx2.hash',
            from: 'tx2.from',
            operationsCount: 2,
            type: 'INVOKE',
          },
        ],
      }

      const counter = new StarknetCounter()

      counter.getOperationsCount = mockFn()
        .returnsOnce(expectedResult.transactions[0]?.operationsCount)
        .returnsOnce(expectedResult.transactions[1]?.operationsCount)

      const result = counter.countForBlock(mockBlock)
      expect(result).toEqual(expectedResult)
    })
  })

  describe(StarknetCounter.prototype.getOperationsCount.name, () => {
    it('should properly count user operations for block number lower than 3000', () => {
      const counter = new StarknetCounter()
      const tx = {
        hash: 'tx.hash',
        data: ['8'],
        type: 'INVOKE',
        to: '0x123',
        from: '0x456',
      }
      const blockNumber = 2999
      const result = counter.getOperationsCount(tx, blockNumber)
      expect(result).toEqual(1)
    })

    it('should properly count user operations for type INVOKE', () => {
      const counter = new StarknetCounter()
      const tx = {
        hash: 'tx.hash',
        data: ['0x3'],
        type: 'INVOKE',
        to: '0x123',
        from: '0x456',
      }
      const blockNumber = 3001
      const result = counter.getOperationsCount(tx, blockNumber)
      expect(result).toEqual(3)
    })

    it('should properly count user operations for types other than INVOKE', () => {
      const counter = new StarknetCounter()
      const tx = {
        hash: 'tx.hash',
        data: ['8'],
        type: 'DECLARE',
        to: '0x123',
        from: '0x456',
      }
      const blockNumber = 3001
      const result = counter.getOperationsCount(tx, blockNumber)
      expect(result).toEqual(1)
    })

    it('should properly count user operations when data is missing', () => {
      const counter = new StarknetCounter()
      const tx = {
        hash: 'tx.hash',
        data: [],
        type: 'INVOKE',
        to: '0x123',
        from: '0x456',
      }
      const blockNumber = 3001
      const result = counter.getOperationsCount(tx, blockNumber)
      expect(result).toEqual(1)
    })
  })
})

function createBlock(number: number, timestamp?: UnixTime): Block {
  return {
    number,
    timestamp: timestamp ?? UnixTime.now(),
    hash: `${number}.hash`,
    logsBloom: 'UNSUPPORTED',
    transactions: [
      {
        type: 'INVOKE',
        hash: 'tx1.hash',
        data: ['tx1.data'],
        to: 'tx1.to',
        from: 'tx1.from',
      },
      {
        type: 'INVOKE',
        hash: 'tx2.hash',
        data: ['tx2.data'],
        to: 'tx2.to',
        from: 'tx2.from',
      },
    ],
  }
}
