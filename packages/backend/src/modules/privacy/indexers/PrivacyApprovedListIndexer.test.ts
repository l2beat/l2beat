import { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { BlockProvider, LogsProvider } from '@l2beat/shared'
import { EthereumAddress, type Log, UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { utils } from 'ethers'
import { mockDatabase } from '../../../test/database'
import type { IndexerService } from '../../../tools/uif/IndexerService'
import { _TEST_ONLY_resetUniqueIds } from '../../../tools/uif/ids'
import type { Configuration } from '../../../tools/uif/multi/types'
import type {
  ApprovedListFile,
  ApprovedListProvider,
} from '../approved-list/ApprovedListProvider'
import { getLeanImtRoot, toFieldHex } from '../approved-list/approvedList'
import { rawCarFile } from '../approved-list/test/car'
import type {
  PrivacyApprovedListIndexerConfig,
  PrivacyApprovedListIndexerConfigProperties,
} from '../types'
import type { PrivacyLogMatch } from '../utils/privacyLogIndexerUtils'
import {
  APPROVED_LIST_EVENTS,
  PrivacyApprovedListIndexer,
  takeBatch,
} from './PrivacyApprovedListIndexer'

const REGISTRY = EthereumAddress('0x1111111111111111111111111111111111111111')
const EVENT = APPROVED_LIST_EVENTS.privacyPoolsV2AspRootUpdated
const registryInterface = new utils.Interface([
  'event ASPRootUpdated(uint256 indexed _root, bytes _ipfsCID)',
])
const entrypointInterface = new utils.Interface([
  'event RootUpdated(uint256 _root, string _ipfsCID, uint256 _timestamp)',
])

// Days ago, so a list no gateway can find is past its time for retries.
const FROM = UnixTime.toStartOf(UnixTime.now(), 'day') - 3 * UnixTime.DAY
const TO = FROM + 5 * UnixTime.HOUR

describe(PrivacyApprovedListIndexer.name, () => {
  beforeEach(() => {
    _TEST_ONLY_resetUniqueIds()
  })

  it('stores each list as its difference to the one before', async () => {
    const lists = [
      list(1, [1n, 2n, 3n]),
      list(2, [1n, 3n, 4n]),
      list(3, [1n, 2n, 3n, 4n]),
    ]
    const { indexer, upsertMany } = await setup({
      logs: await Promise.all(
        lists.map((l, i) => updateLog(l, { block: 100 + i, hour: i + 1 })),
      ),
      files: lists,
    })

    const save = await indexer.multiUpdate(FROM, TO, [configuration()])
    expect(await save()).toEqual(TO)

    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(lists[0], { block: 100, hour: 1 })),
        status: 'verified',
        entries: 3,
        added: [leaf(1), leaf(2), leaf(3)],
        removed: [],
        returned: [],
      },
      {
        ...(await row(lists[1], { block: 101, hour: 2 })),
        status: 'verified',
        entries: 3,
        added: [leaf(4)],
        removed: [leaf(2)],
        returned: [],
      },
      {
        ...(await row(lists[2], { block: 102, hour: 3 })),
        status: 'verified',
        entries: 4,
        added: [leaf(2)],
        removed: [],
        returned: [leaf(2)],
      },
    ])
  })

  it('reads the updates of a v1 Entrypoint, which posts the CID as a string', async () => {
    const first = list(1, [1n, 2n])
    const { indexer, upsertMany, fetch } = await setup({
      logs: [await entrypointLog(first, { block: 100, hour: 1 })],
      files: [first],
    })
    const v1 = configuration('privacyPoolsRootUpdated')

    await (await indexer.multiUpdate(FROM, TO, [v1]))()

    expect(fetch).toHaveBeenOnlyCalledWith(first.cid)
    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(first, { block: 100, hour: 1 })),
        status: 'verified',
        entries: 2,
        added: [leaf(1), leaf(2)],
        removed: [],
        returned: [],
      },
    ])
  })

  it('stores a v1 update whose CID is no text as unavailable', async () => {
    const posted = list(1, [1n, 2n])
    const log = await entrypointLog(posted, { block: 100, hour: 1 })
    // The same event with 32 bytes of 0xff in place of the string.
    const [root, , timestamp] = utils.defaultAbiCoder.decode(
      ['uint256', 'bytes', 'uint256'],
      log.data,
    )
    log.data = utils.defaultAbiCoder.encode(
      ['uint256', 'bytes', 'uint256'],
      [root, `0x${'ff'.repeat(32)}`, timestamp],
    )
    const { indexer, upsertMany, fetch } = await setup({
      logs: [log],
      files: [],
    })
    const v1 = configuration('privacyPoolsRootUpdated')

    await (await indexer.multiUpdate(FROM, TO, [v1]))()

    expect(fetch).not.toHaveBeenCalled()
    expect(upsertMany).toHaveBeenOnlyCalledWith([
      expect.subset({ blockNumber: 100, status: 'unavailable', entries: null }),
    ])
  })

  it('stores a root that is no hash as an empty list, without a fetch', async () => {
    const first = list(1, [1n, 2n])
    // The halt of v1 on 2026-03-11: root 1 with a string that is no CID.
    const halt = { ...list(2, [1n]), cid: 'eEEeeeeEEEeeeEEEeeee' }
    const haltLog = await updateLog(halt, { block: 101, hour: 2 })
    const third = list(3, [2n, 3n])
    const { indexer, upsertMany, fetch } = await setup({
      logs: [
        await updateLog(first, { block: 100, hour: 1 }),
        haltLog,
        await updateLog(third, { block: 102, hour: 3 }),
      ],
      files: [first, third],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(fetch).toHaveBeenCalledTimes(2)
    expect(upsertMany).toHaveBeenOnlyCalledWith([
      expect.subset({ blockNumber: 100, status: 'verified', entries: 2 }),
      {
        ...(await row(halt, { block: 101, hour: 2 })),
        cid: haltLog.data.slice(0, 255),
        status: 'verified',
        entries: 0,
        added: [],
        removed: [leaf(1), leaf(2)],
        returned: [],
      },
      {
        ...(await row(third, { block: 102, hour: 3 })),
        status: 'verified',
        entries: 2,
        added: [leaf(2), leaf(3)],
        removed: [],
        returned: [leaf(2)],
      },
    ])
  })

  it('leaves updates outside the range to the call they belong to', async () => {
    const before = list(1, [1n])
    const inside = list(2, [1n, 2n])
    const after = list(3, [1n, 2n, 3n])
    const from = FROM + UnixTime.HOUR + 1
    const { indexer, upsertMany, fetch } = await setup({
      logs: [
        await updateLog(before, { block: 100, timestamp: from - 1 }),
        await updateLog(inside, { block: 101, timestamp: from }),
        await updateLog(after, { block: 102, timestamp: TO + 1 }),
      ],
      files: [before, inside, after],
      diffsBefore: [{ added: [leaf(1)], removed: [] }],
    })

    const save = await indexer.multiUpdate(from, TO, [configuration()])
    await save()

    expect(fetch).toHaveBeenCalledTimes(1)
    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(inside, { block: 101, timestamp: from })),
        status: 'verified',
        entries: 2,
        added: [leaf(2)],
        removed: [],
        returned: [],
      },
    ])
  })

  it('compares the first update with the stored differences before the range', async () => {
    const second = list(2, [1n, 3n])
    const { indexer, upsertMany, getDiffsBefore } = await setup({
      logs: [await updateLog(second, { block: 101, hour: 1 })],
      files: [second],
      diffsBefore: [
        { added: [leaf(1), leaf(2)], removed: [] },
        { added: [leaf(9)], removed: [] },
        { added: [], removed: [leaf(9)] },
      ],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(getDiffsBefore).toHaveBeenOnlyCalledWith('config-1', FROM)
    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(second, { block: 101, hour: 1 })),
        status: 'verified',
        entries: 2,
        added: [leaf(3)],
        removed: [leaf(2)],
        returned: [],
      },
    ])
  })

  it('replays the stored differences again after a failed update', async () => {
    const first = list(1, [1n, 2n])
    const { indexer, getDiffsBefore, upsertMany } = await setup({
      logs: [await updateLog(first, { block: 100, hour: 1 })],
      files: [first],
    })
    upsertMany.rejectsWithOnce(new Error('database is down'))

    const save = await indexer.multiUpdate(FROM, TO, [configuration()])
    await expect(save()).toBeRejectedWith('database is down')
    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(getDiffsBefore).toHaveBeenCalledTimes(2)
    expect(upsertMany).toHaveBeenLastCalledWith([
      {
        ...(await row(first, { block: 100, hour: 1 })),
        status: 'verified',
        entries: 2,
        added: [leaf(1), leaf(2)],
        removed: [],
        returned: [],
      },
    ])
  })

  it('retries a recent list that no gateway has', async () => {
    const missing = list(1, [1n, 2n])
    // The range starts at the update, so it holds it at any time of day.
    const from = UnixTime.now() - UnixTime.HOUR
    const { indexer, upsertMany } = await setup({
      logs: [await updateLog(missing, { block: 100, timestamp: from })],
      files: [],
    })

    await expect(
      indexer.multiUpdate(from, from + UnixTime.HOUR, [configuration()]),
    ).toBeRejectedWith('No gateway had the privacy approved list')
    expect(upsertMany).not.toHaveBeenCalled()
  })

  it('stores an old list that no gateway has and compares the next with the last verified one', async () => {
    const missing = list(2, [1n, 4n])
    const next = list(3, [2n, 3n])
    const { indexer, upsertMany } = await setup({
      logs: [
        await updateLog(missing, { block: 100, hour: 1 }),
        await updateLog(next, { block: 101, hour: 2 }),
      ],
      files: [next],
      diffsBefore: [{ added: [leaf(1), leaf(2)], removed: [] }],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(missing, { block: 100, hour: 1 })),
        status: 'unavailable',
        entries: null,
        added: [],
        removed: [],
        returned: [],
      },
      {
        ...(await row(next, { block: 101, hour: 2 })),
        status: 'verified',
        entries: 2,
        added: [leaf(3)],
        removed: [leaf(1)],
        returned: [],
      },
    ])
  })

  it('stores a CID that names no file', async () => {
    const posted = list(1, [1n, 2n])
    const { indexer, upsertMany } = await setup({
      logs: [await updateLog(posted, { block: 100, hour: 1 })],
      files: [{ ...posted, file: 'not-a-file' }],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(posted, { block: 100, hour: 1 })),
        status: 'mismatch',
        entries: null,
        added: [],
        removed: [],
        returned: [],
      },
    ])
  })

  it('stores a file that is not a list', async () => {
    const posted = list(1, [1n, 2n])
    const { indexer, upsertMany } = await setup({
      logs: [await updateLog(posted, { block: 100, hour: 1 })],
      files: [{ ...posted, file: { leaves: ['1', '2'] } }],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(posted, { block: 100, hour: 1 })),
        status: 'mismatch',
        entries: null,
        added: [],
        removed: [],
        returned: [],
      },
    ])
  })

  it('stores a list that does not rebuild its posted root', async () => {
    const posted = list(1, [1n, 2n])
    const served = { ...posted, file: [['1', '3']] }
    const { indexer, upsertMany } = await setup({
      logs: [await updateLog(posted, { block: 100, hour: 1 })],
      files: [served],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(posted, { block: 100, hour: 1 })),
        status: 'mismatch',
        entries: null,
        added: [],
        removed: [],
        returned: [],
      },
    ])
  })

  it('stores what is not a CID at once, without a fetch', async () => {
    const posted = { ...list(1, [1n, 2n]), cid: '../../etc/passwd' }
    const log = await updateLog(posted, { block: 100, hour: 1 })
    const { indexer, upsertMany, fetch } = await setup({
      logs: [log],
      files: [posted],
    })

    await (await indexer.multiUpdate(FROM, TO, [configuration()]))()

    expect(fetch).not.toHaveBeenCalled()
    expect(upsertMany).toHaveBeenOnlyCalledWith([
      {
        ...(await row(posted, { block: 100, hour: 1 })),
        cid: log.data.slice(0, 255),
        status: 'unavailable',
        entries: null,
        added: [],
        removed: [],
        returned: [],
      },
    ])
  })

  it('wipes its rows', async () => {
    const { indexer, deleteByConfigIds } = await setup({ logs: [], files: [] })

    await indexer.wipeData([{ id: 'config-1' }])

    expect(deleteByConfigIds).toHaveBeenOnlyCalledWith(['config-1'])
  })

  describe(PrivacyApprovedListIndexer.idToConfigurationId.name, () => {
    it('tells registries and projects apart', () => {
      const id = PrivacyApprovedListIndexer.idToConfigurationId(properties())

      expect(id).toHaveLength(12)
      expect(id).not.toEqual(
        PrivacyApprovedListIndexer.idToConfigurationId({
          ...properties(),
          address: EthereumAddress(
            '0x2222222222222222222222222222222222222222',
          ),
        }),
      )
      expect(id).not.toEqual(
        PrivacyApprovedListIndexer.idToConfigurationId({
          ...properties(),
          projectId: 'privacy-pools',
        }),
      )
    })
  })
})

describe(takeBatch.name, () => {
  it('orders the updates of the range by block and log index', () => {
    const matches = [match(3, 2, 30), match(1, 0, 10), match(3, 1, 30)]

    expect(takeBatch(matches, 10, 30)).toEqual({
      batch: [matches[1], matches[2], matches[0]],
      adjustedTo: 30,
    })
  })

  it('drops the updates outside the range', () => {
    const matches = [match(1, 0, 9), match(2, 0, 10), match(3, 0, 31)]

    expect(takeBatch(matches, 10, 30)).toEqual({
      batch: [matches[1]],
      adjustedTo: 30,
    })
  })

  it('cuts a full batch at the timestamp of its last update', () => {
    const matches = [match(1, 0, 10), match(2, 0, 20), match(3, 0, 25)]

    expect(takeBatch(matches, 10, 30, 2)).toEqual({
      batch: [matches[0], matches[1]],
      adjustedTo: 20,
    })
  })

  it('keeps the updates of one timestamp in one batch', () => {
    const matches = [
      match(1, 0, 10),
      match(2, 0, 20),
      match(2, 1, 20),
      match(3, 0, 25),
    ]

    expect(takeBatch(matches, 10, 30, 2)).toEqual({
      batch: [matches[0], matches[1], matches[2]],
      adjustedTo: 20,
    })
  })

  it('reaches the end of the range when the batch holds every update', () => {
    const matches = [match(1, 0, 10), match(2, 0, 20), match(2, 1, 20)]

    expect(takeBatch(matches, 10, 30, 2)).toEqual({
      batch: matches,
      adjustedTo: 30,
    })
  })
})

interface TestList {
  cid: string
  leaves: bigint[]
  file: unknown
}

function list(n: number, leaves: bigint[]): TestList {
  return {
    // Any valid CID: the list provider is mocked and serves by it.
    cid: rawCarFile(`list ${n}`).cid,
    leaves,
    file: [leaves.map(String)],
  }
}

function leaf(n: number): string {
  return toFieldHex(BigInt(n))
}

interface LogPosition {
  block: number
  /** Hours after FROM, unless a timestamp is given. */
  hour?: number
  timestamp?: number
}

function timestampOf({ hour, timestamp }: LogPosition): number {
  return timestamp ?? FROM + (hour ?? 0) * UnixTime.HOUR
}

async function updateLog(list: TestList, position: LogPosition): Promise<Log> {
  const root = (await getLeanImtRoot(list.leaves)) as bigint
  const encoded = registryInterface.encodeEventLog('ASPRootUpdated', [
    root,
    utils.toUtf8Bytes(list.cid),
  ])
  return {
    address: REGISTRY.toString(),
    topics: encoded.topics,
    data: encoded.data,
    blockNumber: position.block,
    blockHash: '0xblock',
    transactionHash: `0xtx${position.block}`,
    logIndex: 0,
    blockTimestamp: timestampOf(position),
  }
}

async function entrypointLog(
  list: TestList,
  position: LogPosition,
): Promise<Log> {
  const root = (await getLeanImtRoot(list.leaves)) as bigint
  const encoded = entrypointInterface.encodeEventLog('RootUpdated', [
    root,
    list.cid,
    timestampOf(position),
  ])
  return {
    address: REGISTRY.toString(),
    topics: encoded.topics,
    data: encoded.data,
    blockNumber: position.block,
    blockHash: '0xblock',
    transactionHash: `0xtx${position.block}`,
    logIndex: 0,
    blockTimestamp: timestampOf(position),
  }
}

async function row(list: TestList | undefined, position: LogPosition) {
  if (!list) throw new Error('Missing list')
  return {
    configurationId: 'config-1',
    projectId: 'privacy-pools-v2',
    chain: 'ethereum',
    timestamp: timestampOf(position),
    blockNumber: position.block,
    txHash: `0xtx${position.block}`,
    logIndex: 0,
    root: toFieldHex((await getLeanImtRoot(list.leaves)) as bigint),
    cid: list.cid,
  }
}

async function setup(options: {
  logs: Log[]
  /** The files the gateways serve, by the CID of the list. */
  files: TestList[]
  diffsBefore?: { added: string[]; removed: string[] }[]
}) {
  const logsProvider = mockObject<LogsProvider>({
    getLogs: mockFn().resolvesTo(options.logs),
  })
  const getDiffsBefore = mockFn().resolvesTo(options.diffsBefore ?? [])
  const upsertMany = mockFn().resolvesTo(0)
  const deleteByConfigIds = mockFn().resolvesTo(0)
  const fetch = mockFn(async (cid: string): Promise<ApprovedListFile> => {
    const served = options.files.find((file) => file.cid === cid)
    if (!served) return 'missing'
    return served.file === 'not-a-file'
      ? 'not-a-file'
      : Buffer.from(JSON.stringify(served.file))
  })

  const indexer = new PrivacyApprovedListIndexer(
    {
      chain: 'ethereum',
      configurations: [configuration()],
      blockProvider: mockObject<BlockProvider>({
        getBlockTimestamps: mockFn(),
      }),
      logsProvider,
      listProvider: mockObject<ApprovedListProvider>({
        fetch,
      }),
      db: mockDatabase({
        privacyBlockTimestamp: mockObject<Database['privacyBlockTimestamp']>({
          findBlockNumberByChainAndTimestamp: mockFn().resolvesTo(50),
        }),
        privacyApprovedListUpdate: mockObject<
          Database['privacyApprovedListUpdate']
        >({
          getDiffsBefore,
          upsertMany,
          deleteByConfigIds,
        }),
      }),
      parents: [],
      indexerService: mockObject<IndexerService>({}),
    },
    Logger.SILENT,
  )

  return {
    indexer,
    logsProvider,
    fetch,
    getDiffsBefore,
    upsertMany,
    deleteByConfigIds,
  }
}

function match(
  blockNumber: number,
  logIndex: number,
  timestamp: number,
): PrivacyLogMatch<PrivacyApprovedListIndexerConfig> {
  return {
    log: {
      address: REGISTRY.toString(),
      topics: [EVENT],
      data: '0x',
      blockNumber,
      blockHash: '0xblock',
      transactionHash: `0xtx${blockNumber}`,
      logIndex,
    },
    timestamp: UnixTime(timestamp),
    configuration: configuration(),
  }
}

function properties(
  extractor: PrivacyApprovedListIndexerConfigProperties['extractor'] = 'privacyPoolsV2AspRootUpdated',
): PrivacyApprovedListIndexerConfigProperties {
  return {
    projectId: 'privacy-pools-v2',
    chain: 'ethereum',
    address: REGISTRY,
    sinceTimestamp: UnixTime(0),
    event: APPROVED_LIST_EVENTS[extractor],
    extractor,
  }
}

function configuration(
  extractor?: PrivacyApprovedListIndexerConfigProperties['extractor'],
): Configuration<PrivacyApprovedListIndexerConfig> {
  const config: PrivacyApprovedListIndexerConfig = {
    id: 'config-1',
    ...properties(extractor),
  }

  return {
    id: config.id,
    minHeight: config.sinceTimestamp,
    maxHeight: null,
    properties: config,
  }
}
