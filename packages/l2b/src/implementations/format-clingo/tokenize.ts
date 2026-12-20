export interface Token {
  value: string
  newlines: number
  children?: Token[]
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

function isNameChar(c: string) {
  return (
    (c >= 'a' && c <= 'z') ||
    (c >= 'A' && c <= 'Z') ||
    (c >= '0' && c <= '9') ||
    c === '_'
  )
}

function isFieldChar(c: string) {
  return isNameChar(c) || c === '$'
}

// Match the discovery template syntax without consuming a terminating period.
function fieldEnd(source: string, start: number) {
  let i = start + 1
  while (
    isFieldChar(source[i]) ||
    (source[i] === '.' && isFieldChar(source[i + 1]))
  ) {
    i++
  }
  for (const modifier of [':raw', '|lower', '|quote', '|orNil']) {
    if (source.startsWith(modifier, i)) i += modifier.length
  }
  return i
}

function tokenEnd(source: string, start: number, prev?: Token): number {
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
      } else {
        i++
      }
    }
    throw new Error('Unterminated block comment at offset ' + start)
  }
  if (c === '%') {
    // Only LF ends a Clingo comment. A bare CR can still be followed by text.
    while (i < source.length && source[i] !== '\n') i++
    return i
  }
  if (c === '<' && prev?.value === '#include') {
    const close = source.indexOf('>', i)
    if (close === -1) throw new Error('Unterminated include at offset ' + start)
    return close + 1
  }
  if (c === '&' && isFieldChar(source[i])) return fieldEnd(source, start)
  if (source.startsWith('#sum+', start)) return start + 5
  if (isNameChar(c) || c === '#' || source.startsWith('@self', start)) {
    while (isNameChar(source[i]) || source[i] === "'") i++
    return i
  }
  return operators.has(source.slice(start, start + 2)) ? start + 2 : i
}

// Only parse delimiters. Keeping the original spellings avoids interpreting
// variables, strings, tuples and cons lists as discovery output values.
export function tokenize(source: string): Token[] {
  const root: Token[] = []
  const stack: Token[] = []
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
    const end = tokenEnd(source, i, current.at(-1))
    const value = source.slice(i, end).trimEnd()
    if (value === '#script' || value === '#theory') {
      throw new Error('Unsupported Clingo directive ' + value)
    }
    if ([')', '}', ']'].includes(value)) {
      const open = stack.pop()
      if (!open || closing.get(open.value) !== value) {
        throw new Error('Unexpected ' + value + ' at offset ' + i)
      }
    } else {
      const token: Token = { value, newlines }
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
