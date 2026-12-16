import type { json } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import { createHash } from 'crypto'
import type { WatchTemplate } from '../WatchTemplate'

const HTTP_TIMEOUT_MS = 30_000

const Params = v
  .strictObject({
    url: v.string().check(isHttpsUrl, 'Expected https URL'),
    // Response headers to keep, such as etag or last-modified.
    headers: v
      .array(v.string().check(isHeaderName, 'Invalid header'))
      .optional(),
    // Whether to keep the sha256 of the response body.
    hash: v.boolean().optional(),
    // Named regular expressions over the body. Each keeps its first capture
    // group, or the whole match when it has none.
    extract: v
      .record(
        v.string().check(isOutputKey, 'Invalid extract name'),
        v.string().check(isRegex, 'Invalid regex'),
      )
      .optional(),
  })
  .check(
    (params) =>
      (params.headers?.length ?? 0) > 0 ||
      params.hash === true ||
      Object.keys(params.extract ?? {}).length > 0,
    'Expected headers, hash or extract',
  )

// Tracks a web resource that has no API, such as a build id in a served page,
// a version endpoint or a document's etag. A missing header or an extract
// without a match throws, so a changed page never reads as removed values.
export const httpResource: WatchTemplate<typeof Params> = {
  name: 'httpResource',
  params: Params,
  async fetch(params, context) {
    const res = await context.http.fetchRaw(params.url, {
      timeout: HTTP_TIMEOUT_MS,
      ...(context.signal !== undefined ? { signal: context.signal } : {}),
    })
    if (!res.ok) {
      await res.body?.cancel()
      throw new Error(`HTTP error: ${res.status} ${res.statusText}`, {
        cause: { url: params.url },
      })
    }

    const result: Record<string, json> = {}
    if (params.headers !== undefined && params.headers.length > 0) {
      const headers: Record<string, string> = {}
      for (const name of params.headers) {
        const value = res.headers.get(name)
        if (value === null) {
          await res.body?.cancel()
          throw new Error('Response header missing', {
            cause: { url: params.url, header: name },
          })
        }
        headers[name.toLowerCase()] = value
      }
      result.headers = headers
    }

    const extract = Object.entries(params.extract ?? {})
    if (params.hash !== true && extract.length === 0) {
      await res.body?.cancel()
      return result
    }

    const body = Buffer.from(await res.arrayBuffer())
    if (params.hash === true) {
      result.sha256 = createHash('sha256').update(body).digest('hex')
    }
    if (extract.length > 0) {
      const text = body.toString('utf8')
      const extracted: Record<string, string> = {}
      for (const [name, pattern] of extract) {
        const match = new RegExp(pattern).exec(text)
        if (match === null) {
          throw new Error('Extract found no match', {
            cause: { url: params.url, extract: name },
          })
        }
        extracted[name] = match[1] ?? match[0]
      }
      result.extract = extracted
    }
    return result
  },
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}

// Assigning __proto__ would set the object's prototype instead of a key.
function isOutputKey(value: string): boolean {
  return value !== '__proto__'
}

// An RFC 9110 token. Header names are kept lowercased.
function isHeaderName(value: string): boolean {
  return (
    /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/.test(value) &&
    isOutputKey(value.toLowerCase())
  )
}

function isRegex(value: string): boolean {
  try {
    new RegExp(value)
    return true
  } catch {
    return false
  }
}
