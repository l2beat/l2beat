import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  InteropMessageRecord,
  InteropTransferRecord,
} from '@l2beat/database'
import { withRpcMetricsContext } from '@l2beat/shared'
import { assert } from '@l2beat/shared-pure'
import type { TokenDbClient } from '@l2beat/token-backend'
import { TimeLoop } from '../../../../tools/TimeLoop'
import {
  generateId,
  type InteropApproximateQuery,
  type InteropEvent,
  type InteropEventDb,
  type InteropEventQuery,
  type InteropEventType,
  type InteropMessage,
  type InteropPlugin,
  type InteropTransfer,
  type MatchResult,
} from '../../plugins/types'
import type { InteropEventStore } from '../capture/InteropEventStore'
import { withInteropRpcMetricsContext } from '../rpc/interopRpcMetrics'
import { buildTokenMap, type TokenMap } from './TokenMap'

export class InteropMatchingLoop extends TimeLoop {
  constructor(
    private store: InteropEventStore,
    private db: Database,
    private tokenDbClient: TokenDbClient,
    private plugins: InteropPlugin[],
    private supportedChains: string[],
    private oneSidedChains: string[],
    protected logger: Logger,
    intervalMs = 10_000,
  ) {
    super({ intervalMs })
    this.logger = logger.for(this)
  }

  async run() {
    const tokenMap = await buildTokenMap(this.tokenDbClient)
    const evicted = this.store.takeEvictedCount()
    if (evicted > 0) {
      this.logger.warn('Unmatched events dropped at the cap', {
        evicted,
        events: this.store.getEventCount(),
      })
    }

    const result = await match(
      this.store,
      (type) => this.store.getEvents(type),
      this.store.getEventTypes(),
      this.store.getEventCount(),
      this.plugins,
      this.supportedChains,
      this.oneSidedChains,
      this.logger,
      tokenMap,
    )

    const messageRecords = result.messages.map(toMessageRecord)
    const transferRecords = result.transfers.map(toTransferRecord)

    await this.db.transaction(async () => {
      if (result.matched.length > 0 || result.unsupported.length > 0) {
        await this.store.updateMatchedAndUnsupported({
          matched: result.matched,
          unsupported: result.unsupported,
        })
      }
      const messages = await this.db.interopMessage.insertMany(messageRecords)
      const transfers =
        await this.db.interopTransfer.insertMany(transferRecords)

      this.logger.debug('Matching results saved', {
        messages,
        transfers,
      })
    })
  }
}

export async function match(
  db: InteropEventDb,
  getEvents: (type: string) => InteropEvent[],
  eventTypes: string[],
  count: number,
  plugins: InteropPlugin[],
  supportedChains: string[],
  oneSidedChains: string[],
  logger: Logger,
  tokenMap: TokenMap,
) {
  return await withInteropRpcMetricsContext('interop.match', {}, async () => {
    const start = Date.now()
    logger.debug('Matching started', {
      plugins: plugins.length,
      events: count,
      chains: supportedChains.length,
    })

    const matched = new Set<InteropEvent>()
    const unsupported = new Set<InteropEvent>()
    const allMessages: InteropMessage[] = []
    const allTransfers: InteropTransfer[] = []
    const isExcluded = (event: InteropEvent) =>
      matched.has(event) || unsupported.has(event)
    // One-sided chains are not captured, but events to or from them can
    // still match an event that a captured chain emits later.
    const isSupportedChain = (chain: string) =>
      supportedChains.includes(chain) || oneSidedChains.includes(chain)
    const filteredDb = createFilteredDb(db, isExcluded)

    for (const plugin of plugins) {
      if (!plugin.matchTypes || !plugin.match) {
        continue
      }

      const matchTypes = plugin.matchTypes
      await new Promise((r) => setTimeout(r)) // Unblock event loop
      const start = Date.now()
      const stats = {
        events: 0,
        matchedEvents: 0,
        messages: 0,
        transfers: 0,
      }

      await withRpcMetricsContext(
        {
          plugin: plugin.name,
        },
        async () => {
          for (const type of matchTypes) {
            const events = getEvents(type.type)
            stats.events += events.length
            for (const event of events) {
              if (matched.has(event) || unsupported.has(event)) {
                continue
              }
              let result: MatchResult | undefined
              try {
                result = await plugin.match?.(event, filteredDb, tokenMap)
              } catch (e) {
                logger.error('Matching failed', e, {
                  plugin: plugin.name,
                  eventId: event.eventId,
                  eventType: event.type,
                  eventTxHash: event.ctx.txHash,
                })
              }
              if (!result) {
                continue
              }

              matched.add(event)
              for (const item of result) {
                if (item.kind === 'InteropMessage') {
                  allMessages.push({ ...item, plugin: plugin.name })
                  stats.messages++
                  stats.matchedEvents += item.events.length
                  for (const event of item.events) {
                    matched.add(event)
                  }
                } else if (item.kind === 'InteropTransfer') {
                  allTransfers.push({ ...item, plugin: plugin.name })
                  stats.transfers++
                  stats.matchedEvents += item.events.length
                  for (const event of item.events) {
                    matched.add(event)
                  }
                } else if (item.kind === 'InteropIgnore') {
                  for (const event of item.events) {
                    unsupported.add(event)
                  }
                }
              }
            }
          }
        },
      )

      logger.info('Plugin executed', {
        name: plugin.name,
        duration: Date.now() - start,
        events: stats.events,
        matchedEvents: stats.matchedEvents,
        messages: stats.messages,
        transfers: stats.transfers,
      })
    }

    for (const type of eventTypes) {
      for (const event of getEvents(type)) {
        if (matched.has(event)) {
          continue
        }
        const $srcChain = (event.args as Record<string, unknown>).$srcChain
        if (typeof $srcChain === 'string' && !isSupportedChain($srcChain)) {
          unsupported.add(event)
        }
        const $dstChain = (event.args as Record<string, unknown>).$dstChain
        if (typeof $dstChain === 'string' && !isSupportedChain($dstChain)) {
          unsupported.add(event)
        }
      }
    }

    logger.info('Matching finished', {
      duration: Date.now() - start,
      plugins: plugins.length,
      events: count,
      chains: supportedChains.length,
      matchedEvents: matched.size,
      unsupportedEvents: unsupported.size,
      messages: allMessages.length,
      transfers: allTransfers.length,
    })

    return {
      matched: Array.from(matched),
      unsupported: Array.from(unsupported),
      messages: allMessages,
      transfers: allTransfers,
    }
  })
}

function createFilteredDb(
  db: InteropEventDb,
  isExcluded: (event: InteropEvent) => boolean,
): InteropEventDb {
  const filterEvents = <T>(events: InteropEvent<T>[]) =>
    events.filter((event) => !isExcluded(event))

  return {
    find<T>(type: InteropEventType<T>, query: InteropEventQuery<T>) {
      return filterEvents(db.findAll(type, query))[0]
    },
    findAll<T>(type: InteropEventType<T>, query: InteropEventQuery<T>) {
      return filterEvents(db.findAll(type, query))
    },
    findApproximate<T>(
      type: InteropEventType<T>,
      query: InteropEventQuery<T>,
      approximate: InteropApproximateQuery<T>,
    ) {
      return filterEvents(db.findApproximate(type, query, approximate))
    },
  }
}

function toMessageRecord(message: InteropMessage): InteropMessageRecord {
  return {
    plugin: message.plugin,
    messageId: generateId('M'),
    type: message.type,
    app: message.app,
    duration: Math.max(
      message.dst.ctx.timestamp - message.src.ctx.timestamp,
      0,
    ),
    timestamp: Math.max(message.src.ctx.timestamp, message.dst.ctx.timestamp),

    srcChain: message.src.ctx.chain,
    srcTime: message.src.ctx.timestamp,
    srcEventId: message.src.eventId,
    srcLogIndex: message.src.ctx.logIndex,
    srcTxHash: message.src.ctx.txHash,

    dstChain: message.dst.ctx.chain,
    dstTime: message.dst.ctx.timestamp,
    dstEventId: message.dst.eventId,
    dstLogIndex: message.dst.ctx.logIndex,
    dstTxHash: message.dst.ctx.txHash,
  }
}

function toTransferRecord(transfer: InteropTransfer): InteropTransferRecord {
  const src = transfer.src
  const dst = transfer.dst

  const srcTime = src.event?.ctx.timestamp
  const dstTime = dst.event?.ctx.timestamp

  const srcChain = src.event?.ctx.chain ?? src.chain
  const dstChain = dst.event?.ctx.chain ?? dst.chain

  assert(srcChain, 'srcChain could not be inferred from transfer')
  assert(dstChain, 'dstChain could not be inferred from transfer')

  return {
    plugin: transfer.plugin,
    transferId: generateId('T'),
    type: transfer.type,
    bridgeType: transfer.bridgeType,
    duration:
      transfer.duration ??
      (srcTime !== undefined && dstTime !== undefined
        ? Math.max(dstTime - srcTime, 0)
        : undefined),
    timestamp:
      transfer.timestamp ??
      Math.max(
        srcTime ?? 0,
        dstTime ?? 0,
        transfer.events[0]?.ctx.timestamp ?? 0,
      ),

    srcChain,
    srcTime,
    srcEventId: src.event?.eventId,
    srcLogIndex: src.event?.ctx.logIndex,
    srcTxHash: src.event?.ctx.txHash,

    srcTokenAddress: src.tokenAddress,
    srcRawAmount: src.tokenAmount,
    srcWasBurned: src.wasBurned,
    srcSymbol: undefined,
    srcAbstractTokenId: undefined,
    srcAmount: undefined,
    srcPrice: undefined,
    srcValueUsd: undefined,

    dstChain,
    dstTime,
    dstEventId: dst.event?.eventId,
    dstLogIndex: dst.event?.ctx.logIndex,
    dstTxHash: dst.event?.ctx.txHash,

    dstTokenAddress: dst.tokenAddress,
    dstRawAmount: dst.tokenAmount,
    dstWasMinted: dst.wasMinted,
    dstSymbol: undefined,
    dstAbstractTokenId: undefined,
    dstAmount: undefined,
    dstPrice: undefined,
    dstValueUsd: undefined,

    isProcessed: false,
  }
}
