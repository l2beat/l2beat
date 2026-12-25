import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  InteropPluginSyncedRangeRecord,
  InteropPluginSyncStateRecord,
} from '@l2beat/database'
import {
  EthRpcClient,
  Http,
  type RpcMetricsAggregator,
  UpsertMap,
} from '@l2beat/shared'
import type { Block, Log, LongChainName, UnixTime } from '@l2beat/shared-pure'
import type { ChainApi } from '../../../../config/chain/ChainApi'
import { INDEXER_NAMES } from '../../../../tools/uif/indexerIdentity'
import type { BlockProcessor } from '../../../types'
import type { PluginCluster } from '../../plugins'
import { isPluginResyncable } from '../../plugins/types'
import type { InteropEventStore } from '../capture/InteropEventStore'
import { FollowingState } from './FollowingState'
import { InteropDataCleaner } from './InteropDataCleaner'
import { InteropEventSyncer } from './InteropEventSyncer'
import { SharedResyncCheck } from './SharedResyncCheck'

// Keeps stored ranges fresh for their readers while a slow batch runs. Fewer
// than one batch in a thousand takes this long, so it adds next to no writes.
const MAX_UNSAVED_MS = 2_000

export type BlockProcessingStat = {
  cluster: string
  chain: string
  totalMs: number
  cpuMs: number
  count: number
  avgMs: number
  avgCpuMs: number
}

export type PluginChainStatus = 'active' | 'disabled' | 'stale'

export type PluginSyncStatus = {
  pluginName: string
  chain: string
  chainStatus: PluginChainStatus
  syncMode?: string
  toBlock?: bigint
  toTimestamp?: number
  lastError?: string
  resyncRequestedFrom?: number
  isLagging: boolean
}

/** Plugin name -> chains on which its captured data lags. */
export type LaggingChainsByPlugin = Map<string, Set<string>>

type LaggingSyncer = { syncer: InteropEventSyncer } & (
  | { reason: 'pendingWipeOrResync' | 'noSyncedRange' }
  | { reason: 'behind'; toTimestamp: UnixTime }
)

interface SyncerIndexes {
  syncedRanges: InteropPluginSyncedRangeRecord[]
  syncStates: InteropPluginSyncStateRecord[]
  rangeByKey: Map<string, InteropPluginSyncedRangeRecord>
  stateByKey: Map<string, InteropPluginSyncStateRecord>
}

export class InteropSyncersManager {
  private rpcClients: { [chain: string]: EthRpcClient } = {}

  private syncers = new UpsertMap<
    string, // plugin cluster name
    UpsertMap<LongChainName, InteropEventSyncer>
  >()
  private dataCleaners: InteropDataCleaner[] = []
  private readonly knownChains: Set<string>

  constructor(
    readonly pluginClusters: PluginCluster[],
    private readonly enabledChains: LongChainName[],
    knownChains: string[],
    chainConfigs: ChainApi[],
    eventStore: InteropEventStore,
    private readonly db: Database,
    private readonly logger: Logger,
    private readonly rpcMetricsAggregator: RpcMetricsAggregator,
    private readonly isRelayEnabled: boolean,
  ) {
    this.knownChains = new Set(knownChains)
    const sharedResyncCheck = new SharedResyncCheck(db)
    for (const cluster of pluginClusters) {
      const resyncablePlugins = cluster.plugins.filter(isPluginResyncable)
      if (resyncablePlugins.length === 0) {
        continue // skip clusters of non-resyncable plugins
      }
      if (resyncablePlugins.length !== cluster.plugins.length) {
        throw new Error(
          'Cluster of plugins contains mix of non- and resyncable plugins, they must all be the same kind',
          { cause: { cluster: cluster.name } },
        )
      }

      const clusterSyncers: InteropEventSyncer[] = []

      for (const chain of enabledChains) {
        const chainConfig = chainConfigs.find((c) => c.name === chain)
        if (!chainConfig) {
          throw new Error('Missing configuration for chain', {
            cause: { chain },
          })
        }

        const eventSyncer = new InteropEventSyncer(
          chain,
          { name: cluster.name, plugins: resyncablePlugins },
          this.getRpcClient(chainConfig),
          eventStore,
          db,
          sharedResyncCheck,
          logger,
        )
        clusterSyncers.push(eventSyncer)
        this.syncers
          .getOrInsertComputed(cluster.name, () => new UpsertMap())
          .set(chain, eventSyncer)
      }

      if (clusterSyncers.length > 0) {
        this.dataCleaners.push(
          new InteropDataCleaner(
            { name: cluster.name, plugins: resyncablePlugins },
            clusterSyncers,
            eventStore,
            db,
            logger,
          ),
        )
      }
    }
  }

  start() {
    for (const chain of this.syncers.values()) {
      for (const syncer of chain.values()) {
        syncer.start()
      }
    }
    for (const cleaner of this.dataCleaners) {
      cleaner.start()
    }
  }

  /**
   * Chains, per plugin, on which captured data cannot back the snapshot at
   * `target`. Every plugin of a lagging cluster syncer lags with it. Plugins
   * without a syncer lag with the blocks of a chain, or with Relay's API.
   */
  async getLaggingChainsByPlugin(
    target: UnixTime,
    tolerance: number,
  ): Promise<LaggingChainsByPlugin> {
    const threshold = target - tolerance
    const [indexes, relay] = await Promise.all([
      this.loadSyncerIndexes(),
      this.db.indexerState.findByIndexerId(INDEXER_NAMES.INTEROP_RELAY),
    ])
    const lagging = this.findLaggingSyncers(indexes, target, tolerance)
    this.logLaggingSyncers(lagging, target, threshold)

    const result: LaggingChainsByPlugin = new Map()
    for (const { syncer } of lagging) {
      for (const plugin of syncer.cluster.plugins) {
        const chains = result.get(plugin.name) ?? new Set()
        chains.add(syncer.chain)
        result.set(plugin.name, chains)
      }
    }

    const laggingBlocks = this.findChainsWithLaggingBlocks(indexes, threshold)
    if (laggingBlocks.length > 0) {
      const plugins = this.pluginClusters
        .flatMap((c) => c.plugins)
        .filter((p) => (p.capture ?? p.captureTx) && !isPluginResyncable(p))
        .map((p) => p.name)
      this.logger.warn('Blocks are behind the aggregation threshold', {
        target,
        threshold,
        chains: laggingBlocks,
        plugins,
      })
      for (const plugin of plugins) {
        result.set(plugin, new Set(laggingBlocks))
      }
    }

    const relayHeight = relay?.safeHeight ?? 0
    if (this.isRelayEnabled && relayHeight < threshold) {
      this.logger.warn('Relay is behind the aggregation threshold', {
        target,
        threshold,
        toTimestamp: relayHeight,
      })
      result.set('relay', new Set(this.enabledChains))
    }
    return result
  }

  /**
   * Syncers never get ahead of the blocks they are handed, so the newest
   * synced range of a chain tells how far its blocks got.
   */
  private findChainsWithLaggingBlocks(
    { syncedRanges }: SyncerIndexes,
    threshold: UnixTime,
  ): LongChainName[] {
    const freshChains = new Set(
      syncedRanges
        .filter((range) => range.toTimestamp >= threshold)
        .map((range) => range.chain),
    )
    return this.enabledChains.filter((chain) => !freshChains.has(chain))
  }

  private async loadSyncerIndexes(): Promise<SyncerIndexes> {
    const [syncedRanges, syncStates] = await Promise.all([
      this.db.interopPluginSyncedRange.getAll(),
      this.db.interopPluginSyncState.getAll(),
    ])
    return {
      syncedRanges,
      syncStates,
      rangeByKey: new Map(
        syncedRanges.map((r) => [syncerKey(r.pluginName, r.chain), r]),
      ),
      stateByKey: new Map(
        syncStates.map((s) => [syncerKey(s.pluginName, s.chain), s]),
      ),
    }
  }

  /**
   * Judged by the persisted synced range rather than instantaneous state so
   * transient errors and brief catch-ups don't count as lagging. A pending
   * wipe/resync lags too: its range still looks recent while the underlying
   * data is about to be deleted or rebuilt. Syncers not registered in this
   * manager are never considered.
   */
  private findLaggingSyncers(
    { rangeByKey, stateByKey }: SyncerIndexes,
    target: UnixTime,
    tolerance: number,
  ): LaggingSyncer[] {
    const threshold = target - tolerance
    const lagging: LaggingSyncer[] = []

    for (const byChain of this.syncers.values()) {
      for (const syncer of byChain.values()) {
        const key = syncerKeyOf(syncer)
        const state = stateByKey.get(key)
        const range = rangeByKey.get(key)
        if (state?.wipeRequired || state?.resyncRequestedFrom != null) {
          lagging.push({ syncer, reason: 'pendingWipeOrResync' })
        } else if (!range) {
          lagging.push({ syncer, reason: 'noSyncedRange' })
        } else if (range.toTimestamp < threshold) {
          lagging.push({
            syncer,
            reason: 'behind',
            toTimestamp: range.toTimestamp,
          })
        }
      }
    }

    return lagging
  }

  /** A missing range is an error because it is suspicious outside cold start. */
  private logLaggingSyncers(
    lagging: LaggingSyncer[],
    target: UnixTime,
    threshold: UnixTime,
  ) {
    const missing: string[] = []
    const stale: { syncer: string; toTimestamp: UnixTime }[] = []
    const pending: string[] = []
    for (const s of lagging) {
      const syncer = syncerKeyOf(s.syncer)
      if (s.reason === 'noSyncedRange') missing.push(syncer)
      else if (s.reason === 'behind')
        stale.push({ syncer, toTimestamp: s.toTimestamp })
      else pending.push(syncer)
    }

    if (missing.length > 0) {
      this.logger.error('Syncers have no synced range', { target, missing })
    }
    if (stale.length > 0) {
      this.logger.warn('Syncers are behind the aggregation threshold', {
        target,
        threshold,
        stale,
      })
    }
    if (pending.length > 0) {
      this.logger.warn('Syncers have a pending wipe or resync', { pending })
    }
  }

  getSyncer(
    plugin: string,
    chain: LongChainName,
  ): InteropEventSyncer | undefined {
    return this.syncers.get(plugin)?.get(chain)
  }

  private getChainStatus(pluginName: string, chain: string): PluginChainStatus {
    if (this.getSyncer(pluginName, chain as LongChainName)) {
      return 'active'
    }
    if (this.syncers.has(pluginName) && this.knownChains.has(chain)) {
      return 'disabled'
    }
    return 'stale'
  }

  getChainsForPlugin(pluginName: string): LongChainName[] {
    const chainMap = this.syncers.get(pluginName)
    if (!chainMap) return []
    return Array.from(chainMap.keys())
  }

  async processNewestBlock(chain: LongChainName, block: Block, logs: Log[]) {
    const results = await Promise.allSettled(
      this.getSyncersForChain(chain).map((syncer) =>
        syncer.processNewestBlock(block, logs),
      ),
    )

    const rejected = results.find((result) => result.status === 'rejected')
    if (rejected?.status === 'rejected') {
      throw rejected.reason
    }
  }

  /**
   * Stores, in one statement, the ranges that advanced over blocks with nothing
   * to save. It holds the syncers' locks, because a late save could extend a
   * range that a resync is rebuilding, and the resync would skip those blocks.
   */
  async saveUnsavedRanges(chain: LongChainName) {
    // A syncer that is catching up can hold its lock for minutes.
    const following = this.getSyncersForChain(chain).filter(
      (syncer) => syncer.state instanceof FollowingState,
    )
    const releases = await Promise.all(
      following.map((syncer) => syncer.exclusiveExecutionMutex.acquire()),
    )
    try {
      await this.extendStoredRanges(chain, following)
    } finally {
      for (const release of releases) release()
    }
  }

  private async extendStoredRanges(
    chain: LongChainName,
    syncers: InteropEventSyncer[],
  ) {
    const unsaved = syncers.flatMap(({ state, cluster }) => {
      if (!(state instanceof FollowingState)) {
        return []
      }
      const range = state.getUnsavedRange()
      return range ? [{ state, pluginName: cluster.name, range }] : []
    })
    if (unsaved.length === 0) {
      return
    }

    const extended = await this.db.interopPluginSyncedRange.extendMany(
      unsaved.map(({ pluginName, range }) => ({ pluginName, chain, ...range })),
    )
    const extendedNames = new Set(extended.map((r) => r.pluginName))
    for (const { state, pluginName, range } of unsaved) {
      if (extendedNames.has(pluginName)) {
        state.markSaved(range)
      } else {
        this.logger.warn('Stored synced range changed, reading it again', {
          pluginName,
          chain,
        })
        state.forgetSyncedRange()
      }
    }
  }

  private getSyncersForChain(chain: LongChainName): InteropEventSyncer[] {
    return Array.from(this.syncers.values())
      .map((syncersByChain) => syncersByChain.get(chain))
      .filter((syncer): syncer is InteropEventSyncer => syncer !== undefined)
  }

  getBlockProcessor(chain: LongChainName): BlockProcessor {
    let unsavedSince: number | undefined
    const saveRanges = async () => {
      unsavedSince = undefined
      await this.saveUnsavedRanges(chain)
    }

    return {
      chain,
      processBlock: async (block, logs) => {
        unsavedSince ??= Date.now()
        await this.processNewestBlock(chain, block, logs)
        if (Date.now() - unsavedSince >= MAX_UNSAVED_MS) {
          await saveRanges()
        }
      },
      onBatchProcessed: saveRanges,
    }
  }

  private getRpcClient(chainConfig: ChainApi) {
    let client = this.rpcClients[chainConfig.name]
    if (!client) {
      const rpcConfig = chainConfig.blockApis.find((a) => a.type === 'rpc')
      if (!rpcConfig || rpcConfig.type !== 'rpc') {
        throw new Error('Missing RPC config for chain', {
          cause: { chain: chainConfig.name },
        })
      }

      const rpcLogger = this.logger
        .for(EthRpcClient.name)
        .tag({ source: chainConfig.name, chain: chainConfig.name })

      const http = new Http({
        logger: rpcLogger,
        maxCallsPerMinute: 500, // rpcConfig.callsPerMinute
      })

      client = new EthRpcClient(
        http,
        rpcConfig.url,
        undefined,
        undefined,
        this.rpcMetricsAggregator.createRecorder({
          rpcChain: chainConfig.name,
          rpcClient: EthRpcClient.name,
        }),
        { maxBatchSize: rpcConfig.maxBatchSize, logger: rpcLogger },
      )
      this.rpcClients[chainConfig.name] = client
    }
    return client
  }

  getBlockProcessingStats() {
    const result: BlockProcessingStat[] = []
    for (const chainMap of this.syncers.values()) {
      for (const syncer of chainMap.values()) {
        const stats = syncer.blockProcessingStats.get()
        result.push({
          cluster: syncer.cluster.name,
          chain: syncer.chain,
          ...stats,
        })
      }
    }
    return result
  }

  /**
   * `aggregationTarget` and `freshnessTolerance` should mirror what the
   * aggregating indexer passes to `getLaggingChainsByPlugin` so that
   * `isLagging` reflects whether the indexer treats a row's lanes as stale:
   * carried forward from the previous snapshot, or saved partial when there
   * is nothing to carry.
   */
  async getPluginSyncStatuses(
    aggregationTarget: UnixTime,
    freshnessTolerance: number,
  ): Promise<PluginSyncStatus[]> {
    const indexes = await this.loadSyncerIndexes()
    const { syncedRanges, syncStates, stateByKey } = indexes
    const lagging = new Set(
      this.findLaggingSyncers(
        indexes,
        aggregationTarget,
        freshnessTolerance,
      ).map((s) => syncerKeyOf(s.syncer)),
    )
    const seen = new Set<string>()
    const rows: PluginSyncStatus[] = []

    for (const range of syncedRanges) {
      const key = syncerKey(range.pluginName, range.chain)
      const syncer = this.getSyncer(
        range.pluginName,
        range.chain as LongChainName,
      )
      const state = stateByKey.get(key)
      seen.add(key)
      rows.push({
        pluginName: range.pluginName,
        chain: range.chain,
        chainStatus: this.getChainStatus(range.pluginName, range.chain),
        syncMode: formatSyncMode(syncer),
        toBlock: range.toBlock,
        toTimestamp: range.toTimestamp,
        lastError: state?.lastError ?? undefined,
        resyncRequestedFrom: state?.resyncRequestedFrom ?? undefined,
        isLagging: lagging.has(key),
      })
    }

    for (const state of syncStates) {
      const key = syncerKey(state.pluginName, state.chain)
      if (seen.has(key)) {
        continue
      }
      seen.add(key)
      const syncer = this.getSyncer(
        state.pluginName,
        state.chain as LongChainName,
      )
      rows.push({
        pluginName: state.pluginName,
        chain: state.chain,
        chainStatus: this.getChainStatus(state.pluginName, state.chain),
        syncMode: formatSyncMode(syncer),
        lastError: state.lastError ?? undefined,
        isLagging: lagging.has(key),
      })
    }

    for (const chain of this.syncers.values()) {
      for (const syncer of chain.values()) {
        const clusterName = syncer.cluster.name
        const key = syncerKeyOf(syncer)
        if (seen.has(key)) {
          continue
        }
        seen.add(key)
        rows.push({
          pluginName: clusterName,
          chain: syncer.chain,
          chainStatus: 'active',
          syncMode: formatSyncMode(syncer),
          isLagging: lagging.has(key),
        })
      }
    }

    rows.sort((a, b) => {
      const pluginCompare = a.pluginName.localeCompare(b.pluginName)
      if (pluginCompare !== 0) {
        return pluginCompare
      }
      return a.chain.localeCompare(b.chain)
    })

    return rows
  }
}

function formatSyncMode(
  syncer: InteropEventSyncer | undefined,
): string | undefined {
  return syncer ? `${syncer.state.name}-${syncer.state.status}` : undefined
}

function syncerKey(cluster: string, chain: string): string {
  return `${cluster}:${chain}`
}

function syncerKeyOf(syncer: InteropEventSyncer): string {
  return syncerKey(syncer.cluster.name, syncer.chain)
}
