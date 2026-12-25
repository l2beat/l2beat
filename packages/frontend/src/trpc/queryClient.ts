import { UnixTime } from '@l2beat/shared-pure'
import { QueryClient } from '@tanstack/react-query'

// Default dehydrate options on purpose: the server JSON-encodes the whole page
// data once, so a per-query serializer would encode each result twice, and a
// pending query's promise would not survive the encoding.
export const createQueryClient = () => {
  const createdAt = Date.now()
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data older than this client came with the page. The server can send
        // it 30 minutes old (ttl + staleWhileRevalidate of the page caches),
        // and Cloudflare holds the page a few minutes more. With a shorter
        // time, the browser would download it all again right after load. A
        // page behind two of those caches can be older, and still does.
        // What the browser fetched itself can hold the latest activity, so it
        // goes stale sooner.
        staleTime: (query) =>
          (query.state.dataUpdatedAt < createdAt ? 35 : 10) *
          UnixTime.MINUTE *
          1000,
      },
    },
  })
}
