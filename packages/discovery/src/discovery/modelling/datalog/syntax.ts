import { assert } from '@l2beat/shared-pure'

// The permission model language: flat Datalog written in Clingo's surface
// syntax, so researchers write the rules they already know and fact files read
// the same in Clingo. Anything outside the subset is rejected here, never
// silently ignored.

// A symbol is its bare text (`nil`, `eth_0xab`). A string keeps its quotes
// (`"act"`), so the two never collide. `()` is Clingo's empty tuple.
export type Constant = number | string

export type Term =
  | { kind: 'constant'; value: Constant }
  | { kind: 'variable'; name: string }
  | { kind: 'anonymous' }

export type ArithmeticOperator = '+' | '-' | '*'
export type ComparisonOperator = '=' | '==' | '!=' | '<' | '>' | '<=' | '>='

export type Expression =
  | { kind: 'term'; term: Term }
  | {
      kind: 'arithmetic'
      operator: ArithmeticOperator
      left: Term
      right: Term
    }

export interface Atom {
  predicate: string
  args: Term[]
}

export type Literal =
  | { kind: 'positive'; atom: Atom }
  | { kind: 'negative'; atom: Atom }
  | {
      kind: 'comparison'
      operator: ComparisonOperator
      left: Expression
      right: Expression
    }

export interface Rule {
  head: Atom
  body: Literal[]
  // Resolved with locate() only when reporting, because counting lines for
  // every rule of a large program is quadratic.
  offset: number
}

export interface Program {
  source: string
  rules: Rule[]
  shown: string[]
  defined: string[]
}

export function parseProgram(source: string): Program {
  assertNoKeySeparators(source)
  const parser = new Parser(source, tokenize(source))
  const program: Program = { source, rules: [], shown: [], defined: [] }
  while (parser.peek().kind !== 'end') {
    parser.parseStatement(program)
  }
  return program
}

// Codes 0 to 8 separate values inside relation keys (see values.ts), so a
// string in the program must not contain them.
function assertNoKeySeparators(source: string): void {
  for (let offset = 0; offset < source.length; offset++) {
    if (source.charCodeAt(offset) <= 8) {
      throw new Error(`Control character in model at ${locate(source, offset)}`)
    }
  }
}

interface Token {
  kind: string
  text: string
  offset: number
}

// `%*` opens a Clingo block comment, which is not supported: reading it as a
// line comment would turn the rest of the block into rules.
const TOKEN =
  /\s+|%(?!\*)[^\n]*|("(?:\\["\\n]|[^"\\\n])*")|(\d+)|([A-Za-z_][A-Za-z0-9_]*)|(#[a-z]+)|(:-|==|!=|<=|>=|\(\)|[().,;=<>+*/-])/y

function tokenize(source: string): Token[] {
  const tokens: Token[] = []
  TOKEN.lastIndex = 0
  while (TOKEN.lastIndex < source.length) {
    const offset = TOKEN.lastIndex
    const match = TOKEN.exec(source)
    if (match === null) {
      throw new Error(`Unexpected character at ${locate(source, offset)}`)
    }
    const [, string, number, identifier, directive, punctuation] = match
    if (string !== undefined)
      tokens.push({ kind: 'string', text: string, offset })
    if (number !== undefined)
      tokens.push({ kind: 'number', text: number, offset })
    if (identifier !== undefined) {
      tokens.push({
        kind: identifierKind(identifier),
        text: identifier,
        offset,
      })
    }
    if (directive !== undefined) {
      tokens.push({ kind: 'directive', text: directive, offset })
    }
    if (punctuation !== undefined) {
      tokens.push({ kind: punctuation, text: punctuation, offset })
    }
  }
  tokens.push({ kind: 'end', text: '', offset: source.length })
  return tokens
}

// As in Clingo, leading underscores do not decide: _Owner is a variable and
// _owner a constant.
function identifierKind(identifier: string): string {
  if (identifier === 'not') return 'not'
  if (identifier === '_') return 'anonymous'
  const first = identifier.replace(/^_+/, '').charAt(0)
  if (first >= 'A' && first <= 'Z') return 'variable'
  if (first >= 'a' && first <= 'z') return 'symbol'
  return 'invalid identifier'
}

// "line 12, column 3: permission(X) :- ..." so a researcher can find the
// template the line came from.
export function locate(source: string, offset: number): string {
  const lineStart = source.lastIndexOf('\n', offset - 1) + 1
  const lineEnd = source.indexOf('\n', offset)
  const text = source.slice(lineStart, lineEnd === -1 ? undefined : lineEnd)
  let line = 1
  for (let i = 0; i < lineStart; i++) {
    if (source.charCodeAt(i) === 10) line++
  }
  return `line ${line}, column ${offset - lineStart + 1}: ${text.trim()}`
}

const COMPARISON_OPERATORS: ReadonlySet<string> = new Set([
  '=',
  '==',
  '!=',
  '<',
  '>',
  '<=',
  '>=',
])
// Pools come from arrays in discovered values, such as a Safe's members.
const POOL_ATOMS_MAX = 100_000

const ARITHMETIC_OPERATORS: ReadonlySet<string> = new Set(['+', '-', '*'])

class Parser {
  private position = 0

  constructor(
    private readonly source: string,
    private readonly tokens: Token[],
  ) {}

  peek(ahead = 0): Token {
    const token =
      this.tokens[Math.min(this.position + ahead, this.tokens.length - 1)]
    assert(token !== undefined, 'The token list always ends with an end token')
    return token
  }

  parseStatement(program: Program): void {
    const start = this.peek()
    if (start.kind === 'directive') {
      this.parseDirective(program)
      return
    }
    if (start.kind === ':-')
      this.fail(start, 'Integrity constraints are not supported')
    const head = this.parseAtom()
    const body: Literal[] = []
    if (this.accept(':-')) {
      if (head.pooled) this.fail(start, 'Pools are only supported in facts')
      do {
        body.push(this.parseLiteral())
      } while (this.accept(','))
    }
    this.expect('.')
    for (const atom of head.atoms) {
      program.rules.push({ head: atom, body, offset: start.offset })
    }
  }

  private parseDirective(program: Program): void {
    const directive = this.next()
    let target: string[]
    if (directive.text === '#show') {
      target = program.shown
    } else if (directive.text === '#defined') {
      target = program.defined
    } else {
      this.fail(directive, `Directive ${directive.text} is not supported`)
    }
    const name = this.expect('symbol').text
    this.expect('/')
    const arityToken = this.expect('number')
    const arity = Number(arityToken.text)
    if (!Number.isSafeInteger(arity)) this.fail(arityToken, 'Bad arity')
    this.expect('.')
    const signature = `${name}/${arity}`
    if (!target.includes(signature)) target.push(signature)
  }

  private parseLiteral(): Literal {
    if (this.accept('not')) {
      return { kind: 'negative', atom: this.parseSingleAtom() }
    }
    const following = this.peek(1).kind
    const startsAtom =
      this.peek().kind === 'symbol' &&
      !COMPARISON_OPERATORS.has(following) &&
      !ARITHMETIC_OPERATORS.has(following)
    if (startsAtom) {
      return { kind: 'positive', atom: this.parseSingleAtom() }
    }
    const left = this.parseExpression()
    const operator = this.next()
    if (!COMPARISON_OPERATORS.has(operator.kind)) {
      this.fail(operator, 'Expected a comparison')
    }
    const right = this.parseExpression()
    return {
      kind: 'comparison',
      operator: operator.kind as ComparisonOperator,
      left,
      right,
    }
  }

  private parseSingleAtom(): Atom {
    const start = this.peek()
    const parsed = this.parseAtom()
    if (parsed.pooled) this.fail(start, 'Pools are only supported in facts')
    const atom = parsed.atoms[0]
    assert(parsed.atoms.length === 1, 'An atom without pools is one atom')
    assert(atom !== undefined)
    return atom
  }

  // `member(a, (x; y))` stands for `member(a, x)` and `member(a, y)`.
  private parseAtom(): { atoms: Atom[]; pooled: boolean } {
    const name = this.expect('symbol').text
    let argumentLists: Term[][] = [[]]
    let pooled = false
    if (this.accept('(')) {
      do {
        const alternatives = this.parseArgument()
        pooled = pooled || alternatives.pooled
        const atomCount = argumentLists.length * alternatives.terms.length
        if (atomCount > POOL_ATOMS_MAX) {
          this.fail(this.peek(), 'Pools expand to too many facts')
        }
        argumentLists = argumentLists.flatMap((list) =>
          alternatives.terms.map((term) => [...list, term]),
        )
      } while (this.accept(','))
      this.expect(')')
    }
    const atoms = argumentLists.map((args) => ({
      predicate: `${name}/${args.length}`,
      args,
    }))
    return { atoms, pooled }
  }

  private parseArgument(): { terms: Term[]; pooled: boolean } {
    if (!this.accept('(')) return { terms: [this.parseTerm()], pooled: false }
    const terms: Term[] = []
    do {
      terms.push(this.parseTerm())
    } while (this.accept(';'))
    this.expect(')')
    return { terms, pooled: true }
  }

  private parseExpression(): Expression {
    const left = this.parseTerm()
    if (!ARITHMETIC_OPERATORS.has(this.peek().kind)) {
      return { kind: 'term', term: left }
    }
    const operator = this.next().kind as ArithmeticOperator
    const right = this.parseTerm()
    const extra = this.peek()
    if (ARITHMETIC_OPERATORS.has(extra.kind)) {
      this.fail(
        extra,
        'Only one arithmetic operator per expression is supported',
      )
    }
    return { kind: 'arithmetic', operator, left, right }
  }

  private parseTerm(): Term {
    const token = this.next()
    if (token.kind === 'variable') return { kind: 'variable', name: token.text }
    if (token.kind === 'anonymous') return { kind: 'anonymous' }
    if (token.kind === 'number') return this.numberTerm(token, 1)
    if (token.kind === '-' && this.peek().kind === 'number') {
      return this.numberTerm(this.next(), -1)
    }
    const isConstant =
      token.kind === 'symbol' || token.kind === 'string' || token.kind === '()'
    if (!isConstant) this.fail(token, 'Expected a term')
    if (this.peek().kind === '(') {
      this.fail(token, 'Function terms are not supported')
    }
    return { kind: 'constant', value: token.text }
  }

  private numberTerm(token: Token, sign: 1 | -1): Term {
    const value = sign * Number(token.text)
    if (!Number.isSafeInteger(value)) this.fail(token, 'Integer is too large')
    return { kind: 'constant', value }
  }

  private next(): Token {
    const token = this.peek()
    if (token.kind !== 'end') this.position++
    return token
  }

  private accept(kind: string): boolean {
    if (this.peek().kind !== kind) return false
    this.position++
    return true
  }

  private expect(kind: string): Token {
    const token = this.peek()
    if (token.kind !== kind) this.fail(token, `Expected "${kind}"`)
    this.position++
    return token
  }

  private fail(token: Token, reason: string): never {
    throw new Error(`${reason} at ${locate(this.source, token.offset)}`)
  }
}
