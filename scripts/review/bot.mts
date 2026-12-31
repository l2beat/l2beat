import { getCodexResult, shouldRerun, toRequest } from './codex.mts'
import {
  getOpenPullRequests,
  getPullRequest,
  gh,
  isTeammate,
} from './github.mts'
import { postPolicy } from './postPolicy.mts'

/**
 * Asks Codex to review our own pull requests.
 *
 * - `start <number>`: a pull request opened or left draft.
 * - `again <number> <login>`: someone commented /codex-review.
 * - `sweep`: asks again where the author pushed fixes and resolved every
 *   thread. It runs on a schedule because GitHub Actions has no event for a
 *   resolved thread, which also puts several quick pushes into one review.
 *
 * Add `--dry-run` to only print what it would do.
 */
const OUR_BOTS = ['l2beat-foreman[bot]']

const args = process.argv.slice(2).filter((arg) => arg !== '--dry-run')
const dryRun = process.argv.includes('--dry-run')
const [command, number, login] = args

if (command === 'sweep') {
  sweep()
} else if (command === 'start' && number) {
  start(Number(number))
} else if (command === 'again' && number && login) {
  again(Number(number), login)
} else {
  throw new Error('Usage: bot.mts start <pr> | again <pr> <login> | sweep')
}

function start(number: number) {
  const pr = gh<PullRequest>(`pulls/${number}`)
  if (!OUR_BOTS.includes(pr.user.login) && !isTeammate(pr.user)) {
    console.log(`#${number} skipped, the author cannot push to this repository`)
    return
  }
  const sha = pr.head.sha
  const view = getPullRequest(number)
  if (view.requestedShas.includes(sha) || getCodexResult(view)?.sha === sha) {
    console.log(`#${number} skipped, Codex already has this commit`)
    return
  }
  ask(number, sha)
}

function again(number: number, login: string) {
  if (!isTeammate({ login, type: 'User' })) {
    console.log(`#${number} skipped, only teammates can ask for a review`)
    return
  }
  ask(number, gh<PullRequest>(`pulls/${number}`).head.sha)
}

function sweep() {
  for (const pr of getOpenPullRequests()) {
    if (shouldRerun(pr)) {
      ask(pr.number, pr.headSha)
    }
    // Only a low-risk change can become mergeable by resolving threads
    const { state, description } = pr.policy ?? {}
    if (
      state === 'PENDING' &&
      description?.startsWith('low') &&
      pr.unresolvedThreads === 0
    ) {
      postPolicy(pr.number, { dryRun })
    }
  }
}

function ask(number: number, sha: string) {
  console.log(`#${number} asking Codex to review ${sha}`)
  if (dryRun) return
  // Codex answers people, not GitHub Actions, so this is a person's token
  const token = process.env.CODEX_REVIEW_TOKEN
  if (!token) {
    console.log(
      '::warning::CODEX_REVIEW_TOKEN is not set, see docs/code-review.md',
    )
    return
  }
  gh(`issues/${number}/comments`, { body: toRequest(sha) }, token)
}

interface PullRequest {
  user: { login: string; type: string }
  head: { sha: string }
}
