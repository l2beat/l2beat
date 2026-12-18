import { execFileSync } from 'child_process'
import { REPO_ROOT } from './ruleFiles'

/**
 * Where to search: the production source of every package but the given
 * ones. Tests are left out, because a message that only a test still
 * mentions is no longer logged, and so is this package, which quotes log
 * messages without writing them.
 */
export type Scope = { without: string[] }

function toPathspec({ without }: Scope): string[] {
  return [
    ':(glob)packages/*/src/**/*.ts',
    ':(glob)packages/*/src/**/*.tsx',
    ':(exclude,glob)**/*.test.ts',
    ':(exclude,glob)**/*.test.tsx',
    ...['alerts', ...without].map((x) => `:(exclude)packages/${x}`),
  ]
}

/** The given strings that some source file has as a string literal. */
export function findStringLiterals(strings: string[], scope: Scope) {
  return search([], strings, scope, (x) => [`'${x}'`, `"${x}"`, `\`${x}\``])
}

/** The given names that some source file has as a whole word. */
export function findWords(words: string[], scope: Scope) {
  return search(['--word-regexp'], words, scope, (x) => [x])
}

/** The given strings that some source file contains anywhere. */
export function findSubstrings(strings: string[], scope: Scope) {
  return search([], strings, scope, (x) => [x])
}

/**
 * The values that the source has in one of the forms `toPatterns` gives.
 *
 * One search covers all of them. A value it does not report is searched for
 * again alone: where two patterns overlap in a line, git prints only one.
 */
function search(
  options: string[],
  values: string[],
  scope: Scope,
  toPatterns: (value: string) => string[],
): Set<string> {
  const all = values.filter((x) => !x.includes('\n')).flatMap(toPatterns)
  const printed = new Set(
    all.length === 0 ? [] : run(options, all, scope).split('\n'),
  )
  return new Set(
    values.filter((value) => {
      // git reads a line break in a pattern as the start of another pattern
      if (value.includes('\n')) {
        return false
      }
      const patterns = toPatterns(value)
      return (
        patterns.some((x) => printed.has(x)) ||
        run(options, patterns, scope) !== ''
      )
    }),
  )
}

function run(options: string[], patterns: string[], scope: Scope): string {
  try {
    return execFileSync(
      'git',
      [
        'grep',
        '--only-matching',
        '-h',
        '--fixed-strings',
        ...options,
        ...patterns.flatMap((x) => ['-e', x]),
        '--',
        ...toPathspec(scope),
      ],
      { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
    )
  } catch (error) {
    // git grep exits with 1 when nothing matches
    if ((error as { status?: number }).status === 1) {
      return ''
    }
    throw error
  }
}
