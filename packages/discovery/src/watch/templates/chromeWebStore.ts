import { v } from '@l2beat/validate'
import type { WatchTemplate } from '../WatchTemplate'

const STORE_TIMEOUT_MS = 30_000
// Chrome only offers versions whose minimum Chrome version is at most this.
const PROD_VERSION = '999.0.0.0'

const Params = v.strictObject({
  id: v
    .string()
    .check((value) => /^[a-p]{32}$/.test(value), 'Expected extension id'),
})

// Tracks the version and package hash the Chrome Web Store serves, through the
// same public update check Chrome itself polls.
export const chromeWebStore: WatchTemplate<typeof Params> = {
  name: 'chromeWebStore',
  params: Params,
  async fetch(params, context) {
    const url = `https://clients2.google.com/service/update2/crx?response=updatecheck&acceptformat=crx3&prodversion=${PROD_VERSION}&x=id%3D${params.id}%26uc`
    const res = await context.http.fetchRaw(url, {
      timeout: STORE_TIMEOUT_MS,
      ...(context.signal !== undefined ? { signal: context.signal } : {}),
    })
    if (!res.ok) {
      await res.body?.cancel()
      throw new Error(`HTTP error: ${res.status} ${res.statusText}`, {
        cause: { id: params.id },
      })
    }
    return parseUpdateCheck(params.id, await res.text())
  },
}

export function parseUpdateCheck(
  id: string,
  xml: string,
): { version: string; sha256: string; size: number } {
  const app = readAttributes(xml, 'app')
  if (app.appid !== id || app.status !== 'ok') {
    throw new Error('Chrome Web Store update check failed', {
      cause: { id, status: app.status },
    })
  }
  const check = readAttributes(xml, 'updatecheck')
  const size = Number(check.size)
  if (
    check.status !== 'ok' ||
    check.version === undefined ||
    check.hash_sha256 === undefined ||
    !Number.isSafeInteger(size)
  ) {
    throw new Error('Chrome Web Store offers no package', {
      cause: { id, status: check.status },
    })
  }
  return { version: check.version, sha256: check.hash_sha256, size }
}

function readAttributes(
  xml: string,
  tag: string,
): Record<string, string | undefined> {
  const element = new RegExp(`<${tag}\\s([^>]*)>`).exec(xml)
  if (element === null) {
    throw new Error('Unexpected Chrome Web Store response', {
      cause: { missing: tag },
    })
  }
  const attributes: Record<string, string | undefined> = {}
  for (const [, name, value] of (element[1] ?? '').matchAll(
    /([\w:]+)="([^"]*)"/g,
  )) {
    if (name !== undefined) {
      attributes[name] = value
    }
  }
  return attributes
}
