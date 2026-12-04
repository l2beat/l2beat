import { expect } from 'earl'
import { actChain } from './actChain'
import { evaluateProgram, type Native } from './evaluate'
import { formatValue } from './values'

// Each test evaluates a small program and reads the derived relations back as
// text. The rejections matter as much as the results: anything the engine
// does not support must fail loudly, never be ignored.
describe(evaluateProgram.name, () => {
  it('joins, negates, assigns and expands pools', () => {
    const facts = run(`
      member(safe, (alice; bob)).
      threshold(safe, 2).
      delay(alice, 5).
      blocked(bob).
      signer(Safe, Who, Total) :-
        member(Safe, Who),
        not blocked(Who),
        delay(Who, Delay),
        threshold(Safe, T),
        Total = Delay * T.
      #show signer/3.
    `)
    expect(facts).toEqual(['signer(safe,alice,10)'])
  })

  it('treats _ in a negated atom as "any value"', () => {
    const facts = run(`
      #defined condition/2.
      permission(a). permission(b).
      condition(b, "x").
      unconditional(P) :- permission(P), not condition(P, _).
      #show unconditional/1.
    `)
    expect(facts).toEqual(['unconditional(a)'])
  })

  // Checked against clingo-wasm 0.6.0, which this engine replaced.
  it('orders values as Clingo does', () => {
    const facts = run(`
      msig(known, 2). msig(unknown, nil).
      independent(M) :- msig(M, T), T > 1.
      ordered(numberBeforeUnit) :- 1 < ().
      ordered(unitBeforeSymbol) :- () < nil.
      ordered(symbolBeforeString) :- nil < "s".
      ordered(stringsAlphabetically) :- "abc" < "abd".
      ordered(stringsDecoded) :- "a\\nb" < "a b".
      ordered(quoteDecoded) :- "\\"A" < "A".
      ordered(stringsAsUtf8) :- "\uE000" < "😀".
      #show independent/1.
      #show ordered/1.
    `)
    expect(facts).toEqual([
      'independent(known)',
      'independent(unknown)',
      'ordered(numberBeforeUnit)',
      'ordered(unitBeforeSymbol)',
      'ordered(symbolBeforeString)',
      'ordered(stringsAlphabetically)',
      'ordered(stringsDecoded)',
      'ordered(quoteDecoded)',
      'ordered(stringsAsUtf8)',
    ])
  })

  it('checks an atom that binds nothing new once, not once per match', () => {
    const rows = Array.from({ length: 500 }, (_, i) => i).join('; ')
    const facts = run(`
      outer((${rows})).
      inner((${rows})).
      out(X) :- outer(X), inner(_), X < 2.
      #show out/1.
    `)
    expect(facts).toEqual(['out(0)', 'out(1)'])
  })

  it('binds a variable repeated in one atom to one value', () => {
    const facts = run(`
      edge(a, a). edge(a, b).
      loop(X) :- edge(X, X).
      #show loop/1.
    `)
    expect(facts).toEqual(['loop(a)'])
  })

  it('reads _name as a constant and _Name as a variable, as Clingo does', () => {
    const facts = run(`
      actual(other).
      guarded(yes) :- actual(_expected).
      any(X) :- actual(_X), X = 1.
      #show guarded/1.
      #show any/1.
    `)
    expect(facts).toEqual(['any(1)'])
  })

  it('shows a predicate once however often #show names it', () => {
    expect(run('p(1). #show p/1. #show p/1.')).toEqual(['p(1)'])
  })

  const expectedErrors = {
    recursion: 'Recursive rules are not supported',
    'negation through itself': 'Recursive rules are not supported',
    'a function term': 'Function terms are not supported',
    'a choice rule': 'Unexpected character',
    'an integrity constraint': 'Integrity constraints are not supported',
    'an aggregate': 'Unexpected character',
    'a pool in a rule': 'Pools are only supported in facts',
    'two arithmetic operators': 'Only one arithmetic operator',
    'an unsafe rule': 'a variable is never bound',
    'an unbound head variable': 'a head variable is not bound',
    'a predicate nothing derives': 'typo/1 is never derived',
    'a #show of nothing': '#show q/1 names a predicate',
    'an unsupported directive': 'Directive #const is not supported',
    'an escape Clingo does not have': 'Unexpected character',
    'an identifier without a letter': 'Expected a term',
    'a block comment': 'Unexpected character',
  }

  for (const [construct, source] of [
    ['recursion', 'e(a, b). t(X, Y) :- e(X, Y). t(X, Z) :- t(X, Y), e(Y, Z).'],
    ['negation through itself', 'p :- not q. q :- not p.'],
    ['a function term', 'p(f(1)).'],
    ['a choice rule', '{ a }.'],
    ['an integrity constraint', ':- a.'],
    ['an aggregate', 'p(N) :- N = #count { X : q(X) }.'],
    ['a pool in a rule', 'q(1). p((1; 2)) :- q(1).'],
    ['two arithmetic operators', 'q(1). p(X) :- q(Y), X = Y + 1 + 1.'],
    ['an unsafe rule', '#defined r/1. q(1). p(X) :- q(Y), not r(X).'],
    ['an unbound head variable', 'q(1). p(X) :- q(Y).'],
    ['a predicate nothing derives', 'p(X) :- typo(X).'],
    ['a #show of nothing', 'p(1). #show q/1.'],
    ['an unsupported directive', '#const n = 1.'],
    ['an escape Clingo does not have', 'p("a\\qb").'],
    ['an identifier without a letter', 'p(_1).'],
    ['a block comment', 'p(1). %* off *% p(2).'],
  ] as const) {
    it(`rejects ${construct}`, () => {
      expect(() => run(source)).toThrow(expectedErrors[construct])
    })
  }

  it('rejects arithmetic on a non-number rather than dropping the fact', () => {
    expect(() => run('d(nil). p(X) :- d(Y), X = Y + 1.')).toThrow(
      'Arithmetic on a non-number',
    )
  })

  it('rejects integer overflow', () => {
    expect(() => run('d(9007199254740991). p(X) :- d(Y), X = Y + 1.')).toThrow(
      'Integer overflow',
    )
  })

  it('points at the line of a syntax error', () => {
    expect(() => run('a(1).\nb(2) :- a(1)\nc(3).')).toThrow('line 3')
  })
})

describe('actChain', () => {
  const natives: ReadonlyMap<string, Native> = new Map([
    ['actChain/4', actChain],
  ])

  it('lists every route with its steps and summed delay', () => {
    const facts = run(
      `
      actEdge(eoa, safe, 0, nil).
      actEdge(safe, timelock, 7, nil).
      actEdge(eoa, timelock, 3, "only cancel").
      #show actChain/4.
    `,
      natives,
    )
    expect(facts.sort()).toEqual([
      'actChain(eoa,safe,0,[tuple(safe,"act",0,nil)])',
      'actChain(eoa,timelock,3,[tuple(timelock,"act",3,"only cancel")])',
      'actChain(eoa,timelock,7,[tuple(safe,"act",0,nil),tuple(timelock,"act",7,nil)])',
      'actChain(safe,timelock,7,[tuple(timelock,"act",7,nil)])',
    ])
  })

  // Clingo built ever-longer lists on this program until it ran out of memory.
  it('ends on a cycle with routes that visit no address twice', () => {
    const facts = run(
      `
      actEdge(a, b, 1, nil).
      actEdge(b, a, 1, nil).
      actEdge(a, a, 0, nil).
      #show actChain/4.
    `,
      natives,
    )
    expect(facts.sort()).toEqual([
      'actChain(a,b,1,[tuple(b,"act",1,nil)])',
      'actChain(b,a,1,[tuple(a,"act",1,nil)])',
    ])
  })

  it('fails instead of dropping routes when there are too many', () => {
    const nodes = Array.from({ length: 9 }, (_, i) => `n${i}`)
    const edges = nodes.flatMap((from) =>
      nodes
        .filter((to) => to !== from)
        .map((to) => `actEdge(${from}, ${to}, 0, nil).`),
    )
    expect(() => run(edges.join('\n'), natives)).toThrow(
      'Act chains need more than',
    )
  })

  it('cannot be derived by rules', () => {
    expect(() =>
      run('actEdge(a, b, 0, nil). actChain(a, b, 0, nil).', natives),
    ).toThrow('Built-in actChain/4')
  })
})

function run(
  source: string,
  natives: ReadonlyMap<string, Native> = new Map(),
): string[] {
  const model = evaluateProgram(source, natives)
  return model.shown.flatMap((predicate) => {
    const atom = predicate.slice(0, predicate.lastIndexOf('/'))
    const relation = model.relations.get(predicate)
    return (relation?.tuples ?? []).map(
      (tuple) => `${atom}(${tuple.map(formatValue).join(',')})`,
    )
  })
}
