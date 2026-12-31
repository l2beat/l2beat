import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  type BotView,
  getRequestedShas,
  MAX_ROUNDS,
  shouldRerun,
  toRequest,
} from './codex.mts'

const OLD = 'a'.repeat(40)
const NEW = 'b'.repeat(40)

describe('shouldRerun', () => {
  const answered: BotView = {
    headSha: NEW,
    isDraft: false,
    codexComments: [result('completed', OLD)],
    unresolvedThreads: 0,
    rounds: 1,
    requestedShas: [OLD],
  }

  it('asks again after a push once every thread is resolved', () => {
    assert.equal(shouldRerun(answered), true)
  })

  const waits: Record<string, Partial<BotView>> = {
    'a thread is open': { unresolvedThreads: 1 },
    'nothing was pushed': { headSha: OLD },
    'it already asked for this commit': { requestedShas: [OLD, NEW] },
    'someone else had this commit reviewed': {
      codexComments: [result('completed', OLD), result('completed', NEW)],
    },
    'a review is running': { codexComments: [result('in_progress', OLD)] },
    'the last review failed': { codexComments: [result('failed', OLD)] },
    'the rounds are used up': { rounds: MAX_ROUNDS },
    'it is a draft': { isDraft: true },
    'the bot never started on it': { requestedShas: [] },
  }
  for (const [reason, change] of Object.entries(waits)) {
    it(`waits when ${reason}`, () => {
      assert.equal(shouldRerun({ ...answered, ...change }), false)
    })
  }
})

it('finds the commits it asked about in its own comments', () => {
  assert.deepEqual(getRequestedShas([toRequest(OLD), '@codex review']), [OLD])
})

function result(status: string, commit_sha: string) {
  const state = { code_review: { status, commit_sha } }
  return `<!-- codex-review-state:v1 ${JSON.stringify(state)} -->`
}
