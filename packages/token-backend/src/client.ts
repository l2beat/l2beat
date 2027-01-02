import { trpcTransformer } from '@l2beat/shared-pure'
import { createTRPCClient, httpBatchLink, TRPCClientError } from '@trpc/client'
import type { AppRouter } from './trpc/appRouter'

export interface TokenClientConfig {
  apiUrl: string
  authToken: string | undefined
  callSource?: string
}

export type TokenDbClient = ReturnType<typeof getTokenDbClient>

export function getTokenDbClient(config: TokenClientConfig) {
  const headers: Record<string, string> = {}

  if (config.callSource) {
    headers['x-trpc-source'] = config.callSource
  }

  if (config.authToken !== undefined) {
    headers['cookie'] = `CF_Authorization=${config.authToken}`
  }

  return createTRPCClient<AppRouter>({
    links: [
      httpBatchLink({
        url: config.apiUrl,
        methodOverride: 'POST', // Sometimes request body is too large to fit in GET's URL
        transformer: trpcTransformer,
        headers() {
          return headers
        },
      }),
    ],
  })
}

/**
 * True only when a token-backend answered that it has no such procedure, as
 * one deployed before the procedure was added does. A 404 from a proxy has no
 * tRPC error data, so it does not count.
 */
export function isProcedureMissing(error: unknown, path: string): boolean {
  return (
    error instanceof TRPCClientError &&
    error.data?.code === 'NOT_FOUND' &&
    error.data.path === path
  )
}
