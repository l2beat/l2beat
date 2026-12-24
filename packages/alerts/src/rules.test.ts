import { expect } from 'earl'
import { getSourcePackages, LOG_SOURCES } from './logSources'
import { getReferences, type RuleReferences } from './references'
import {
  readDataViews,
  readKibanaOnly,
  readRules,
  type StoredRule,
} from './ruleFiles'
import {
  findStringLiterals,
  findSubstrings,
  findWords,
  type Scope,
} from './sourceCode'

describe('rules', () => {
  const rules = readRules()
  const dataViews = readDataViews()
  const references = new Map(
    rules.map((x) => [x, getReferences(x.rule, dataViews)]),
  )

  it('have unique ids and names', () => {
    expect(duplicates(rules.map((x) => x.rule.id))).toEqual([])
    expect(duplicates(rules.map((x) => x.rule.name))).toEqual([])
  })

  it('are named "[Area] What is wrong"', () => {
    const misnamed = rules
      .filter((x) => !/^(\[ALERTS-TEST\] )?\[[^\]]+\] \S/.test(x.rule.name))
      .map((x) => x.path)
    expect(misnamed).toEqual([])
  })

  it('are not listed in kibana-only.json too', () => {
    const kibanaOnly = new Set(readKibanaOnly().map((x) => x.id))
    expect(
      rules.filter((x) => kibanaOnly.has(x.rule.id)).map((x) => x.path),
    ).toEqual([])
  })

  it('read indices whose source logSources.ts names', () => {
    const withoutIndex = rules
      .filter((x) => references.get(x)?.indices.length === 0)
      .map((x) => x.path)
    expect(withoutIndex).toEqual([])

    const unknown = rules
      .flatMap((x) => references.get(x)?.indices ?? [])
      .filter((x) => !(x in LOG_SOURCES))
    expect([...new Set(unknown)]).toEqual([])
  })

  // A rule finds logs by their exact message and logger name. Rename either
  // in the code and the rule keeps running, matches nothing and never fires
  // again, or fires forever if it watches for silence. So a rename has to
  // change the rule in the same pull request.
  describe('match logs the code still writes', function () {
    // One search per service, a second or two each on a busy machine.
    this.timeout(120_000)

    const checked = rules
      .map((stored) => ({
        stored,
        references: references.get(stored) as RuleReferences,
      }))
      .filter(
        (x) =>
          x.stored.rule.enabled &&
          x.references.indices.some((i) => LOG_SOURCES[i] != null),
      )

    it('by message', () => {
      expectNoneMissing('log message', [
        ...missing(checked, (x) => x.messages, findStringLiterals),
        ...missing(checked, (x) => x.phrases, findSubstrings),
      ])
    })

    it('by logger name', () => {
      expectNoneMissing('logger name', [
        ...missing(
          checked,
          (x) => x.services.filter((s) => !s.prefix).map((s) => s.name),
          findWords,
        ),
        ...missing(
          checked,
          (x) => x.services.filter((s) => s.prefix).map((s) => s.name),
          findSubstrings,
        ),
      ])
    })
  })
})

/**
 * One line per rule that names something the source behind its indices does
 * not have. Rules on logs from the same packages are searched for together.
 */
function missing(
  rules: { stored: StoredRule; references: RuleReferences }[],
  getNames: (references: RuleReferences) => string[],
  find: (names: string[], scope: Scope) => Set<string>,
): string[] {
  const byScope = new Map<string, typeof rules>()
  for (const rule of rules) {
    const key = getSourcePackages(rule.references.indices).join(',')
    byScope.set(key, [...(byScope.get(key) ?? []), rule])
  }

  return [...byScope].flatMap(([key, group]) => {
    const found = find(
      group.flatMap((x) => getNames(x.references)),
      { packages: key.split(',') },
    )
    return group.flatMap(({ stored, references }) => {
      const names = getNames(references).filter((x) => !found.has(x))
      return names.length === 0
        ? []
        : [`${stored.path}: ${names.map((n) => JSON.stringify(n)).join(', ')}`]
    })
  })
}

function expectNoneMissing(what: string, lines: string[]) {
  if (lines.length > 0) {
    throw new Error(
      [
        `These rules match a ${what} that no source file has any more:`,
        ...lines.map((x) => `  ${x}`),
        `If the ${what} was renamed, change the rule's query in the same pull request.`,
        'The search covers the service that writes the index and the packages it depends on: see src/logSources.ts.',
      ].join('\n'),
    )
  }
}

function duplicates(values: string[]): string[] {
  return values.filter((x, i) => values.indexOf(x) !== i)
}
