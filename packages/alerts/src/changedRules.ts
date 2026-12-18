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
  const changed = new Set(
    paths('diff', '--name-only', '--no-renames', '--relative', base),
  )
  const current = new Map(after.map((x) => [x.path, x.rule]))
  // From the commit's own list of files, so that a file git does not track
  // yet is new and not unchanged.
  const before = paths('ls-tree', '-r', '--name-only', base).map(
    (path) =>
      (!changed.has(path) && current.get(path)) ||
      parseRule(path, JSON.parse(git('show', `${base}:./${path}`))),
  )
  return { before, after: after.map((x) => x.rule) }
}

/** Rule file paths from a git command. -z keeps any character in a name. */
function paths(...args: string[]): string[] {
  return git(...args, '-z', '--', 'rules')
    .split('\0')
    .filter((x) => x.endsWith('.json'))
}

function git(...args: string[]): string {
  return execFileSync('git', args, {
    cwd: PACKAGE_DIR,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  }).trim()
}
