import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { githubReleases } from './githubReleases'

const RELEASES = [
  {
    tag_name: 'v2.0.0-rc.1',
    published_at: '2026-11-20T00:00:00Z',
    draft: false,
    prerelease: true,
    assets: [],
  },
  {
    tag_name: 'v1.1.0',
    published_at: '2026-11-10T00:00:00Z',
    draft: false,
    prerelease: false,
    assets: [
      { name: 'app.apk', size: 200, digest: 'sha256:bbb' },
      { name: 'app.dmg', size: 100, digest: null },
    ],
  },
  {
    tag_name: 'v1.2.0',
    published_at: null,
    draft: true,
    prerelease: false,
    assets: [],
  },
]

describe(githubReleases.name, () => {
  it('keeps published releases with asset sizes and digests', async () => {
    const fetch = mockFn().resolvesTo(RELEASES)
    const result = await githubReleases.fetch(
      { repository: 'org/app' },
      { http: mockObject<HttpClient>({ fetch }), githubToken: 'token' },
    )

    expect(result).toEqual({
      'v1.1.0': {
        assets: {
          'app.apk': { digest: 'sha256:bbb', size: 200 },
          'app.dmg': { digest: null, size: 100 },
        },
        prerelease: false,
        publishedAt: '2026-11-10T00:00:00Z',
      },
    })
    expect(fetch).toHaveBeenOnlyCalledWith(
      'https://api.github.com/repos/org/app/releases?per_page=100',
      {
        headers: {
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28',
          authorization: 'Bearer token',
        },
        timeout: 30_000,
      },
    )
  })

  it('keeps prereleases when asked', async () => {
    const result = await githubReleases.fetch(
      { repository: 'org/app', includePrereleases: true },
      {
        http: mockObject<HttpClient>({ fetch: mockFn().resolvesTo(RELEASES) }),
      },
    )
    expect(Object.keys(result as object)).toEqual(['v1.1.0', 'v2.0.0-rc.1'])
  })

  it('throws on a tag or asset named __proto__', async () => {
    for (const release of [
      { ...RELEASES[1], tag_name: '__proto__' },
      { ...RELEASES[1], assets: [{ name: '__proto__', size: 1 }] },
    ]) {
      await expect(
        githubReleases.fetch(
          { repository: 'org/app' },
          {
            http: mockObject<HttpClient>({
              fetch: mockFn().resolvesTo([release]),
            }),
          },
        ),
      ).toBeRejectedWith('Watched key named __proto__')
    }
  })

  it('throws on an unexpected response', async () => {
    await expect(
      githubReleases.fetch(
        { repository: 'org/app' },
        {
          http: mockObject<HttpClient>({
            fetch: mockFn().resolvesTo({ message: 'Not Found' }),
          }),
        },
      ),
    ).toBeRejected()
  })
})
