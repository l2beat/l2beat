import { Logger, RateLimiter } from '@l2beat/backend-tools'
import {
  type FetchInit,
  fetchWithTimeout,
} from '../clients/http/fetchWithTimeout'
import { getRpcMetricsLabel } from '../clients/rpc/RpcMetricsContext'

export interface HttpOptions {
  timeoutMs: number
  maxCallsPerMinute: number
  metricsEnabled: boolean
  metricsFlushIntervalMs: number
  logger: Logger
  /** See `share` in `RateLimiterOptions.stepDownOnThrottle`. */
  stepDownOnThrottle?: number
}

export interface HttpResponse {
  body: string
  /** status is between 200 and 299 inclusive */
  ok: boolean
  status: number
  // Ideally it's Record<string, string>, but converting is unnecessary overhead
  // since realistically nobody even uses the headers
  headers: Headers
  /** When the request left the rate limiter, for `Http.answered` */
  sentAt: number
}

interface Metrics {
  durationTotal: number
  sizeTotal: number
  count: number
}

export class Http {
  private timeoutMs: number
  protected rateLimiter?: RateLimiter
  private metrics: Record<string, Metrics> = {}
  private metricsEnabled = false
  private logger: Logger = Logger.SILENT

  getRateLimit() {
    if (!this.rateLimiter) return
    const { queueLength, effectiveCallsPerMinute } = this.rateLimiter
    return { queueLength, effectiveCallsPerMinute }
  }

  constructor(options?: Partial<HttpOptions>) {
    this.timeoutMs = options?.timeoutMs ?? 10_000
    if (options?.maxCallsPerMinute !== undefined) {
      const logger = options.logger ?? Logger.SILENT
      this.rateLimiter = new RateLimiter({
        callsPerMinute: options.maxCallsPerMinute,
        stepDownOnThrottle: options.stepDownOnThrottle
          ? {
              share: options.stepDownOnThrottle,
              onStep: (step) => logger.warn('Rate stepped down', step),
            }
          : undefined,
      })
    }
    if (options?.metricsEnabled !== undefined) {
      this.metricsEnabled = options.metricsEnabled
    }
    if (options?.logger) {
      this.logger = options.logger
    }

    if (this.metricsEnabled) {
      const interval = setInterval(
        () => this._flushMetrics(),
        options?.metricsFlushIntervalMs ?? 30_000,
      )
      // object will not require the Node.js event loop to remain active
      // nodejs.org/api/timers.html#timers_timeout_unref
      interval.unref()
    }
  }

  async fetch(url: string, init: FetchInit): Promise<HttpResponse> {
    // Resolved here, synchronously in the caller's async context. The rate
    // limiter dispatches later from a timer or another call's completion, so
    // the context is not reliable inside `_fetch`.
    const label = getRpcMetricsLabel()
    const request: FetchInit = { timeout: this.timeoutMs, ...init }
    const response = this.rateLimiter
      ? await this.rateLimiter.call(
          () => this._fetch(url, request, label),
          label,
        )
      : await this._fetch(url, request, label)
    // A refusal for the rate is what the limiter steps down on
    if (response.status === 429) {
      this.rateLimiter?.throttled(response.sentAt)
    }
    return response
  }

  protected async _fetch(
    url: string,
    init: FetchInit,
    label: string,
  ): Promise<HttpResponse> {
    const start = Date.now()
    const res = await fetchWithTimeout(url, init)
    // We need to await text because we don't know if someone wants json or not
    // and we need to actually consume the response body not just the headers
    const body = await res.text()
    this._trackMetrics(label, Date.now() - start, Buffer.byteLength(body))
    return makeHttpResponse(res.status, body, res.headers, start)
  }

  /**
   * Reports that the provider served a request sent at `sentAt`. Only the
   * caller can tell, since a refusal can also come inside an HTTP 200.
   */
  answered(sentAt: number) {
    this.rateLimiter?.answered(sentAt)
  }

  protected _trackMetrics(label: string, durationMs: number, size: number) {
    if (!this.metricsEnabled) return
    const metrics = this.metrics[label] ?? {
      durationTotal: 0,
      sizeTotal: 0,
      count: 0,
    }
    metrics.durationTotal += durationMs
    metrics.sizeTotal += size
    metrics.count += 1
    this.metrics[label] = metrics
  }

  private _flushMetrics() {
    const rateLimiter = this.rateLimiter
    const limiter = rateLimiter?.takeStats()
    const labels = new Set([
      ...Object.keys(this.metrics),
      ...Object.keys(limiter?.labels ?? {}),
    ])
    for (const label of labels) {
      const metrics = this.metrics[label] ?? {
        durationTotal: 0,
        sizeTotal: 0,
        count: 0,
      }
      const wait = limiter?.labels[label]
      this.logger.info('Http metrics', {
        label,
        durationTotal: metrics.durationTotal,
        durationAvg:
          metrics.count > 0 ? metrics.durationTotal / metrics.count : 0,
        sizeTotal: metrics.sizeTotal,
        sizeAvg: metrics.count > 0 ? metrics.sizeTotal / metrics.count : 0,
        count: metrics.count,
        ...(wait && {
          waitTotal: wait.waitMsTotal,
          waitAvg:
            wait.dispatched > 0
              ? Math.floor(wait.waitMsTotal / wait.dispatched)
              : 0,
          waitMax: wait.waitMsMax,
          queueDepthMax: wait.queueDepthMax,
        }),
        ...(rateLimiter &&
          limiter && {
            limiterInFlightMax: limiter.inFlightMax,
            callsPerMinute: rateLimiter.callsPerMinute,
            effectiveCallsPerMinute: rateLimiter.effectiveCallsPerMinute,
          }),
      })
    }
    this.metrics = {}
  }
}

export function makeHttpResponse(
  status: number,
  body: string,
  headers: Headers = new Headers(),
  sentAt: number = Date.now(),
): HttpResponse {
  const ok = status >= 200 && status < 300
  return { body, ok, status, headers, sentAt }
}

export class MockHttp extends Http {
  private queue: (HttpResponse | 'NETWORK_ERROR')[] = []
  lastFetch?: { url: string; init: FetchInit }

  queueResponse(
    status: number,
    body: string,
    headers: Headers = new Headers(),
  ) {
    this.queue.push(makeHttpResponse(status, body, headers))
    return this
  }

  queueNetworkError() {
    this.queue.push('NETWORK_ERROR')
  }

  override fetch(url: string, init: FetchInit) {
    this.lastFetch = { url, init }
    const res = this.queue.shift()
    if (res === 'NETWORK_ERROR') {
      throw new Error('Failed to fetch: network error.')
    }
    if (res) {
      return Promise.resolve(res)
    }
    throw new Error('No responses queued!')
  }
}
