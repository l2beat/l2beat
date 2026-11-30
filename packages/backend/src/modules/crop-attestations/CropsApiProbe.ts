import type { Logger } from '@l2beat/backend-tools'
import type { Database } from '@l2beat/database'
import type { HttpClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { TimeLoop } from '../../tools/TimeLoop'

/** The URL integrators are told to use. */
export const PUBLISHED_CROPS_URL =
  'https://api.ethbeat.org/v1/crops/projects.json'

/** Kibana alerts and dashboards filter on this text, so it must not change. */
export const PROBED_MESSAGE = 'CROPS API probed'

const LiveCrops = v.object({
  generatedAt: v.number(),
  commit: v.string(),
  projects: v.array(v.object({})),
  attestations: v.object({
    current: v.union([v.object({ uid: v.string() }), v.null()]),
  }),
})

export interface CropsApiProbeResult {
  /** The API answered 200 with a body of the published shape. */
  ok: boolean
  status?: number
  /**
   * The public API's server answered and sent the request on to the files.
   * Cloudflare should answer first, so this means its route is missing and
   * the API now depends on that server. Unset when nothing answered. The
   * probe follows the redirect by hand, because `HttpClient` rebuilds every
   * response and `Response.redirected` does not survive that.
   */
  redirected?: boolean
  durationMs: number
  /** How long ago the served files were generated. */
  ageSeconds?: number
  commit?: string
  projects?: number
  /** Null when the API names no attestation. */
  liveUid?: string | null
  /**
   * The attestation this backend last read from the chain. Unset when the
   * database could not be read; the API is probed all the same.
   */
  expectedUid?: string | null
  /**
   * The API serves the attestation this backend last read from the chain.
   * Unset when there is nothing to compare: the API gave no usable answer,
   * or the database could not be read.
   */
  inSync?: boolean
  error?: string
}

/**
 * Asks the CROPS API for its main file at the published URL, as an integrator
 * would, and logs one line per answer. The API is static files on Cloudflare
 * with no server of ours behind it, so these lines are the only record in
 * Elastic that it is up, fresh and serving the current attestation. The
 * thresholds live in the Kibana alerts that read them, not here.
 */
export class CropsApiProbe extends TimeLoop {
  protected logger: Logger

  constructor(
    private readonly db: Database,
    private readonly http: HttpClient,
    private readonly url: string,
    intervalMs: number,
    logger: Logger,
  ) {
    super({ intervalMs })
    this.logger = logger.for(this)
  }

  async run() {
    const result = await this.probe()
    // A redirected answer is a warning too: the API works, but only through
    // the public API's server
    if (result.ok && !result.redirected) {
      this.logger.info(PROBED_MESSAGE, result)
    } else {
      this.logger.warn(PROBED_MESSAGE, result)
    }
  }

  async probe(): Promise<CropsApiProbeResult> {
    const expectedUid = await this.readExpectedUid()
    const start = Date.now()
    // Known once the first answer arrives, and kept if what follows fails
    let redirected: boolean | undefined
    try {
      let res = await this.http.fetchRaw(this.url, { redirect: 'manual' })
      const location = res.headers.get('location')
      redirected = res.status >= 300 && res.status < 400 && location !== null
      if (redirected && location) {
        await res.body?.cancel()
        res = await this.http.fetchRaw(new URL(location, this.url).href, {})
      }
      if (!res.ok) {
        await res.body?.cancel()
        return {
          ok: false,
          status: res.status,
          redirected,
          durationMs: Date.now() - start,
          expectedUid,
          error: `HTTP ${res.status}`,
        }
      }
      const body = LiveCrops.parse(await res.json())
      const liveUid = body.attestations.current?.uid ?? null
      return {
        ok: true,
        status: res.status,
        redirected,
        durationMs: Date.now() - start,
        ageSeconds: UnixTime.now() - body.generatedAt,
        commit: body.commit,
        projects: body.projects.length,
        liveUid,
        expectedUid,
        inSync: expectedUid === undefined ? undefined : liveUid === expectedUid,
      }
    } catch (error) {
      return {
        ok: false,
        redirected,
        durationMs: Date.now() - start,
        expectedUid,
        error: error instanceof Error ? error.message : String(error),
      }
    }
  }

  private async readExpectedUid(): Promise<string | null | undefined> {
    try {
      return (await this.db.cropAttestation.find())?.uid ?? null
    } catch (error) {
      this.logger.warn('Cannot read the stored attestation', { error })
      return undefined
    }
  }
}
