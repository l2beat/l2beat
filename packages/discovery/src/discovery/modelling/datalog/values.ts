import { assert } from '@l2beat/shared-pure'
import type { Constant } from './syntax'

export type Value = Constant | Chain

export interface ChainStep {
  via: Constant
  delay: number
  condition: Constant
}

// A route of "act" steps, made only by the actChain built-in. Rules can carry
// and compare it but cannot build or take it apart, so the language needs no
// function terms.
export class Chain {
  readonly key: string

  constructor(readonly steps: readonly ChainStep[]) {
    assert(steps.length > 0, 'A chain has at least one step')
    this.key =
      CHAIN_PREFIX +
      steps
        .map((step) =>
          [valueKey(step.via), step.delay, valueKey(step.condition)].join(
            STEP_FIELD_SEPARATOR,
          ),
        )
        .join(STEP_SEPARATOR)
  }
}

// Program text cannot contain these characters (parseProgram rejects them), so
// keys of different values never collide. Symbols start with a letter, strings
// with a quote and numbers with a digit or a minus.
const CHAIN_PREFIX = '\u0001'
const STEP_FIELD_SEPARATOR = '\u0002'
const STEP_SEPARATOR = '\u0003'
const TUPLE_SEPARATOR = '\u0000'

export function valueKey(value: Value): string {
  if (typeof value === 'number') return String(value)
  if (typeof value === 'string') return value
  return value.key
}

export function tupleKey(values: readonly Value[]): string {
  return values.map(valueKey).join(TUPLE_SEPARATOR)
}

export function sameValue(left: Value, right: Value): boolean {
  if (left === right) return true
  if (left instanceof Chain && right instanceof Chain) {
    return left.key === right.key
  }
  return false
}

export function formatValue(value: Value): string {
  if (!(value instanceof Chain)) return String(value)
  const steps = value.steps.map(
    (step) => `tuple(${step.via},"act",${step.delay},${step.condition})`,
  )
  return `[${steps.join(',')}]`
}

// The text of a string literal, with the only escapes the lexer accepts
// (\", \\ and \n) decoded.
export function decodeString(literal: string): string {
  assert(literal.startsWith('"') && literal.endsWith('"'), 'A string literal')
  return literal
    .slice(1, -1)
    .replace(/\\(.)/g, (_, escaped: string) =>
      escaped === 'n' ? '\n' : escaped,
    )
}
