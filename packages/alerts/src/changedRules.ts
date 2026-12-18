import { execFileSync } from 'child_process'
import type { RuleFile } from './RuleFile'
import { PACKAGE_DIR, parseRule, readRules } from './ruleFiles'

/**
 * Every rule as it was at a commit and as it is in the working tree.
 *
 * Without a commit there is no "before": every rule counts as new, which is
 * right as long as nobody knows what Kibana was last given.
 */
export function getRuleChange(base: string | undefined): {
  before: RuleFile[]
  after: RuleFile[]
} {
  const after = readRules()
  if (base === undefined) {
    return { before: [], after: after.map((x) => x.rule) }
  }

  // --no-renames: a moved file is one removed and one added, matched by id
  const changed = git(
    'diff',
    '--name-only',
    '--no-renames',
    '--relative',
    base,
    '--',
    'rules',
  )
    .split('\n')
    .filter((x) => x.endsWith('.json'))

  const before = after
    .filter((x) => !changed.includes(x.path))
    .map((x) => x.rule)
  for (const path of changed) {
    if (git('ls-tree', '--name-only', base, '--', path) !== '') {
      before.push(parseRule(path, JSON.parse(git('show', `${base}:./${path}`))))
    }
  }
  return { before, after: after.map((x) => x.rule) }
}

function git(...args: string[]): string {
  return execFileSync('git', args, {
    cwd: PACKAGE_DIR,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  }).trim()
}
