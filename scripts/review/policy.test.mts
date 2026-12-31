import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import { decide, type PullRequest, parseCodeowners } from './policy.mts'

const RULES = parseCodeowners(`
# comment
/packages/config/src/ @researcher @other-researcher
/packages/config/src/projects/**/discovered.json
/.github/ @engineer
`)
const PAGE = 'packages/config/src/projects/base/base.ts'
const DESCRIPTION = '## Evidence\nlink\n\n## How to revert\nRevert this PR'

describe('decide', () => {
  it('asks for an owner of every sensitive file', () => {
    const pr = mockPr({ files: [PAGE, '.github/workflows/ci.yml'] })

    assert.deepEqual(decide(pr, RULES), {
      tier: 'high',
      waitingFor: [
        'approval from @researcher or @other-researcher',
        'approval from @engineer',
      ],
    })
    assert.deepEqual(waitingFor({ ...pr, reviews: [approval('researcher')] }), [
      'approval from @engineer',
    ])
  })

  it('does not let an owner approve their own change', () => {
    const pr = mockPr({
      files: [PAGE],
      author: teammate('researcher'),
      reviews: [approval('researcher'), approval('engineer')],
    })
    assert.deepEqual(waitingFor(pr), ['approval from @other-researcher'])
  })

  it('asks for evidence only where an assessment changes', () => {
    const template = '## Evidence\n<!-- links -->\n## How to revert\nRevert it'
    const reviews = [approval('researcher'), approval('engineer')]

    assert.deepEqual(
      waitingFor(mockPr({ files: [PAGE], body: template, reviews })),
      ['"Evidence" in the description'],
    )
    assert.deepEqual(
      waitingFor(mockPr({ files: ['.github/a.yml'], body: template, reviews })),
      [],
    )
  })

  it('gives discovery output to any teammate, not to the author alone', () => {
    const pr = mockPr({
      files: ['packages/config/src/projects/base/discovered.json'],
      codexComments: [codex('completed', 'head')],
    })
    assert.equal(decide(pr, RULES).tier, 'medium')
    assert.deepEqual(waitingFor(pr), ['approval from a teammate'])
    assert.deepEqual(waitingFor({ ...pr, reviews: [approval('engineer')] }), [])
  })

  it('ignores approvals that are withdrawn or not from a teammate', () => {
    const files = ['packages/frontend/src/a.ts']
    const cases = [
      [{ ...approval('stranger'), isTeammate: false }],
      [approval('engineer'), { ...approval('engineer'), state: 'DISMISSED' }],
    ]
    for (const reviews of cases) {
      assert.equal(waitingFor(mockPr({ files, reviews })).length, 1)
    }
    const commented = { ...approval('engineer'), state: 'COMMENTED' }
    assert.deepEqual(
      waitingFor(mockPr({ files, reviews: [approval('engineer'), commented] })),
      [],
    )
  })

  it('lets a low-risk change through on a clean Codex review alone', () => {
    const files = ['docs/tvs.md', 'packages/shared/src/a.test.ts']
    const clean = [codex('completed', 'head')]
    const pr = mockPr({ files, codexComments: clean })
    assert.deepEqual(waitingFor(pr), [])
    assert.equal(waitingFor({ ...pr, unresolvedThreads: 1 }).length, 1)

    const notClean = [
      [],
      [codex('failed', 'head')],
      [codex('completed', 'older-commit')],
      ['<!-- codex-review-state:v1 {"new":"format"} -->'],
    ]
    for (const codexComments of notClean) {
      assert.equal(waitingFor({ ...pr, codexComments }).length, 1)
    }
    const outsider = { ...teammate('someone'), isTeammate: false }
    assert.deepEqual(
      waitingFor(mockPr({ files, codexComments: clean, author: outsider })),
      ['approval from a teammate'],
    )
  })

  it('treats a cut-off file list as high risk', () => {
    const pr = mockPr({ files: ['docs/tvs.md'], allFilesListed: false })
    assert.equal(decide(pr, RULES).tier, 'high')
    assert.deepEqual(waitingFor(pr), ['approval from a teammate'])
  })
})

describe('parseCodeowners', () => {
  it('reads the real file', () => {
    const path = join(import.meta.dirname, '../../.github/CODEOWNERS')
    const rules = parseCodeowners(readFileSync(path, 'utf8'))
    const tierOf = (file: string) =>
      decide(mockPr({ files: [file] }), rules).tier

    assert.equal(tierOf(PAGE), 'high')
    assert.equal(tierOf('packages/config/src/projects/a/.b/c.jsonc'), 'high')
    assert.equal(tierOf('scripts/review/policy.test.mts'), 'high')
    assert.equal(
      tierOf('packages/config/src/projects/base/discovered.json'),
      'medium',
    )
    assert.equal(tierOf('packages/frontend/src/a.tsx'), 'medium')
    assert.equal(tierOf('docs/tvs.md'), 'low')
  })
})

function waitingFor(pr: PullRequest) {
  return decide(pr, RULES).waitingFor
}

function mockPr(overrides: Partial<PullRequest>): PullRequest {
  return {
    author: teammate('author'),
    body: DESCRIPTION,
    headSha: 'head',
    files: [],
    allFilesListed: true,
    reviews: [],
    codexComments: [],
    unresolvedThreads: 0,
    ...overrides,
  }
}

function teammate(login: string) {
  return { login, isTeammate: true }
}

function approval(login: string) {
  return { ...teammate(login), state: 'APPROVED' }
}

function codex(status: string, commit_sha: string) {
  const state = { code_review: { status, commit_sha } }
  return `<!-- codex-review-state:v1 ${JSON.stringify(state)} -->`
}
