import type { json } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type { WatchTemplate } from '../WatchTemplate'
import { sortDeep } from '../watchedValue'
import { fetchGithubJson, isRepository } from './github'

// Releases are listed newest first. Once more are published, the oldest one
// leaves the window and reads as removed.
const RELEASES_PER_PAGE = 10

const Params = v.strictObject({
  repository: v.string().check(isRepository, 'Expected owner/repo'),
  includePrereleases: v.boolean().optional(),
})

const GithubRelease = v.object({
  tag_name: v.string(),
  published_at: v.union([v.string(), v.null()]),
  draft: v.boolean(),
  prerelease: v.boolean(),
  assets: v.array(
    v.object({
      name: v.string(),
      size: v.number(),
      digest: v.union([v.string(), v.null()]).optional(),
    }),
  ),
})

// Tracks the latest GitHub releases with each asset's size and sha256 digest,
// so a new release and an asset replaced under an existing tag both surface.
export const githubReleases: WatchTemplate<typeof Params> = {
  name: 'githubReleases',
  params: Params,
  async fetch(params, context) {
    const url = `https://api.github.com/repos/${params.repository}/releases?per_page=${RELEASES_PER_PAGE}`
    const releases = v
      .array(GithubRelease)
      .validate(await fetchGithubJson(context, url))

    const result: Record<string, json> = {}
    for (const release of releases) {
      if (release.draft) {
        continue
      }
      if (release.prerelease && params.includePrereleases !== true) {
        continue
      }
      const assets: Record<string, json> = {}
      for (const asset of release.assets) {
        assets[asset.name] = {
          size: asset.size,
          // GitHub computes digests only for assets uploaded since mid-2025.
          digest: asset.digest ?? null,
        }
      }
      result[release.tag_name] = {
        publishedAt: release.published_at,
        prerelease: release.prerelease,
        assets,
      }
    }
    return sortDeep(result)
  },
}
