import { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  InteropPluginSyncedRangeRecord,
  InteropPluginSyncStateRecord,
} from '@l2beat/database'
import { RpcMetricsAggregator } from '@l2beat/shared'
import {
  type Block,
  type Log,
  type LongChainName,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import type { ChainApi } from '../../../../config/chain/ChainApi'
import { INDEXER_NAMES } from '../../../../tools/uif/indexerIdentity'
import type { PluginCluster } from '../../plugins'
import type {
  InteropPlugin,
  InteropPluginResyncable,
} from '../../plugins/types'
import type { InteropEventStore } from '../capture/InteropEventStore'
import { InteropDataCleaner } from './InteropDataCleaner'
import { InteropEventSyncer } from './InteropEventSyncer'
import { InteropSyncersManager } from './InteropSyncersManager'

describe(InteropSyncersManager.name, () => {
  describe('constructor runtime checks', () => {
    it('throws when cluster mixes resyncable and non-resyncable plugins', () => {
      const cluster: PluginCluster = {
        name: 'mixed-cluster',
        plugins: [
          makeResyncablePlugin('across'),
          makeNonResyncablePlugin('celer'),
        ],
      }

      expect(
        () =>
          new InteropSyncersManager(
            [cluster],
            ['ethereum'],
            ['ethereum'],
            [makeChainConfig('ethereum')],
            mockStore(),
            mockDb(),
            Logger.SILENT,
            mockAggregator(),
            false,
          ),
      ).toThrow(/mix of non- and resyncable plugins/)
    })

    it('skips clusters without resyncable plugins', () => {
      const cleanerStart = mockFn()
      const originalCleanerStart = InteropDataCleaner.prototype.start
      InteropDataCleaner.prototype.start =
        cleanerStart as unknown as InteropDataCleaner['start']

      try {
        const cluster: PluginCluster = {
          name: 'non-resyncable',
          plugins: [
            makeNonResyncablePlugin('across'),
            makeNonResyncablePlugin('celer'),
          ],
        }

        const manager = new InteropSyncersManager(
          [cluster],
          ['ethereum'],
          ['ethereum'],
          [makeChainConfig('ethereum')],
          mockStore(),
          mockDb(),
          Logger.SILENT,
          mockAggregator(),
          false,
        )

        manager.start()

        expect(manager.getSyncer('non-resyncable', 'ethereum')).toEqual(
          undefined,
        )
        expect(cleanerStart).not.toHaveBeenCalled()
      } finally {
        InteropDataCleaner.prototype.start = originalCleanerStart
      }
    })

    it('throws when chain config is missing for an enabled chain', () => {
      expect(
        () =>
          new InteropSyncersManager(
            [makeCluster('cluster-a')],
            ['ethereum'],
            ['ethereum'],
            [],
            mockStore(),
            mockDb(),
            Logger.SILENT,
            mockAggregator(),
            false,
          ),
      ).toThrow('Missing configuration for chain')
    })

    it('throws when rpc config is missing for an enabled chain', () => {
      expect(
        () =>
          new InteropSyncersManager(
            [makeCluster('cluster-a')],
            ['ethereum'],
            ['ethereum'],
            [makeChainConfig('ethereum', { withRpc: false })],
            mockStore(),
            mockDb(),
            Logger.SILENT,
            mockAggregator(),
            false,
          ),
      ).toThrow('Missing RPC config for chain')
    })
  })

  describe(InteropSyncersManager.prototype.getSyncer.name, () => {
    it('creates syncers for each resyncable cluster and enabled chain', () => {
      const manager = makeManager({
        clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
        chains: ['ethereum', 'arbitrum'],
      })

      expect(manager.getSyncer('cluster-a', 'ethereum')).toBeA(
        InteropEventSyncer,
      )
      expect(manager.getSyncer('cluster-a', 'arbitrum')).toBeA(
        InteropEventSyncer,
      )
      expect(manager.getSyncer('cluster-b', 'ethereum')).toBeA(
        InteropEventSyncer,
      )
      expect(manager.getSyncer('cluster-b', 'arbitrum')).toBeA(
        InteropEventSyncer,
      )
      expect(manager.getSyncer('missing', 'ethereum')).toEqual(undefined)
    })

    it('reuses rpc clients per chain across clusters', () => {
      const manager = makeManager({
        clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
        chains: ['ethereum', 'arbitrum'],
      })

      const aEth = manager.getSyncer('cluster-a', 'ethereum')
      const bEth = manager.getSyncer('cluster-b', 'ethereum')
      const aArb = manager.getSyncer('cluster-a', 'arbitrum')

      expect(aEth).toBeA(InteropEventSyncer)
      expect(bEth).toBeA(InteropEventSyncer)
      expect(aArb).toBeA(InteropEventSyncer)

      expect(aEth?.rpcClient).toEqual(bEth?.rpcClient)
      expect(aEth?.rpcClient).not.toEqual(aArb?.rpcClient)
    })
  })

  describe(InteropSyncersManager.prototype.start.name, () => {
    it('starts all syncers and data cleaners', () => {
      const syncerStart = mockFn().returns(undefined)
      const cleanerStart = mockFn().returns(undefined)

      const originalSyncerStart = InteropEventSyncer.prototype.start
      const originalCleanerStart = InteropDataCleaner.prototype.start

      InteropEventSyncer.prototype.start =
        syncerStart as unknown as InteropEventSyncer['start']
      InteropDataCleaner.prototype.start =
        cleanerStart as unknown as InteropDataCleaner['start']

      try {
        const manager = makeManager({
          clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
          chains: ['ethereum', 'arbitrum'],
        })

        manager.start()

        expect(syncerStart.calls.length).toEqual(4)
        expect(cleanerStart.calls.length).toEqual(2)
      } finally {
        InteropEventSyncer.prototype.start = originalSyncerStart
        InteropDataCleaner.prototype.start = originalCleanerStart
      }
    })
  })

  describe(InteropSyncersManager.prototype.processNewestBlock.name, () => {
    it('its block processor processes the newest block on all syncers for its chain', async () => {
      const manager = makeManager({
        clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
        chains: ['ethereum', 'arbitrum'],
      })

      const block = makeBlock(10)
      const logs: Log[] = []

      const aEth = manager.getSyncer('cluster-a', 'ethereum')
      const bEth = manager.getSyncer('cluster-b', 'ethereum')
      const aArb = manager.getSyncer('cluster-a', 'arbitrum')

      const aEthProcess = mockFn().resolvesTo(undefined)
      const bEthProcess = mockFn().resolvesTo(undefined)
      const aArbProcess = mockFn().resolvesTo(undefined)

      if (aEth) aEth.processNewestBlock = aEthProcess
      if (bEth) bEth.processNewestBlock = bEthProcess
      if (aArb) aArb.processNewestBlock = aArbProcess

      const processor = manager.getBlockProcessor('ethereum')
      await processor.processBlock(block, logs)

      expect(processor.chain).toEqual('ethereum')
      expect(aEthProcess).toHaveBeenCalledWith(block, logs)
      expect(bEthProcess).toHaveBeenCalledWith(block, logs)
      expect(aArbProcess).not.toHaveBeenCalled()
    })

    it('starts all target-chain syncers and waits for them to settle before rethrowing', async () => {
      const manager = makeManager({
        clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
        chains: ['ethereum'],
      })

      const block = makeBlock(10)
      const logs: Log[] = []
      const error = new Error('boom')
      const aPending = deferred<void>()
      const bPending = deferred<void>()

      const aEth = manager.getSyncer('cluster-a', 'ethereum')
      const bEth = manager.getSyncer('cluster-b', 'ethereum')

      const aEthProcess = mockFn().executes(async () => await aPending.promise)
      const bEthProcess = mockFn().executes(async () => await bPending.promise)

      if (aEth) aEth.processNewestBlock = aEthProcess
      if (bEth) bEth.processNewestBlock = bEthProcess

      let settled = false
      const promise = manager.processNewestBlock('ethereum', block, logs)
      promise.then(
        () => {
          settled = true
        },
        () => {
          settled = true
        },
      )

      await new Promise<void>((resolve) => setImmediate(resolve))

      expect(aEthProcess).toHaveBeenCalledWith(block, logs)
      expect(bEthProcess).toHaveBeenCalledWith(block, logs)

      aPending.reject(error)

      await new Promise<void>((resolve) => setImmediate(resolve))

      expect(settled).toEqual(false)

      bPending.resolve(undefined)

      await expect(promise).toBeRejectedWith('boom')
    })
  })

  describe(
    InteropSyncersManager.prototype.getLaggingChainsByPlugin.name,
    () => {
      const target = UnixTime(10_000)
      const tolerance = 30 * UnixTime.MINUTE

      it('returns nothing when every syncer is synced past the threshold', async () => {
        const db = mockDb({
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
            makeSyncedRangeRecordAt(
              'cluster-a',
              'arbitrum',
              target - tolerance,
            ),
          ],
        })
        const manager = makeManager({
          clusters: [makeCluster('cluster-a')],
          chains: ['ethereum', 'arbitrum'],
          db,
        })

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(new Map())
      })

      it('ignores instantaneous syncer state when data is fresh', async () => {
        const db = mockDb({
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
          ],
        })
        const manager = makeManager({
          clusters: [makeCluster('cluster-a')],
          chains: ['ethereum'],
          db,
        })

        // catching up and erroring, but the captured data is recent enough
        const syncer = manager.getSyncer('cluster-a', 'ethereum')!
        syncer.state = {
          type: 'timeLoop',
          name: 'catchingUp',
          status: 'starting',
          run: async () => syncer.state,
        }
        syncer.hasError = true

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(new Map())
      })

      it('returns its plugins and warns when it is synced before the threshold', async () => {
        const db = mockDb({
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
            makeSyncedRangeRecordAt(
              'cluster-a',
              'arbitrum',
              target - tolerance - 1,
            ),
          ],
        })
        const { logger, warn, error } = mockLogger()
        const manager = makeManager({
          clusters: [makeCluster('cluster-a')],
          chains: ['ethereum', 'arbitrum'],
          db,
          logger,
        })

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(new Map([['cluster-a-plugin', new Set(['arbitrum'])]]))
        expect(warn).toHaveBeenCalledWith(
          'Syncers are behind the aggregation threshold',
          {
            target,
            threshold: target - tolerance,
            stale: [
              {
                syncer: 'cluster-a:arbitrum',
                toTimestamp: target - tolerance - 1,
              },
            ],
          },
        )
        expect(error).not.toHaveBeenCalled()
      })

      it('returns its plugins and logs an error when it has no synced range yet', async () => {
        const db = mockDb({
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
          ],
        })
        const { logger, error } = mockLogger()
        const manager = makeManager({
          clusters: [makeCluster('cluster-a')],
          chains: ['ethereum', 'arbitrum'],
          db,
          logger,
        })

        // arbitrum has never produced a synced range
        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(new Map([['cluster-a-plugin', new Set(['arbitrum'])]]))
        expect(error).toHaveBeenCalledWith('Syncers have no synced range', {
          target,
          missing: ['cluster-a:arbitrum'],
        })
      })

      it('returns its plugins and warns when it has a pending wipe despite a fresh range', async () => {
        const db = mockDb({
          // range still looks fresh, but a wipe is pending
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
          ],
          syncStates: [
            {
              pluginName: 'cluster-a',
              chain: 'ethereum',
              lastError: null,
              resyncRequestedFrom: null,
              wipeRequired: true,
            },
          ],
        })
        const { logger, warn, error } = mockLogger()
        const manager = makeManager({
          clusters: [makeCluster('cluster-a')],
          chains: ['ethereum'],
          db,
          logger,
        })

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(new Map([['cluster-a-plugin', new Set(['ethereum'])]]))
        expect(warn).toHaveBeenCalledWith(
          'Syncers have a pending wipe or resync',
          {
            pending: ['cluster-a:ethereum'],
          },
        )
        // a pending wipe is not a "missing range" error
        expect(error).not.toHaveBeenCalled()
      })

      it('returns its plugins when it has a pending resync despite a fresh range', async () => {
        const db = mockDb({
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
          ],
          syncStates: [
            {
              pluginName: 'cluster-a',
              chain: 'ethereum',
              lastError: null,
              resyncRequestedFrom: target - 5 * UnixTime.DAY,
              wipeRequired: false,
            },
          ],
        })
        const manager = makeManager({
          clusters: [makeCluster('cluster-a')],
          chains: ['ethereum'],
          db,
        })

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(new Map([['cluster-a-plugin', new Set(['ethereum'])]]))
      })

      it('returns plugins without a syncer on chains where no syncer is fresh', async () => {
        const db = mockDb({
          syncedRanges: [
            makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
            makeSyncedRangeRecordAt('cluster-a', 'arbitrum', target),
            makeSyncedRangeRecordAt('cluster-b', 'ethereum', target),
            makeSyncedRangeRecordAt('cluster-b', 'arbitrum', target),
            // cluster-a alone lags on base, the blocks of base are fresh
            makeSyncedRangeRecordAt('cluster-a', 'base', UnixTime(1)),
            makeSyncedRangeRecordAt('cluster-b', 'base', target),
            makeSyncedRangeRecordAt('cluster-a', 'ink', UnixTime(1)),
            makeSyncedRangeRecordAt('cluster-b', 'ink', UnixTime(1)),
          ],
        })
        const manager = makeManager({
          clusters: [
            makeCluster('cluster-a'),
            makeCluster('cluster-b'),
            {
              name: 'layerzero',
              plugins: [
                { ...makeNonResyncablePlugin('oft'), capture: () => undefined },
                {
                  ...makeNonResyncablePlugin('lz'),
                  captureTx: () => undefined,
                },
              ],
            },
            // captures nothing itself
            { name: 'relay', plugins: [makeNonResyncablePlugin('relay')] },
          ],
          chains: ['ethereum', 'arbitrum', 'base', 'ink'],
          db,
        })

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(
          new Map([
            ['cluster-a-plugin', new Set(['base', 'ink'])],
            ['cluster-b-plugin', new Set(['ink'])],
            ['oft', new Set(['ink'])],
            ['lz', new Set(['ink'])],
          ]),
        )
      })

      it('returns relay on every chain when its indexer is behind', async () => {
        const syncedRanges = [
          makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
          makeSyncedRangeRecordAt('cluster-a', 'arbitrum', target),
        ]
        const run = (
          relayHeight: UnixTime | undefined,
          isRelayEnabled = true,
        ) =>
          makeManager({
            clusters: [makeCluster('cluster-a')],
            chains: ['ethereum', 'arbitrum'],
            db: mockDb({ syncedRanges, relayHeight }),
            isRelayEnabled,
          }).getLaggingChainsByPlugin(target, tolerance)
        const relayLags = new Map([
          ['relay', new Set(['ethereum', 'arbitrum'])],
        ])

        expect(await run(target - tolerance)).toEqual(new Map())
        expect(await run(target - tolerance - 1)).toEqual(relayLags)
        // never synced
        expect(await run(undefined)).toEqual(relayLags)
        // switched off, with the height it stopped at
        expect(await run(target - tolerance - 1, false)).toEqual(new Map())
      })

      it('returns every plugin of a lagging cluster', async () => {
        const db = mockDb({ syncedRanges: [] })
        const manager = makeManager({
          clusters: [
            {
              name: 'cluster-a',
              plugins: [makeResyncablePlugin('a1'), makeResyncablePlugin('a2')],
            },
          ],
          chains: ['ethereum'],
          db,
        })

        expect(
          await manager.getLaggingChainsByPlugin(target, tolerance),
        ).toEqual(
          new Map([
            ['a1', new Set(['ethereum'])],
            ['a2', new Set(['ethereum'])],
          ]),
        )
      })
    },
  )

  describe(InteropSyncersManager.prototype.getPluginSyncStatuses.name, () => {
    const target = UnixTime(10_000)
    const tolerance = 30 * UnixTime.MINUTE

    it('merges db ranges, db states, and existing syncers, then sorts the result', async () => {
      const syncedRanges: InteropPluginSyncedRangeRecord[] = [
        makeSyncedRangeRecord('cluster-a', 'ethereum', 10n),
        makeSyncedRangeRecord('cluster-b', 'arbitrum', 20n),
      ]
      const syncStates: InteropPluginSyncStateRecord[] = [
        makeSyncStateRecord('cluster-a', 'ethereum', 'boom', UnixTime(123)),
        makeSyncStateRecord('cluster-a', 'arbitrum', 'arb-err', null),
        makeSyncStateRecord('cluster-c', 'ethereum', 'missing', null),
      ]

      const db = mockDb({ syncedRanges, syncStates })
      const manager = makeManager({
        clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
        chains: ['ethereum', 'arbitrum'],
        db,
      })

      const result = await manager.getPluginSyncStatuses(target, tolerance)

      expect(result.map((r) => `${r.pluginName}:${r.chain}`)).toEqual([
        'cluster-a:arbitrum',
        'cluster-a:ethereum',
        'cluster-b:arbitrum',
        'cluster-b:ethereum',
        'cluster-c:ethereum',
      ])

      const aEth = result.find(
        (r) => r.pluginName === 'cluster-a' && r.chain === 'ethereum',
      )
      const bEth = result.find(
        (r) => r.pluginName === 'cluster-b' && r.chain === 'ethereum',
      )
      const cEth = result.find(
        (r) => r.pluginName === 'cluster-c' && r.chain === 'ethereum',
      )

      expect(aEth).toEqual({
        pluginName: 'cluster-a',
        chain: 'ethereum',
        chainStatus: 'active',
        syncMode: 'following-starting',
        toBlock: 10n,
        toTimestamp: UnixTime(10),
        lastError: 'boom',
        resyncRequestedFrom: UnixTime(123),
        // pending resync
        isLagging: true,
      })
      expect(bEth?.syncMode).toEqual('following-starting')
      expect(bEth?.toBlock).toEqual(undefined)
      expect(cEth?.syncMode).toEqual(undefined)
      expect(cEth?.lastError).toEqual('missing')
      // cluster-c is not a registered plugin cluster
      expect(cEth?.chainStatus).toEqual('stale')
    })

    it('classifies chains as active, disabled, or stale', async () => {
      const db = mockDb({
        syncedRanges: [
          makeSyncedRangeRecord('cluster-a', 'ethereum', 10n),
          // known chain with capture disabled
          makeSyncedRangeRecord('cluster-a', 'arbitrum', 10n),
          // chain removed from INTEROP_CHAINS
          makeSyncedRangeRecord('cluster-a', 'forknet', 10n),
          // plugin that no longer exists
          makeSyncedRangeRecord('cluster-x', 'ethereum', 10n),
        ],
      })
      const manager = makeManager({
        clusters: [makeCluster('cluster-a')],
        chains: ['ethereum'],
        knownChains: ['ethereum', 'arbitrum'],
        db,
      })

      const result = await manager.getPluginSyncStatuses(target, tolerance)
      const byKey = Object.fromEntries(
        result.map((r) => [`${r.pluginName}:${r.chain}`, r.chainStatus]),
      )

      expect(byKey).toEqual({
        'cluster-a:ethereum': 'active',
        'cluster-a:arbitrum': 'disabled',
        'cluster-a:forknet': 'stale',
        'cluster-x:ethereum': 'stale',
      })
    })

    it('flags syncers whose lanes are carried forward', async () => {
      const db = mockDb({
        syncedRanges: [
          makeSyncedRangeRecordAt('cluster-a', 'ethereum', target),
          makeSyncedRangeRecordAt(
            'cluster-a',
            'arbitrum',
            target - tolerance - 1,
          ),
          // fresh range of a syncer that is not registered in the manager
          makeSyncedRangeRecordAt('cluster-x', 'ethereum', target),
        ],
        syncStates: [
          makeSyncStateRecord('cluster-b', 'ethereum', 'boom', UnixTime(123)),
        ],
      })
      const manager = makeManager({
        clusters: [makeCluster('cluster-a'), makeCluster('cluster-b')],
        chains: ['ethereum', 'arbitrum'],
        db,
      })

      const result = await manager.getPluginSyncStatuses(target, tolerance)
      const byKey = Object.fromEntries(
        result.map((r) => [`${r.pluginName}:${r.chain}`, r.isLagging]),
      )

      expect(byKey).toEqual({
        'cluster-a:ethereum': false, // fresh
        'cluster-a:arbitrum': true, // stale range
        'cluster-b:ethereum': true, // pending resync
        'cluster-b:arbitrum': true, // no synced range
        'cluster-x:ethereum': false, // not part of aggregation
      })
    })
  })
})

function makeManager(params: {
  clusters: PluginCluster[]
  chains: LongChainName[]
  knownChains?: string[]
  db?: Database
  logger?: Logger
  isRelayEnabled?: boolean
}) {
  const chains = params.chains
  const chainConfigs = chains.map((chain) => makeChainConfig(chain))
  return new InteropSyncersManager(
    params.clusters,
    chains,
    params.knownChains ?? chains,
    chainConfigs,
    mockStore(),
    params.db ?? mockDb(),
    params.logger ?? Logger.SILENT,
    mockAggregator(),
    params.isRelayEnabled ?? false,
  )
}

function mockLogger() {
  const error = mockFn().returns(undefined)
  const warn = mockFn().returns(undefined)
  const logger: Logger = mockObject<Logger>({
    for: mockFn().executes(() => logger),
    tag: mockFn().executes(() => logger),
    error,
    warn,
  })
  return { logger, error, warn }
}

function mockAggregator(): RpcMetricsAggregator {
  return new RpcMetricsAggregator({ logger: Logger.SILENT })
}

function makeCluster(name: string): PluginCluster {
  return {
    name,
    plugins: [makeResyncablePlugin(`${name}-plugin`)],
  }
}

function makeResyncablePlugin(name: string): InteropPluginResyncable {
  return {
    name: name as InteropPluginResyncable['name'],
    capture: () => undefined,
    getDataRequests: () => [],
  }
}

function makeNonResyncablePlugin(name: string): InteropPlugin {
  return {
    name: name as InteropPlugin['name'],
  }
}

function makeChainConfig(
  name: LongChainName,
  options: { withRpc: boolean } = { withRpc: true },
): ChainApi {
  return {
    name,
    blockApis: options.withRpc
      ? [
          {
            type: 'rpc',
            url: `http://localhost/${name}`,
            callsPerMinute: 1,
            retryStrategy: 'TEST',
          },
        ]
      : [
          {
            type: 'svm-rpc',
            url: `http://localhost/${name}`,
            callsPerMinute: 1,
            retryStrategy: 'TEST',
          },
        ],
    indexerApis: [],
  }
}

function makeBlock(number: number): Block {
  return {
    number,
    timestamp: number,
    hash: '0x',
    logsBloom: '0x',
    transactions: [],
  }
}

function makeSyncedRangeRecord(
  pluginName: string,
  chain: LongChainName,
  toBlock: bigint,
): InteropPluginSyncedRangeRecord {
  return {
    pluginName,
    chain,
    fromBlock: 1n,
    fromTimestamp: UnixTime(1),
    toBlock,
    toTimestamp: UnixTime(Number(toBlock)),
  }
}

function makeSyncedRangeRecordAt(
  pluginName: string,
  chain: LongChainName,
  toTimestamp: UnixTime,
): InteropPluginSyncedRangeRecord {
  return {
    pluginName,
    chain,
    fromBlock: 1n,
    fromTimestamp: UnixTime(1),
    toBlock: 1n,
    toTimestamp,
  }
}

function makeSyncStateRecord(
  pluginName: string,
  chain: LongChainName,
  lastError: string,
  resyncRequestedFrom: UnixTime | null,
): InteropPluginSyncStateRecord {
  return {
    pluginName,
    chain,
    lastError,
    resyncRequestedFrom,
    wipeRequired: false,
  }
}

function mockStore() {
  return mockObject<InteropEventStore>({
    saveNewEvents: mockFn().resolvesTo(undefined),
    deleteAllForPlugin: mockFn().resolvesTo(undefined),
  })
}

function mockDb(params?: {
  syncedRanges?: InteropPluginSyncedRangeRecord[]
  syncStates?: InteropPluginSyncStateRecord[]
  relayHeight?: UnixTime
}): Database {
  return mockObject<Database>({
    transaction: mockFn().executes(async (cb) => await cb()),
    indexerState: mockObject<Database['indexerState']>({
      findByIndexerId: mockFn(async (indexerId) =>
        params?.relayHeight === undefined ||
        indexerId !== INDEXER_NAMES.INTEROP_RELAY
          ? undefined
          : { indexerId, safeHeight: params.relayHeight },
      ),
    }),
    interopPluginSyncedRange: mockObject<Database['interopPluginSyncedRange']>({
      getAll: mockFn().resolvesTo(params?.syncedRanges ?? []),
      upsert: mockFn().resolvesTo(undefined),
      findByPluginNameAndChain: mockFn().resolvesTo(undefined),
    }),
    interopPluginSyncState: mockObject<Database['interopPluginSyncState']>({
      getAll: mockFn().resolvesTo(params?.syncStates ?? []),
      setLastError: mockFn().resolvesTo(undefined),
      findByPluginName: mockFn().resolvesTo([]),
      updateByPluginName: mockFn().resolvesTo(0),
      findByPluginNameAndChain: mockFn().resolvesTo(undefined),
    }),
    interopEvent: mockObject<Database['interopEvent']>({
      getOldestEventForPluginAndChain: mockFn().resolvesTo(undefined),
    }),
    interopMessage: mockObject<Database['interopMessage']>({
      deleteForPlugin: mockFn().resolvesTo(undefined),
    }),
    interopTransfer: mockObject<Database['interopTransfer']>({
      deleteForPlugin: mockFn().resolvesTo(undefined),
    }),
  })
}

function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void

  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })

  return {
    promise,
    resolve,
    reject,
  }
}
