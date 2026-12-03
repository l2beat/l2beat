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

export class ElasticSearchTransport implements LoggerTransport {
  private readonly buffer: string[]
  private readonly flushesInFlight = new Set<Promise<void>>()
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
   * Resolves once everything buffered at the call has been sent, and every
   * flush already running has finished, as one of those may hold the
   * caller's lines. Its own batch is sent at once, so a crash line doesn't
   * wait out a running flush's retries. Never rejects.
   */
  public flush(): Promise<void> {
    const running = [...this.flushesInFlight]
    const own = this.flushLogs().catch((error: unknown) => {
      console.log(error)
    })
    this.flushesInFlight.add(own)
    void own.finally(() => this.flushesInFlight.delete(own))
    return Promise.all([...running, own]).then(() => undefined)
  }

  private async flushLogs(): Promise<void> {
    if (!this.buffer.length) {
      return
    }

    // Taken before the first await: a flush started later could otherwise
    // take these lines, and this one would resolve before they are sent
    const batch = this.buffer.splice(0)

    const batchBytes = sumBufferUtf8Bytes(batch)
    if (batchBytes > this.bufferAlertBytes) {
      await this.reportBufferOverflow(batchBytes, batch.length)
    }

    try {
      let index: string
      try {
        index = await this.createIndex()
      } catch (error) {
        this.returnToBuffer(batch)
        throw error
      }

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

  // Nothing was sent, so the next flush retries the batch. Pushed one by one,
  // as spreading a large batch into one call overflows the stack.
  private returnToBuffer(batch: string[]) {
    const newer = this.buffer.splice(0)
    for (const line of batch) {
      this.buffer.push(line)
    }
    for (const line of newer) {
      this.buffer.push(line)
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
