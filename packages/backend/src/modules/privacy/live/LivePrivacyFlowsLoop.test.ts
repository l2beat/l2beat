import { Logger } from '@l2beat/backend-tools'
import { type Database, LivePrivacyFlows } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { EthereumAddress, type Log, UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { utils } from 'ethers'
import { mockDatabase } from '../../../test/database'
import type { Configuration } from '../../../tools/uif/multi/types'
import { ChainHead } from '../../chain-head/ChainHead'
import type { PrivacyFlowIndexerConfig } from '../types'
import { LivePrivacyFlowsLoop } from './LivePrivacyFlowsLoop'

const HOUR = UnixTime.toStartOf(UnixTime(1796572800), 'hour')
const NOW = HOUR + 1800
const FROM = HOUR - 12 * UnixTime.HOUR
const FROM_BLOCK = 500
const OLD = HOUR - 5 * UnixTime.HOUR
const POOL = EthereumAddress.random()
const VAULT = EthereumAddress.random()
const ASSET = EthereumAddress.random()
const USER = EthereumAddress.random()
const DEPOSIT = utils.id('Deposit()')
const WITHDRAWAL = utils.id('Withdrawal()')
const vault = new utils.Interface([
  'event Transacted(uint256[] outputCommitments, uint256[] nullifierHashes, address indexed asset, uint256 withdrawnValue, address indexed caller)',
])

describe(LivePrivacyFlowsLoop.name, () => {
  let time: InstalledClock
  beforeEach(() => {
    logIndex = 0
    time = install({ now: NOW * 1000 })
  })
  afterEach(() => {
    time.uninstall()
  })

  it('stores the flows up to the newest block, per hour at its price', async () => {
    const { run, read, rpcClient } = createLoop({
      logs: [
        // In the last block before the first hour, which the range includes.
        log({ topic: WITHDRAWAL, timestamp: FROM - 1 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR - 10 }),
        log({ topic: DEPOSIT, timestamp: HOUR + 10 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 10 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 20 }),
      ],
    })

    await run()

    expect(rpcClient.getLogs.calls[0]?.args.slice(0, 2)).toEqual([
      FROM_BLOCK,
      1000,
    ])
    const hour = { projectId: 'project', priceId: 'ethereum' }
    const { recent: _, recentFrom: __, ...snapshot } = read()
    expect(snapshot).toEqual({
      from: FROM,
      head: { number: 1000, timestamp: NOW - 12 },
      projectIds: ['project'],
      hours: [
        {
          ...hour,
          hour: HOUR - UnixTime.HOUR,
          depositsUsd: 0,
          depositsCount: 0,
          withdrawalsUsd: 2000,
          withdrawalsCount: 1,
        },
        // The running hour has no price yet and takes the last one.
        {
          ...hour,
          hour: HOUR,
          depositsUsd: 2000,
          depositsCount: 1,
          withdrawalsUsd: 4000,
          withdrawalsCount: 2,
        },
      ],
    })
  })

  it('keeps the newest flows one by one, with their amount and value', async () => {
    const { run, read } = createLoop({
      logs: [
        log({ topic: WITHDRAWAL, timestamp: FROM - 1 }),
        log({ topic: DEPOSIT, timestamp: HOUR - 10 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 10 }),
      ],
    })

    await run()

    expect(read().recent).toEqual([
      {
        projectId: 'project',
        bucketId: 'bucket',
        direction: 'withdrawal',
        timestamp: HOUR + 10,
        txHash: `0x${HOUR + 10}`,
        logIndex: expect.a(Number),
        amount: 1,
        valueUsd: 2000,
      },
      {
        projectId: 'project',
        bucketId: 'bucket',
        direction: 'deposit',
        timestamp: HOUR - 10,
        txHash: `0x${HOUR - 10}`,
        logIndex: expect.a(Number),
        amount: 1,
        valueUsd: 2000,
      },
    ])
  })

  it('keeps an older deposit however many withdrawals follow it', async () => {
    const { run, read } = createLoop({
      logs: [
        log({ topic: DEPOSIT, timestamp: OLD }),
        ...Array.from({ length: 150 }, (_, i) =>
          log({ topic: WITHDRAWAL, timestamp: OLD + 1 + i }),
        ),
      ],
    })

    await run()

    const recent = read().recent ?? []
    expect(recent.length).toEqual(51)
    expect(recent[0]?.timestamp).toEqual(OLD + 150)
    expect(recent.at(-1)?.direction).toEqual('deposit')
  })

  it('keeps every flow of the hours the hourly data may not have yet', async () => {
    const { run, read } = createLoop({
      logs: [
        log({ topic: WITHDRAWAL, timestamp: HOUR - 2 * UnixTime.HOUR - 1 }),
        ...Array.from({ length: 150 }, (_, i) =>
          log({ topic: WITHDRAWAL, timestamp: HOUR - 2 * UnixTime.HOUR + i }),
        ),
      ],
    })

    await run()

    expect(read().recent?.length).toEqual(150)
    expect(read().recentFrom).toEqual(HOUR - 2 * UnixTime.HOUR)
  })

  it('drops the flows of a replaced block and reads again only what it has not seen', async () => {
    const kept = transacted({ blockHash: '0xa', transactionHash: '0x1' })
    const replaced = transacted({ blockHash: '0xb', transactionHash: '0x2' })
    const { run, read, rpcClient } = createLoop({
      logs: [kept, replaced],
    })

    await run()
    expect(read().hours[0]?.withdrawalsCount).toEqual(2)

    rpcClient.getLogs.resolvesTo([kept])
    await run(1000, 'replacement')

    expect(read().hours[0]?.withdrawalsCount).toEqual(1)
    expect(rpcClient.getTransaction.calls.map((c) => c.args[0])).toEqual([
      '0x1',
      '0x2',
    ])
  })

  it('ignores a known ancestor but rebuilds on a shorter fork at the same height', async () => {
    const { run, read, rpcClient } = createLoop({ logs: [] })
    await run(998)
    await run(999)
    rpcClient.getLogs.resolvesTo([
      {
        ...log({ topic: DEPOSIT, timestamp: NOW - 12 }),
        blockNumber: 1000,
        blockHash: 'h1000',
      },
    ])
    await run(1000)
    expect(read().recent?.length).toEqual(1)

    await run(998)
    expect(read().head.number).toEqual(1000)
    expect(rpcClient.getLogs).toHaveBeenCalledTimes(3)

    rpcClient.getLogs.resolvesTo([])
    await run(998, 'shorter')
    expect(rpcClient.getLogs.calls.at(-1)?.args.slice(0, 2)).toEqual([
      FROM_BLOCK,
      998,
    ])
    expect(read().head.number).toEqual(998)
    expect(read().recent).toEqual([])
    expect(read().hours).toEqual([])
  })

  it('rechecks a lower height outside the known history before replacing a snapshot', async () => {
    const { run, read, rpcClient } = createLoop({ logs: [] })
    await run()
    await run(980)
    expect(read().head.number).toEqual(1000)
    rpcClient.getLatestBlockNumber.resolvesTo(980)
    await run(980, 'shorter')
    expect(read().head.number).toEqual(980)
    expect(rpcClient.getLogs.calls.at(-1)?.args.slice(0, 2)).toEqual([
      FROM_BLOCK,
      980,
    ])
  })

  it('only reads new blocks, coalesces skipped heads and ignores repeats', async () => {
    const { run, rpcClient, read } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 1 })],
    })
    await run()
    await run()
    await run(998)
    rpcClient.getLogs.resolvesTo([
      {
        ...log({ topic: WITHDRAWAL, timestamp: HOUR + 10 }),
        blockNumber: 1001,
        blockHash: 'h1001',
      },
    ])
    await run(1001)
    expect(rpcClient.getLogs.calls.map((c) => c.args.slice(0, 2))).toEqual([
      [500, 1000],
      [1001, 1001],
    ])
    expect(read().hours[0]?.depositsCount).toEqual(1)
    expect(read().hours[0]?.withdrawalsCount).toEqual(1)
    rpcClient.getLogs.resolvesTo([])
    rpcClient.getBlock.resolvesToOnce(block(1001))
    await run(1005)
    expect(rpcClient.getLogs.calls.at(-1)?.args.slice(0, 2)).toEqual([
      1002, 1005,
    ])
  })

  it('rebuilds the window and removes expired flows at an hour boundary', async () => {
    const { run, read, rpcClient } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: FROM + 1 })],
    })
    await run()
    expect(read().recent?.length).toEqual(1)
    time.setSystemTime((NOW + UnixTime.HOUR) * 1000)
    rpcClient.getLogs.resolvesTo([])
    await run(1001)
    expect(rpcClient.getLogs.calls.at(-1)?.args.slice(0, 2)).toEqual([
      FROM_BLOCK + 100,
      1001,
    ])
    expect(read().from).toEqual(FROM + UnixTime.HOUR)
    expect(read().recent).toEqual([])
  })

  it('refreshes prices on a repeated head without refetching logs or rewriting unchanged snapshots', async () => {
    const { run, read, rpcClient, privacyPrice, appState } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 10 })],
    })
    await run()
    expect(read().recent?.[0]?.valueUsd).toEqual(2000)
    privacyPrice.getPricesByPriceIdsInRange.resolvesTo([price(HOUR, 2500)])
    await run()
    await run()
    expect(read().hours[0]?.depositsUsd).toEqual(2500)
    expect(read().recent?.[0]?.valueUsd).toEqual(2500)
    expect(rpcClient.getLogs).toHaveBeenCalledTimes(1)
    expect(rpcClient.getBlockHeaders).toHaveBeenCalledTimes(1)
    expect(appState.insert).toHaveBeenCalledTimes(2)
  })

  it('rejects older logs from an abandoned fork even before hourly indexing catches up', async () => {
    const deposit = {
      ...log({ topic: DEPOSIT, timestamp: HOUR + 1 }),
      blockNumber: 997,
    }
    const { run, appState, rpcClient } = createLoop({ logs: [deposit] })
    rpcClient.getBlockHeaders.resolvesToOnce([block(997)])
    await expect(run()).toBeRejectedWith('Log from a different fork')
    expect(appState.insert).not.toHaveBeenCalled()
    await run()
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })

  it('reuses extraction but takes the rebuilt timestamp from the verified header', async () => {
    const withdrawal = transacted({ blockHash: '0x1', transactionHash: '0x2' })
    withdrawal.blockTimestamp = undefined
    const { run, read, rpcClient } = createLoop({ logs: [withdrawal] })
    const header = block(withdrawal.blockNumber, withdrawal.blockHash)
    rpcClient.getBlockHeaders
      .resolvesToOnce([{ ...header, timestamp: HOUR - 1 }])
      .resolvesToOnce([{ ...header, timestamp: HOUR + 1 }])
    await run()
    expect(read().hours[0]?.hour).toEqual(HOUR - UnixTime.HOUR)
    await run(1000, 'replacement')
    expect(read().hours[0]?.hour).toEqual(HOUR)
    expect(read().recent?.[0]?.timestamp).toEqual(HOUR + 1)
    expect(rpcClient.getTransaction).toHaveBeenCalledTimes(1)
  })

  it('checks one header per distinct older block and uses the tip directly', async () => {
    const deposit = {
      ...log({ topic: DEPOSIT, timestamp: HOUR + 10 }),
      blockNumber: 997,
    }
    const { run, read, rpcClient } = createLoop({
      logs: [
        deposit,
        { ...deposit, logIndex: 1 },
        {
          ...deposit,
          logIndex: 2,
          transactionHash: '0x3',
          blockNumber: 1000,
          blockHash: 'h1000',
        },
      ],
    })
    await run()
    expect(rpcClient.getBlockHeaders).toHaveBeenOnlyCalledWith([997])
    expect(read().hours[0]?.depositsCount).toEqual(3)
    expect(read().recent?.[0]?.timestamp).toEqual(NOW - 12)
  })

  it('rejects a parent that agrees with the log but disagrees with the tip', async () => {
    const { run, appState } = createLoop({
      logs: [
        {
          ...log({ topic: DEPOSIT, timestamp: HOUR + 1 }),
          blockNumber: 999,
          blockHash: 'other',
        },
      ],
    })
    await expect(run()).toBeRejectedWith('Log from a different fork')
    expect(appState.insert).not.toHaveBeenCalled()
  })

  it('refuses an intermediate log from a different branch after skipped polls', async () => {
    const { run, appState, rpcClient } = createLoop({ logs: [] })
    await run()
    rpcClient.getBlock.resolvesToOnce(block(1000))
    rpcClient.getLogs.resolvesTo([
      {
        ...log({ topic: DEPOSIT, timestamp: HOUR + 1 }),
        blockNumber: 1001,
        blockHash: 'other',
      },
    ])
    await expect(run(1004)).toBeRejectedWith('Log from a different fork')
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })

  it('does not advance past a failed publication', async () => {
    const { run, rpcClient, appState } = createLoop({ logs: [] })
    await run()
    appState.insert.rejectsWithOnce(new Error('timeout'))
    await expect(run(1001)).toBeRejectedWith('timeout')
    await run(1001)
    expect(rpcClient.getLogs.calls.map((c) => c.args.slice(0, 2))).toEqual([
      [500, 1000],
      [1001, 1001],
      [1001, 1001],
    ])
  })

  it('does not publish when the head moves to a different fork during extraction', async () => {
    const { run, rpcClient, appState } = createLoop({ logs: [] })
    rpcClient.getBlock.resolvesToOnce(block(1000, 'other'))
    await expect(run()).toBeRejectedWith(
      'Chain head changed while reading privacy flows',
    )
    expect(appState.insert).not.toHaveBeenCalled()
  })

  it('rejects a receipt from a different fork', async () => {
    const { run, rpcClient, appState } = createLoop({
      logs: [transacted({ blockHash: '0xaa', transactionHash: '0xbb' })],
    })
    rpcClient.getTransactionReceipt.resolvesToOnce({
      blockHash: '0xcc',
      logs: [],
    })
    await expect(run()).toBeRejectedWith('Receipt from a different block')
    expect(appState.insert).not.toHaveBeenCalled()
  })

  it('withholds a snapshot that disagrees with a covered hourly configuration', async () => {
    const { run, appState, indexerConfiguration } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR - 1 })],
    })
    indexerConfiguration.getByConfigurationIds.resolvesTo([
      {
        id: 'deposit-' + POOL,
        indexerId: 'test',
        properties: '{}',
        currentHeight: HOUR - 1,
        minHeight: 0,
        maxHeight: null,
      },
    ])
    await expect(run()).toBeRejectedWith(
      'Live privacy flow differs from hourly data',
    )
    expect(appState.insert).not.toHaveBeenCalled()
  })

  it('compares only covered directions and rejects a missing sealed flow', async () => {
    const deposit = log({ topic: DEPOSIT, timestamp: HOUR - 1 })
    const { run, appState, indexerConfiguration, privacyFlowEvent, rpcClient } =
      createLoop({
        logs: [deposit, log({ topic: WITHDRAWAL, timestamp: HOUR - 2 })],
      })
    indexerConfiguration.getByConfigurationIds.resolvesTo([
      {
        id: 'deposit-' + POOL,
        indexerId: 'test',
        properties: '{}',
        currentHeight: HOUR - 1,
        minHeight: 0,
        maxHeight: null,
      },
    ])
    privacyFlowEvent.getByTimeRange.resolvesTo([
      {
        configurationId: 'deposit-' + POOL,
        projectId: 'project',
        bucketId: 'bucket',
        chain: 'ethereum',
        direction: 'deposit',
        timestamp: HOUR - 1,
        blockNumber: deposit.blockNumber,
        txHash: deposit.transactionHash,
        logIndex: deposit.logIndex,
        count: 1,
        amount: 10n ** 18n,
        priceId: 'ethereum',
        valueUsd: 1000,
      },
    ])
    await run()
    rpcClient.getLogs.resolvesTo([])
    await expect(run(1000, 'fork')).toBeRejectedWith(
      'Missing live privacy flows',
    )
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })

  it('leaves the last snapshot alone when a read fails', async () => {
    const { run, appState, rpcClient } = createLoop({ logs: [] })
    rpcClient.getLogs.rejectsWithOnce(new Error('above indexed height'))

    await expect(run()).toBeRejected()
    expect(appState.insert).not.toHaveBeenCalled()

    await run()
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })
})

function createLoop({ logs }: { logs: Log[] }) {
  const rpcClient = mockObject<IRpcClient>({
    getLatestBlockNumber: mockFn().resolvesTo(1000),
    getBlock: mockFn(),
    getBlockHeaders: mockFn(async (numbers: number[]) =>
      numbers.map((number) => {
        const log = logs.find((l) => l.blockNumber === number)
        return {
          ...block(number, log?.blockHash),
          timestamp: log?.blockTimestamp ?? NOW - 12,
        }
      }),
    ),
    getLogs: mockFn().resolvesTo(logs),
    getTransaction: mockFn().resolvesTo({ from: EthereumAddress.random() }),
    getTransactionReceipt: mockFn(async (hash: string) => ({
      blockHash: logs.find((log) => log.transactionHash === hash)?.blockHash,
      logs: [],
    })),
  })
  const indexerConfiguration = mockObject<Database['indexerConfiguration']>({
    getByConfigurationIds: mockFn().resolvesTo([]),
  })
  const privacyFlowEvent = mockObject<Database['privacyFlowEvent']>({
    getByTimeRange: mockFn().resolvesTo([]),
  })
  const appState = mockObject<Database['appState']>({
    insert: mockFn().resolvesTo(undefined),
  })
  const privacyPrice = mockObject<Database['privacyPrice']>({
    getPricesByPriceIdsInRange: mockFn().resolvesTo([
      price(FROM, 500),
      price(HOUR - 2 * UnixTime.HOUR, 1000),
      price(HOUR - UnixTime.HOUR, 2000),
    ]),
  })
  const loop = new LivePrivacyFlowsLoop(
    {
      db: mockDatabase({
        appState,
        indexerConfiguration,
        privacyFlowEvent,
        privacyBlockTimestamp: mockObject<Database['privacyBlockTimestamp']>({
          findBlockNumberByChainAndTimestamp: mockFn(
            async (_chain: string, timestamp: number) =>
              timestamp === FROM ? FROM_BLOCK : FROM_BLOCK + 100,
          ),
        }),
        privacyPrice,
      }),
      configurations: [
        config('deposit', POOL, DEPOSIT, {
          extractor: 'fixedAmount',
          params: { amount: (10n ** 18n).toString() },
        }),
        config('withdrawal', POOL, WITHDRAWAL, {
          extractor: 'fixedAmount',
          params: { amount: (10n ** 18n).toString() },
        }),
        config('withdrawal', VAULT, vault.getEventTopic('Transacted'), {
          extractor: 'privacyPoolsV2Value',
          params: { tokenAddress: ASSET },
        }),
      ],
    },
    Logger.SILENT,
  )
  const read = () =>
    LivePrivacyFlows.parse(
      JSON.parse(String(appState.insert.calls.at(-1)?.args[0].value)),
    )
  function run(number = 1000, hash = 'h' + number) {
    const tip = block(number, hash)
    rpcClient.getBlock.resolvesTo({ ...tip, transactions: [] })
    return loop.read(new ChainHead(tip, rpcClient))
  }
  return {
    run,
    read,
    appState,
    rpcClient,
    privacyPrice,
    indexerConfiguration,
    privacyFlowEvent,
  }
}

function block(number: number, hash = 'h' + number) {
  return {
    number,
    hash,
    parentHash: 'h' + (number - 1),
    timestamp: NOW - 12,
    logsBloom: '0x',
    gasUsed: 0,
    transactions: [],
  }
}

function price(timestamp: number, priceUsd: number) {
  return { configurationId: 'price', priceId: 'ethereum', timestamp, priceUsd }
}

function config(
  direction: 'deposit' | 'withdrawal',
  address: EthereumAddress,
  event: string,
  extractor: Pick<PrivacyFlowIndexerConfig, 'extractor' | 'params'>,
): Configuration<PrivacyFlowIndexerConfig> {
  const id = `${direction}-${address}`
  return {
    id,
    minHeight: 0,
    maxHeight: null,
    properties: {
      id,
      projectId: 'project',
      bucketId: 'bucket',
      direction,
      chain: 'ethereum',
      address,
      event,
      sinceTimestamp: 0,
      priceId: 'ethereum',
      decimals: 18,
      ...extractor,
    } as PrivacyFlowIndexerConfig,
  }
}

let logIndex = 0
function log({ topic, timestamp }: { topic: string; timestamp: number }): Log {
  return {
    address: POOL,
    topics: [topic],
    data: '0x',
    blockNumber: FROM_BLOCK + logIndex,
    blockHash: `0x${timestamp}`,
    transactionHash: `0x${timestamp}`,
    logIndex: logIndex++,
    blockTimestamp: timestamp,
  }
}

/** Needs the transaction to tell a withdrawal from a relayer's fee. */
function transacted(hashes: {
  blockHash: string
  transactionHash: string
}): Log {
  const { data, topics } = vault.encodeEventLog('Transacted', [
    [],
    [],
    ASSET,
    10n ** 18n,
    USER,
  ])
  return {
    ...log({ topic: '', timestamp: HOUR + 10 }),
    ...hashes,
    address: VAULT,
    data,
    topics,
  }
}
