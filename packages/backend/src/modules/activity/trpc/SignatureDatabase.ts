import { v } from '@l2beat/validate'

const LOOKUP_URL = 'https://api.4byte.sourcify.dev/signature-database/v1/lookup'
const TIMEOUT_MS = 5_000
/** Signatures get added, so a selector with none may have one tomorrow */
const CACHE_MS = 24 * 60 * 60 * 1000

/**
 * More than the gaps anyone opens in a day. Past it the oldest lookup goes,
 * so the lookups a long-running backend keeps do not grow without end
 */
const MAX_CACHED = 1_000

/** The function signatures public databases list for a selector */
export class SignatureDatabase {
  /** In the order they were looked up, so the oldest are the first */
  private readonly cache = new Map<
    string,
    { signatures: Promise<string[]>; expiresAt: number }
  >()

  constructor(
    private readonly fetchSignatures: (
      selector: string,
    ) => Promise<string[]> = fetchFromSourcify,
    private readonly now: () => number = Date.now,
  ) {}

  lookup(selector: string): Promise<string[]> {
    const cached = this.cache.get(selector)
    if (cached && cached.expiresAt > this.now()) {
      return cached.signatures
    }
    const signatures = this.fetchSignatures(selector)
    // Deleted first, so a selector looked up again moves to the end
    this.cache.delete(selector)
    this.cache.set(selector, {
      signatures,
      expiresAt: this.now() + CACHE_MS,
    })
    if (this.cache.size > MAX_CACHED) {
      // The first is the oldest, so no expired lookup outlives a newer one
      const [oldest] = this.cache.keys()
      if (oldest !== undefined) this.cache.delete(oldest)
    }
    signatures.catch(() => this.cache.delete(selector))
    return signatures
  }
}

async function fetchFromSourcify(selector: string): Promise<string[]> {
  const query = new URLSearchParams({ function: selector, filter: 'true' })
  const response = await fetch(`${LOOKUP_URL}?${query}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) {
    throw new Error('Signature lookup failed', {
      cause: { status: response.status },
    })
  }
  const body = LookupResponse.parse(await response.json())
  return body.result.function[selector]?.map((match) => match.name) ?? []
}

const LookupResponse = v.object({
  result: v.object({
    function: v.record(
      v.string(),
      v.union([v.array(v.object({ name: v.string() })), v.null()]),
    ),
  }),
})
