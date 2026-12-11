import { Logger } from '@l2beat/backend-tools'
import type { EVMBlockWithTransactions, IRpcClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { ChainHead, type HeadReader } from './ChainHead'
import { ChainHeadLoop } from './ChainHeads'

describe(ChainHead.name, () => {
  it('finds the last shared block for every fork depth and retention boundary', async () => {
    const { rpc } = setup()
    const head = new ChainHead(block(100), rpc)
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
    const head = new ChainHead(block(10), rpc)
    const old = { ...block(10), hash: 'old' }
    rpc.getBlock
      .resolvesToOnce(block(10))
      .resolvesToOnce(block(9))
      .resolvesToOnce(old)
    await expect(head.findFork(old, async (n) => block(n))).toBeRejectedWith(
      'Unstable fork boundary',
    )
  })

  it('rejects transactions fetched from a different fork for a header-only tip', async () => {
    const { rpc } = setup()
    const { transactions: _, ...header } = block(10)
    const head = new ChainHead(header, rpc)
    rpc.getBlockWithTransactions.resolvesToOnce({ ...block(10), hash: 'other' })
    await expect(head.getBlock(10)).toBeRejectedWith(
      'Chain head changed during read',
    )
  })
})

describe(ChainHeadLoop.name, () => {
  it('shares one numbered tip, including its transactions, between readers', async () => {
    const { rpc, loop } = setup()
    const first = reader(true)
    const second = reader(false)
    loop.subscribe(first)
    loop.subscribe(second)
    await loop.run()

    const head = first.read.calls[0].args[0]
    expect(second.read.calls[0].args[0] === head).toEqual(true)
    expect(await head.getBlock(10)).toEqual(block(10))
    expect(rpc.getLatestBlockNumber).toHaveBeenCalledTimes(1)
    expect(rpc.getBlockWithTransactions).toHaveBeenOnlyCalledWith(10)
    expect(rpc.getBlock).not.toHaveBeenCalled()
  })

  it('delivers the header to log readers when the full block is unavailable', async () => {
    const { rpc, loop } = setup()
    const logs = reader(false)
    loop.subscribe(reader(true))
    loop.subscribe(logs)
    rpc.getBlockWithTransactions.rejectsWithOnce(
      new Error('response too large'),
    )
    await loop.run()
    expect(rpc.getBlock).toHaveBeenCalledTimes(1)
    expect(rpc.getBlock.calls[0].args[0]).toEqual(10)
    expect(logs.read.calls[0].args[0].tip.hash).toEqual('h10')
  })

  it('does not retry a failed full block when only activity is listening', async () => {
    const { rpc, loop } = setup()
    loop.subscribe(reader(true))
    rpc.getBlockWithTransactions.rejectsWithOnce(new Error('unavailable'))
    await expect(loop.run()).toBeRejectedWith('unavailable')
    expect(rpc.getBlock).not.toHaveBeenCalled()
  })

  it('only fetches headers for log readers, including a replacement at the same height', async () => {
    const { rpc, loop } = setup()
    const logs = reader(false)
    loop.subscribe(logs)
    await loop.run()
    rpc.getBlock.resolvesTo({ ...block(10), hash: 'replacement' })
    await loop.run()
    expect(logs.read.calls.map((c) => c.args[0].tip.hash)).toEqual([
      'h10',
      'replacement',
    ])
    expect(rpc.getBlockWithTransactions).not.toHaveBeenCalled()
  })

  it('does not queue up a slow reader or let a failure stop the others', async () => {
    const { loop } = setup()
    const slow = reader(true)
    let release = () => {}
    slow.read.returnsOnce(
      new Promise<void>((resolve) => {
        release = resolve
      }),
    )
    const failing = reader(false)
    failing.read.rejectsWithOnce(new Error('range above indexed height'))
    const fast = reader(false)
    loop.subscribe(slow)
    loop.subscribe(failing)
    loop.subscribe(fast)
    await loop.run()
    await loop.run()
    expect(slow.read).toHaveBeenCalledTimes(1)
    release()
    await loop.run()
    expect(slow.read).toHaveBeenCalledTimes(2)
    expect(failing.read).toHaveBeenCalledTimes(3)
    expect(fast.read).toHaveBeenCalledTimes(3)
  })

  it('backs off through consecutive idle polls and resets after a new block', async () => {
    const { rpc, loop } = setup()
    for (let i = 0; i < 6; i++) await loop.run()
    expect(rpc.getLatestBlockNumber).toHaveBeenCalledTimes(4)
    rpc.getLatestBlockNumber.resolvesTo(11)
    for (let i = 0; i < 3; i++) await loop.run()
    expect(rpc.getLatestBlockNumber).toHaveBeenCalledTimes(6)
  })

  it('rejects a response for the wrong height before dispatch', async () => {
    const { rpc, loop } = setup()
    const logs = reader(false)
    loop.subscribe(logs)
    rpc.getBlock.resolvesTo(block(11))
    await expect(loop.run()).toBeRejectedWith(
      'Invalid block number in response',
    )
    expect(logs.read).not.toHaveBeenCalled()
  })
})

function reader(transactions: boolean) {
  return mockObject<HeadReader>({
    transactions,
    feature: 'test',
    read: mockFn(async (_head: ChainHead) => {}),
  })
}

function setup() {
  const rpc = mockObject<IRpcClient>({
    chain: 'ethereum',
    getLatestBlockNumber: mockFn().resolvesTo(10),
    getBlock: mockFn(async (n: number | 'latest') => block(Number(n))),
    getBlockWithTransactions: mockFn(async (n: number | 'latest') =>
      block(Number(n)),
    ),
  })
  return { rpc, loop: new ChainHeadLoop(rpc, Logger.SILENT) }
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
