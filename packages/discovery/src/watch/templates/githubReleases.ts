import { assert, type json } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type { WatchTemplate } from '../WatchTemplate'
import { sortDeep } from '../watchedValue'
import { fetchGithubJson, isRepository } from './github'

// Releases are listed by creation, not publication, so one published late can
// sit below newer ones; the window is wide to still catch it. Once more are
// published, the oldest one leaves the window and reads as removed. Skipped
// drafts and prereleases still take up places in it.
const RELEASES_PER_PAGE = 100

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
        // Assigning it would set the object's prototype instead of a key.
        assert(asset.name !== '__proto__', 'Watched key named __proto__')
        assets[asset.name] = {
          size: asset.size,
          // GitHub computes digests only for assets uploaded since mid-2025.
          digest: asset.digest ?? null,
        }
      }
      assert(release.tag_name !== '__proto__', 'Watched key named __proto__')
      result[release.tag_name] = {
        publishedAt: release.published_at,
        prerelease: release.prerelease,
        assets,
      }
    }
    return sortDeep(result)
  },
}
