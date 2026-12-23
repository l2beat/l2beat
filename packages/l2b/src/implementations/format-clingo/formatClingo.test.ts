import { expect } from 'earl'
import { formatClingo } from './formatClingo'

describe(formatClingo.name, () => {
  function check(input: string, expected: string, width?: number) {
    const formatted = formatClingo(input, width)
    expect(formatted).toEqual(expected)
    expect(formatClingo(formatted, width)).toEqual(formatted)
  }

  it('flattens short facts, rules, and constraints', () => {
    check(
      'a( 1,2 ).p (X,Y) :- q(X),\nnot r(Y). :-p(A,A).',
      'a(1, 2).\np(X, Y) :- q(X), not r(Y).\n:- p(A, A).\n',
    )
  })

  it('defaults to 120 columns', () => {
    const arg = 'a'.repeat(116)
    check(`f(${arg}).`, `f(${arg}).\n`)
    check(`f(${arg}a).`, `f(\n  ${arg}a\n).\n`)
  })

  it('counts the final period when deciding if arguments fit', () => {
    check('f(a,b).', 'f(a, b).\n', 8)
    check('f(a,b).', 'f(\n  a,\n  b\n).\n', 7)
  })

  it('breaks long rules while fitting each nested group independently', () => {
    check(
      'a(cons(tuple(A,B),nil),C):-foo(A,B),bar(C).',
      'a(\n  cons(tuple(A, B), nil),\n  C\n) :-\n  foo(A, B),\n  bar(C).\n',
      26,
    )
  })

  it('keeps comments attached and preserves paragraph breaks', () => {
    check(
      '% heading\r\np(X):-q(X),% note.\r\nr(X). % end\r\n\r\n\r\na.',
      '% heading\np(X) :-\n  q(X), % note.\n  r(X). % end\n\na.\n',
    )
    check('f(a,% skip )\nb).', 'f(\n  a, % skip )\n  b\n).\n')
    check('%* a.\n%* b. *% c. *%\nf.', '%* a.\n%* b. *% c. *%\nf.\n')
    check('% heading\rq.\nr.', '% heading\rq.\nr.\n')
  })

  it('preserves shebang lines as comments', () => {
    check('#!/usr/bin/env clingo\na( 1 ).', '#!/usr/bin/env clingo\na(1).\n')
    check('a. #! keep this.\nb.', 'a. #! keep this.\nb.\n')
  })

  it('ignores block delimiters inside nested line comments', () => {
    check('%* % ignored *%\n*%\na.', '%* % ignored *%\n*%\na.\n')
    check('%* % ignored %*\n*%\na.', '%* % ignored %*\n*%\na.\n')
    check('%* #! text *%\na.', '%* #! text *%\na.\n')
  })

  it('keeps leading apostrophes on names and variables', () => {
    check("p('name).", "p('name).\n")
    check("p('X):-q('X).", "p('X) :- q('X).\n")
    check("''f('name). #show ''f / 1.", "''f('name).\n#show ''f/1.\n")
  })

  it('preserves escaped strings, punctuation, and spaces inside quotes', () => {
    check('f("a,  \\"%.()", "b\\\\").', 'f("a,  \\"%.()", "b\\\\").\n')
  })

  it('does not split code to fit a trailing comment', () => {
    check('a(1). % long note  ', 'a(1). % long note\n', 8)
    check('p :- q(X), % long note\nr.', 'p :-\n  q(X), % long note\n  r.\n', 10)
  })

  it('keeps @self distinct from an external function named self', () => {
    check('p(@ self(X),@self).', 'p(@ self(X), @self).\n')
  })

  it('keeps @self inside discovery keys before applying filters', () => {
    check('p(&@self:raw).', 'p(&@self:raw).\n')
    check('p(&prefix@self|quote).', 'p(&prefix@self|quote).\n')
    check(
      'p(&@self.key@self:raw|lower|quote|orNil,&@self).',
      'p(&@self.key@self:raw|lower|quote|orNil, &@self).\n',
    )
  })

  it('keeps discovery placeholders, filters and empty tuples intact', () => {
    check(
      'member(@self,&$.foo.bar:raw|lower|quote|orNil):-&$members!=(),X=@self.',
      'member(@self, &$.foo.bar:raw|lower|quote|orNil) :- &$members != (), X = @self.\n',
    )
  })

  it('separates dots from bare discovery field names', () => {
    check('delay(D):-D=&delay .', 'delay(D) :- D = &delay .\n')
    check('p(&$.start .. 10).', 'p(&$.start .. 10).\n')
    check('delay(D):-D=&delay|orNil.', 'delay(D) :- D = &delay|orNil.\n')
  })

  it('preserves substitutions separated from a preceding term', () => {
    check('p(X) :- X = 3 &offset:raw .', 'p(X) :- X = 3 &offset:raw.\n')
    check('p(X):-X=3 &offset .', 'p(X) :- X = 3 &offset .\n')
    check('p(X):-X=(3) &offset|orNil .', 'p(X) :- X = (3) &offset|orNil.\n')
    check('p(3 &offset:raw).', 'p(3 &offset:raw).\n')
    check('p(prefix&1,1&2.key).', 'p(prefix&1, 1&2.key).\n')
    check(
      'p(1&2.foo:raw,1&2..foo:raw,1&2).',
      'p(1&2.foo:raw, 1&2..foo:raw, 1&2).\n',
    )
    check('p(X):-X=3 &1.', 'p(X) :- X = 3 & 1.\n')
    check('a. p :- 3 &1 {a}.', 'a.\np :- 3 &1 { a }.\n')
    check('a. p :- q(X),3 &X {a}.', 'a.\np :- q(X), 3 &X { a }.\n')
  })

  it('keeps adjacent discovery substitutions in the same atom', () => {
    check('p(&prefix:raw&suffix:raw).', 'p(&prefix:raw&suffix:raw).\n')
    check('p(&prefix&suffix).', 'p(&prefix&suffix).\n')
    check(
      'p(@self&prefix:raw&suffix:raw@self).',
      'p(@self&prefix:raw&suffix:raw@self).\n',
    )
    check('p(X):-X=&prefix:raw&suffix .', 'p(X) :- X = &prefix:raw&suffix .\n')
  })

  it('keeps literal prefixes attached to discovery substitutions', () => {
    check(
      'p(owner_@self,owner_&name|lower).',
      'p(owner_@self, owner_&name|lower).\n',
    )
    check(
      'p(owner_@self&name|lower_suffix).',
      'p(owner_@self&name|lower_suffix).\n',
    )
    check('p(owner_&owner,owner_&a.b.).', 'p(owner_&owner, owner_&a.b.).\n')
    check('p(X):-X=owner_&owner .', 'p(X) :- X = owner_&owner .\n')
    check('p(X):-q(Y),X=Y&1.', 'p(X) :- q(Y), X = Y & 1.\n')
  })

  it('preserves the full field key and any text adjoining a filter', () => {
    check('p(&a..b,&a.b.,&.a).', 'p(&a..b, &a.b., &.a).\n')
    check(
      'p(&name|lower_case,&name|lower _case).',
      'p(&name|lower_case, &name|lower _case).\n',
    )
    check('p(&a..b.:raw|lower_suffix).', 'p(&a..b.:raw|lower_suffix).\n')
    expect(() => formatClingo('delay(D) :- D = &delay.')).toThrow()
  })

  it('preserves numeric field references without creating new ones', () => {
    check('p(3&1,3 & 1,3& 1).', 'p(3&1, 3 & 1, 3 & 1).\n')
    check('p(X):-X=3&1 .', 'p(X) :- X = 3&1 .\n')
  })

  it('keeps named substitutions adjacent to digits', () => {
    check('p(1&suffix:raw,1&suffix,3&1).', 'p(1&suffix:raw, 1&suffix, 3&1).\n')
    check('p(12&$.suffix,1&_part).', 'p(12&$.suffix, 1&_part).\n')
    check(
      'p(1&2:raw,1&2part,not&suffix).',
      'p(1&2:raw, 1&2part, not&suffix).\n',
    )
  })

  it('rejects external theory atoms before re-spacing their operators', () => {
    expect(() => formatClingo('p :- &op{a} << 5.')).toThrow()
    expect(() => formatClingo('p :- & op(X) % note\n {a} << 5.')).toThrow()
    expect(() => formatClingo('p :- not &op{a} << 5.')).toThrow()
    expect(() => formatClingo('p :- not&op{a} << 5.')).toThrow()
    check('p(X):-X=-1.', 'p(X) :- X = -1.\n')
  })

  it('accepts explicit discovery fields as aggregate bounds', () => {
    check('a. p :- &limit:raw { a }.', 'a.\np :- &limit:raw { a }.\n')
    check('p:-&$.limit|orNil{a}.', 'p :- &$.limit|orNil { a }.\n')
  })

  it('recognizes bitwise and after an operand', () => {
    check('p(X):-X=7&3&1. q(3&1).', 'p(X) :- X = 7 & 3 & 1.\nq(3&1).\n')
    check('p(X) :- X = 3&1.', 'p(X) :- X = 3 & 1.\n')
    check('p(X) :- X = (1+2)&1.', 'p(X) :- X = (1 + 2) & 1.\n')
    check('p(X) :- X = |-3|&1.', 'p(X) :- X = | -3 | & 1.\n')
    check('p(X) :- X = |&delay|.', 'p(X) :- X = | &delay |.\n')
    check('a | &name|lower.', 'a | &name|lower.\n')
  })

  it('allows bitwise and in aggregate bounds', () => {
    check('a. p :- 3 & 1 { a }.', 'a.\np :- 3 & 1 { a }.\n')
    check('a. p :- 3&1{a}.', 'a.\np :- 3&1 { a }.\n')
    check('a. p :- 3 & (1) { a }.', 'a.\np :- 3 & (1) { a }.\n')
  })

  it('distinguishes predicate signatures, arithmetic, and negation', () => {
    check(
      '#defined p / 1. #show p/1. p(X):-X= -2..2,not -q(X),X/2>= -1.',
      '#defined p/1.\n#show p/1.\np(X) :- X = -2..2, not -q(X), X / 2 >= -1.\n',
    )
    check('#show p/1 % note\n.', '#show p/1 % note\n.\n')
    check('#show 4 / 2 % note\n.', '#show 4 / 2 % note\n.\n')
    check('#show a/b. #show -p / 2.', '#show a / b.\n#show -p/2.\n')
    check('#show p(X):p(A),X=A/2.', '#show p(X) : p(A), X = A / 2.\n')
    check('#show @f(X):p(X).', '#show @f(X) : p(X).\n')
    check('1{a}@f(X).', '1 { a } @f(X).\n')
  })

  it('handles choices, aggregates, pools and weak constraints', () => {
    check(
      'p(a;b). 1{q(X):p(X)}1. n(N):-N=#count{X:q(X)}. :~q(X).[2@1,X]',
      'p(a; b).\n1 { q(X) : p(X) } 1.\nn(N) :- N = #count { X : q(X) }.\n:~ q(X). [2@1, X]\n',
    )
  })

  it('keeps #sum+ and built-in includes intact', () => {
    check(
      '#include <incmode>. a(N):-N=#sum+{X:p(X)}.',
      '#include <incmode>.\na(N) :- N = #sum+ { X : p(X) }.\n',
    )
    check('#include %* note *% <incmode>.', '#include %* note *%\n<incmode>.\n')
  })

  it('keeps an annotation after an intervening comment', () => {
    check('a. :~ a. % note\n[1@1]', 'a.\n:~\n  a. % note\n  [1@1]\n')
  })

  it('handles empty input', () => {
    check(' \n\n', '')
  })

  it('rejects incomplete input and unsupported embedded languages', () => {
    for (const input of [
      'a(',
      'a(].',
      'a',
      'p("a).',
      '%* missing',
      '#script (python)',
    ]) {
      expect(() => formatClingo(input)).toThrow()
    }
  })
})
