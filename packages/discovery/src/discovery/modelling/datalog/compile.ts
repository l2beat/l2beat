import { assert } from '@l2beat/shared-pure'
import {
  type ArithmeticOperator,
  type Atom,
  type ComparisonOperator,
  type Constant,
  type Expression,
  type Literal,
  locate,
  type Program,
  type Rule,
  type Term,
} from './syntax'

// A bound operand: a constant, or a variable slot filled by an earlier step.
export type Operand =
  | { kind: 'constant'; value: Constant }
  | { kind: 'slot'; slot: number }

export type CompiledExpression =
  | { kind: 'operand'; operand: Operand }
  | {
      kind: 'arithmetic'
      operator: ArithmeticOperator
      left: Operand
      right: Operand
    }

// The positions of an atom known before its step runs, and their values.
export interface Lookup {
  predicate: string
  positions: number[]
  operands: Operand[]
}

export type Step =
  | {
      kind: 'join'
      lookup: Lookup
      bindings: { position: number; slot: number }[]
    }
  | { kind: 'absent'; lookup: Lookup }
  | { kind: 'assign'; slot: number; expression: CompiledExpression }
  | {
      kind: 'compare'
      operator: ComparisonOperator
      left: CompiledExpression
      right: CompiledExpression
    }

export interface CompiledRule {
  predicate: string
  slotCount: number
  steps: Step[]
  head: Operand[]
  location: () => string
}

// Every literal reads only variables bound before it, so the body runs left
// to right as joins and filters. Literals that are not ready yet wait for the
// positive atoms after them.
export function compileRule(rule: Rule, source: string): CompiledRule {
  const location = () => locate(source, rule.offset)
  const slots = new Map<string, number>()
  const pending = [...rule.body]
  const steps: Step[] = []
  while (pending.length > 0) {
    const index = pending.findIndex((literal) => isReady(literal, slots))
    if (index === -1) {
      throw new Error(
        `Unsafe rule, a variable is never bound by a positive atom at ${location()}`,
      )
    }
    const [literal] = pending.splice(index, 1)
    assert(literal !== undefined)
    steps.push(compileLiteral(literal, slots))
  }
  const head = rule.head.args.map((term) => {
    const operand = boundOperand(term, slots)
    if (operand === undefined) {
      throw new Error(
        `Unsafe rule, a head variable is not bound in the body at ${location()}`,
      )
    }
    return operand
  })
  return {
    predicate: rule.head.predicate,
    slotCount: slots.size,
    steps,
    head,
    location,
  }
}

function isReady(literal: Literal, slots: Map<string, number>): boolean {
  if (literal.kind === 'positive') return true
  if (literal.kind === 'negative') {
    return literal.atom.args.every(
      (term) =>
        term.kind === 'anonymous' || boundOperand(term, slots) !== undefined,
    )
  }
  const leftBound = isBoundExpression(literal.left, slots)
  const rightBound = isBoundExpression(literal.right, slots)
  if (leftBound && rightBound) return true
  if (literal.operator !== '=' && literal.operator !== '==') return false
  if (leftBound) return isFreeVariable(literal.right, slots)
  if (rightBound) return isFreeVariable(literal.left, slots)
  return false
}

function compileLiteral(literal: Literal, slots: Map<string, number>): Step {
  if (literal.kind === 'positive') return compileJoin(literal.atom, slots)
  if (literal.kind === 'negative') {
    return { kind: 'absent', lookup: compileLookup(literal.atom, slots) }
  }
  const leftBound = isBoundExpression(literal.left, slots)
  const rightBound = isBoundExpression(literal.right, slots)
  if (leftBound && rightBound) {
    return {
      kind: 'compare',
      operator: literal.operator,
      left: compileExpression(literal.left, slots),
      right: compileExpression(literal.right, slots),
    }
  }
  const target = leftBound ? literal.right : literal.left
  const expression = compileExpression(
    leftBound ? literal.left : literal.right,
    slots,
  )
  assert(target.kind === 'term' && target.term.kind === 'variable')
  return {
    kind: 'assign',
    slot: allocateSlot(target.term.name, slots),
    expression,
  }
}

function compileJoin(atom: Atom, slots: Map<string, number>): Step {
  // The lookup is fixed before any slot is allocated, so in p(X, X) with a
  // fresh X both positions bind the same slot and the second checks the first.
  const lookup = compileLookup(atom, slots)
  const bindings: { position: number; slot: number }[] = []
  atom.args.forEach((term, position) => {
    if (term.kind !== 'variable' || lookup.positions.includes(position)) return
    bindings.push({ position, slot: allocateSlot(term.name, slots) })
  })
  return { kind: 'join', lookup, bindings }
}

function compileLookup(atom: Atom, slots: Map<string, number>): Lookup {
  const positions: number[] = []
  const operands: Operand[] = []
  atom.args.forEach((term, position) => {
    const operand = boundOperand(term, slots)
    if (operand === undefined) return
    positions.push(position)
    operands.push(operand)
  })
  return { predicate: atom.predicate, positions, operands }
}

function compileExpression(
  expression: Expression,
  slots: Map<string, number>,
): CompiledExpression {
  if (expression.kind === 'term') {
    return { kind: 'operand', operand: requireBound(expression.term, slots) }
  }
  return {
    kind: 'arithmetic',
    operator: expression.operator,
    left: requireBound(expression.left, slots),
    right: requireBound(expression.right, slots),
  }
}

function requireBound(term: Term, slots: Map<string, number>): Operand {
  const operand = boundOperand(term, slots)
  assert(operand !== undefined, 'Planning only compiles bound expressions')
  return operand
}

function boundOperand(
  term: Term,
  slots: Map<string, number>,
): Operand | undefined {
  if (term.kind === 'constant') return { kind: 'constant', value: term.value }
  if (term.kind === 'anonymous') return undefined
  const slot = slots.get(term.name)
  return slot === undefined ? undefined : { kind: 'slot', slot }
}

function isBoundExpression(
  expression: Expression,
  slots: Map<string, number>,
): boolean {
  if (expression.kind === 'term') {
    return boundOperand(expression.term, slots) !== undefined
  }
  return (
    boundOperand(expression.left, slots) !== undefined &&
    boundOperand(expression.right, slots) !== undefined
  )
}

function isFreeVariable(
  expression: Expression,
  slots: Map<string, number>,
): boolean {
  return (
    expression.kind === 'term' &&
    expression.term.kind === 'variable' &&
    !slots.has(expression.term.name)
  )
}

function allocateSlot(name: string, slots: Map<string, number>): number {
  const existing = slots.get(name)
  if (existing !== undefined) return existing
  slots.set(name, slots.size)
  return slots.size - 1
}

// Predicates in the order they can be computed: everything a predicate reads
// is complete before its rules run. A cycle (recursion) is rejected, which is
// what makes every program terminate.
export function orderPredicates(
  program: Program,
  nativeInputs: ReadonlyMap<string, string>,
): string[] {
  const readers = new Map<string, Set<string>>()
  const pendingInputs = new Map<string, number>()
  const addEdge = (from: string, to: string) => {
    const targets = readers.get(from) ?? new Set<string>()
    readers.set(from, targets)
    if (targets.has(to)) return
    targets.add(to)
    pendingInputs.set(to, (pendingInputs.get(to) ?? 0) + 1)
  }
  for (const predicate of [...program.defined, ...nativeInputs.keys()]) {
    pendingInputs.set(predicate, pendingInputs.get(predicate) ?? 0)
  }
  for (const rule of program.rules) {
    const head = rule.head.predicate
    if (nativeInputs.has(head)) {
      throw new Error(
        `Built-in ${head} cannot be derived by rules at ${locate(program.source, rule.offset)}`,
      )
    }
    pendingInputs.set(head, pendingInputs.get(head) ?? 0)
  }
  for (const rule of program.rules) {
    for (const literal of rule.body) {
      if (literal.kind === 'comparison') continue
      assertDerivable(literal.atom.predicate, pendingInputs, program, rule)
      addEdge(literal.atom.predicate, rule.head.predicate)
    }
  }
  for (const [output, input] of nativeInputs) {
    assertDerivable(input, pendingInputs, program, undefined)
    addEdge(input, output)
  }
  return sortTopologically(readers, pendingInputs)
}

function assertDerivable(
  predicate: string,
  known: ReadonlyMap<string, number>,
  program: Program,
  rule: Rule | undefined,
): void {
  if (known.has(predicate)) return
  const where =
    rule === undefined ? 'a built-in' : locate(program.source, rule.offset)
  throw new Error(
    `${predicate} is never derived, declare it with "#defined ${predicate}." if it may be empty, at ${where}`,
  )
}

function sortTopologically(
  readers: ReadonlyMap<string, ReadonlySet<string>>,
  pendingInputs: Map<string, number>,
): string[] {
  const ready = [...pendingInputs]
    .filter(([, count]) => count === 0)
    .map(([p]) => p)
  const order: string[] = []
  while (ready.length > 0) {
    const predicate = ready.pop()
    assert(predicate !== undefined)
    order.push(predicate)
    for (const reader of readers.get(predicate) ?? []) {
      const remaining = (pendingInputs.get(reader) ?? 0) - 1
      pendingInputs.set(reader, remaining)
      if (remaining === 0) ready.push(reader)
    }
  }
  if (order.length !== pendingInputs.size) {
    const cyclic = [...pendingInputs]
      .filter(([, count]) => count > 0)
      .map(([p]) => p)
    throw new Error(
      `Recursive rules are not supported, these predicates are recursive or read a recursive one: ${cyclic.join(', ')}`,
    )
  }
  return order
}
