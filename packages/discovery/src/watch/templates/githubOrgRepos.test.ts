import type { HttpClient } from '@l2beat/shared'
import { expect, mockFn, mockObject } from 'earl'
import { githubOrgRepos } from './githubOrgRepos'

function repos(count: number, offset = 0) {
  return Array.from({ length: count }, (_, i) => ({
    name: `repo-${offset + i}`,
    archived: i === 0,
    fork: false,
    pushed_at: '2026-12-01T00:00:00Z',
  }))
}

describe(githubOrgRepos.name, () => {
  it('lists repositories across pages without push times', async () => {
    const fetch = mockFn()
      .resolvesToOnce(repos(100))
      .resolvesToOnce(repos(2, 100))
    const result = (await githubOrgRepos.fetch(
      { owner: 'org' },
      { http: mockObject<HttpClient>({ fetch }) },
    )) as Record<string, unknown>

    expect(Object.keys(result).length).toEqual(102)
    expect(result['repo-0']).toEqual({ archived: true, fork: false })
    expect(result['repo-101']).toEqual({ archived: false, fork: false })
    expect(fetch).toHaveBeenCalledTimes(2)
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      'https://api.github.com/users/org/repos?type=owner&sort=full_name&per_page=100&page=2',
      {
        headers: {
          accept: 'application/vnd.github+json',
          'x-github-api-version': '2022-11-28',
        },
        timeout: 30_000,
      },
    )
  })

  it('throws past the page limit', async () => {
    const fetch = mockFn().resolvesTo(repos(100))
    await expect(
      githubOrgRepos.fetch(
        { owner: 'org' },
        { http: mockObject<HttpClient>({ fetch }) },
      ),
    ).toBeRejectedWith('GitHub owner has too many repositories')
  })

  it('completes on exactly the limit and throws one past it', async () => {
    const full = () => {
      const fetch = mockFn()
      for (let page = 0; page < 10; page++) {
        fetch.resolvesToOnce(repos(100, page * 100))
      }
      return fetch
    }

    const exact = full().resolvesToOnce([])
    const result = (await githubOrgRepos.fetch(
      { owner: 'org' },
      { http: mockObject<HttpClient>({ fetch: exact }) },
    )) as Record<string, unknown>
    expect(Object.keys(result).length).toEqual(1000)
    expect(exact).toHaveBeenCalledTimes(11)

    const over = full().resolvesToOnce(repos(1, 1000))
    await expect(
      githubOrgRepos.fetch(
        { owner: 'org' },
        { http: mockObject<HttpClient>({ fetch: over }) },
      ),
    ).toBeRejectedWith('GitHub owner has too many repositories')
  })

  it('throws on a repository named __proto__', async () => {
    const fetch = mockFn().resolvesTo([{ ...repos(1)[0], name: '__proto__' }])
    await expect(
      githubOrgRepos.fetch(
        { owner: 'org' },
        { http: mockObject<HttpClient>({ fetch }) },
      ),
    ).toBeRejectedWith('Watched key named __proto__')
  })

  it('validates the owner', () => {
    expect(
      githubOrgRepos.params.safeValidate({ owner: 'a/b' }).success,
    ).toEqual(false)
  })
})
