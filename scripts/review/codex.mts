export const CODEX = 'chatgpt-codex-connector'
/** After this many reviews with findings, a person decides what happens next. */
export const MAX_ROUNDS = 3

export interface CodexReview {
  headSha: string
  /** Newest last. */
  codexComments: string[]
  unresolvedThreads: number
}

export interface BotView extends CodexReview {
  isDraft: boolean
  /** Reviews in which Codex found something. */
  rounds: number
  /** Commits this bot already asked Codex to review. */
  requestedShas: string[]
}

/**
 * Codex keeps its latest result as JSON inside a comment. OpenAI does not
 * document the format, so anything unexpected reads as "no result".
 */
export function getCodexResult(pr: CodexReview) {
  const states = pr.codexComments.flatMap((comment) => {
    const json = /<!-- codex-review-state:v1 (\{.*\}) -->/.exec(comment)?.[1]
    try {
      const review = json && JSON.parse(json).code_review
      return review?.commit_sha
        ? [{ sha: String(review.commit_sha), status: String(review.status) }]
        : []
    } catch {
      return []
    }
  })
  return states.at(-1)
}

export function isCodexClean(pr: CodexReview): boolean {
  const result = getCodexResult(pr)
  return (
    result?.status === 'completed' &&
    result.sha === pr.headSha &&
    pr.unresolvedThreads === 0
  )
}

/** Whether to ask again now that the author has answered the last review. */
export function shouldRerun(pr: BotView): boolean {
  const result = getCodexResult(pr)
  return (
    !pr.isDraft &&
    pr.requestedShas.length > 0 &&
    !pr.requestedShas.includes(pr.headSha) &&
    // While a review runs, its result is not "completed" yet
    result?.status === 'completed' &&
    result.sha !== pr.headSha &&
    pr.unresolvedThreads === 0 &&
    pr.rounds < MAX_ROUNDS
  )
}

export function toRequest(sha: string): string {
  return [
    '@codex review',
    '',
    `<!-- review-bot ${sha} -->`,
    '<sub>Asked by the review bot. It asks again once you push fixes and resolve every Codex thread. Comment `/codex-review` to ask now.</sub>',
  ].join('\n')
}

export function getRequestedShas(comments: string[]): string[] {
  return comments.flatMap(
    (comment) => /<!-- review-bot ([0-9a-f]{40}) -->/.exec(comment)?.[1] ?? [],
  )
}
