import { v } from '@l2beat/validate'
import type { WatchTemplate } from '../WatchTemplate'

const NPM_TIMEOUT_MS = 30_000

// npm's naming rules: optionally scoped, URL-safe characters. Legacy packages
// have uppercase letters, and the registry is case-sensitive.
const PACKAGE_NAME =
  /^(@[A-Za-z0-9-~][A-Za-z0-9-._~]*\/)?[A-Za-z0-9-~][A-Za-z0-9-._~]*$/

const Params = v.strictObject({
  name: v
    .string()
    .check((value) => PACKAGE_NAME.test(value), 'Expected npm package name'),
})

const NpmManifest = v.object({
  version: v.string(),
  dist: v.object({ integrity: v.string() }),
})

// Tracks the version behind an npm package's latest tag and its tarball
// integrity, so a release and a republished tarball both surface.
export const npmPackage: WatchTemplate<typeof Params> = {
  name: 'npmPackage',
  params: Params,
  async fetch(params, context) {
    const url = `https://registry.npmjs.org/${encodeURIComponent(params.name)}/latest`
    const manifest = NpmManifest.validate(
      await context.http.fetch(url, {
        headers: { accept: 'application/json' },
        timeout: NPM_TIMEOUT_MS,
        ...(context.signal !== undefined ? { signal: context.signal } : {}),
      }),
    )
    return { version: manifest.version, integrity: manifest.dist.integrity }
  },
}
