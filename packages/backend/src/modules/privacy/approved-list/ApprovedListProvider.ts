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

/** A gateway searches for content it lacks for more than a minute. */
const IDLE_TIMEOUT_MS = 120_000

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
   * The file a CID names, checked against the CID, so no gateway is trusted
   * with its content. Undefined when every gateway answers that it cannot
   * find the file. Throws when a gateway fails in another way, as the file
   * may still be there: a rate limit must not read as a missing file.
   */
  async fetch(cid: string): Promise<Buffer | undefined> {
    if (!parseCid(cid)) return undefined

    let gateways = this.gateways
    for (const delayMs of this.roundDelaysMs) {
      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs))
      }
      const failed: string[] = []
      for (const gateway of gateways) {
        const result = await this.fetchFrom(gateway, cid)
        if (result instanceof Buffer) return result
        if (result === 'failed') failed.push(gateway)
      }
      if (failed.length === 0) return undefined
      gateways = failed
    }
    throw new Error('IPFS gateways failed', { cause: { cid, gateways } })
  }

  private async fetchFrom(
    gateway: string,
    cid: string,
  ): Promise<Buffer | 'missing' | 'failed'> {
    try {
      const response = await this.http.fetchRaw(`${gateway}${cid}?format=car`, {
        timeout: IDLE_TIMEOUT_MS,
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
        if (size > this.maxFileBytes) {
          await response.body.cancel().catch(() => undefined)
          throw new Error('File too large')
        }
        chunks.push(chunk)
      }
      return readCarFile(Buffer.concat(chunks), cid)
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
