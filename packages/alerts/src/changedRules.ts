import { execFileSync } from 'child_process'
import { existsSync, readFileSync } from 'fs'
import { join } from 'path'
import type { RuleFile } from './RuleFile'
import { parseRule, REPO_ROOT } from './ruleFiles'

const RULES = 'packages/alerts/rules'

/**
 * The rule files that differ between a commit and the working tree, as they
 * were at that commit and as they are now.
 */
export function getChangedRules(base: string): {
  before: RuleFile[]
  after: RuleFile[]
} {
  // --no-renames: a moved file is one removed and one added, matched by id
  const paths = git('diff', '--name-only', '--no-renames', base, '--', RULES)
    .split('\n')
    .filter((x) => x.endsWith('.json'))

  const before: RuleFile[] = []
  const after: RuleFile[] = []
  for (const path of paths) {
    if (git('ls-tree', '--name-only', base, '--', path) !== '') {
      before.push(parseRule(path, JSON.parse(git('show', `${base}:${path}`))))
    }
    if (existsSync(join(REPO_ROOT, path))) {
      after.push(
        parseRule(
          path,
          JSON.parse(readFileSync(join(REPO_ROOT, path), 'utf8')),
        ),
      )
    }
  }
  return { before, after }
}

function git(...args: string[]): string {
  return execFileSync('git', args, {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  }).trim()
}
