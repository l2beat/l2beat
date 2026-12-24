import { getEsql, type RuleFile } from './RuleFile'

/** What a rule's query names: where it looks, and which logs it looks for. */
export interface RuleReferences {
  indices: string[]
  /** Exact log messages, as in `message.keyword == "Tick failed"`. */
  messages: string[]
  /**
   * Words a log message has to contain, as in KQL `message : "backfill day"`.
   * Only `message.keyword` compares the whole message there.
   */
  phrases: string[]
  services: ServiceReference[]
}

/**
 * A logger's name, as in `service.name.keyword == "Application"`. The chain or
 * project after a colon is dropped: `BlockActivityIndexer:base` and
 * `BlockActivityIndexer:*` both give `BlockActivityIndexer`.
 */
export interface ServiceReference {
  name: string
  /** True for a pattern like `LiveBlobs*`: any logger whose name starts so. */
  prefix: boolean
}

export function getReferences(
  rule: RuleFile,
  dataViews: Record<string, string>,
): RuleReferences {
  const esql = getEsql(rule)
  const query = esql === undefined ? getKql(rule) : stripEsqlComments(esql)
  const withoutWildcards = (values: string[]) =>
    unique(values.filter((x) => !x.includes('*')))

  return {
    indices: getIndices(rule, esql && stripEsqlComments(esql), dataViews),
    messages: withoutWildcards(
      getOperands(query, 'message', esql === undefined ? 'keyword' : 'any'),
    ),
    phrases: withoutWildcards(
      esql === undefined ? getOperands(query, 'message', 'text') : [],
    ),
    services: uniqueBy(
      getOperands(query, 'service.name').flatMap(toServiceReference),
      (x) => `${x.name} ${x.prefix}`,
    ),
  }
}

function getKql(rule: RuleFile): string {
  const { filterKuery, searchConfiguration } = rule.params as {
    filterKuery?: unknown
    searchConfiguration?: { query?: { query?: unknown } }
  }
  const query = filterKuery ?? searchConfiguration?.query?.query
  return typeof query === 'string' ? query : ''
}

function getIndices(
  rule: RuleFile,
  esql: string | undefined,
  dataViews: Record<string, string>,
): string[] {
  if (esql !== undefined) {
    const from = /^\s*FROM\s+([^|\n]+)/im.exec(esql)?.[1] ?? ''
    return splitList(from.replace(/\bMETADATA\b.*$/i, ''))
  }
  const { index, searchConfiguration } = rule.params as {
    index?: unknown
    searchConfiguration?: { index?: unknown }
  }
  if (Array.isArray(index)) {
    return index.map(String)
  }
  const dataViewId = searchConfiguration?.index
  if (typeof dataViewId === 'string') {
    const pattern = dataViews[dataViewId]
    if (pattern === undefined) {
      throw new Error('Data view is missing from data-views.json', {
        cause: { rule: rule.name, dataViewId },
      })
    }
    return splitList(pattern)
  }
  return []
}

function splitList(list: string): string[] {
  return list
    .split(',')
    .map((x) => x.trim())
    .filter((x) => x !== '')
}

function toServiceReference(operand: string): ServiceReference[] {
  const name = operand.split(':')[0] ?? ''
  if (name.endsWith('*') && !name.slice(0, -1).includes('*')) {
    return name.length > 1 ? [{ name: name.slice(0, -1), prefix: true }] : []
  }
  // A wildcard elsewhere (`GasFees*Indexer`, `*:base`) names no single logger.
  return name === '' || name.includes('*') ? [] : [{ name, prefix: false }]
}

const OPERATORS = String.raw`(?:==|!=|:|NOT\s+IN\b|IN\b|NOT\s+LIKE\b|LIKE\b)`

const KEYWORD_SUFFIX = {
  any: String.raw`(?:\.keyword)?`,
  keyword: String.raw`\.keyword`,
  text: '',
}

/**
 * The values a query compares a field with, in ES|QL and in KQL:
 * `field == "a"`, `field IN ("a", "b")`, `field : ("a" or "b")`, `field : a*`.
 * `form` says whether to read `field.keyword`, `field` itself, or both.
 */
function getOperands(
  query: string,
  field: string,
  form: keyof typeof KEYWORD_SUFFIX = 'any',
): string[] {
  const start = new RegExp(
    String.raw`(?<![\w.])${field.replace('.', String.raw`\.`)}${KEYWORD_SUFFIX[form]}\s*${OPERATORS}\s*`,
    'gi',
  )
  const operands: string[] = []
  for (const match of query.matchAll(start)) {
    const rest = query.slice(match.index + match[0].length)
    if (rest.startsWith('(')) {
      operands.push(...groupOperands(untilClosingParenthesis(rest)))
    } else if (rest.startsWith('"')) {
      operands.push(...quotedStrings(rest).slice(0, 1))
    } else {
      const bare = /^[^\s()]+/.exec(rest)?.[0]
      if (bare !== undefined) {
        operands.push(bare)
      }
    }
  }
  return operands
}

function untilClosingParenthesis(text: string): string {
  let depth = 0
  let inString = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (char === '\\') {
      i++
    } else if (char === '"') {
      inString = !inString
    } else if (!inString && char === '(') {
      depth++
    } else if (!inString && char === ')' && --depth === 0) {
      return text.slice(0, i)
    }
  }
  return text
}

/** The values in `("a", "b")` or `("a" or b)`, without the words between. */
function groupOperands(group: string): string[] {
  return [...group.matchAll(/"(?:[^"\\]|\\.)*"|[^\s(),"]+/g)]
    .map((x) => x[0])
    .filter((x) => !/^(and|or|not)$/i.test(x))
    .flatMap((x) => (x.startsWith('"') ? quotedStrings(x) : [x]))
}

function quotedStrings(text: string): string[] {
  return [...text.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) =>
    (x[1] ?? '').replace(/\\(.)/g, '$1'),
  )
}

/** Drops `// ...` to the end of a line, unless it is inside a string. */
function stripEsqlComments(esql: string): string {
  return esql
    .split('\n')
    .map((line) => {
      let inString = false
      for (let i = 0; i < line.length; i++) {
        const char = line[i]
        if (char === '\\') {
          i++
        } else if (char === '"') {
          inString = !inString
        } else if (!inString && char === '/' && line[i + 1] === '/') {
          return line.slice(0, i)
        }
      }
      return line
    })
    .join('\n')
}

function unique(values: string[]): string[] {
  return [...new Set(values)]
}

function uniqueBy<T>(values: T[], key: (value: T) => string): T[] {
  return [...new Map(values.map((x) => [key(x), x])).values()]
}
