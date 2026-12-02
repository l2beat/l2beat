import { v4 as uuidv4 } from 'uuid'
import { formatEcsLog } from '../logger/formatEcsLog'
import type { LogEntry, LoggerTransport } from '../logger/types'
import {
  ElasticSearchClient,
  type ElasticSearchClientOptions,
} from './ElasticSearchClient'

export interface ElasticSearchTransportOptions
  extends ElasticSearchClientOptions {
  /** UTF-8 byte threshold for CRITICAL alert when buffered size exceeds it; nothing is trimmed. */
  bufferAlertBytes?: number
  flushInterval?: number
  indexPrefix?: string
}

export type UuidProvider = () => string

export const DEFAULT_BUFFER_ALERT_BYTES = 128 * 1024 * 1024 // 128 MiB
// A healthy flush is two requests well under a second; a retrying one sleeps
// 1-2 s per attempt.
export const RUNNING_FLUSH_WAIT_MS_MAX = 1_000

export class ElasticSearchTransport implements LoggerTransport {
  private readonly buffer: string[]
  private flushChain: Promise<void> = Promise.resolve()
  private flushNotStarted: Promise<void> | undefined
  private readonly bufferAlertBytes: number

  constructor(
    private readonly options: ElasticSearchTransportOptions,
    private readonly client: ElasticSearchClient = new ElasticSearchClient(
      options,
    ),
    private readonly uuidProvider: UuidProvider = uuidv4,
  ) {
    this.buffer = []
    this.bufferAlertBytes =
      options.bufferAlertBytes ?? DEFAULT_BUFFER_ALERT_BYTES
    this.start()
  }

  log(entry: LogEntry): void {
    this.push(formatEcsLog(entry))
  }

  push(log: string) {
    this.buffer.push(log)
  }

  private start(): void {
    const interval = setInterval(() => {
      void this.flush()
    }, this.options.flushInterval ?? 10000)

    // object will not require the Node.js event loop to remain active
    // nodejs.org/api/timers.html#timers_timeout_unref
    interval.unref()
  }

  /**
   * Resolves once everything buffered at the call has been sent, and the
   * flush running at the call has finished, so a flush that took a caller's
   * line can't still be sending it when the caller exits. The new flush starts
   * after the running one, or after `RUNNING_FLUSH_WAIT_MS_MAX` when that one
   * is stuck in retries: a crash line logged after it took its batch must not
   * wait out the retries. Callers arriving before the new flush starts share
   * it, as it will pick up their logs too. Every caller gets the same promise,
   * which never rejects.
   */
  public flush(): Promise<void> {
    if (this.flushNotStarted !== undefined) {
      return this.flushNotStarted
    }
    const running = this.flushChain
    const next = waitAtMost(running, RUNNING_FLUSH_WAIT_MS_MAX)
      .then(() => {
        this.flushNotStarted = undefined
        return this.flushLogs()
      })
      .catch((error: unknown) => {
        console.log(error)
      })
    const done = Promise.all([running, next]).then(() => undefined)
    this.flushNotStarted = done
    this.flushChain = done
    return done
  }

  private async flushLogs(): Promise<void> {
    if (!this.buffer.length) {
      return
    }

    const bufferedBytes = sumBufferUtf8Bytes(this.buffer)
    if (bufferedBytes > this.bufferAlertBytes) {
      await this.reportBufferOverflow(bufferedBytes, this.buffer.length)
    }

    /** In scope for `catch` so we can correlate flush failures with batched log strings. */
    let batch: string[] = []

    try {
      const index = await this.createIndex()

      // copy buffer contents as it may change during async operations below
      batch = [...this.buffer]

      //clear buffer
      this.buffer.splice(0)

      const documents = batch.map((log) => ({
        id: this.uuidProvider(),
        ...JSON.parse(log),
      }))

      const response = await this.client.bulk(documents, index)

      if (!response.isSuccess) {
        throw new Error('Failed to push some logs to Elastic Search node', {
          cause: {
            failedDocuments: JSON.stringify(response.failedDocuments),
          },
        })
      }
    } catch (error) {
      console.log(error)
      try {
        // We want to get notified in case there is a "push time error"
        // e.g. fields types collision https://github.com/l2beat/l2beat/pull/10136
        // There is an additional Alert set in Kibana for this.
        await this.client.bulk(
          [
            {
              id: this.uuidProvider(),
              ...JSON.parse(
                formatEcsLog({
                  time: new Date(),
                  level: 'ERROR',
                  message: error instanceof Error ? error.message : '',
                  parameters: {
                    cause:
                      error instanceof Error
                        ? (error.cause ?? undefined)
                        : undefined,
                  },
                }),
              ),
            },
          ],
          await this.createIndex(),
        )
      } catch {}
    }
  }

  private async createIndex(): Promise<string> {
    const indexName = `${this.options.indexPrefix ?? 'logs'}-${formatDate(
      new Date(),
    )}`

    const exist = await this.client.indexExist(indexName)
    if (!exist) {
      await this.client.indexCreate(indexName)
    }
    return indexName
  }

  private async reportBufferOverflow(
    bufferedBytes: number,
    bufferItemCount: number,
  ): Promise<void> {
    try {
      await this.client.bulk(
        [
          {
            id: this.uuidProvider(),
            ...JSON.parse(
              formatEcsLog({
                time: new Date(),
                level: 'CRITICAL',
                message: 'Elastic Search transport buffer exceeds byte budget',
                parameters: {
                  bufferedBytes,
                  bufferItemCount,
                  bufferAlertBytes: this.bufferAlertBytes,
                },
              }),
            ),
          },
        ],
        await this.createIndex(),
      )
    } catch {}
  }
}

function waitAtMost(promise: Promise<void>, waitMsMax: number): Promise<void> {
  let timer: NodeJS.Timeout | undefined
  const timeout = new Promise<void>((resolve) => {
    timer = setTimeout(resolve, waitMsMax)
    timer.unref()
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

function sumBufferUtf8Bytes(buffer: string[]): number {
  let sum = 0
  for (const item of buffer) {
    sum += Buffer.byteLength(item, 'utf8')
  }
  return sum
}

export function formatDate(date: Date): string {
  const padStart = (value: number): string => value.toString().padStart(2, '0')
  return `${padStart(date.getDate())}-${padStart(
    date.getMonth() + 1,
  )}-${date.getFullYear()}`
}
