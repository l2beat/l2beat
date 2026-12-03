import type { Logger } from '@l2beat/backend-tools'
import { trpcTransformer } from '@l2beat/shared-pure'
import {
  createTRPCClient,
  httpBatchLink,
  retryLink,
  type TRPCClientError,
} from '@trpc/client'
import type { AppRouter } from './trpc/appRouter'

export interface TokenClientConfig {
  apiUrl: string
  authToken: string | undefined
  callSource?: string
  /** Retries queries (never mutations) on transient errors. Off by default. */
  retry?: { logger: Logger }
}

export type TokenDbClient = ReturnType<typeof getTokenDbClient>

// Waits 1 + 2 + 4 + 8 = 15 s in total, which covers a token-backend restart.
const MAX_ATTEMPTS = 5
const BASE_DELAY_MS = 1000

export function getTokenDbClient(config: TokenClientConfig) {
  const headers: Record<string, string> = {}

  if (config.callSource) {
    headers['x-trpc-source'] = config.callSource
  }

  if (config.authToken !== undefined) {
    headers['cookie'] = `CF_Authorization=${config.authToken}`
  }

  const retry = config.retry

  return createTRPCClient<AppRouter>({
    links: [
      ...(retry
        ? [
            retryLink<AppRouter>({
              retry: ({ op, error, attempts }) => {
                if (
                  op.type !== 'query' ||
                  op.signal?.aborted ||
                  attempts >= MAX_ATTEMPTS ||
                  !isTransient(error)
                ) {
                  return false
                }
                retry.logger.warn('Retrying Token DB query', {
                  path: op.path,
                  nextAttempt: attempts + 1,
                  error: error.message,
                })
                return true
              },
              retryDelayMs: (attempts) => BASE_DELAY_MS * 2 ** (attempts - 1),
            }),
          ]
        : []),
      httpBatchLink({
        url: config.apiUrl,
        methodOverride: 'POST', // Sometimes request body is too large to fit in GET's URL
        transformer: trpcTransformer,
        ...(retry ? { fetch: fetchWithStatus } : {}),
        headers() {
          return headers
        },
      }),
    ],
  })
}

function isTransient(error: TRPCClientError<AppRouter>): boolean {
  const response = error.meta?.response
  const status =
    error.data?.httpStatus ??
    (response instanceof Response ? response.status : undefined) ??
    (error.cause instanceof NonJsonResponseError
      ? error.cause.status
      : undefined)
  // No status means the request itself failed (e.g. connection refused).
  return status === undefined || status >= 500 || status === 429
}

class NonJsonResponseError extends Error {
  constructor(readonly status: number) {
    super('Token DB responded with a non-JSON body')
  }
}

// tRPC drops the HTTP status when it fails to parse a non-JSON body, e.g. an
// HTML page from the proxy or a login redirect, so fail before parsing.
const fetchWithStatus: typeof fetch = async (input, init) => {
  const response = await fetch(input, init)
  const contentType = response.headers.get('content-type')?.toLowerCase()
  if (!contentType?.includes('application/json')) {
    await response.body?.cancel()
    throw new NonJsonResponseError(response.status)
  }
  return response
}
