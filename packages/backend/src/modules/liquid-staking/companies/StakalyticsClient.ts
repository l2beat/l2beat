import type { HttpClient } from '@l2beat/shared'
import { v } from '@l2beat/validate'
import { createHash } from 'crypto'
import { PassThrough, pipeline, Readable, Transform } from 'stream'
import { StringDecoder } from 'string_decoder'
import { createGunzip } from 'zlib'

/** The Stakalytics attributed validator set, released daily (CC BY 4.0). */
export const STAKALYTICS_DATASET_URL =
  'https://pintail.xyz/staking/treemap/data/dataset'

/**
 * Its files can be large: validators.csv.gz unpacks to over 100 MB. The
 * timeout is idle time between chunks, not the whole download.
 */
const TIMEOUT_MS = 60_000
/**
 * Rows are a few hundred characters; a longer run without a newline is not
 * the dataset, and buffering it would hold the whole file after all.
 */
const MAX_LINE_LENGTH = 64 * 1024

export const StakalyticsManifest = v.object({
  licence: v.string(),
  /** The beacon epoch the dataset runs to. */
  through_epoch: v.number(),
  /** When that epoch starts, as an ISO date. */
  through_time: v.string(),
  /** What a validator's stake is measured by. */
  measure: v.string(),
  files: v.array(
    v.object({
      name: v.string(),
      sha256: v.string(),
      /** Data rows, the header left out. */
      rows: v.number().optional(),
    }),
  ),
})
export type StakalyticsManifest = v.infer<typeof StakalyticsManifest>

/** A file whose content we cannot use, as opposed to one we failed to fetch. */
export class StakalyticsDataError extends Error {
  constructor(message: string, cause?: unknown) {
    super(message, { cause })
    this.name = 'StakalyticsDataError'
  }
}

export class StakalyticsClient {
  constructor(
    private readonly http: HttpClient,
    private readonly url = STAKALYTICS_DATASET_URL,
  ) {}

  async getManifest(): Promise<StakalyticsManifest> {
    const data = await this.http.fetch(`${this.url}/manifest.json`, {
      timeout: TIMEOUT_MS,
    })
    const result = StakalyticsManifest.safeParse(data)
    if (!result.success) {
      throw new StakalyticsDataError('Stakalytics manifest is invalid', {
        message: result.message,
        path: result.path,
      })
    }
    return result.data
  }

  /**
   * The lines of a file of the dataset, unpacked when gzipped, streamed so
   * that the file is never held in memory whole. The file is checked against
   * the manifest's hash once the last line has been read: a mismatch, often a
   * manifest newer than the cached file, throws instead of ending, so a
   * caller that reads every line never uses a file that fails the check.
   */
  async *readLines(
    manifest: StakalyticsManifest,
    name: string,
  ): AsyncGenerator<string> {
    const { file, body } = await this.open(manifest, name)

    const hash = createHash('sha256')
    // Native fetch returns a Web stream; zlib only accepts Node streams
    const source = Readable.fromWeb(body)
    const output = name.endsWith('.gz') ? createGunzip() : new PassThrough()
    // A failure anywhere destroys the output, which rejects the loop below.
    pipeline(
      source,
      new Transform({
        transform(chunk: Buffer, _encoding, done) {
          hash.update(chunk)
          done(null, chunk)
        },
      }),
      output,
      () => {},
    )

    const decoder = new StringDecoder('utf8')
    let rest = ''
    try {
      for await (const chunk of output as AsyncIterable<Buffer>) {
        const lines = (rest + decoder.write(chunk)).split('\n')
        rest = lines.pop() ?? ''
        // The unfinished one too: it is what would grow without a newline.
        if ([...lines, rest].some((line) => line.length > MAX_LINE_LENGTH)) {
          throw new StakalyticsDataError('Stakalytics line too long', { name })
        }
        for (const line of lines) {
          yield trimCarriageReturn(line)
        }
      }
      rest += decoder.end()
      if (rest) {
        yield trimCarriageReturn(rest)
      }
    } finally {
      source.destroy()
      output.destroy()
    }

    checkHash(file, hash.digest('hex'))
  }

  /**
   * A whole file of the dataset, for a binary one that cannot be read line
   * by line. Checked against the manifest's hash like the lines are, so a
   * mismatch throws to be retried. One larger than `maxBytes` is not the
   * file we expect, and is not held in memory.
   */
  async readFile(
    manifest: StakalyticsManifest,
    name: string,
    maxBytes: number,
  ): Promise<Uint8Array> {
    const { file, body } = await this.open(manifest, name)
    const hash = createHash('sha256')
    const chunks: Buffer[] = []
    let bytes = 0
    const source = Readable.fromWeb(body)
    try {
      for await (const chunk of source as AsyncIterable<Buffer>) {
        bytes += chunk.length
        if (bytes > maxBytes) {
          throw new StakalyticsDataError('Stakalytics file too large', {
            name,
            maxBytes,
          })
        }
        hash.update(chunk)
        chunks.push(chunk)
      }
    } finally {
      source.destroy()
    }
    checkHash(file, hash.digest('hex'))
    return Buffer.concat(chunks)
  }

  /** The response body of a file the manifest lists. */
  private async open(manifest: StakalyticsManifest, name: string) {
    const file = manifest.files.find((file) => file.name === name)
    if (!file) {
      throw new StakalyticsDataError('Stakalytics file not in its manifest', {
        name,
      })
    }

    const response = await this.http.fetchRaw(`${this.url}/${name}`, {
      timeout: TIMEOUT_MS,
    })
    if (!response.ok) {
      await response.body?.cancel()
      throw new Error('Stakalytics request failed', {
        cause: { name, status: response.status },
      })
    }
    if (!response.body) {
      throw new Error('Stakalytics response has no body', { cause: { name } })
    }
    return { file, body: response.body }
  }
}

function checkHash(file: { name: string; sha256: string }, actual: string) {
  if (actual !== file.sha256) {
    throw new Error('Stakalytics file does not match its manifest hash', {
      cause: { name: file.name, expected: file.sha256, actual },
    })
  }
}

function trimCarriageReturn(line: string): string {
  return line.endsWith('\r') ? line.slice(0, -1) : line
}
