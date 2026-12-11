import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { BlockProvider, IRpcClient, LogsProvider } from '@l2beat/shared'
import {
  assert,
  type EthereumAddress,
  type Log,
  UnixTime,
  unique,
} from '@l2beat/shared-pure'
import chunk from 'lodash/chunk'
import type { Configuration } from '../../../tools/uif/multi/types'
import type { PrivacyLogTopicFilter, PrivacyRpcContext } from '../types'
import { ReceiptLogCache } from './ReceiptLogCache'

// Receipt-based extractors make several RPC requests per log.
const EXTRACTION_BATCH_SIZE = 20

interface PrivacyLogIndexerConfig {
  address: EthereumAddress
  event: string
  topics?: PrivacyLogTopicFilter
}

export interface PrivacyLogMatch<T extends PrivacyLogIndexerConfig> {
  log: Log
  timestamp: UnixTime
  configuration: Configuration<T>
}

export async function fetchPrivacyLogMatches<T extends PrivacyLogIndexerConfig>(
  configurations: Configuration<T>[],
  deps: {
    chain: string
    from: number
    to: number
    privacyBlockTimestamp: Database['privacyBlockTimestamp']
    logsProvider: LogsProvider
    blockProvider: BlockProvider
    logger: Logger
  },
): Promise<PrivacyLogMatch<T>[]> {
  if (configurations.length === 0) return []

  const { blockFrom, blockTo } = await resolvePrivacyBlockRange(
    deps.privacyBlockTimestamp,
    deps.chain,
    deps.from,
    deps.to,
  )
  return fetchPrivacyLogMatchesInBlocks(configurations, {
    logsProvider: deps.logsProvider,
    blockFrom,
    blockTo,
    getTimestamps: (logs) =>
      buildPrivacyBlockTimestampLookup(logs, deps.blockProvider, deps.logger),
  })
}

/** Both ends of the block range are included. */
export async function fetchPrivacyLogMatchesInBlocks<
  T extends PrivacyLogIndexerConfig,
>(
  configurations: Configuration<T>[],
  deps: {
    blockFrom: number
    blockTo: number
    logsProvider: Pick<LogsProvider, 'getLogs'>
    getTimestamps: (logs: Log[]) => Promise<Map<number, UnixTime>>
  },
): Promise<PrivacyLogMatch<T>[]> {
  // eth_getLogs ORs the values at a topic position, so configurations that
  // filter the same positions share a query and logs are matched by topics.
  const groups = await Promise.all(
    groupByTopicPositions(configurations).map(async (group) => {
      const { addresses, events } = buildPrivacyLogFilter(group)
      const logs = await deps.logsProvider.getLogs(
        deps.blockFrom,
        deps.blockTo,
        addresses,
        [events, ...mergeTopics(group)],
      )
      return { configurations: group, logs }
    }),
  )

  const matches: { log: Log; configuration: Configuration<T> }[] = []
  for (const group of groups) {
    const configMap = buildPrivacyLogConfigMap(group.configurations)
    for (const log of group.logs) {
      const key = getPrivacyLogKey(log)
      const matching = (configMap.get(key) ?? []).filter((configuration) =>
        hasTopics(log, configuration.properties.topics),
      )
      for (const configuration of matching) {
        matches.push({ log, configuration })
      }
    }
  }

  const timestamps = await deps.getTimestamps(matches.map((m) => m.log))
  return matches.map(({ log, configuration }) => {
    const timestamp = timestamps.get(log.blockNumber)
    assert(timestamp, `Missing block timestamp for block ${log.blockNumber}`)
    return { log, configuration, timestamp }
  })
}

/**
 * Runs `extract` over the matches a batch at a time, with one context shared
 * by the whole update, and drops the matches it returns undefined for.
 */
export async function extractPrivacyLogMatches<
  T extends PrivacyLogIndexerConfig,
  R,
>(
  matches: PrivacyLogMatch<T>[],
  rpc: IRpcClient,
  extract: (
    match: PrivacyLogMatch<T>,
    context: PrivacyRpcContext,
  ) => Promise<R | undefined>,
  receipts = new ReceiptLogCache(rpc),
): Promise<R[]> {
  const context = { rpc, receipts }
  const results: R[] = []
  for (const batch of chunk(matches, EXTRACTION_BATCH_SIZE)) {
    const extracted = await Promise.all(
      batch.map((match) => extract(match, context)),
    )
    results.push(...extracted.filter((result) => result !== undefined))
  }
  return results
}

function groupByTopicPositions<T extends PrivacyLogIndexerConfig>(
  configurations: Configuration<T>[],
): Configuration<T>[][] {
  const groups = new Map<string, Configuration<T>[]>()
  for (const configuration of configurations) {
    const key = (configuration.properties.topics ?? [])
      .map((topic) => (topic === null ? '_' : 'x'))
      .join('')
    const group = groups.get(key) ?? []
    group.push(configuration)
    groups.set(key, group)
  }
  return Array.from(groups.values())
}

function mergeTopics<T extends PrivacyLogIndexerConfig>(
  group: Configuration<T>[],
): (string[] | null)[] {
  const positions = group[0]?.properties.topics ?? []
  return positions.map((_, i) => {
    const values = group.flatMap((c) => c.properties.topics?.[i] ?? [])
    return values.length > 0 ? unique(values) : null
  })
}

function hasTopics(log: Log, topics: PrivacyLogTopicFilter = []): boolean {
  return topics.every(
    (topic, i) =>
      topic === null ||
      log.topics[i + 1]?.toLowerCase() === topic.toLowerCase(),
  )
}

async function resolvePrivacyBlockRange(
  repository: Database['privacyBlockTimestamp'],
  chain: string,
  from: number,
  to: number,
): Promise<{ blockFrom: number; blockTo: number }> {
  const adjustedFrom = UnixTime.toStartOf(from, 'hour')
  const adjustedTo = UnixTime.toEndOf(to, 'hour')
  const [blockFrom, blockTo] = await Promise.all([
    repository.findBlockNumberByChainAndTimestamp(chain, adjustedFrom),
    repository.findBlockNumberByChainAndTimestamp(chain, adjustedTo),
  ])

  assert(
    blockFrom !== undefined,
    `Missing block timestamp mapping for ${chain}: from=${adjustedFrom}`,
  )
  assert(
    blockTo !== undefined,
    `Missing block timestamp mapping for ${chain}: to=${adjustedTo}`,
  )

  return { blockFrom, blockTo }
}

async function buildPrivacyBlockTimestampLookup(
  logs: Log[],
  blockProvider: BlockProvider,
  logger: Logger,
): Promise<Map<number, UnixTime>> {
  const logsWithoutTimestamps = logs.filter(
    (log) => log.blockTimestamp === undefined,
  )
  const logsWithTimestamps = logs
    .map((log) => [log.blockNumber, log.blockTimestamp])
    .filter((entry): entry is [number, number] => entry[1] !== undefined)

  const lookup = new Map<number, UnixTime>(logsWithTimestamps)

  if (logsWithoutTimestamps.length === 0) {
    return lookup
  }

  logger.info('Fetching block timestamps for logs without timestamps', {
    logsWithTimestamps: logsWithTimestamps.length,
    logsWithoutTimestamps: logsWithoutTimestamps.length,
    blocksWithTimestamps: unique(logsWithTimestamps.map((log) => log[0]))
      .length,
    blocksWithoutTimestamps: unique(
      logsWithoutTimestamps.map((log) => log.blockNumber),
    ).length,
  })

  const timestamps = await blockProvider.getBlockTimestamps(
    unique(logsWithoutTimestamps.map((log) => log.blockNumber)),
  )
  for (const [blockNumber, timestamp] of timestamps) {
    lookup.set(blockNumber, timestamp)
  }

  return lookup
}

export function buildPrivacyLogFilter<T extends PrivacyLogIndexerConfig>(
  configurations: Configuration<T>[],
): { addresses: string[]; events: string[] } {
  const addresses = Array.from(
    new Set(configurations.map((c) => c.properties.address.toString())),
  )
  const events = Array.from(
    new Set(configurations.map((c) => c.properties.event)),
  )

  return { addresses, events }
}

export function buildPrivacyLogConfigMap<T extends PrivacyLogIndexerConfig>(
  configurations: Configuration<T>[],
): Map<string, Configuration<T>[]> {
  const configMap = new Map<string, Configuration<T>[]>()

  for (const configuration of configurations) {
    const key = getPrivacyLogConfigKey(
      configuration.properties.address.toString(),
      configuration.properties.event,
    )
    const existing = configMap.get(key) ?? []
    existing.push(configuration)
    configMap.set(key, existing)
  }

  return configMap
}

function getPrivacyLogConfigKey(
  address: string,
  event: string | undefined,
): string {
  return `${address.toLowerCase()}:${event?.toLowerCase() ?? ''}`
}

export function getPrivacyLogKey(log: Pick<Log, 'address' | 'topics'>): string {
  return getPrivacyLogConfigKey(log.address, log.topics[0])
}
