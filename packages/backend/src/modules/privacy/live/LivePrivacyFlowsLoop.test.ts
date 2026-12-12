import { Logger } from '@l2beat/backend-tools'
import { type Database, LivePrivacyFlows } from '@l2beat/database'
import type { IRpcClient } from '@l2beat/shared'
import { EthereumAddress, type Log, UnixTime } from '@l2beat/shared-pure'
import { type InstalledClock, install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import { utils } from 'ethers'
import { describeDatabase } from '../../../test/database'
import type { Configuration } from '../../../tools/uif/multi/types'
import { ChainTargetIndexer } from '../../chain-head/ChainTargetIndexer'
import type { PrivacyFlowIndexerConfig } from '../types'
import { LivePrivacyFlowsLoop } from './LivePrivacyFlowsLoop'
import { LivePrivacyIndexer } from './LivePrivacyIndexer'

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

describeDatabase(LivePrivacyFlowsLoop.name, (db) => {
  let time: InstalledClock
  beforeEach(async () => {
    const head = await db.liveChainHead.find('ethereum')
    if (head)
      await db.liveChainHead.update({
        ...head,
        hash: 'h1000',
        parentHash: 'h999',
        number: 1000,
      })
    await db.livePrivacy.rewind(0)
    await db.appState.deleteByKey('livePrivacyFlows')
    logIndex = 0
    time = install({ now: NOW * 1000, toFake: ['Date'] })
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
        log({ topic: WITHDRAWAL, timestamp: HOUR + 11 }),
        log({ topic: WITHDRAWAL, timestamp: HOUR + 20 }),
      ],
    })

    await run()

    expect(rpcClient.getLogs.calls[0]?.args.slice(0, 2)).toEqual([
      FROM_BLOCK,
      1000,
    ])
    const hour = { projectId: 'project', priceId: 'ethereum' }
    const { recent: _, recentFrom: __, ...snapshot } = await read()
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

    expect((await read()).recent).toEqual([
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

    const recent = (await read()).recent ?? []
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

    expect((await read()).recent?.length).toEqual(150)
    expect((await read()).recentFrom).toEqual(HOUR - 2 * UnixTime.HOUR)
  })

  it('refreshes prices on a repeated head without refetching logs or rewriting unchanged snapshots', async () => {
    const { run, read, rpcClient, privacyPrice, appState } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 10 })],
    })
    await run()
    expect((await read()).recent?.[0]?.valueUsd).toEqual(2000)
    privacyPrice.getPricesByPriceIdsInRange.resolvesTo([price(HOUR, 2500)])
    await run()
    await run()
    expect((await read()).hours[0]?.depositsUsd).toEqual(2500)
    expect((await read()).recent?.[0]?.valueUsd).toEqual(2500)
    expect(rpcClient.getLogs).toHaveBeenCalledTimes(1)
    expect(
      rpcClient.getBlockHeaders.calls.flatMap((c) => c.args[0]).length,
    ).toEqual(500)
    expect(appState.insert).toHaveBeenCalledTimes(2)
  })

  it('rejects older logs from an abandoned fork even before hourly indexing catches up', async () => {
    const deposit = {
      ...log({ topic: DEPOSIT, timestamp: HOUR + 1 }),
      blockNumber: 997,
      blockHash: 'h997',
    }
    const { run, appState, rpcClient } = createLoop({ logs: [deposit] })
    rpcClient.getBlockHeaders.resolvesToOnce([
      block(997, 'fork'),
      block(998),
      block(999),
    ])
    await expect(run()).toBeRejectedWith('Broken chain ancestry')
    expect(appState.insert).not.toHaveBeenCalled()
    await run()
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })

  it('connects each distinct log block to the tip through intervening headers', async () => {
    const deposit = {
      ...log({ topic: DEPOSIT, timestamp: HOUR + 10 }),
      blockNumber: 997,
      blockHash: 'h997',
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
    expect(rpcClient.getBlockHeaders).toHaveBeenOnlyCalledWith([997, 998, 999])
    expect((await read()).hours[0]?.depositsCount).toEqual(3)
    expect((await read()).recent?.[0]?.timestamp).toEqual(NOW - 12)
  })

  it('rejects an orphan log even when the header chain is valid', async () => {
    const { run, appState, rpcClient } = createLoop({
      logs: [
        {
          ...log({ topic: DEPOSIT, timestamp: HOUR + 1 }),
          blockNumber: 999,
          blockHash: 'other',
        },
      ],
    })
    rpcClient.getBlockHeaders.resolvesToOnce([block(999)])
    await expect(run()).toBeRejectedWith('Log from a different fork')
    expect(await db.livePrivacy.checkpoint()).toEqual(undefined)
    expect(appState.insert).not.toHaveBeenCalled()
  })

  it('rejects an abandoned log and matching header two blocks behind the accepted tip', async () => {
    const { run } = createLoop({
      logs: [
        {
          ...log({ topic: DEPOSIT, timestamp: HOUR + 1 }),
          blockNumber: 998,
          blockHash: 'abandoned998',
        },
      ],
    })
    await expect(run()).toBeRejectedWith('Broken chain ancestry')
    expect(await db.livePrivacy.checkpoint()).toEqual(undefined)
    expect(await db.livePrivacy.events(FROM, 1000)).toEqual([])
  })

  it('recovers delayed logs after an empty response, restart and skipped heads', async () => {
    const first = createLoop({ logs: [] })
    await first.run()
    const late = {
      ...log({ topic: DEPOSIT, timestamp: NOW - 12 }),
      blockNumber: 1000,
      blockHash: 'h1000',
    }
    const second = createLoop({ logs: [late] })
    await second.run(1004)
    expect((await second.read()).hours[0]?.depositsCount).toEqual(1)
    await second.run(1005)
    expect((await db.livePrivacy.events(FROM, 1005)).length).toEqual(1)
  })

  it('merges a partially indexed block without removing events from an earlier response', async () => {
    const deposit = {
      ...log({ topic: DEPOSIT, timestamp: NOW - 12 }),
      blockNumber: 1000,
      blockHash: 'h1000',
    }
    const withdrawal = {
      ...log({ topic: WITHDRAWAL, timestamp: NOW - 12 }),
      blockNumber: 1000,
      blockHash: 'h1000',
    }
    const { run, read, rpcClient } = createLoop({ logs: [deposit, withdrawal] })
    rpcClient.getLogs.resolvesToOnce([deposit])
    await run()
    rpcClient.getLogs.resolvesToOnce([withdrawal])
    await run(1001)
    expect((await read()).hours[0]?.depositsCount).toEqual(1)
    expect((await read()).hours[0]?.withdrawalsCount).toEqual(1)
    expect((await db.livePrivacy.events(FROM, 1001)).length).toEqual(2)
    await run(1002)
    expect((await read()).hours[0]?.depositsCount).toEqual(1)
    expect((await read()).hours[0]?.withdrawalsCount).toEqual(1)
    expect((await db.livePrivacy.events(FROM, 1002)).length).toEqual(2)
  })

  it('rejects a receipt from a different fork', async () => {
    const { run, rpcClient, appState } = createLoop({
      logs: [transacted({ blockHash: 'h500', transactionHash: '0xbb' })],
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
    indexerConfiguration.getByConfigurationIds.resolvesTo([coveredDeposit()])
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
    indexerConfiguration.getByConfigurationIds.resolvesTo([coveredDeposit()])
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
    await db.livePrivacy.rewind(0)
    expect(await db.appState.findByKey('livePrivacyFlows')).not.toEqual(
      undefined,
    )
    await expect(run()).toBeRejectedWith('Missing live privacy flows')
    expect(appState.insert).toHaveBeenCalledTimes(1)
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(undefined)
  })

  it('retries failed preparation on update before reading logs or publishing', async () => {
    const { run, indexerState, appState, rpcClient, target } = createLoop({
      logs: [],
    })
    indexerState.findByIndexerId.rejectsWithOnce(new Error('database busy'))
    await expect(run()).toBeRejectedWith('database busy')
    expect(target.current().tip.number).toEqual(1000)
    expect(rpcClient.getLogs).not.toHaveBeenCalled()
    expect(appState.insert).not.toHaveBeenCalled()

    await run()
    expect(rpcClient.getLogs).toHaveBeenCalledTimes(1)
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })

  it('keeps the previous snapshot when hourly validation times out', async () => {
    const { run, indexerConfiguration } = createLoop({ logs: [] })
    await run()
    const published = await db.appState.findByKey('livePrivacyFlows')
    expect(published).not.toEqual(undefined)
    indexerConfiguration.getByConfigurationIds.rejectsWithOnce(
      new Error('timeout'),
    )
    await expect(run(1001)).toBeRejectedWith('timeout')
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(published)
  })

  it('keeps a replacement published just after reading the checkpoint', async () => {
    const { run, loop, read, indexer, indexerConfiguration } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR - 1 })],
    })
    await run()
    const replacement = JSON.stringify({
      ...(await read()),
      head: { number: 1001, timestamp: NOW },
      hours: [],
      recent: [],
    })
    indexer.checkpoint = async () => {
      const checkpoint = await db.livePrivacy.checkpoint()
      await db.appState.insert({
        key: 'livePrivacyFlows',
        value: replacement,
        updatedBy: LivePrivacyFlowsLoop.name,
      })
      return checkpoint
    }
    indexerConfiguration.getByConfigurationIds.resolvesTo([coveredDeposit()])
    await expect(loop.run()).toBeRejectedWith(
      'Live privacy flow differs from hourly data',
    )
    expect((await db.appState.findByKey('livePrivacyFlows'))?.value).toEqual(
      replacement,
    )
  })

  it('keeps a valid view when only a later block disagrees with hourly data', async () => {
    const { run, indexerConfiguration } = createLoop({
      logs: [
        {
          ...log({ topic: DEPOSIT, timestamp: HOUR - 1 }),
          blockNumber: 1001,
          blockHash: 'h1001',
        },
      ],
    })
    await run()
    const published = await db.appState.findByKey('livePrivacyFlows')
    expect(published).not.toEqual(undefined)
    indexerConfiguration.getByConfigurationIds.resolvesTo([coveredDeposit()])
    await expect(run(1002)).toBeRejectedWith(
      'Live privacy flow differs from hourly data',
    )
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(published)
  })

  it('refreshes the projection once if ingestion advances during pricing', async () => {
    const { run, ingest, read, privacyPrice } = createLoop({ logs: [] })
    privacyPrice.getPricesByPriceIdsInRange.executesOnce(async () => {
      await ingest(1001)
      return []
    })
    await run()
    expect((await read()).head.number).toEqual(1001)
    expect(privacyPrice.getPricesByPriceIdsInRange).toHaveBeenCalledTimes(2)
  })

  for (const replace of [false, true]) {
    it(
      replace
        ? 'keeps a replacement published during hourly validation'
        : 'removes a disputed snapshot even when ingestion advanced',
      async () => {
        const { run, indexerConfiguration } = createLoop({
          logs: [log({ topic: DEPOSIT, timestamp: HOUR - 1 })],
        })
        await run()
        expect(await db.appState.findByKey('livePrivacyFlows')).not.toEqual(
          undefined,
        )
        indexerConfiguration.getByConfigurationIds.executesOnce(async () => {
          await db.livePrivacy.append(
            {
              number: 1001,
              hash: 'h1001',
              parentHash: 'h1000',
              timestamp: NOW,
              windowFrom: FROM,
            },
            [],
          )
          if (replace) {
            await db.appState.insert({
              key: 'livePrivacyFlows',
              value: 'replacement',
              updatedBy: LivePrivacyFlowsLoop.name,
            })
          }
          return [coveredDeposit()]
        })
        await expect(run()).toBeRejectedWith(
          'Live privacy flow differs from hourly data',
        )
        expect(
          (await db.appState.findByKey('livePrivacyFlows'))?.value,
        ).toEqual(replace ? 'replacement' : undefined)
      },
    )
  }

  it('leaves the last snapshot alone when a read fails', async () => {
    const { run, appState, rpcClient } = createLoop({ logs: [] })
    rpcClient.getLogs.rejectsWithOnce(new Error('above indexed height'))

    await expect(run()).toBeRejected()
    expect(appState.insert).not.toHaveBeenCalled()

    await run()
    expect(appState.insert).toHaveBeenCalledTimes(1)
  })

  it('replays the recent tail only when the head advances after restart', async () => {
    const first = createLoop({ logs: [] })
    await first.run()
    const second = createLoop({ logs: [] })
    await second.run()
    expect(second.rpcClient.getLogs).not.toHaveBeenCalled()
    await second.run(1004)
    expect(second.rpcClient.getLogs.calls[0].args.slice(0, 2)).toEqual([
      985, 1004,
    ])
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1004)
  })

  it('keeps raw coverage and retries only pricing when a price is missing', async () => {
    const { run, read, rpcClient, privacyPrice } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 1 })],
    })
    privacyPrice.getPricesByPriceIdsInRange.resolvesToOnce([])
    await expect(run()).toBeRejected()
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1000)
    expect((await db.livePrivacy.events(FROM, 1000))[0].amount).toEqual(
      10n ** 18n,
    )
    await run()
    expect((await read()).recent?.[0].valueUsd).toEqual(2000)
    expect(rpcClient.getLogs).toHaveBeenCalledTimes(1)
  })

  it('removes the old projection and replays only complete ranges after a fork', async () => {
    const { run, rpcClient, read, target, observe } = createLoop({ logs: [] })
    await run()
    rpcClient.getLogs.resolvesTo([
      {
        ...log({ topic: DEPOSIT, timestamp: NOW - 12 }),
        blockNumber: 1001,
        blockHash: 'h1001',
      },
    ])
    await run(1001)
    expect((await read()).recent?.length).toEqual(1)
    expect(await observe(1001, 'fork')).toEqual(1000)
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(undefined)
    expect(await db.livePrivacy.events(FROM, 1001)).toEqual([])
    rpcClient.getLogs.resolvesTo([])
    await run(1001, 'fork')
    expect((await read()).recent).toEqual([])
    expect(target.current().tip.hash).toEqual('fork')
  })

  it('retains the last matching sparse range through a privacy-only fork', async () => {
    const { run, observe, rpcClient, read } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 10 })],
    })
    await run()
    await run(1005)
    expect(await observe(1005, 'fork')).toEqual(1000)
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1000)
    expect((await db.livePrivacy.events(FROM, 1005)).length).toEqual(1)
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(undefined)
    await run(1005, 'fork')
    expect(rpcClient.getLogs.calls.at(-1)?.args.slice(0, 2)).toEqual([
      985, 1005,
    ])
    expect((await read()).recent?.length).toEqual(1)
  })

  it('keeps verified coverage when the root forked ahead of the only reader', async () => {
    const { run, observe } = createLoop({ logs: [] })
    await run()
    expect(await observe(1005, 'h1005')).toEqual(1005)
    expect(await observe(1005, 'fork')).toEqual(1000)
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1000)
  })

  it('skips orphaned range ends until a sparse checkpoint matches', async () => {
    const { run, observe } = createLoop({ logs: [] })
    await run()
    await db.livePrivacy.append(
      {
        number: 1002,
        hash: 'old1002',
        parentHash: 'h1001',
        timestamp: NOW,
        windowFrom: FROM,
      },
      [],
    )
    await db.livePrivacy.append(
      {
        number: 1003,
        hash: 'old1003',
        parentHash: 'old1002',
        timestamp: NOW,
        windowFrom: FROM,
      },
      [],
    )
    expect(await observe(1003, 'h1003')).toEqual(1000)
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1000)
  })

  it('checks a shorter tip against retained range ends after restart', async () => {
    const { run } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 10 })],
    })
    await run()
    await run(1001)
    await run(1003)
    const restarted = createLoop({ logs: [] })
    restarted.target.register({
      retainedFrom: () => FROM,
      checkpoint: async () => ({ ...block(100), timestamp: FROM - 1 }),
      rewind: mockFn(async (_height: number) => {}),
    })
    await expect(restarted.observe(1001, 'h1001')).toBeRejectedWith(
      'RPC behind stored checkpoint',
    )
    expect(restarted.rpcClient.getBlockHeaders).not.toHaveBeenCalled()
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1003)
    expect(await createLoop({ logs: [] }).observe(1001, 'fork')).toEqual(1000)
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1000)
    expect((await db.livePrivacy.events(FROM, 1000)).length).toEqual(1)
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(undefined)
  })

  it('checks expired fork evidence for an active reader even when the RPC lags the root', async () => {
    await createLoop({ logs: [] }).observe(1005, 'h1005')
    // Privacy last ran on another branch. Only its earlier range has expired.
    for (const number of [1000, 1007]) {
      await db.livePrivacy.append(
        {
          number,
          hash: 'old' + number,
          parentHash: 'old' + (number - 1),
          timestamp: HOUR + (number - 1001) * 12,
          windowFrom: FROM,
        },
        [],
      )
    }
    time.setSystemTime((NOW + 12 * UnixTime.HOUR) * 1000)

    const restarted = createLoop({ logs: [] })
    expect(await restarted.observe(1004, 'h1004')).toEqual(0)
    expect(await db.livePrivacy.checkpoint()).toEqual(undefined)
    expect((await db.liveChainHead.find('ethereum'))?.hash).toEqual('h1005')
    expect(restarted.target.current().tip.hash).toEqual('h1005')
  })

  for (const expired of [false, true]) {
    it(
      expired
        ? 'detects a shorter fork from an expired range end without keeping expired rows'
        : 'finds the conflict below a shorter tip in a gap between ranges',
      async () => {
        const { run } = createLoop({ logs: [] })
        await run()
        await run(1001)
        await run(1005)
        if (expired) time.setSystemTime((NOW + 13 * UnixTime.HOUR) * 1000)
        const { rpcClient, target } = createLoop({ logs: [] })
        const fork = (n: number) => ({
          ...block(n, 'fork' + n),
          parentHash: n === 1001 ? 'h1000' : 'fork' + (n - 1),
          timestamp: UnixTime.now() - (1003 - n) * 12,
        })
        rpcClient.getLatestBlockNumber.resolvesTo(1003)
        rpcClient.getBlock.executes(async (n) => fork(Number(n)))
        rpcClient.getBlockHeaders.executes(async (numbers) => numbers.map(fork))
        expect(await target.poll()).toEqual(expired ? 0 : 1000)
        expect((await db.livePrivacy.checkpoint())?.number).toEqual(
          expired ? undefined : 1000,
        )
        expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(
          undefined,
        )
      },
    )
  }

  it('keeps a privacy checkpoint through its full hourly window and fences it after expiry', async () => {
    const { run, observe, target, rpcClient } = createLoop({ logs: [] })
    await run()
    const old = target.current()
    time.setSystemTime((NOW + 12 * UnixTime.HOUR) * 1000)
    await observe(1004, 'h1004')
    expect(target.current().revision).toEqual(old.revision)
    expect(rpcClient.getBlockHeaders).toHaveBeenOnlyCalledWith([
      1001, 1002, 1003,
    ])
    time.setSystemTime((NOW + 13 * UnixTime.HOUR) * 1000)
    await observe(1008, 'h1008')
    expect(target.current().revision).not.toEqual(old.revision)
    expect(rpcClient.getBlockHeaders).toHaveBeenCalledTimes(1)
  })

  it('does not save a range if its end changed during extraction', async () => {
    const { run, rpcClient } = createLoop({ logs: [] })
    rpcClient.getBlock
      .resolvesToOnce(block(1000))
      .resolvesToOnce(block(1000, 'fork'))
    await expect(run()).toBeRejectedWith('Chain head changed during log read')
    expect(await db.livePrivacy.checkpoint()).toEqual(undefined)
  })

  it('retries only the projection on publication failure', async () => {
    const { run, rpcClient, appState } = createLoop({ logs: [] })
    await run()
    appState.insert.rejectsWithOnce(new Error('timeout'))
    await expect(run(1001)).toBeRejectedWith('timeout')
    expect((await db.livePrivacy.checkpoint())?.number).toEqual(1001)
    await run(1001)
    expect(rpcClient.getLogs.calls.map((c) => c.args.slice(0, 2))).toEqual([
      [500, 1000],
      [985, 1001],
    ])
  })

  it('clears incompatible coverage and fences a writer using an old configuration', async () => {
    const { run, indexer, target, rpcClient } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: HOUR + 10 })],
    })
    await run()
    const old = await indexer.checkpoint()
    const next = new LivePrivacyIndexer(
      target,
      indexer.db,
      indexer.configurations.slice(1),
      Logger.SILENT,
    )
    rpcClient.getLogs.rejectsWithOnce(new Error('RPC offline'))
    await expect(next.update(1, 1000)).toBeRejectedWith('RPC offline')
    expect(await db.livePrivacy.events(FROM, 1000)).toEqual([])
    expect(await db.appState.findByKey('livePrivacyFlows')).toEqual(undefined)
    expect(await db.livePrivacy.checkpoint()).toEqual(undefined)
    await expect(
      indexer.commit(target.current(), old, async () => {}),
    ).toBeRejectedWith('Privacy configuration changed')
  })

  it('prevents a delayed projection from publishing over a newer checkpoint', async () => {
    const { run, indexer, target } = createLoop({ logs: [] })
    await run()
    const head = target.current()
    const checkpoint = await indexer.checkpoint()
    await run(1001)
    await expect(
      indexer.commit(head, checkpoint, async () => {}),
    ).toBeRejectedWith('Privacy checkpoint changed')
  })

  it('removes expired events even when the head stays unchanged at the hour boundary', async () => {
    const { run, read, rpcClient } = createLoop({
      logs: [log({ topic: DEPOSIT, timestamp: FROM + 1 })],
    })
    await run()
    expect((await read()).recent?.length).toEqual(1)
    time.setSystemTime((HOUR + UnixTime.HOUR) * 1000)
    await run()
    expect((await read()).recent).toEqual([])
    expect((await read()).from).toEqual(FROM + UnixTime.HOUR)
    expect(rpcClient.getLogs).toHaveBeenCalledTimes(1)
  })

  function createLoop({ logs }: { logs: Log[] }) {
    const rpcClient = mockObject<IRpcClient>({
      chain: 'ethereum',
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
      getLogs: mockFn(async (from: number, to: number) =>
        logs.filter((l) => l.blockNumber >= from && l.blockNumber <= to),
      ),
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
      insert: mockFn(
        async (record: Parameters<Database['appState']['insert']>[0]) =>
          db.appState.insert(record),
      ),
      findByKey: db.appState.findByKey.bind(db.appState),
      deleteByKey: db.appState.deleteByKey.bind(db.appState),
    })
    const privacyPrice = mockObject<Database['privacyPrice']>({
      getPricesByPriceIdsInRange: mockFn().resolvesTo([
        price(FROM, 500),
        price(HOUR - 2 * UnixTime.HOUR, 1000),
        price(HOUR - UnixTime.HOUR, 2000),
      ]),
    })
    const indexerState = mockObject<Database['indexerState']>({
      findByIndexerId: mockFn(
        db.indexerState.findByIndexerId.bind(db.indexerState),
      ),
      upsert: db.indexerState.upsert.bind(db.indexerState),
    })
    const store = {
      ...db,
      indexerState,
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
    }
    const target = new ChainTargetIndexer(rpcClient, store, Logger.SILENT)
    let height = 0
    // Drive individual updates directly to assert errors before UIF retries them.
    class ManualPrivacy extends LivePrivacyIndexer {
      override get safeHeight() {
        return height
      }
    }
    const indexer = new ManualPrivacy(
      target,
      store,
      [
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
      Logger.SILENT,
    )
    const loop = new LivePrivacyFlowsLoop(indexer, Logger.SILENT)
    async function read() {
      const row = await db.appState.findByKey('livePrivacyFlows')
      if (!row) throw new Error('Missing published snapshot')
      return LivePrivacyFlows.parse(JSON.parse(row.value))
    }
    async function observe(number: number, hash: string) {
      rpcClient.getLatestBlockNumber.resolvesTo(number)
      rpcClient.getBlock.executes(async (n) =>
        block(Number(n), n === number ? hash : undefined),
      )
      return await target.poll()
    }
    async function ingest(number: number, hash = 'h' + number) {
      const to = await observe(number, hash)
      if (to !== number) throw new Error('Unexpected rewind')
      height = await indexer.update(1, to)
    }
    async function run(number = 1000, hash = 'h' + number) {
      await ingest(number, hash)
      await loop.run()
    }
    return {
      run,
      loop,
      ingest,
      indexerState,
      indexer,
      observe,
      target,
      read,
      appState,
      rpcClient,
      privacyPrice,
      indexerConfiguration,
      privacyFlowEvent,
    }
  }
})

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

function coveredDeposit() {
  return {
    id: 'deposit-' + POOL,
    indexerId: 'test',
    properties: '{}',
    currentHeight: HOUR - 1,
    minHeight: 0,
    maxHeight: null,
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
    blockHash: 'h' + (FROM_BLOCK + logIndex),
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
