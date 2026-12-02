import { assert } from '@l2beat/shared-pure'
import type { Native } from './evaluate'
import type { Constant } from './syntax'
import { Chain, type ChainStep, sameValue, type Value } from './values'

// Every chain of act edges that visits no address twice. Chains are listed in
// full, not just reachability, because each one is shown as its own "via". A
// richly connected graph can have exponentially many, so the steps stored are
// capped and exceeding it fails the model rather than dropping chains. The
// largest project has 126 chains of 311 steps in total (December 2026).
const STEPS_MAX = 200_000

// actEdge(Receiver, Via, Delay, Condition): Receiver can do whatever Via can,
// after Delay. actChain(Receiver, Holder, ChainDelay, Chain) follows those
// edges from Receiver to Holder, summing delays. Recursive rules could not
// express "visits no address twice" without function terms, and a cycle such
// as two contracts that can act through each other would make them run
// forever.
export const actChain: Native = {
  input: 'actEdge/4',
  compute: computeActChains,
}

interface Edge {
  receiver: Constant
  step: ChainStep
}

interface OpenChain {
  start: Constant
  steps: ChainStep[]
  delay: number
}

function computeActChains(
  edgeTuples: readonly (readonly Value[])[],
): Value[][] {
  const edgesFrom = new Map<Value, Edge[]>()
  const pending: OpenChain[] = []
  let stepCount = 0
  for (const tuple of edgeTuples) {
    const edge = parseEdge(tuple)
    const edges = edgesFrom.get(edge.receiver) ?? []
    edges.push(edge)
    edgesFrom.set(edge.receiver, edges)
    if (!sameValue(edge.receiver, edge.step.via)) {
      stepCount++
      assertStepBudget(stepCount)
      pending.push({
        start: edge.receiver,
        steps: [edge.step],
        delay: edge.step.delay,
      })
    }
  }

  const chains: Value[][] = []
  while (pending.length > 0) {
    const partial = pending.pop()
    assert(partial !== undefined)
    const last = partial.steps[partial.steps.length - 1]
    assert(last !== undefined, 'A partial chain has at least one step')
    chains.push([
      partial.start,
      last.via,
      partial.delay,
      new Chain(partial.steps),
    ])
    for (const edge of edgesFrom.get(last.via) ?? []) {
      if (visits(partial, edge.step.via)) continue
      const delay = partial.delay + edge.step.delay
      if (!Number.isSafeInteger(delay)) {
        throw new Error(`Act chain delay overflows at ${String(edge.step.via)}`)
      }
      stepCount += partial.steps.length + 1
      assertStepBudget(stepCount)
      pending.push({
        start: partial.start,
        steps: [...partial.steps, edge.step],
        delay,
      })
    }
  }
  return chains
}

function assertStepBudget(stepCount: number): void {
  if (stepCount > STEPS_MAX) {
    throw new Error(
      `Act chains need more than ${STEPS_MAX} steps, listing every route would use too much memory`,
    )
  }
}

function parseEdge(tuple: readonly Value[]): Edge {
  const [receiver, via, delay, condition] = tuple
  assert(tuple.length === 4, 'actEdge has four arguments')
  assert(receiver !== undefined && !(receiver instanceof Chain))
  assert(via !== undefined && !(via instanceof Chain))
  assert(condition !== undefined && !(condition instanceof Chain))
  if (typeof delay !== 'number') {
    throw new Error(
      `actEdge delay must be a number, got ${String(delay)} for ${receiver} acting via ${via}`,
    )
  }
  return { receiver, step: { via, delay, condition } }
}

function visits(partial: OpenChain, address: Constant): boolean {
  if (sameValue(partial.start, address)) return true
  return partial.steps.some((step) => sameValue(step.via, address))
}
