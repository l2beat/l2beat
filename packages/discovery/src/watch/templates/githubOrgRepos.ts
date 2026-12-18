import { assert, type json } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import type { WatchTemplate } from '../WatchTemplate'
import { sortDeep } from '../watchedValue'
import { fetchGithubJson, isGithubName } from './github'

const PER_PAGE = 100
const MAX_PAGES = 10

const Params = v.strictObject({
  owner: v.string().check(isGithubName, 'Expected GitHub user or org name'),
})

const GithubRepo = v.object({
  name: v.string(),
  archived: v.boolean(),
  fork: v.boolean(),
})

// Tracks the public repositories of a GitHub user or org, so a newly published
// repository, an archived one and one that went private or was deleted all
// surface. Only fields that rarely change are kept: push times would alert on
// every commit.
export const githubOrgRepos: WatchTemplate<typeof Params> = {
  name: 'githubOrgRepos',
  params: Params,
  async fetch(params, context) {
    const result: Record<string, json> = {}
    for (let page = 1; ; page++) {
      const url = `https://api.github.com/users/${encodeURIComponent(params.owner)}/repos?type=owner&sort=full_name&per_page=${PER_PAGE}&page=${page}`
      const repos = v
        .array(GithubRepo)
        .validate(await fetchGithubJson(context, url))
      // One page past the limit is read: empty, it proves a full last page
      // was the end.
      if (page > MAX_PAGES && repos.length > 0) {
        throw new Error('GitHub owner has too many repositories', {
          cause: { owner: params.owner, max: PER_PAGE * MAX_PAGES },
        })
      }
      for (const repo of repos) {
        // Assigning it would set the object's prototype instead of a key.
        assert(repo.name !== '__proto__', 'Watched key named __proto__')
        result[repo.name] = { archived: repo.archived, fork: repo.fork }
      }
      if (repos.length < PER_PAGE) {
        break
      }
    }
    return sortDeep(result)
  },
}
