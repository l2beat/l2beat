import { v } from '@l2beat/validate'

const LOOKUP_URL = 'https://api.4byte.sourcify.dev/signature-database/v1/lookup'
const TIMEOUT_MS = 5_000

/** The function signatures public databases list for a selector */
export class SignatureDatabase {
  private readonly cache = new Map<string, Promise<string[]>>()

  lookup(selector: string): Promise<string[]> {
    let signatures = this.cache.get(selector)
    if (!signatures) {
      signatures = fetchSignatures(selector)
      this.cache.set(selector, signatures)
      signatures.catch(() => this.cache.delete(selector))
    }
    return signatures
  }
}

async function fetchSignatures(selector: string): Promise<string[]> {
  const query = new URLSearchParams({ function: selector, filter: 'true' })
  const response = await fetch(`${LOOKUP_URL}?${query}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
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
