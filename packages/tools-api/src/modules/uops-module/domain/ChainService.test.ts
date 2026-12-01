import { assert, type Block, type Transaction } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { type BlockClient, ChainService } from './ChainService'
import { RpcCounter } from './RpcCounter'

// Why: ETHBEAT's activity counts leave out the system transactions that
// `adjustCount` describes, so the explorer has to mark the same ones or its
// numbers disagree with the published ones. How: a Base-like chain with two
// system deposits opening every block.
describe(ChainService.name, () => {
  const blocks = [block(10, [deposit('a'), deposit('b'), userTx('c')])]
  const client = mockObject<BlockClient>({
    getBlockWithTransactions: async (number) => {
      const found = blocks.find((b) => b.number === number)
      assert(found, `No block ${number}`)
      return found
    },
  })
  const chainService = new ChainService(client, new RpcCounter(), () => 2)

  it('marks the system transactions of a block as excluded', async () => {
    const result = await chainService.getBlock(10)

    expect(result.transactions.map((tx) => [tx.hash, !!tx.excluded])).toEqual([
      ['a', true],
      ['b', true],
      ['c', false],
    ])
  })
})

function block(number: number, transactions: Transaction[]): Block {
  return {
    number,
    hash: `${number}`,
    logsBloom: '0x',
    timestamp: 0,
    transactions,
  }
}

function deposit(hash: string): Transaction {
  return { hash, from: '0xdead', to: '0x4200', data: '0x', type: '126' }
}

function userTx(hash: string): Transaction {
  return { hash, from: '0xuser', to: '0xdapp', data: '0x', type: '2' }
}
