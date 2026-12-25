import { Logger } from '@l2beat/backend-tools'
import type {
  BlockRangeWithTimestamps,
  InteropEventRecord,
} from '@l2beat/database'
import { type Block, type Log, UnixTime } from '@l2beat/shared-pure'
import { install } from '@sinonjs/fake-timers'
import { expect, mockFn, mockObject } from 'earl'
import type {
  InteropEvent,
  LogToCapture,
  TxToCapture,
} from '../../plugins/types'
import type { InteropEventStore } from '../capture/InteropEventStore'
import { CatchingUpState } from './CatchingUpState'
import type { DerivedTxStore } from './DerivedTxStore'
import { FollowingState } from './FollowingState'
import type { InteropEventSyncer } from './InteropEventSyncer'

const BLOCK = makeBlock(100, UnixTime(1_000))
const LOGS: Log[] = [mockObject<Log>({})]

describe(FollowingState.name, () => {
  describe(FollowingState.prototype.checkStatus.name, () => {
    it('switches to catching up when resync is requested', async () => {
      const syncer = createSyncer({
        getResyncState: mockFn().resolvesTo({
          resyncFrom: UnixTime(1),
          wipeRequired: false,
        }),
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.checkStatus()

      expect(nextState).toBeA(CatchingUpState)
    })

    it('switches to catching up when wipe is required without new blocks', async () => {
      const getLastSyncedRange = mockFn().resolvesTo(makeSyncedRange())
      const syncer = createSyncer({
        getResyncState: mockFn().resolvesTo({
          resyncFrom: undefined,
          wipeRequired: true,
        }),
        getLastSyncedRange,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.checkStatus()

      expect(nextState).toBeA(CatchingUpState)
      expect(getLastSyncedRange).not.toHaveBeenCalled()
    })

    // Why: the shared check may have read a request that is cleared by now, and
    // it also answers yes when its query fails.
    it('reads its own row before acting on the shared check', async () => {
      const getResyncState = mockFn().resolvesTo({
        resyncFrom: undefined,
        wipeRequired: false,
      })
      const mayHaveResyncRequest = mockFn()
        .resolvesToOnce(false)
        .resolvesToOnce(true)
      const syncer = createSyncer({ getResyncState, mayHaveResyncRequest })
      const state = new FollowingState(syncer, Logger.SILENT)

      expect(await state.checkStatus()).toEqual(state)
      expect(getResyncState).not.toHaveBeenCalled()

      expect(await state.checkStatus()).toEqual(state)
      expect(getResyncState).toHaveBeenCalledTimes(1)
    })

    it('returns itself when there is no resync request', async () => {
      const getLastSyncedRange = mockFn().resolvesTo(makeSyncedRange())
      const syncer = createSyncer({
        getResyncState: mockFn().resolvesTo({
          resyncFrom: undefined,
          wipeRequired: false,
        }),
        getLastSyncedRange,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.checkStatus()

      expect(nextState).toEqual(state)
      expect(getLastSyncedRange).not.toHaveBeenCalled()
    })
  })

  describe(FollowingState.prototype.processNewestBlock.name, () => {
    it('switches to catching up when resync is requested', async () => {
      const getLastSyncedRange = mockFn().resolvesTo(undefined)
      const getItemsToCapture = mockFn().returns({
        logsToCapture: [],
        txsToCapture: [],
      })
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getResyncState: mockFn().resolvesTo({
          resyncFrom: UnixTime(1),
          wipeRequired: false,
        }),
        getLastSyncedRange,
        getItemsToCapture,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.processNewestBlock(BLOCK, LOGS)

      expect(nextState).toBeA(CatchingUpState)
      expect(getLastSyncedRange).not.toHaveBeenCalled()
      expect(getItemsToCapture).not.toHaveBeenCalled()
      expect(saveProducedInteropEvents).not.toHaveBeenCalled()
    })

    it('switches to catching up when there is a gap larger than one block', async () => {
      const getItemsToCapture = mockFn().returns({
        logsToCapture: [],
        txsToCapture: [],
      })
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ toBlock: 98n }),
        ),
        getItemsToCapture,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.processNewestBlock(BLOCK, LOGS)

      expect(nextState).toBeA(CatchingUpState)
      expect(getItemsToCapture).not.toHaveBeenCalled()
      expect(saveProducedInteropEvents).not.toHaveBeenCalled()
    })

    it('ignores block when already synced at or past it', async () => {
      const getItemsToCapture = mockFn().returns({
        logsToCapture: [],
        txsToCapture: [],
      })
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ toBlock: 100n }),
        ),
        getItemsToCapture,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.processNewestBlock(BLOCK, LOGS)

      expect(nextState).toEqual(state)
      expect(getItemsToCapture).not.toHaveBeenCalled()
      expect(saveProducedInteropEvents).not.toHaveBeenCalled()
    })

    it('processes the next block when exactly one behind', async () => {
      const logA = mockObject<LogToCapture>({})
      const logB = mockObject<LogToCapture>({})
      const eventA = mockObject<InteropEvent>({})
      const eventB = mockObject<InteropEvent>({})
      const eventC = mockObject<InteropEvent>({})
      const captureLog = mockFn()
        .returnsOnce([eventA])
        .returnsOnce([eventB, eventC])
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
        ),
        getItemsToCapture: mockFn().returns({
          logsToCapture: [logA, logB],
          txsToCapture: [],
        }),
        captureLog,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      const nextState = await state.processNewestBlock(BLOCK, LOGS)

      expect(nextState).toEqual(state)
      expect(captureLog).toHaveBeenNthCalledWith(1, logA)
      expect(captureLog).toHaveBeenNthCalledWith(2, logB)
      expect(saveProducedInteropEvents).toHaveBeenCalledWith(
        [eventA, eventB, eventC],
        {
          fromBlock: 90n,
          fromTimestamp: UnixTime(0),
          toBlock: 100n,
          toTimestamp: UnixTime(1_000),
        },
        [],
        [],
      )
    })

    it('bootstraps range from the oldest event when no synced range exists', async () => {
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(undefined),
        getOldestEventForPluginAndChain: mockFn().resolvesTo(
          makeInteropEventRecord({
            blockNumber: 7,
            timestamp: UnixTime(70),
          }),
        ),
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)

      expect(saveProducedInteropEvents).toHaveBeenCalledWith(
        [],
        {
          fromBlock: 7n,
          fromTimestamp: UnixTime(70),
          toBlock: 100n,
          toTimestamp: UnixTime(1_000),
        },
        [],
        [],
      )
    })

    it('bootstraps range from the incoming block when no events exist', async () => {
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(undefined),
        getOldestEventForPluginAndChain: mockFn().resolvesTo(undefined),
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)

      expect(saveProducedInteropEvents).toHaveBeenCalledWith(
        [],
        {
          fromBlock: 100n,
          fromTimestamp: UnixTime(1_000),
          toBlock: 100n,
          toTimestamp: UnixTime(1_000),
        },
        [],
        [],
      )
    })

    it('saves an empty events list when nothing is captured', async () => {
      const logA = mockObject<LogToCapture>({})
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ toBlock: 99n }),
        ),
        getItemsToCapture: mockFn().returns({
          logsToCapture: [logA],
          txsToCapture: [],
        }),
        captureLog: mockFn().returnsOnce(undefined),
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)

      expect(saveProducedInteropEvents).toHaveBeenCalledWith(
        [],
        {
          fromBlock: 90n,
          fromTimestamp: UnixTime(0),
          toBlock: 100n,
          toTimestamp: UnixTime(1_000),
        },
        [],
        [],
      )
    })

    it('delegates tx capture to the syncer once per tx', async () => {
      const txToCapture = mockObject<TxToCapture>({
        chain: 'base',
        tx: mockObject<TxToCapture['tx']>({ hash: '0x123' }),
      })
      const txEvent = mockObject<InteropEvent>({})
      const captureTx = mockFn().returnsOnce({
        events: [txEvent],
        fulfilledCreatorEvents: [],
      })
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
        ),
        getItemsToCapture: mockFn().returns({
          logsToCapture: [],
          txsToCapture: [txToCapture],
        }),
        captureTx,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)

      expect(captureTx).toHaveBeenCalledWith(txToCapture)
      expect(saveProducedInteropEvents).toHaveBeenCalledWith(
        [txEvent],
        {
          fromBlock: 90n,
          fromTimestamp: UnixTime(0),
          toBlock: 100n,
          toTimestamp: UnixTime(1_000),
        },
        [],
        [],
      )
    })

    it('reads the resync state and synced range once for consecutive blocks', async () => {
      const getResyncState = mockFn().resolvesTo({
        resyncFrom: undefined,
        wipeRequired: false,
      })
      const getLastSyncedRange = mockFn().resolvesTo(
        makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
      )
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getResyncState,
        getLastSyncedRange,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)
      await state.processNewestBlock(makeBlock(101, UnixTime(1_010)), LOGS)

      expect(getResyncState).toHaveBeenCalledTimes(1)
      expect(getLastSyncedRange).toHaveBeenCalledTimes(1)
      expect(saveProducedInteropEvents).toHaveBeenCalledTimes(2)
      expect(saveProducedInteropEvents.calls[1]?.args[1]).toEqual({
        fromBlock: 90n,
        fromTimestamp: UnixTime(0),
        toBlock: 101n,
        toTimestamp: UnixTime(1_010),
      })
    })

    // Why: saving the range of every empty block was tens of millions of writes
    // a day. How: follow two empty blocks and look at what is left to save.
    it('leaves the range of empty blocks to the end of the batch', async () => {
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ toBlock: 99n }),
        ),
        storedErrorMayExist: false,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)
      await state.processNewestBlock(makeBlock(101, UnixTime(1_010)), LOGS)

      const unsaved = {
        afterBlock: 99n,
        toBlock: 101n,
        toTimestamp: UnixTime(1_010),
      }
      expect(saveProducedInteropEvents).not.toHaveBeenCalled()
      expect(state.getUnsavedRange()).toEqual(unsaved)

      state.markSaved(unsaved)
      expect(state.getUnsavedRange()).toEqual(undefined)
    })

    // Why: extending can only update a stored range, and the first one has yet
    // to be inserted.
    it('saves the first range at once even when the block is empty', async () => {
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        storedErrorMayExist: false,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)

      expect(saveProducedInteropEvents).toHaveBeenCalledTimes(1)
      expect(state.getUnsavedRange()).toEqual(undefined)
    })

    it('does not advance the cached range when saving fails', async () => {
      const getLastSyncedRange = mockFn().resolvesTo(
        makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
      )
      const saveProducedInteropEvents = mockFn()
        .rejectsWithOnce(new Error('db down'))
        .resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await expect(state.processNewestBlock(BLOCK, LOGS)).toBeRejectedWith(
        'db down',
      )
      const nextState = await state.processNewestBlock(BLOCK, LOGS)

      expect(nextState).toEqual(state)
      expect(getLastSyncedRange).toHaveBeenCalledTimes(1)
      expect(saveProducedInteropEvents).toHaveBeenCalledTimes(2)
      expect(saveProducedInteropEvents.calls[1]?.args[1]).toEqual(
        saveProducedInteropEvents.calls[0]?.args[1],
      )
    })

    it('checks for a resync request again after the interval', async () => {
      const clock = install({ now: 1_000_000 })
      try {
        const getResyncState = mockFn()
          .resolvesToOnce({ resyncFrom: undefined, wipeRequired: false })
          .resolvesTo({ resyncFrom: UnixTime(1), wipeRequired: false })
        const syncer = createSyncer({
          getResyncState,
          getLastSyncedRange: mockFn().resolvesTo(
            makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
          ),
        })
        const state = new FollowingState(syncer, Logger.SILENT)

        await state.processNewestBlock(BLOCK, LOGS)
        clock.tick(9_999)
        const sameState = await state.processNewestBlock(
          makeBlock(101, UnixTime(1_010)),
          LOGS,
        )
        clock.tick(1)
        const nextState = await state.processNewestBlock(
          makeBlock(102, UnixTime(1_020)),
          LOGS,
        )

        expect(sameState).toEqual(state)
        expect(nextState).toBeA(CatchingUpState)
        expect(getResyncState).toHaveBeenCalledTimes(2)
      } finally {
        clock.uninstall()
      }
    })

    it('counts a status check as a resync check', async () => {
      const getResyncState = mockFn().resolvesTo({
        resyncFrom: undefined,
        wipeRequired: false,
      })
      const syncer = createSyncer({
        getResyncState,
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
        ),
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.checkStatus()
      await state.processNewestBlock(BLOCK, LOGS)

      expect(getResyncState).toHaveBeenCalledTimes(1)
    })

    it('captures pending historical txs before processing the current block', async () => {
      const historicalEvent = mockObject<InteropEvent>({})
      const txToCapture = mockObject<TxToCapture>({
        chain: 'base',
        tx: mockObject<TxToCapture['tx']>({ hash: '0x123' }),
      })
      const txEvent = mockObject<InteropEvent>({})
      const historicalCreatorEvent = mockObject<InteropEvent>({})
      const historicalCheckedEvent = mockObject<InteropEvent>({})
      const txCreatorEvent = mockObject<InteropEvent>({})
      const capturePendingHistoricalTxs = mockFn().resolvesTo({
        events: [historicalEvent],
        fulfilledCreatorEvents: [historicalCreatorEvent],
        checkedInHistoryEvents: [historicalCheckedEvent],
      })
      const captureTx = mockFn().returnsOnce({
        events: [txEvent],
        fulfilledCreatorEvents: [txCreatorEvent],
      })
      const saveProducedInteropEvents = mockFn().resolvesTo(undefined)
      const syncer = createSyncer({
        getLastSyncedRange: mockFn().resolvesTo(
          makeSyncedRange({ fromBlock: 90n, toBlock: 99n }),
        ),
        getItemsToCapture: mockFn().returns({
          logsToCapture: [],
          txsToCapture: [txToCapture],
        }),
        capturePendingHistoricalTxs,
        captureTx,
        saveProducedInteropEvents,
      })
      const state = new FollowingState(syncer, Logger.SILENT)

      await state.processNewestBlock(BLOCK, LOGS)

      expect(capturePendingHistoricalTxs).toHaveBeenCalledWith(100n)
      expect(saveProducedInteropEvents).toHaveBeenCalledWith(
        [historicalEvent, txEvent],
        {
          fromBlock: 90n,
          fromTimestamp: UnixTime(0),
          toBlock: 100n,
          toTimestamp: UnixTime(1_000),
        },
        [historicalCreatorEvent, txCreatorEvent],
        [historicalCheckedEvent],
      )
    })
  })
})

function createSyncer(
  overrides: Partial<InteropEventSyncer> = {},
): InteropEventSyncer {
  return mockObject<InteropEventSyncer>({
    chain: 'ethereum',
    cluster: {
      name: 'mock-cluster',
      plugins: [],
    } as InteropEventSyncer['cluster'],
    store: mockObject<InteropEventStore>({
      derivedTxStore: mockObject<DerivedTxStore>({
        get: mockFn().returns([]),
        getCreatorEvents: mockFn().returns(undefined),
        resetHistoryCheck: mockFn().returns(undefined),
      }),
    }),
    getResyncState: mockFn().resolvesTo({
      resyncFrom: undefined,
      wipeRequired: false,
    }),
    mayHaveResyncRequest: mockFn().resolvesTo(true),
    getLastSyncedRange: mockFn().resolvesTo(undefined),
    getOldestEventForPluginAndChain: mockFn().resolvesTo(undefined),
    getItemsToCapture: mockFn().returns({
      logsToCapture: [],
      txsToCapture: [],
    }),
    captureLog: mockFn().returns(undefined),
    capturePendingHistoricalTxs: mockFn().resolvesTo({
      events: [],
      fulfilledCreatorEvents: [],
      checkedInHistoryEvents: [],
    }),
    captureTx: mockFn().returns(undefined),
    // Makes every block save its range at once, so tests can look at it.
    storedErrorMayExist: true,
    saveProducedInteropEvents: mockFn().resolvesTo(undefined),
    blockProcessingStats: mockObject<
      InteropEventSyncer['blockProcessingStats']
    >({
      record: mockFn().returns(undefined),
    }),
    ...overrides,
  })
}

function makeBlock(number: number, timestamp: UnixTime): Block {
  return {
    number,
    timestamp,
    hash: '0x',
    logsBloom: '0x',
    transactions: [],
  }
}

function makeSyncedRange(
  overrides: Partial<BlockRangeWithTimestamps> = {},
): BlockRangeWithTimestamps {
  return {
    fromBlock: 90n,
    fromTimestamp: UnixTime(0),
    toBlock: 99n,
    toTimestamp: UnixTime(0),
    ...overrides,
  }
}

function makeInteropEventRecord(
  overrides: Partial<InteropEventRecord> = {},
): InteropEventRecord {
  return {
    plugin: 'mock-plugin',
    eventId: 'evt-1',
    type: 'mock-event',
    expiresAt: UnixTime(0),
    timestamp: UnixTime(0),
    chain: 'mock-chain',
    blockNumber: 1,
    args: {},
    ctx: {
      timestamp: UnixTime(0),
      chain: 'mock-chain',
      txHash: '0x',
      logIndex: 0,
    },
    matched: false,
    unsupported: false,
    derivedFulfilled: false,
    derivedCheckedInHistory: false,
    direction: undefined,
    ...overrides,
  }
}
