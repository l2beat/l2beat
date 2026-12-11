import type { Logger } from '@l2beat/backend-tools'
import type {
  Database,
  PrivacyApprovedListUpdateRecord,
} from '@l2beat/database'
import type { BlockProvider, LogsProvider } from '@l2beat/shared'
import { createPrivacyApprovedListConfigurationId } from '@l2beat/shared'
import { type Log, UnixTime } from '@l2beat/shared-pure'
import { utils } from 'ethers'
import { withCoreFeatureRpcMetricsContext } from '../../../tools/coreFeatureRpcMetrics'
import { Indexer } from '../../../tools/uif/Indexer'
import { INDEXER_NAMES } from '../../../tools/uif/indexerIdentity'
import { ManagedMultiIndexer } from '../../../tools/uif/multi/ManagedMultiIndexer'
import type {
  Configuration,
  ManagedMultiIndexerOptions,
  WipeRemovalConfiguration,
} from '../../../tools/uif/multi/types'
import type { ApprovedListProvider } from '../approved-list/ApprovedListProvider'
import {
  type ApprovedListState,
  applyApprovedListDiff,
  diffApprovedList,
  emptyApprovedListState,
  getLeanImtRoot,
  parseApprovedListFile,
  toFieldHex,
} from '../approved-list/approvedList'
import { parseCid } from '../approved-list/ipfsCar'
import type {
  PrivacyApprovedListIndexerConfig,
  PrivacyApprovedListIndexerConfigProperties,
} from '../types'
import {
  fetchPrivacyLogMatches,
  type PrivacyLogMatch,
} from '../utils/privacyLogIndexerUtils'

const aspRegistryInterface = new utils.Interface([
  'event ASPRootUpdated(uint256 indexed _root, bytes _ipfsCID)',
])

export const APPROVED_LIST_EVENTS: Record<
  PrivacyApprovedListIndexerConfigProperties['extractor'],
  string
> = {
  privacyPoolsV2AspRootUpdated:
    aspRegistryInterface.getEventTopic('ASPRootUpdated'),
}

/**
 * Lists are fetched and hashed one after another, so an update handles this
 * many and saves, instead of redoing a whole day when one fetch fails.
 */
const MAX_UPDATES_PER_BATCH = 20

/**
 * A file no gateway has is looked for again for this long after it was
 * posted. Then the update is stored as unavailable and the next ones are read.
 */
const UNAVAILABLE_AFTER = UnixTime.DAY

interface PrivacyApprovedListIndexerDeps
  extends Omit<
    ManagedMultiIndexerOptions<PrivacyApprovedListIndexerConfig>,
    'name' | 'logger'
  > {
  chain: string
  blockProvider: BlockProvider
  logsProvider: LogsProvider
  listProvider: ApprovedListProvider
  db: Database
}

type Match = PrivacyLogMatch<PrivacyApprovedListIndexerConfig>

/**
 * Follows the lists an association set provider posts to its registry. Each
 * list is fetched by the CID posted with it, checked against that CID and to
 * rebuild the posted root, and compared with the last verified list. The
 * difference is stored, not the list.
 *
 * Rows are differences, so a row is only right after all the rows before it.
 * That is why `trimData` is left out: when a configuration's start moves, the
 * rows are wiped and read again instead of cut.
 */
export class PrivacyApprovedListIndexer extends ManagedMultiIndexer<PrivacyApprovedListIndexerConfig> {
  /** The state after the last saved update, and the height it is good from. */
  private readonly listStates = new Map<
    string,
    { from: number; state: ApprovedListState }
  >()

  constructor(
    private readonly $: PrivacyApprovedListIndexerDeps,
    logger: Logger,
  ) {
    super(
      {
        ...$,
        name: INDEXER_NAMES.PRIVACY_APPROVED_LIST,
        tags: {
          tag: $.chain,
          chain: $.chain,
        },
        updateRetryStrategy: Indexer.getInfiniteRetryStrategy(),
      },
      logger,
    )
  }

  override async multiUpdate(
    from: number,
    to: number,
    configurations: Configuration<PrivacyApprovedListIndexerConfig>[],
  ) {
    const dayTo = Math.min(UnixTime.toNext(from, 'day'), to)
    const matches = await withCoreFeatureRpcMetricsContext(
      'privacy.approvedList',
      { chain: this.$.chain },
      () =>
        fetchPrivacyLogMatches(configurations, {
          chain: this.$.chain,
          from,
          to: dayTo,
          privacyBlockTimestamp: this.$.db.privacyBlockTimestamp,
          logsProvider: this.$.logsProvider,
          blockProvider: this.$.blockProvider,
          logger: this.logger,
        }),
    )
    const { batch, adjustedTo } = takeBatch(matches, from, dayTo)

    this.logger.info('Fetching privacy approved lists', {
      from,
      to: adjustedTo,
      updates: batch.length,
    })

    const records: PrivacyApprovedListUpdateRecord[] = []
    const states = new Map<string, ApprovedListState>()
    for (const configuration of configurations) {
      const state = await this.getListState(configuration.id, from)
      states.set(configuration.id, state)
      for (const match of batch) {
        if (match.configuration.id !== configuration.id) continue
        records.push(await this.toRecord(match, state))
      }
    }

    return async () => {
      await this.$.db.privacyApprovedListUpdate.upsertMany(records)
      for (const [id, state] of states) {
        this.listStates.set(id, { from: adjustedTo + 1, state })
      }

      this.logger.info('Saved privacy approved list updates into DB', {
        from,
        to: adjustedTo,
        records: records.length,
      })

      return adjustedTo
    }
  }

  override async wipeData(
    configurations: WipeRemovalConfiguration[],
  ): Promise<void> {
    this.listStates.clear()
    const deletedRecords =
      await this.$.db.privacyApprovedListUpdate.deleteByConfigIds(
        configurations.map((c) => c.id),
      )

    if (deletedRecords > 0) {
      this.logger.info('Wiped privacy approved list updates', {
        configurations: configurations.length,
        deletedRecords,
      })
    }
  }

  /**
   * The state to compare the first update from `from` with. It is taken out
   * of the cache, as the updates change it before they are saved: a failed
   * update leaves nothing behind and the next one replays the stored rows.
   */
  private async getListState(
    configurationId: string,
    from: number,
  ): Promise<ApprovedListState> {
    const cached = this.listStates.get(configurationId)
    this.listStates.delete(configurationId)
    if (cached?.from === from) return cached.state

    const state = emptyApprovedListState()
    const diffs = await this.$.db.privacyApprovedListUpdate.getDiffsBefore(
      configurationId,
      UnixTime(from),
    )
    for (const diff of diffs) {
      applyApprovedListDiff(state, diff)
    }
    return state
  }

  private async toRecord(
    { log, timestamp, configuration }: Match,
    state: ApprovedListState,
  ): Promise<PrivacyApprovedListUpdateRecord> {
    const { projectId, chain } = configuration.properties
    const { root, cid } = decodeUpdate(log)
    const base = {
      configurationId: configuration.id,
      projectId,
      chain,
      timestamp,
      blockNumber: log.blockNumber,
      txHash: log.transactionHash,
      logIndex: log.logIndex,
      root: toFieldHex(root),
      // What is not a CID is kept as the event data it was posted in.
      cid: (cid ?? log.data).slice(0, 255),
    }
    const context = { projectId, txHash: log.transactionHash, cid: base.cid }

    const unverified = (status: 'unavailable' | 'mismatch') => {
      this.logger.warn(
        status === 'unavailable'
          ? 'No gateway had the privacy approved list'
          : 'Privacy approved list does not rebuild its posted root',
        context,
      )
      return {
        ...base,
        status,
        entries: null,
        added: [],
        removed: [],
        returned: [],
      }
    }

    // What is not a CID names no file, now or later.
    if (cid === undefined) return unverified('unavailable')
    const file = await this.$.listProvider.fetch(cid)
    if (file === 'missing') {
      if (UnixTime.now() - timestamp < UNAVAILABLE_AFTER) {
        throw new Error('No gateway had the privacy approved list', {
          cause: context,
        })
      }
      return unverified('unavailable')
    }

    // What was read is what the CID names, so a mismatch is the provider's.
    const leaves =
      file === 'not-a-file' ? undefined : parseApprovedListFile(file)
    if (!leaves || (await getLeanImtRoot(leaves)) !== root) {
      return unverified('mismatch')
    }

    const diff = diffApprovedList(state, leaves.map(toFieldHex))
    if (diff.removed.length > 0) {
      this.logger.warn('Privacy approved list update removed entries', {
        ...context,
        removed: diff.removed.length,
      })
    }
    return { ...base, status: 'verified', entries: leaves.length, ...diff }
  }

  static idToConfigurationId(
    config: Omit<PrivacyApprovedListIndexerConfigProperties, 'event'>,
  ): string {
    return createPrivacyApprovedListConfigurationId({
      projectId: config.projectId,
      chain: config.chain,
      address: config.address.toString(),
      extractor: config.extractor,
    })
  }
}

/**
 * The updates of `[from, to]` in posting order, cut after a full batch, and
 * the height they reach. The logs come from whole hours around the range, and
 * an update outside it belongs to another call: handled twice, it would be
 * compared with itself and stored as a list that changed nothing. The cut
 * keeps updates of one timestamp together, as the height is a timestamp.
 */
export function takeBatch(
  matches: Match[],
  from: number,
  to: number,
  maxUpdates = MAX_UPDATES_PER_BATCH,
): { batch: Match[]; adjustedTo: number } {
  const inRange = matches
    .filter((match) => match.timestamp >= from && match.timestamp <= to)
    .sort(
      (a, b) =>
        a.log.blockNumber - b.log.blockNumber ||
        a.log.logIndex - b.log.logIndex,
    )
  if (inRange.length <= maxUpdates) return { batch: inRange, adjustedTo: to }

  const last = inRange[maxUpdates - 1] as Match
  const batch = inRange.filter((match) => match.timestamp <= last.timestamp)
  return {
    batch,
    adjustedTo: batch.length === inRange.length ? to : last.timestamp,
  }
}

function decodeUpdate(log: Log): { root: bigint; cid: string | undefined } {
  const { args } = aspRegistryInterface.parseLog(log)
  let cid: string | undefined
  try {
    cid = utils.toUtf8String(args._ipfsCID)
  } catch {
    cid = undefined
  }
  return {
    root: BigInt(args._root.toString()),
    cid: cid !== undefined && parseCid(cid) ? cid : undefined,
  }
}
