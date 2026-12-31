import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { getPullRequest, gh, ghList, isTeammate } from './github.mts'
import { decide, parseCodeowners } from './policy.mts'

interface User {
  login: string
  type: string
}

export function postPolicy(number: number, { dryRun }: { dryRun: boolean }) {
  const pr = gh<{
    user: User
    body: string | null
    changed_files: number
    head: { sha: string }
    base: { ref: string; repo: { default_branch: string } }
  }>(`pulls/${number}`)

  if (pr.base.ref !== pr.base.repo.default_branch) {
    console.log(`#${number} skipped, it does not merge into the default branch`)
    return
  }

  const files = ghList<{ filename: string; previous_filename?: string }>(
    `pulls/${number}/files`,
  )
  const reviews = ghList<{ user: User | null; state: string }>(
    `pulls/${number}/reviews`,
  )
  const codeowners = join(import.meta.dirname, '../../.github/CODEOWNERS')

  const { tier, waitingFor } = decide(
    {
      ...getPullRequest(number),
      headSha: pr.head.sha,
      author: { login: pr.user.login, isTeammate: isTeammate(pr.user) },
      body: pr.body ?? '',
      files: files.flatMap((f) =>
        f.previous_filename ? [f.filename, f.previous_filename] : [f.filename],
      ),
      allFilesListed: files.length === pr.changed_files,
      reviews: reviews.flatMap(({ user, state }) =>
        user
          ? {
              login: user.login,
              state,
              isTeammate: state === 'APPROVED' && isTeammate(user),
            }
          : [],
      ),
    },
    parseCodeowners(readFileSync(codeowners, 'utf8')),
  )

  const state = waitingFor.length > 0 ? 'pending' : 'success'
  const needs = waitingFor.length > 0 ? `needs ${waitingFor.join(', ')}` : 'ok'
  const description = `${tier} risk: ${needs}`
  console.log(`#${number} ${state} | ${description}`)

  if (dryRun) return
  gh(`statuses/${pr.head.sha}`, {
    state,
    context: 'Review policy',
    // GitHub rejects longer descriptions
    description:
      description.length > 140 ? `${description.slice(0, 139)}…` : description,
    target_url: process.env.RUN_URL,
  })
}
