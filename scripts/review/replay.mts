import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * Runs Codex with today's review rules on the commits that introduced known
 * mistakes, to see whether it would catch them now.
 *
 *   node scripts/review/replay.mts [case name...]
 */
interface Miss {
  name: string
  commit: string
  file: string
  bug: string
}

const ROOT = join(import.meta.dirname, '../..')
const misses: Miss[] = JSON.parse(
  readFileSync(join(import.meta.dirname, 'misses.json'), 'utf8'),
)
const names = process.argv.slice(2)
const unknown = names.filter((name) => !misses.some((m) => m.name === name))
if (unknown.length > 0) {
  throw new Error('No such case', { cause: { unknown } })
}

const rules = ['AGENTS.md', 'packages/config/src/projects/AGENTS.md']
  .map((path) => readFileSync(join(ROOT, path), 'utf8'))
  .join('\n\n')
const out = mkdtempSync(join(tmpdir(), 'review-replay-'))

for (const miss of misses) {
  if (names.length > 0 && !names.includes(miss.name)) continue

  // A fresh clone, so the replay never touches your own
  const dir = join(out, miss.name)
  mkdirSync(dir)
  git(dir, 'init', '--quiet')
  git(dir, 'remote', 'add', 'origin', 'https://github.com/l2beat/l2beat.git')
  git(dir, 'fetch', '--quiet', '--depth=2', 'origin', miss.commit)
  git(dir, 'checkout', '--quiet', 'FETCH_HEAD')
  writeFileSync(join(dir, 'AGENTS.md'), rules)

  const report = join(out, `${miss.name}.txt`)
  writeFileSync(
    report,
    execFileSync('codex', ['review', '--commit', miss.commit], {
      cwd: dir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: 256 * 1024 * 1024,
    }),
  )
  console.log(`${miss.name}\n  known: ${miss.bug} (${miss.file})\n  ${report}`)
}

function git(cwd: string, ...args: string[]) {
  execFileSync('git', args, { cwd, stdio: 'inherit' })
}
