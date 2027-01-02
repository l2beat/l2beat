export interface Token {
  value: string
  newlines: number
  children?: Token[]
  closesAbsolute?: boolean
}

export const closing = new Map([
  ['(', ')'],
  ['{', '}'],
  ['[', ']'],
])

const operators = new Set([
  ':-',
  ':~',
  '..',
  '!=',
  '==',
  '<=',
  '>=',
  '**',
  '<>',
])

function isDigit(c: string) {
  return c >= '0' && c <= '9'
}

function isNameChar(c: string) {
  return (
    (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || isDigit(c) || c === '_'
  )
}

function isFieldChar(c: string) {
  return isNameChar(c) || c === '$' || c === '.'
}

// Discovery consumes every dot in a key. A statement terminator after a
// bare field must already be separated by whitespace, as in "X = &delay .".
function fieldEnd(source: string, start: number) {
  let i = start + 1
  // Discovery expands @self before looking up the key and its filters.
  while (isFieldChar(source[i]) || source.startsWith('@self', i)) {
    i += source[i] === '@' ? 5 : 1
  }
  if (i === start + 1) return start
  for (const modifier of [':raw', '|lower', '|quote', '|orNil']) {
    if (source.startsWith(modifier, i)) i += modifier.length
  }
  return i
}

// Adjacent substitutions and suffixes expand into one atom, e.g. &a:raw&b|lower_case.
function substitutionEnd(source: string, start: number) {
  let i = start
  while (source.startsWith('@self', i) || source[i] === '&') {
    const end = source[i] === '&' ? fieldEnd(source, i) : i + 5
    if (end === i) break
    i = end
    while (isNameChar(source[i]) || source[i] === "'") i++
  }
  return i
}

// In p(3&1), &1 can be either a discovery field or bitwise AND.
// Keeping the original adjacency preserves both interpretations.
function substitutionAfterTerm(
  source: string,
  start: number,
  root: { andChainEnd: number } | undefined,
) {
  // In X=Y&mask&other. the final dot terminates the statement. Don't
  // rescan the rest of the chain for every operand and ampersand.
  if (root && start < root.andChainEnd) return start
  const end = substitutionEnd(source, start)
  if (root && source[end - 1] === '.') {
    root.andChainEnd = end
    return start
  }
  return end
}

export function isComment(token: Token) {
  return token.value.startsWith('%') || token.value.startsWith('#!')
}

// Only LF ends a Clingo line comment. A bare CR can still be followed by text.
function lineCommentEnd(source: string, start: number) {
  const end = source.indexOf('\n', start)
  return end === -1 ? source.length : end
}

function previousCode(tokens: Token[], end = tokens.length) {
  let i = end - 1
  while (i >= 0 && isComment(tokens[i])) i--
  return i
}

// After a term, & is bitwise AND. A completed group is stored by its opener.
function followsTerm(tokens: Token[], end = tokens.length) {
  const token = tokens[previousCode(tokens, end)]
  const prev = token?.value
  if (!prev || prev === 'not') return false
  return (
    isNameChar(prev[0]) ||
    prev.startsWith("'") ||
    prev === '(' ||
    prev.startsWith('"') ||
    prev === '#inf' ||
    prev === '#sup' ||
    (prev.startsWith('&') && prev !== '&') ||
    token.closesAbsolute === true
  )
}

// The operator grammar for &name(args) { ... } can be defined in another file.
function startsTheoryBody(tokens: Token[]) {
  let i = previousCode(tokens)
  if (tokens[i]?.value === '(') i = previousCode(tokens, i)
  const name = tokens[i]?.value
  if (!name || name === '&') return false
  // Clingo also accepts negation without a space, as in not&op{a}.
  const atom = name.startsWith('not&') ? name.slice(3) : name
  if (atom.startsWith('&')) {
    if (followsTerm(tokens, i)) return false
    // A discovery bound such as &limit:raw cannot be a theory name.
    return [...atom.slice(1)].every((c) => isNameChar(c) || c === "'")
  }
  const amp = previousCode(tokens, i)
  return tokens[amp]?.value === '&' && !followsTerm(tokens, amp)
}

function tokenEnd(
  source: string,
  start: number,
  tokens: Token[],
  root: { andChainEnd: number } | undefined,
): number {
  const c = source[start]
  let i = start + 1
  if (c === '"') {
    while (i < source.length) {
      if (source[i] === '"') return i + 1
      i += source[i] === '\\' ? 2 : 1
    }
    throw new Error('Unterminated string at offset ' + start)
  }
  if (source.startsWith('%*', start)) {
    let depth = 1
    i++
    while (i < source.length) {
      if (source.startsWith('*%', i)) {
        if (--depth === 0) return i + 2
        i += 2
      } else if (source.startsWith('%*', i)) {
        depth++
        i += 2
      } else if (source[i] === '%') {
        i = lineCommentEnd(source, i)
      } else {
        i++
      }
    }
    throw new Error('Unterminated block comment at offset ' + start)
  }
  if (c === '%' || source.startsWith('#!', start)) {
    return lineCommentEnd(source, i)
  }
  if (c === '<' && tokens[previousCode(tokens)]?.value === '#include') {
    const close = source.indexOf('>', i)
    if (close === -1) throw new Error('Unterminated include at offset ' + start)
    return close + 1
  }
  if (c === '@' || c === '&') {
    const end = followsTerm(tokens)
      ? substitutionAfterTerm(source, start, root)
      : substitutionEnd(source, start)
    return Math.max(i, end)
  }
  if (source.startsWith('#sum+', start)) return start + 5
  if (isNameChar(c) || c === "'" || c === '#') {
    while (isNameChar(source[i]) || source[i] === "'") i++
    if (c === '#' || (source[i] !== '@' && source[i] !== '&')) return i
    return substitutionAfterTerm(source, i, root)
  }
  return operators.has(source.slice(start, start + 2)) ? start + 2 : i
}

// Only parse delimiters. Keeping the original spellings avoids interpreting
// variables, strings, tuples and cons lists as discovery output values.
export function tokenize(source: string): Token[] {
  const root: Token[] = []
  const rootState = { andChainEnd: 0 }
  const stack: Token[] = []
  let absoluteDepth = 0
  let newlines = 0
  let i = 0
  while (i < source.length) {
    if (source[i].trim() === '') {
      if (
        source[i] === '\n' ||
        (source[i] === '\r' && source[i + 1] !== '\n')
      ) {
        newlines++
      }
      i++
      continue
    }

    const current = stack.at(-1)?.children ?? root
    const end = tokenEnd(
      source,
      i,
      current,
      current === root ? rootState : undefined,
    )
    const value = source.slice(i, end).trimEnd()
    if (value === '#script' || value === '#theory') {
      throw new Error('Unsupported Clingo directive ' + value)
    }
    if (value === '{' && startsTheoryBody(current)) {
      throw new Error('Unsupported Clingo theory atom at offset ' + i)
    }
    if ([')', '}', ']'].includes(value)) {
      const open = stack.pop()
      if (!open || closing.get(open.value) !== value) {
        throw new Error('Unexpected ' + value + ' at offset ' + i)
      }
    } else {
      const token: Token = { value, newlines }
      // A bar after a term is a disjunction unless it closes an absolute value.
      if (value === '|') {
        if (!followsTerm(current)) {
          absoluteDepth++
        } else if (absoluteDepth > 0) {
          absoluteDepth--
          token.closesAbsolute = true
        }
      }
      current.push(token)
      if (closing.has(value)) {
        token.children = []
        stack.push(token)
      }
    }
    i = end
    newlines = 0
  }
  const open = stack.at(-1)
  if (open) throw new Error('Unclosed ' + open.value)
  return root
}
