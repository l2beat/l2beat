import { Logger } from '@l2beat/backend-tools'
import { type Database, LivePrivacyFlows } from '@l2beat/database'
import type { BlockProvider, IRpcClient, LogsProvider } from '@l2beat/shared'
import { EthereumAddress, type Log, UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { utils } from 'ethers'
import { mockDatabase } from '../../../test/database'
import type { Configuration } from '../../../tools/uif/multi/types'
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
    time = install({ now: NOW * 1000 })
  })
  afterEach(() => {
    time.uninstall()
  })

  it('stores the flows up to the newest block, per hour at its price', async () => {
    const { loop, read, logsProvider } = createLoop({
      logs: [
        // In the last block before the first hour, which the range includes.
        log({ topic: WITHDRAWAL, timestamp: FROM - 1 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR - 10 }),
        log({ topic: DEPOSIT, timestamp: HOUR + 10 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 10 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 20 }),
      ],
    })

    await loop.run()

    expect(logsProvider.getLogs.calls[0]?.args.slice(0, 2)).toEqual([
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
    const { loop, read } = createLoop({
      logs: [
        log({ topic: WITHDRAWAL, timestamp: FROM - 1 }),
        log({ topic: DEPOSIT, timestamp: HOUR - 10 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 10 }),
      ],
    })

    await loop.run()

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
    const { loop, read } = createLoop({
      logs: [
        log({ topic: DEPOSIT, timestamp: OLD }),
        ...Array.from({ length: 150 }, (_, i) =>
          log({ topic: WITHDRAWAL, timestamp: OLD + 1 + i }),
        ),
      ],
    })

    await loop.run()

    const recent = read().recent ?? []
    expect(recent.length).toEqual(51)
    expect(recent[0]?.timestamp).toEqual(OLD + 150)
    expect(recent.at(-1)?.direction).toEqual('deposit')
  })

  it('keeps every flow of the hours the hourly data may not have yet', async () => {
    const { loop, read } = createLoop({
      logs: [
        log({ topic: WITHDRAWAL, timestamp: HOUR - 2 * UnixTime.HOUR - 1 }),
        ...Array.from({ length: 150 }, (_, i) =>
          log({ topic: WITHDRAWAL, timestamp: HOUR - 2 * UnixTime.HOUR + i }),
        ),
      ],
    })

    await loop.run()

    expect(read().recent?.length).toEqual(150)
    expect(read().recentFrom).toEqual(HOUR - 2 * UnixTime.HOUR)
  })

  it('drops the flows of a replaced block and reads again only what it has not seen', async () => {
    const kept = transacted({ blockHash: '0xa', transactionHash: '0x1' })
    const replaced = transacted({ blockHash: '0xb', transactionHash: '0x2' })
    const { loop, read, logsProvider, rpcClient } = createLoop({
      logs: [kept, replaced],
    })

    await loop.run()
    expect(read().hours[0]?.withdrawalsCount).toEqual(2)

    logsProvider.getLogs.resolvesTo([kept])
    await loop.run()

    expect(read().hours[0]?.withdrawalsCount).toEqual(1)
    expect(rpcClient.getTransaction.calls.map((c) => c.args[0])).toEqual([
      '0x1',
      '0x2',
    ])
  })

  it('leaves the last snapshot alone when a read fails', async () => {
    const { loop, appState, logsProvider } = createLoop({ logs: [] })
    logsProvider.getLogs.rejectsWithOnce(new Error('above indexed height'))

    await expect(loop.run()).toBeRejected()
    expect(appState.insert).not.toHaveBeenCalled()

    await loop.run()
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })
})

function createLoop({ logs }: { logs: Log[] }) {
  const blockProvider = mockObject<BlockProvider>({
    getLatestBlockNumber: mockFn().resolvesTo(1000),
    getBlockHeader: mockFn(async (number: number | 'latest') => ({
      number: Number(number),
      timestamp: NOW - 12,
    })),
  })
  const logsProvider = mockObject<LogsProvider>({
    getLogs: mockFn().resolvesTo(logs),
  })
  const rpcClient = mockObject<IRpcClient>({
    getTransaction: mockFn().resolvesTo({ from: EthereumAddress.random() }),
    getTransactionReceipt: mockFn().resolvesTo({ logs: [] }),
  })
  const appState = mockObject<Database['appState']>({
    insert: mockFn().resolvesTo(undefined),
  })
  const loop = new LivePrivacyFlowsLoop(
    {
      db: mockDatabase({
        appState,
        privacyBlockTimestamp: mockObject<Database['privacyBlockTimestamp']>({
          findBlockNumberByChainAndTimestamp: mockFn(
            async (_chain: string, timestamp: number) =>
              timestamp === FROM ? FROM_BLOCK : undefined,
          ),
        }),
        privacyPrice: mockObject<Database['privacyPrice']>({
          getPricesByPriceIdsInRange: mockFn().resolvesTo([
            price(FROM, 500),
            price(HOUR - 2 * UnixTime.HOUR, 1000),
            price(HOUR - UnixTime.HOUR, 2000),
          ]),
        }),
      }),
      blockProvider,
      logsProvider,
      rpcClient,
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
      intervalMs: 1,
    },
    Logger.SILENT,
  )
  const read = () =>
    LivePrivacyFlows.parse(
      JSON.parse(String(appState.insert.calls.at(-1)?.args[0].value)),
    )
  return { loop, read, appState, logsProvider, rpcClient }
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
    blockNumber: timestamp,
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
