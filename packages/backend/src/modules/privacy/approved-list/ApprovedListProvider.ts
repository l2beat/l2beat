import type { Logger } from '@l2beat/backend-tools'
import type { HttpClient } from '@l2beat/shared'
import { parseCid, readCarFile } from './ipfsCar'

/** Public gateways that serve content as a CAR, tried in this order. */
export const IPFS_GATEWAYS = [
  'https://ipfs.filebase.io/ipfs/',
  'https://gateway.pinata.cloud/ipfs/',
]

/** How a gateway says that it cannot find the content, after its search timed out. */
const MISSING_STATUSES = [404, 410, 504]

/**
 * A list of 10,000 entries is 1.6 MB with all its levels. The cap keeps a
 * file posted in bad faith from filling the memory.
 */
const MAX_FILE_BYTES = 64 * 1024 * 1024

/**
 * - a buffer: the file the CID names, checked against it
 * - not-a-file: the CID names something that is no file
 * - missing: no gateway has the file, or it is over the size cap
 */
export type ApprovedListFile = Buffer | 'not-a-file' | 'missing'

/** A gateway searches for content it lacks for more than a minute. */
const IDLE_TIMEOUT_MS = 120_000

/** Ends a response that keeps trickling in, so the next gateway gets its turn. */
const TOTAL_TIMEOUT_MS = 10 * 60_000

/** Waits before each round over the gateways, which rate limit by address. */
const ROUND_DELAYS_MS = [0, 5_000, 30_000]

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
   * Fetches the file a CID names and checks it against the CID, so no gateway
   * is trusted with its content. Throws when a gateway fails without an
   * answer on the file, as it may still be there: a rate limit must not read
   * as a missing file.
   */
  async fetch(cid: string): Promise<ApprovedListFile> {
    if (!parseCid(cid)) return 'missing'

    let gateways = this.gateways
    for (const delayMs of this.roundDelaysMs) {
      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs))
      }
      const failed: string[] = []
      for (const gateway of gateways) {
        const result = await this.fetchFrom(gateway, cid)
        if (result === 'failed') failed.push(gateway)
        else if (result !== 'missing') return result
      }
      if (failed.length === 0) return 'missing'
      gateways = failed
    }
    throw new Error('IPFS gateways failed', { cause: { cid, gateways } })
  }

  private async fetchFrom(
    gateway: string,
    cid: string,
  ): Promise<ApprovedListFile | 'failed'> {
    try {
      const response = await this.http.fetchRaw(`${gateway}${cid}?format=car`, {
        timeout: IDLE_TIMEOUT_MS,
        signal: AbortSignal.timeout(TOTAL_TIMEOUT_MS),
        headers: { accept: 'application/vnd.ipld.car' },
      })
      if (!response.ok || !response.body) {
        await response.body?.cancel()
        if (MISSING_STATUSES.includes(response.status)) return 'missing'
        throw new Error('HTTP error', { cause: { status: response.status } })
      }

      const chunks: Uint8Array[] = []
      let size = 0
      for await (const chunk of response.body) {
        size += chunk.byteLength
        // A CAR holds each block once, so that of a file under the cap stays
        // under twice the cap. A longer one is cut off unread.
        if (size > 2 * this.maxFileBytes) {
          await response.body.cancel().catch(() => undefined)
          return 'missing'
        }
        chunks.push(chunk)
      }
      const file = readCarFile(Buffer.concat(chunks), cid, this.maxFileBytes)
      return file === 'too-large' ? 'missing' : file
    } catch (error) {
      this.logger.info('Gateway did not serve the list', {
        gateway,
        cid,
        error,
      })
      return 'failed'
    }
  }
}
