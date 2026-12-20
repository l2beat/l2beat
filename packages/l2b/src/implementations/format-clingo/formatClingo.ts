import { PrettyPrinter } from '@l2beat/shared-pure'
import { closing, type Token, tokenize } from './tokenize'

export const DEFAULT_CLINGO_WIDTH = 120

function isComment(token: Token) {
  return token.value.startsWith('%')
}

function printToken(doc: PrettyPrinter, token: Token) {
  const { value, children } = token
  doc.text(value)
  if (!children) return

  if (children.length > 0) {
    const space = value === '{' ? ' ' : ''
    doc.group(() => {
      doc.nest(() => {
        doc.line(space)
        printSequence(doc, children)
      })
      if (isComment(children[children.length - 1])) doc.hardLine()
      else doc.line(space)
    })
  }
  doc.text(closing.get(value) ?? '')
}

const beforeOperand = new Set([
  'not',
  ',',
  ';',
  ':',
  '..',
  '=',
  '==',
  '!=',
  '<>',
  '<',
  '<=',
  '>',
  '>=',
  '+',
  '-',
  '*',
  '**',
  '/',
  '\\',
  '&',
  '?',
  '^',
  '~',
  '|',
  '@',
])

function isUnary(value: string, prev: Token | undefined) {
  if (value === '~') return true
  return (
    value === '-' &&
    (!prev || prev.value.startsWith('#') || beforeOperand.has(prev.value))
  )
}

// Discovery treats dots as part of the key until a filter or whitespace.
function isBareField(value: string) {
  if (!value.startsWith('&') && !value.startsWith('@self')) return false
  const last = value.lastIndexOf('&')
  return last > value.lastIndexOf(':') && last > value.lastIndexOf('|')
}

function needsSpace(tokens: Token[], i: number, signature: boolean) {
  const prev = tokens[i - 1].value
  const value = tokens[i].value
  if (value === '.' || value === '..') return isBareField(prev)
  if (prev === '..') return i >= 2 && isBareField(tokens[i - 2].value)
  if (value === ',' || value === ';') return false
  // Joining these would create a discovery placeholder.
  if (prev === '@') return value.startsWith('self')
  if (value === '@') {
    return prev.startsWith('#') || prev === '{' || beforeOperand.has(prev)
  }
  if (signature && (prev === '/' || value === '/')) return false
  if (value === '(' && prev !== 'not') {
    const first = prev[0]
    if ((first >= 'a' && first <= 'z') || first === '_') return false
  }
  return true
}

function isSignature(tokens: Token[]) {
  if (!['#defined', '#show', '#project'].includes(tokens[0].value)) return false
  const code = tokens.filter((token) => !isComment(token))
  // Only a predicate signature such as #show -p/1. uses a tight slash.
  const name = code[1]?.value === '-' ? 2 : 1
  if (code.length !== name + 4 || code[name + 1].value !== '/') return false
  const predicate = code[name].value
  let i = 0
  while (predicate[i] === '_') i++
  return (
    predicate[i] >= 'a' &&
    predicate[i] <= 'z' &&
    [...code[name + 2].value].every((c) => c >= '0' && c <= '9')
  )
}

function printSequence(doc: PrettyPrinter, tokens: Token[]) {
  const signature = isSignature(tokens)
  let unary = false
  for (const [i, token] of tokens.entries()) {
    const prev = tokens[i - 1]
    const value = token.value
    if (prev) {
      if (isComment(prev) || (isComment(token) && token.newlines > 0)) {
        doc.hardLine()
      } else if (isComment(token)) {
        doc.lineSuffix(' ' + value)
        continue
      } else if (prev.value === ',' || prev.value === ';') {
        doc.line()
      } else if (!unary && needsSpace(tokens, i, signature)) {
        doc.text(' ')
      }
    }
    unary = isUnary(value, prev)
    printToken(doc, token)
  }
}

function printStatement(doc: PrettyPrinter, tokens: Token[]) {
  const split = tokens.findIndex((t) => t.value === ':-' || t.value === ':~')
  doc.group(() => {
    if (split === -1) {
      printSequence(doc, tokens)
      return
    }

    printSequence(doc, tokens.slice(0, split + 1))
    doc.nest(() => {
      doc.line()
      printSequence(doc, tokens.slice(split + 1))
    })
  })
}

export function formatClingo(
  source: string,
  lineSize = DEFAULT_CLINGO_WIDTH,
): string {
  const tokens = tokenize(source)
  const doc = new PrettyPrinter()
  let start = 0
  while (start < tokens.length) {
    const first = tokens[start]
    if (start > 0 && first.newlines > 1) doc.hardLine()
    if (isComment(first)) {
      printToken(doc, first)
      start++
    } else {
      let end = start
      while (end < tokens.length && tokens[end].value !== '.') end++
      if (end === tokens.length) {
        throw new Error(
          'Missing period after statement starting with ' + first.value,
        )
      }
      // Weak constraints and directives such as #heuristic have a weight
      // annotation after the terminating period.
      let annotation = end + 1
      while (annotation < tokens.length && isComment(tokens[annotation])) {
        annotation++
      }
      if (tokens[annotation]?.value === '[') end = annotation
      printStatement(doc, tokens.slice(start, end + 1))
      start = end + 1
    }
    while (tokens[start]?.newlines === 0 && isComment(tokens[start])) {
      doc.lineSuffix(' ' + tokens[start++].value)
    }
    doc.hardLine()
  }
  return doc.render({ lineSize, indentSize: 2 })
}
