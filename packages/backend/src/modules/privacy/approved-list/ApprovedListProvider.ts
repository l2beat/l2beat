import type { Logger } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'

/**
 * Public gateways, tried in this order. The first served every list of
 * Privacy Pools v2 when this was written.
 */
export const IPFS_GATEWAYS = [
  'https://ipfs.filebase.io/ipfs/',
  'https://gateway.pinata.cloud/ipfs/',
  'https://ipfs.io/ipfs/',
]

const CID_PATTERN = /^[A-Za-z0-9]{46,128}$/

/**
 * Whether the text has the form of a CIDv0 or CIDv1. The registry takes any
 * bytes as a CID, and only this form may reach a URL or the database.
 */
export function isCid(text: string): boolean {
  return CID_PATTERN.test(text)
}

/**
 * A list of 10,000 entries is 1.6 MB with all its levels. The cap keeps a
 * file posted in bad faith from filling the memory.
 */
const MAX_FILE_BYTES = 64 * 1024 * 1024

const IDLE_TIMEOUT_MS = 30_000

/** Waits before each round over the gateways, which rate limit by address. */
const ROUND_DELAYS_MS = [0, 5_000, 30_000]

export type ApprovedListFetchResult<T> =
  | { status: 'verified'; value: T }
  /** A gateway served the file and none served one that was accepted. */
  | { status: 'mismatch' }
  /** No gateway served the file. */
  | { status: 'unavailable' }

interface ApprovedListProviderOptions {
  gateways?: string[]
  roundDelaysMs?: number[]
  maxFileBytes?: number
}

export class ApprovedListProvider {
  private readonly logger: Logger
  private readonly gateways: string[]
  private readonly roundDelaysMs: number[]
  private readonly maxFileBytes: number

  constructor(
    private readonly http: HttpClient,
    logger: Logger,
    options: ApprovedListProviderOptions = {},
  ) {
    this.logger = logger.for(this)
    this.gateways = options.gateways ?? IPFS_GATEWAYS
    this.roundDelaysMs = options.roundDelaysMs ?? ROUND_DELAYS_MS
    this.maxFileBytes = options.maxFileBytes ?? MAX_FILE_BYTES
  }

  /**
   * Fetches the file a CID names and hands it to `accept`, which returns
   * undefined for a file that is not the expected one. A gateway is not
   * trusted to serve the right bytes: when `accept` turns a file down, the
   * next gateway is asked before the result is a mismatch.
   */
  async fetch<T>(
    cid: string,
    accept: (file: unknown) => Promise<T | undefined>,
  ): Promise<ApprovedListFetchResult<T>> {
    if (!isCid(cid)) return { status: 'unavailable' }

    // A gateway that served a rejected file would serve the same one again.
    const rejected = new Set<string>()
    for (const delayMs of this.roundDelaysMs) {
      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs))
      }
      for (const gateway of this.gateways) {
        if (rejected.has(gateway)) continue
        const response = await this.fetchFile(`${gateway}${cid}`)
        if (!response.served) {
          this.logger.info('Gateway did not serve the list', {
            gateway,
            cid,
            reason: response.reason,
          })
          continue
        }
        const value = await accept(response.file)
        if (value !== undefined) return { status: 'verified', value }
        rejected.add(gateway)
      }
      if (rejected.size === this.gateways.length) break
    }
    return { status: rejected.size > 0 ? 'mismatch' : 'unavailable' }
  }

  /**
   * A file is served once the gateway sent all of it. One that is too large
   * or not JSON is served as undefined, which no caller accepts.
   */
  private async fetchFile(
    url: string,
  ): Promise<
    { served: true; file: unknown } | { served: false; reason: string | number }
  > {
    let bytes: Buffer
    try {
      const response = await this.http.fetchRaw(url, {
        timeout: IDLE_TIMEOUT_MS,
        headers: { accept: 'application/json' },
      })
      if (!response.ok || !response.body) {
        await response.body?.cancel()
        return { served: false, reason: response.status }
      }

      const chunks: Uint8Array[] = []
      let size = 0
      for await (const chunk of response.body) {
        size += chunk.byteLength
        if (size > this.maxFileBytes) {
          await response.body.cancel().catch(() => undefined)
          return { served: true, file: undefined }
        }
        chunks.push(chunk)
      }
      bytes = Buffer.concat(chunks)
    } catch (error) {
      return {
        served: false,
        reason: error instanceof Error ? error.message : String(error),
      }
    }

    try {
      return { served: true, file: JSON.parse(bytes.toString('utf8')) }
    } catch {
      return { served: true, file: undefined }
    }
  }
}
