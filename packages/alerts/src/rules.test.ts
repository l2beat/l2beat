import { expect } from 'earl'
import { EXTERNAL_INDICES } from './externalIndices'
import { getReferences, type RuleReferences } from './references'
import {
  readDataViews,
  readKibanaOnly,
  readRules,
  type StoredRule,
} from './ruleFiles'
import { findStringLiterals, findSubstrings, findWords } from './sourceCode'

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

  it('say which indices they read', () => {
    const withoutIndex = rules
      .filter((x) => references.get(x)?.indices.length === 0)
      .map((x) => x.path)
    expect(withoutIndex).toEqual([])
  })

  // A rule finds logs by their exact message and logger name. Rename either
  // in the code and the rule keeps running, matches nothing and never fires
  // again, or fires forever if it watches for silence. So a rename has to
  // change the rule in the same pull request.
  describe('match logs the code still writes', function () {
    // Searching every package takes a second or two on a busy machine.
    this.timeout(60_000)

    const checked = rules.filter(
      (x) =>
        x.rule.enabled &&
        references.get(x)?.indices.some((i) => !EXTERNAL_INDICES.includes(i)),
    )
    const all = checked.map((x) => references.get(x) as RuleReferences)

    it('by message', () => {
      const messages = all.flatMap((x) => x.messages)
      const found = findStringLiterals(messages)

      expectNoneMissing(
        'log message',
        missing(checked, references, (x) =>
          x.messages.filter((message) => !found.has(message)),
        ),
      )
    })

    it('by logger name', () => {
      const services = all.flatMap((x) => x.services)
      const words = findWords(
        services.filter((x) => !x.prefix).map((x) => x.name),
      )
      const prefixes = findSubstrings(
        services.filter((x) => x.prefix).map((x) => x.name),
      )

      expectNoneMissing(
        'logger name',
        missing(checked, references, (x) =>
          x.services
            .filter((s) => !(s.prefix ? prefixes : words).has(s.name))
            .map((s) => (s.prefix ? `${s.name}*` : s.name)),
        ),
      )
    })
  })
})

/** One line per rule that names something the code does not have. */
function missing(
  rules: StoredRule[],
  references: Map<StoredRule, RuleReferences>,
  getMissing: (references: RuleReferences) => string[],
): string[] {
  return rules.flatMap((x) => {
    const names = getMissing(references.get(x) as RuleReferences)
    return names.length === 0
      ? []
      : [`${x.path}: ${names.map((n) => JSON.stringify(n)).join(', ')}`]
  })
}

function expectNoneMissing(what: string, lines: string[]) {
  if (lines.length > 0) {
    throw new Error(
      [
        `These rules match a ${what} that no source file has any more:`,
        ...lines.map((x) => `  ${x}`),
        `If the ${what} was renamed, change the rule's query in the same pull request.`,
        'If another repo writes these logs, add the index to src/externalIndices.ts.',
      ].join('\n'),
    )
  }
}

function duplicates(values: string[]): string[] {
  return values.filter((x, i) => values.indexOf(x) !== i)
}
