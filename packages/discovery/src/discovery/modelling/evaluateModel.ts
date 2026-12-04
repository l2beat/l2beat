import { assert } from '@l2beat/shared-pure'
import { actChain } from './datalog/actChain'
import { evaluateProgram, type Model, type Native } from './datalog/evaluate'
import { Chain, decodeString, formatValue, type Value } from './datalog/values'

export type ModelValue = string | number | undefined | ModelFact[]

export interface ModelFact {
  atom: string
  params: ModelValue[]
}

const NATIVES: ReadonlyMap<string, Native> = new Map([['actChain/4', actChain]])

export function evaluateModel(source: string): Model {
  return evaluateProgram(source, NATIVES)
}

// The #show facts in the shape the permission readers take: `nil` becomes
// undefined, strings lose their quotes and a chain becomes its list of
// tuple(Via, "act", Delay, Condition) steps.
export function shownFacts(model: Model): ModelFact[] {
  const facts: ModelFact[] = []
  for (const predicate of model.shown) {
    const relation = model.relations.get(predicate)
    assert(relation !== undefined, 'Shown predicates are derived')
    const atom = predicate.slice(0, predicate.lastIndexOf('/'))
    for (const tuple of relation.tuples) {
      facts.push({ atom, params: tuple.map(toModelValue) })
    }
  }
  return facts
}

export function formatShownFacts(model: Model): string {
  const lines: string[] = []
  for (const predicate of model.shown) {
    const atom = predicate.slice(0, predicate.lastIndexOf('/'))
    for (const tuple of model.relations.get(predicate)?.tuples ?? []) {
      lines.push(`${atom}(${tuple.map(formatValue).join(',')}).`)
    }
  }
  return lines.join('\n')
}

function toModelValue(value: Value): ModelValue {
  if (value instanceof Chain) {
    return value.steps.map((step) => ({
      atom: 'tuple',
      params: [
        toConstantValue(step.via),
        'act',
        step.delay,
        toConstantValue(step.condition),
      ],
    }))
  }
  return toConstantValue(value)
}

function toConstantValue(value: string | number): string | number | undefined {
  if (typeof value === 'number') return value
  if (value === 'nil') return undefined
  assert(value !== '()', 'Shown facts carry no empty tuples')
  if (!value.startsWith('"')) return value
  return decodeString(value)
}
