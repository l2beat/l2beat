import FakeTimers from '@sinonjs/fake-timers'
import { expect, type MockObject, mockFn, mockObject } from 'earl'
import { describe } from 'mocha'
import type { ElasticSearchClient } from './ElasticSearchClient'
import {
  ElasticSearchTransport,
  type ElasticSearchTransportOptions,
  formatDate,
  RUNNING_FLUSH_WAIT_MS_MAX,
  type UuidProvider,
} from './ElasticSearchTransport'

const flushInterval = 10
const id = 'some-id'
const indexPrefix = 'logs'
/** Fixed instant so `createIndex()` and assertions share the same index name. */
const fixedNow = new Date('2024-04-24T12:00:00.000Z')
const expectedIndexName = `${indexPrefix}-${formatDate(fixedNow)}`

const log = {
  '@timestamp': '2024-04-24T21:02:30.916Z',
  log: {
    level: 'INFO',
  },
  message: 'Update started',
}

/** Equal UTF-8 size per serialized log so byte overflow math is predictable. */
function ecsSerializedLog(i: number): string {
  return JSON.stringify({
    ...log,
    message: String(i).padStart(10, '0'),
  })
}

describe(ElasticSearchTransport.name, () => {
  let clock: FakeTimers.InstalledClock
  let savedConsoleLog: typeof console.log

  beforeEach(() => {
    savedConsoleLog = console.log
    console.log = () => {}
    clock = FakeTimers.install({ now: fixedNow, shouldClearNativeTimers: true })
  })

  afterEach(() => {
    console.log = savedConsoleLog
    clock.uninstall()
  })

  it("creates index if doesn't exist", async () => {
    const clientMock = createClientMock(false)
    const transportMock = createTransportMock(clientMock)

    transportMock.push(JSON.stringify(log))

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.indexExist).toHaveBeenOnlyCalledWith(expectedIndexName)
    expect(clientMock.indexCreate).toHaveBeenOnlyCalledWith(expectedIndexName)
  })

  it('does nothing if buffer is empty', async () => {
    const clientMock = createClientMock(false)
    createTransportMock(clientMock)

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.bulk).not.toHaveBeenCalled()
  })

  it('flush() sends buffered logs without advancing the flush interval timer', async () => {
    const clientMock = createClientMock(false)
    const transportMock = createTransportMock(clientMock)

    transportMock.push(JSON.stringify(log))

    await transportMock.flush()

    expect(clientMock.bulk).toHaveBeenOnlyCalledWith(
      [{ id, ...log }],
      expectedIndexName,
    )
  })

  it('pushes logs to ES if there is something in the buffer', async () => {
    const clientMock = createClientMock(false)
    const transportMock = createTransportMock(clientMock)

    transportMock.push(JSON.stringify(log))

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.bulk).toHaveBeenOnlyCalledWith(
      [{ id, ...log }],
      expectedIndexName,
    )
  })

  it('sends CRITICAL when buffer UTF-8 size exceeds budget but still ships all buffered items', async () => {
    const itemBytes = Buffer.byteLength(ecsSerializedLog(0), 'utf8')
    const bufferAlertBytes = itemBytes * 2
    const clientMock = createClientMockWithTrackedIndex()
    const transportMock = createTransportMock(clientMock, { bufferAlertBytes })

    transportMock.push(ecsSerializedLog(0))
    transportMock.push(ecsSerializedLog(1))
    transportMock.push(ecsSerializedLog(2))

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.bulk).toHaveBeenCalledTimes(2)
    // `await reportBufferOverflow` runs `createIndex` before the main try block.
    expect(clientMock.indexExist).toHaveBeenCalledTimes(2)
    expect(clientMock.indexCreate).toHaveBeenCalledTimes(1)

    expect(clientMock.bulk).toHaveBeenNthCalledWith(
      1,
      [
        expect.subset({
          id,
          log: { level: 'CRITICAL' },
          message: 'Elastic Search transport buffer exceeds byte budget',
          parameters: {
            bufferedBytes: itemBytes * 3,
            bufferItemCount: 3,
            bufferAlertBytes,
          },
        }),
      ],
      expectedIndexName,
    )

    expect(clientMock.bulk).toHaveBeenNthCalledWith(
      2,
      [
        { id, ...log, message: '0000000000' },
        { id, ...log, message: '0000000001' },
        { id, ...log, message: '0000000002' },
      ],
      expectedIndexName,
    )
  })

  it('runs recovery bulk with ERROR ECS log when primary bulk reports failures', async () => {
    const failedDocuments = [{ reason: 'test' }]
    const clientMock = createClientMock(false, [
      { isSuccess: false as const, failedDocuments },
      { isSuccess: true as const },
    ])
    const transportMock = createTransportMock(clientMock)

    transportMock.push(JSON.stringify(log))

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.bulk).toHaveBeenCalledTimes(2)

    expect(clientMock.bulk).toHaveBeenNthCalledWith(
      1,
      [{ id, ...log }],
      expectedIndexName,
    )

    expect(clientMock.bulk).toHaveBeenNthCalledWith(
      2,
      [
        expect.subset({
          id,
          log: { level: 'ERROR' },
          message: 'Failed to push some logs to Elastic Search node',
          parameters: {
            cause: {
              failedDocuments: JSON.stringify(failedDocuments),
            },
          },
        }),
      ],
      expectedIndexName,
    )
  })

  it('runs recovery bulk when a buffer item is not valid JSON', async () => {
    const clientMock = createClientMock(false, [{ isSuccess: true as const }])
    const transportMock = createTransportMock(clientMock)

    transportMock.push('not valid json')

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.bulk).toHaveBeenCalledTimes(1)

    const [recoveryDocs] = clientMock.bulk.calls[0]!.args
    expect(recoveryDocs).toHaveLength(1)

    const recoveryDoc = recoveryDocs[0] as Record<string, unknown>
    expect(recoveryDoc.id).toEqual(id)
    const ecs = recoveryDoc as { log: { level: string }; message: string }
    expect(ecs.log.level).toEqual('ERROR')
    expect(ecs.message).toMatchRegex(/not valid JSON|Unexpected token/i)
  })

  // The crash case: the timer's flush has not yet taken the buffer when the
  // crash line is logged, so it takes that line too and is still sending it
  // when the exit path's flush runs. That flush must not resolve, letting
  // the process exit, before the line is in Elastic Search.
  it('flush() waits for a running flush that took its logs', async () => {
    const pendingIndexLookups: (() => void)[] = []
    let holdIndexLookups = true
    const releaseFirstBulk = deferred()
    const shipped: unknown[] = []
    let bulkCalls = 0
    const clientMock = mockObject<ElasticSearchClient>({
      indexExist: mockFn(async (): Promise<boolean> => {
        if (holdIndexLookups) {
          await new Promise<void>((r) => pendingIndexLookups.push(r))
        }
        return true
      }),
      indexCreate: mockFn(async (): Promise<void> => {}),
      bulk: mockFn(async (documents: object[]) => {
        bulkCalls++
        if (bulkCalls === 1) {
          await releaseFirstBulk.promise
        }
        shipped.push(...documents.map((document) => ({ ...document })))
        return { isSuccess: true as const }
      }),
    })
    const transportMock = createTransportMock(clientMock)
    transportMock.push(ecsSerializedLog(1))
    await clock.tickAsync(flushInterval)

    transportMock.push(ecsSerializedLog(2))
    let flushed = false
    const flush = transportMock.flush().then(() => {
      flushed = true
    })
    holdIndexLookups = false
    for (const release of pendingIndexLookups.splice(0)) {
      release()
    }
    await clock.tickAsync(0)
    expect(flushed).toEqual(false)

    releaseFirstBulk.resolve()
    await flush

    expect(shipped).toEqual([
      { id, ...JSON.parse(ecsSerializedLog(1)) },
      { id, ...JSON.parse(ecsSerializedLog(2)) },
    ])
  })

  // Method: the timer flush's bulk hangs, as it does while the client sleeps
  // between retries, after it took its batch. The crash line logged after
  // that must still go out once the wait for the running flush runs out.
  it('flush() stops waiting for a running flush stuck in retries', async () => {
    const releaseFirstBulk = deferred()
    const shipped: unknown[] = []
    let bulkCalls = 0
    const clientMock = mockObject<ElasticSearchClient>({
      indexExist: mockFn(async (): Promise<boolean> => true),
      indexCreate: mockFn(async (): Promise<void> => {}),
      bulk: mockFn(async (documents: object[]) => {
        bulkCalls++
        if (bulkCalls === 1) {
          await releaseFirstBulk.promise
        }
        shipped.push(...documents.map((document) => ({ ...document })))
        return { isSuccess: true as const }
      }),
    })
    const transportMock = createTransportMock(clientMock)
    transportMock.push(ecsSerializedLog(1))
    await clock.tickAsync(flushInterval)
    expect(bulkCalls).toEqual(1)

    transportMock.push(ecsSerializedLog(2))
    let flushed = false
    const flush = transportMock.flush().then(() => {
      flushed = true
    })
    await clock.tickAsync(RUNNING_FLUSH_WAIT_MS_MAX - 1)
    expect(shipped).toEqual([])

    await clock.tickAsync(1)
    expect(shipped).toEqual([{ id, ...JSON.parse(ecsSerializedLog(2)) }])
    expect(flushed).toEqual(false)

    releaseFirstBulk.resolve()
    await flush
    expect(shipped).toEqual([
      { id, ...JSON.parse(ecsSerializedLog(2)) },
      { id, ...JSON.parse(ecsSerializedLog(1)) },
    ])
  })

  it('swallows errors from recovery bulk after primary bulk failure', async () => {
    let bulkCalls = 0
    const clientMock = mockObject<ElasticSearchClient>({
      indexExist: mockFn(async (): Promise<boolean> => false),
      indexCreate: mockFn(async (): Promise<void> => {}),
      bulk: mockFn(async () => {
        bulkCalls++
        if (bulkCalls === 1) {
          return {
            isSuccess: false as const,
            failedDocuments: [{ reason: 'test' }],
          }
        }
        throw new Error('recovery failed')
      }),
    })

    const transportMock = createTransportMock(clientMock)

    transportMock.push(JSON.stringify(log))

    await clock.tickAsync(flushInterval + 1)

    expect(clientMock.bulk).toHaveBeenCalledTimes(2)
  })
})

/**
 * Index missing until first `indexCreate`, then exists — matches real ES behavior when
 * `createIndex` runs twice in one flush (`await` CRITICAL bulk, then main bulk).
 */
function createClientMockWithTrackedIndex(
  bulkResponses?: Array<
    | { isSuccess: true }
    | { isSuccess: false; failedDocuments: Record<string, unknown>[] }
  >,
) {
  let indexExists = false
  const queue =
    bulkResponses !== undefined
      ? [...bulkResponses]
      : [{ isSuccess: true as const }]

  return mockObject<ElasticSearchClient>({
    indexExist: mockFn(async (_: string): Promise<boolean> => indexExists),
    indexCreate: mockFn(async (_: string): Promise<void> => {
      indexExists = true
    }),
    bulk: mockFn(async () => {
      const next = queue.shift()
      if (next === undefined) {
        return { isSuccess: true as const }
      }
      return next
    }),
  })
}

function createClientMock(
  indexExist = true,
  bulkResponses?: Array<
    | { isSuccess: true }
    | { isSuccess: false; failedDocuments: Record<string, unknown>[] }
  >,
) {
  const queue =
    bulkResponses !== undefined
      ? [...bulkResponses]
      : [{ isSuccess: true as const }]

  return mockObject<ElasticSearchClient>({
    indexExist: mockFn(async (_: string): Promise<boolean> => indexExist),
    indexCreate: mockFn(async (_: string): Promise<void> => {}),
    bulk: mockFn(async () => {
      const next = queue.shift()
      if (next === undefined) {
        return { isSuccess: true as const }
      }
      return next
    }),
  })
}

function createTransportMock(
  clientMock: MockObject<ElasticSearchClient>,
  extraOptions: Partial<ElasticSearchTransportOptions> = {},
) {
  const uuidProviderMock: UuidProvider = () => id

  const options: ElasticSearchTransportOptions = {
    node: 'node',
    apiKey: 'apiKey',
    indexPrefix,
    flushInterval,
    ...extraOptions,
  }

  return new ElasticSearchTransport(options, clientMock, uuidProviderMock)
}

function deferred() {
  let resolve: () => void = () => {}
  const promise = new Promise<void>((r) => {
    resolve = r
  })
  return { promise, resolve }
}
