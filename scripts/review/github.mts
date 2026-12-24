import { execFileSync } from 'node:child_process'
import { type BotView, CODEX, getRequestedShas } from './codex.mts'

const REPO = process.env.GITHUB_REPOSITORY ?? 'l2beat/l2beat'

export function gh<T>(
  path: string,
  body?: Record<string, string | undefined>,
  token?: string,
): T {
  const args = ['api', `repos/${REPO}/${path}`]
  if (body) args.push('--input', '-')
  return JSON.parse(run(args, body && JSON.stringify(body), token))
}

export function ghList<T>(path: string): T[] {
  const url = `repos/${REPO}/${path}?per_page=100`
  return JSON.parse(run(['api', '--paginate', '--slurp', url])).flat()
}

/**
 * Our people are those who can push here. GitHub's `author_association` is no
 * substitute: it can hide a private membership of the organization.
 */
export function isTeammate(user: { login: string; type: string }): boolean {
  if (user.type !== 'User') return false
  const { permission } = gh<{ permission: string }>(
    `collaborators/${user.login}/permission`,
  )
  return permission === 'write' || permission === 'admin'
}

export interface OpenPullRequest extends BotView {
  number: number
  policy: { state: string; description: string } | null
}

const FIELDS = `
  number isDraft headRefOid
  comments(last: 100) { nodes { body author { login } } }
  reviews(last: 100) { nodes { author { login } } }
  reviewThreads(last: 100) {
    nodes { isResolved comments(first: 1) { nodes { author { login } } } }
  }
  commits(last: 1) { nodes { commit { status {
    context(name: "Review policy") { state description }
  } } } }`

export function getPullRequest(number: number): OpenPullRequest {
  const query = `query($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) { ${FIELDS} }
    }
  }`
  return toOpenPullRequest(
    graphql(query, ['-F', `number=${number}`]).pullRequest,
  )
}

export function getOpenPullRequests(): OpenPullRequest[] {
  const query = `query($owner: String!, $name: String!, $after: String) {
    repository(owner: $owner, name: $name) {
      pullRequests(states: OPEN, first: 20, after: $after,
        orderBy: { field: UPDATED_AT, direction: DESC }) {
        pageInfo { endCursor hasNextPage }
        nodes { ${FIELDS} }
      }
    }
  }`
  const all: OpenPullRequest[] = []
  let after: string | undefined
  do {
    const page = graphql(query, after ? ['-f', `after=${after}`] : [])
    all.push(...page.pullRequests.nodes.map(toOpenPullRequest))
    const { hasNextPage, endCursor } = page.pullRequests.pageInfo
    after = hasNextPage ? endCursor : undefined
  } while (after)
  return all
}

interface Authored {
  author: { login: string } | null
}

interface Node {
  number: number
  isDraft: boolean
  headRefOid: string
  comments: { nodes: (Authored & { body: string })[] }
  reviews: { nodes: Authored[] }
  reviewThreads: {
    nodes: { isResolved: boolean; comments: { nodes: Authored[] } }[]
  }
  commits: {
    nodes: {
      commit: { status: { context: OpenPullRequest['policy'] } | null }
    }[]
  }
}

function toOpenPullRequest(node: Node): OpenPullRequest {
  const byCodex = ({ author }: Authored) => author?.login === CODEX
  const comments = node.comments.nodes
  return {
    number: node.number,
    isDraft: node.isDraft,
    headSha: node.headRefOid,
    codexComments: comments.filter(byCodex).map((c) => c.body),
    requestedShas: getRequestedShas(comments.map((c) => c.body)),
    rounds: node.reviews.nodes.filter(byCodex).length,
    unresolvedThreads: node.reviewThreads.nodes.filter(
      (thread) => !thread.isResolved && thread.comments.nodes.some(byCodex),
    ).length,
    policy: node.commits.nodes[0]?.commit.status?.context ?? null,
  }
}

// biome-ignore lint/suspicious/noExplicitAny: shaped by the queries above
function graphql(query: string, variables: string[]): any {
  const [owner, name] = REPO.split('/')
  const repo = ['-f', `owner=${owner}`, '-f', `name=${name}`]
  const args = ['api', 'graphql', '-f', `query=${query}`, ...repo, ...variables]
  return JSON.parse(run(args)).data.repository
}

function run(args: string[], input?: string, token?: string): string {
  return execFileSync('gh', args, {
    encoding: 'utf8',
    input,
    maxBuffer: 256 * 1024 * 1024,
    env: token ? { ...process.env, GH_TOKEN: token } : process.env,
  })
}
