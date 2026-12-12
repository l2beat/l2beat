import type { EVMBlockWithTransactions, IRpcClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { ChainHead } from './ChainHead'

describe(ChainHead.name, () => {
  it('finds the last shared block for every fork depth and retention boundary', async () => {
    const { rpc } = setup()
    const head = new ChainHead(block(100), rpc, 'rev')
    for (const first of [0, 1, 25, 87, 99, 100]) {
      for (let fork = first; fork <= 100; fork++) {
        const stored = async (n: number) =>
          n < first
            ? undefined
            : {
                ...block(n),
                hash: n < fork ? 'h' + n : 'old' + n,
              }
        const result = await head.findFork(
          { ...block(100), hash: 'old100' },
          stored,
        )
        expect(result?.ancestor?.number).toEqual(
          fork === first ? undefined : fork - 1,
        )
        expect(result?.replaced.number).toEqual(fork)
      }
    }
  })

  it('refuses to roll back when a second node disagrees about the fork', async () => {
    const { rpc } = setup()
    const head = new ChainHead(block(10), rpc, 'rev')
    const old = { ...block(10), hash: 'old' }
    rpc.getBlock
      .resolvesToOnce(block(10))
      .resolvesToOnce(block(9))
      .resolvesToOnce(old)
    await expect(head.findFork(old, async (n) => block(n))).toBeRejectedWith(
      'Unstable fork boundary',
    )
  })

  it('keeps an earlier UIF target tied to the accepted branch', async () => {
    const { rpc } = setup()
    const head = new ChainHead(block(10), rpc, 'rev')
    rpc.getBlockHeaders.resolvesToOnce([
      { ...block(8), hash: 'orphan' },
      block(9),
    ])
    await expect(head.at(8)).toBeRejectedWith('Broken chain ancestry')
    rpc.getBlockHeaders.resolvesToOnce([block(8), block(9)])
    expect((await head.at(8)).tip.hash).toEqual('h8')
  })

  it('validates the checkpoint across a skipped range even if there are no logs', async () => {
    const { rpc } = setup()
    const head = new ChainHead(block(10), rpc, 'rev')
    rpc.getBlockHeaders.resolvesToOnce([block(8), block(9)])
    await expect(
      head.getLogTimestamps([], 5, { ...block(7), hash: 'old' }),
    ).toBeRejectedWith('Chain anchor changed')
  })

  it('rejects transactions fetched from a different fork for a header-only tip', async () => {
    const { rpc } = setup()
    const { transactions: _, ...header } = block(10)
    const head = new ChainHead(header, rpc, 'rev')
    rpc.getBlockWithTransactions.resolvesToOnce({ ...block(10), hash: 'other' })
    await expect(head.getBlock(10)).toBeRejectedWith(
      'Chain head changed during read',
    )
  })
})

function setup() {
  const rpc = mockObject<IRpcClient>({
    chain: 'ethereum',
    getLatestBlockNumber: mockFn().resolvesTo(10),
    getBlock: mockFn(async (n: number | 'latest') => block(Number(n))),
    getBlockHeaders: mockFn(async (numbers: number[]) => numbers.map(block)),
    getBlockWithTransactions: mockFn(async (n: number | 'latest') =>
      block(Number(n)),
    ),
  })
  return { rpc }
}

function block(number: number): EVMBlockWithTransactions {
  return {
    number,
    timestamp: number,
    hash: 'h' + number,
    parentHash: 'h' + (number - 1),
    logsBloom: '0x',
    gasUsed: 0,
    transactions: [],
  }
}
