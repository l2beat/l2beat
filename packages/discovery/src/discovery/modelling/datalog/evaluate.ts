import { assert } from '@l2beat/shared-pure'
import {
  type CompiledExpression,
  type CompiledRule,
  compileRule,
  type Lookup,
  type Operand,
  orderPredicates,
  type Step,
} from './compile'
import { type ComparisonOperator, type Constant, parseProgram } from './syntax'
import {
  Chain,
  decodeString,
  formatValue,
  sameValue,
  tupleKey,
  type Value,
} from './values'

// A relation the rules can read but that TypeScript computes from another
// relation, such as actChain from actEdge.
export interface Native {
  input: string
  compute: (input: readonly (readonly Value[])[]) => Value[][]
}

export interface Model {
  shown: string[]
  relations: ReadonlyMap<string, Relation>
}

// About 60 times the largest project (16,843 facts, 3,404 bindings in one rule
// across all 258 in December 2026), low enough that a runaway model fails
// before it exhausts memory.
const FACTS_MAX = 1_000_000
const BINDINGS_MAX = 200_000

export function evaluateProgram(
  source: string,
  natives: ReadonlyMap<string, Native>,
): Model {
  const program = parseProgram(source)
  const nativeInputs = new Map([...natives].map(([out, n]) => [out, n.input]))
  const order = orderPredicates(program, nativeInputs)
  const rulesByPredicate = new Map<string, CompiledRule[]>()
  for (const rule of program.rules) {
    const compiled = compileRule(rule, program.source)
    const rules = rulesByPredicate.get(compiled.predicate) ?? []
    rules.push(compiled)
    rulesByPredicate.set(compiled.predicate, rules)
  }

  const relations = new Map<string, Relation>()
  let factCount = 0
  const insert = (relation: Relation, tuple: Value[], predicate: string) => {
    if (!relation.insert(tuple)) return
    factCount++
    if (factCount > FACTS_MAX) {
      throw new Error(
        `Model derives more than ${FACTS_MAX} facts, last was ${predicate}`,
      )
    }
  }
  for (const predicate of order) {
    const relation = new Relation(arityOf(predicate))
    const native = natives.get(predicate)
    if (native !== undefined) {
      const input = relations.get(native.input)
      assert(input !== undefined, 'Inputs are ordered before their readers')
      for (const tuple of native.compute(input.tuples)) {
        insert(relation, tuple, predicate)
      }
    }
    for (const rule of rulesByPredicate.get(predicate) ?? []) {
      for (const tuple of deriveRule(rule, relations)) {
        insert(relation, tuple, predicate)
      }
    }
    relation.freeze()
    relations.set(predicate, relation)
  }
  for (const predicate of program.shown) {
    if (!relations.has(predicate)) {
      throw new Error(
        `#show ${predicate} names a predicate that is never derived`,
      )
    }
  }
  return { shown: program.shown, relations }
}

function arityOf(predicate: string): number {
  const arity = Number(predicate.slice(predicate.lastIndexOf('/') + 1))
  assert(Number.isSafeInteger(arity) && arity >= 0, 'Predicates are name/arity')
  return arity
}

type Environment = (Value | undefined)[]

function deriveRule(
  rule: CompiledRule,
  relations: ReadonlyMap<string, Relation>,
): Value[][] {
  let environments: Environment[] = [new Array(rule.slotCount).fill(undefined)]
  for (const step of rule.steps) {
    environments = applyStep(step, environments, relations, rule)
    if (environments.length === 0) return []
  }
  return environments.map((environment) =>
    rule.head.map((operand) => resolve(operand, environment)),
  )
}

function applyStep(
  step: Step,
  environments: Environment[],
  relations: ReadonlyMap<string, Relation>,
  rule: CompiledRule,
): Environment[] {
  const result: Environment[] = []
  if (step.kind === 'join') {
    const relation = relationOf(step.lookup, relations)
    for (const environment of environments) {
      const matches = relation.lookup(
        step.lookup.positions,
        lookupKey(step.lookup, environment),
      )
      // An atom that binds nothing new only checks that a match exists.
      if (step.bindings.length === 0) {
        if (matches.length > 0) result.push(environment)
        continue
      }
      for (const tuple of matches) {
        const extended = bind(step.bindings, tuple, environment)
        if (extended === undefined) continue
        result.push(extended)
        // Only a join grows the bindings, so checking here bounds every step.
        if (result.length > BINDINGS_MAX) {
          throw new Error(
            `Rule joins more than ${BINDINGS_MAX} bindings at ${rule.location()}`,
          )
        }
      }
    }
  } else if (step.kind === 'absent') {
    const relation = relationOf(step.lookup, relations)
    for (const environment of environments) {
      const matches = relation.lookup(
        step.lookup.positions,
        lookupKey(step.lookup, environment),
      )
      if (matches.length === 0) result.push(environment)
    }
  } else if (step.kind === 'assign') {
    for (const environment of environments) {
      const extended = [...environment]
      extended[step.slot] = evaluate(step.expression, environment, rule)
      result.push(extended)
    }
  } else {
    for (const environment of environments) {
      const left = evaluate(step.left, environment, rule)
      const right = evaluate(step.right, environment, rule)
      if (compare(step.operator, left, right, rule)) result.push(environment)
    }
  }
  return result
}

function bind(
  bindings: readonly { position: number; slot: number }[],
  tuple: readonly Value[],
  environment: Environment,
): Environment | undefined {
  const extended = [...environment]
  for (const { position, slot } of bindings) {
    const value = tuple[position]
    assert(value !== undefined, 'Tuples have the arity of their predicate')
    const existing = extended[slot]
    if (existing === undefined) {
      extended[slot] = value
    } else if (!sameValue(existing, value)) {
      return undefined
    }
  }
  return extended
}

function relationOf(
  lookup: Lookup,
  relations: ReadonlyMap<string, Relation>,
): Relation {
  const relation = relations.get(lookup.predicate)
  assert(
    relation !== undefined,
    'Body predicates are ordered before their readers',
  )
  return relation
}

function lookupKey(lookup: Lookup, environment: Environment): string {
  return tupleKey(
    lookup.operands.map((operand) => resolve(operand, environment)),
  )
}

function resolve(operand: Operand, environment: Environment): Value {
  if (operand.kind === 'constant') return operand.value
  const value = environment[operand.slot]
  assert(value !== undefined, 'Planning binds a slot before it is read')
  return value
}

function evaluate(
  expression: CompiledExpression,
  environment: Environment,
  rule: CompiledRule,
): Value {
  if (expression.kind === 'operand')
    return resolve(expression.operand, environment)
  const left = resolve(expression.left, environment)
  const right = resolve(expression.right, environment)
  // Clingo silently drops a rule instance here, which would make a permission
  // vanish without a trace.
  if (typeof left !== 'number' || typeof right !== 'number') {
    throw new Error(
      `Arithmetic on a non-number (${formatValue(left)} ${expression.operator} ${formatValue(right)}) at ${rule.location()}`,
    )
  }
  let result: number
  if (expression.operator === '+') {
    result = left + right
  } else if (expression.operator === '-') {
    result = left - right
  } else {
    result = left * right
  }
  if (!Number.isSafeInteger(result)) {
    throw new Error(`Integer overflow at ${rule.location()}`)
  }
  return result
}

function compare(
  operator: ComparisonOperator,
  left: Value,
  right: Value,
  rule: CompiledRule,
): boolean {
  if (operator === '=' || operator === '==') return sameValue(left, right)
  if (operator === '!=') return !sameValue(left, right)
  const order = compareOrder(left, right, rule)
  if (operator === '<') return order < 0
  if (operator === '>') return order > 0
  if (operator === '<=') return order <= 0
  assert(operator === '>=', 'Comparison operators are fixed by the parser')
  return order >= 0
}

// Clingo's order: numbers, then (), then symbols, then strings, and text
// alphabetically within a kind. So an unknown threshold (nil) is above 1.
function compareOrder(left: Value, right: Value, rule: CompiledRule): number {
  if (left instanceof Chain || right instanceof Chain) {
    throw new Error(`Ordered comparison on an act chain at ${rule.location()}`)
  }
  const kindOrder = kindRank(left) - kindRank(right)
  if (kindOrder !== 0) return kindOrder
  if (typeof left === 'number' && typeof right === 'number') {
    return left - right
  }
  assert(typeof left === 'string' && typeof right === 'string')
  // Clingo compares the UTF-8 bytes of the decoded text.
  const leftText = left.startsWith('"') ? decodeString(left) : left
  const rightText = right.startsWith('"') ? decodeString(right) : right
  return Buffer.compare(
    Buffer.from(leftText, 'utf8'),
    Buffer.from(rightText, 'utf8'),
  )
}

function kindRank(value: Constant): number {
  if (typeof value === 'number') return 0
  if (value === '()') return 1
  return value.startsWith('"') ? 3 : 2
}

export class Relation {
  readonly tuples: Value[][] = []
  private readonly keys = new Set<string>()
  private readonly indexes = new Map<string, Map<string, Value[][]>>()
  private frozen = false

  constructor(private readonly arity: number) {}

  // Returns whether the tuple is new.
  insert(tuple: Value[]): boolean {
    assert(!this.frozen, 'A relation is complete before anything reads it')
    assert(tuple.length === this.arity, 'A tuple has the arity of its relation')
    const key = tupleKey(tuple)
    if (this.keys.has(key)) return false
    this.keys.add(key)
    this.tuples.push(tuple)
    return true
  }

  freeze(): void {
    this.frozen = true
  }

  lookup(positions: readonly number[], key: string): readonly Value[][] {
    assert(this.frozen, 'A relation is complete before anything reads it')
    const indexName = positions.join(',')
    let index = this.indexes.get(indexName)
    if (index === undefined) {
      index = new Map()
      for (const tuple of this.tuples) {
        // Every tuple has this.arity values, checked on insert.
        const tupleIndexKey = tupleKey(positions.map((p) => tuple[p] as Value))
        const bucket = index.get(tupleIndexKey)
        if (bucket === undefined) index.set(tupleIndexKey, [tuple])
        else bucket.push(tuple)
      }
      this.indexes.set(indexName, index)
    }
    return index.get(key) ?? []
  }
}
