import { expect } from 'earl'
import { EVMTransaction } from './types'

describe('EVMTransaction parser', () => {
  it('parses bundle transaction with calls only', () => {
    const parsed = EVMTransaction.parse({
      hash: '0x1',
      from: '0x2',
      to: null,
      type: '0x76',
      blockNumber: '0xa',
      calls: [
        {
          to: '0x3',
          value: '0x9',
          input: '0xabcd',
          data: null,
        },
      ],
    })

    expect(parsed).toEqual({
      hash: '0x1',
      from: '0x2',
      to: undefined,
      data: undefined,
      value: undefined,
      type: '118',
      calls: [
        {
          to: '0x3',
          value: 9n,
          data: '0xabcd',
        },
      ],
      blobVersionedHashes: undefined,
      blockNumber: 10,
    })
  })
})
