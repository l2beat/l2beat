import { execFileSync } from 'child_process'
import { REPO_ROOT } from './ruleFiles'

// Production source of every package. Tests are left out: a message that only
// a test still mentions is no longer logged. So is this package, which quotes
// log messages without writing them.
const SOURCE = [
  ':(glob)packages/*/src/**/*.ts',
  ':(glob)packages/*/src/**/*.tsx',
  ':(exclude)packages/alerts',
  ':(exclude,glob)**/*.test.ts',
  ':(exclude,glob)**/*.test.tsx',
]

/** The given strings that some source file has as a string literal. */
export function findStringLiterals(strings: string[]): Set<string> {
  const literals = new Map(
    strings.flatMap((x) =>
      [`'${x}'`, `"${x}"`, `\`${x}\``].map((literal) => [literal, x]),
    ),
  )
  const found = gitGrep([], [...literals.keys()])
  return new Set([...found].map((x) => literals.get(x) ?? x))
}

/** The given names that some source file has as a whole word. */
export function findWords(words: string[]): Set<string> {
  return gitGrep(['--word-regexp'], words)
}

/** The given strings that some source file contains anywhere. */
export function findSubstrings(strings: string[]): Set<string> {
  return gitGrep([], strings)
}

function gitGrep(options: string[], patterns: string[]): Set<string> {
  if (patterns.length === 0) {
    return new Set()
  }
  try {
    const output = execFileSync(
      'git',
      [
        'grep',
        '--only-matching',
        '-h',
        '--fixed-strings',
        ...options,
        ...patterns.flatMap((x) => ['-e', x]),
        '--',
        ...SOURCE,
      ],
      { cwd: REPO_ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 },
    )
    return new Set(output.split('\n').filter((x) => x !== ''))
  } catch (error) {
    // git grep exits with 1 when nothing matches
    if ((error as { status?: number }).status === 1) {
      return new Set()
    }
    throw error
  }
}
