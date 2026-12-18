import { expect } from 'earl'
import { planChanges } from './plan'
import type { RuleFile } from './RuleFile'

describe(planChanges.name, () => {
  const kibanaOnly = new Set<string>()

  it('does nothing when Kibana already has the new file', () => {
    const { id, ...rest } = rule()
    const plan = planChanges({
      before: [],
      after: [rule()],
      // the same rule, with its keys in another order
      live: [{ ...rest, id }],
      kibanaOnly,
    })

    expect(plan).toEqual({ steps: [], conflicts: [] })
  })

  it('creates a rule that is new in the repo and in Kibana', () => {
    const plan = planChanges({
      before: [],
      after: [rule()],
      live: [],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([{ type: 'create', rule: rule() }])
  })

  it('updates a rule that Kibana still has as the repo had it', () => {
    const after = rule({ schedule: { interval: '5m' }, enabled: false })
    const plan = planChanges({
      before: [rule()],
      after: [after],
      live: [rule()],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([
      { type: 'update', rule: after },
      { type: 'setEnabled', rule: after },
    ])
  })

  it('finishes a change that stopped before the rule was switched off', () => {
    const after = rule({ schedule: { interval: '5m' }, enabled: false })
    const plan = planChanges({
      before: [rule()],
      after: [after],
      live: [rule({ schedule: { interval: '5m' } })],
      kibanaOnly,
    })

    expect(plan).toEqual({
      steps: [{ type: 'setEnabled', rule: after }],
      conflicts: [],
    })
  })

  it('leaves alone a rule that was switched off in Kibana', () => {
    const after = rule({ schedule: { interval: '5m' } })
    const plan = planChanges({
      before: [rule()],
      after: [after],
      live: [rule({ enabled: false })],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([])
    expect(plan.conflicts.map((x) => x.rule)).toEqual([after])
  })

  it('leaves alone a rule that was edited in Kibana in the meantime', () => {
    const after = rule({ schedule: { interval: '5m' } })
    const plan = planChanges({
      before: [rule()],
      after: [after],
      live: [rule({ tags: ['edited-in-kibana'] })],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([])
    expect(plan.conflicts.map((x) => x.rule)).toEqual([after])
  })

  it('reports a rule that differs in Kibana though its file did not change', () => {
    const plan = planChanges({
      before: [rule()],
      after: [rule()],
      live: [rule({ enabled: false })],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([])
    expect(plan.conflicts.map((x) => x.rule)).toEqual([rule()])
  })

  it('refuses a new file whose id belongs to another rule in Kibana', () => {
    const plan = planChanges({
      before: [],
      after: [rule()],
      live: [rule({ name: '[Test] Another rule' })],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([])
    expect(plan.conflicts.length).toEqual(1)
  })

  it('refuses to change the type of a rule', () => {
    const plan = planChanges({
      before: [rule()],
      after: [rule({ rule_type_id: '.index-threshold' })],
      live: [rule()],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([])
    expect(plan.conflicts.length).toEqual(1)
  })

  it('deletes a rule whose file was removed', () => {
    const plan = planChanges({
      before: [rule()],
      after: [],
      live: [rule()],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([{ type: 'delete', rule: rule() }])
  })

  it('keeps a rule whose file was removed after an edit in Kibana', () => {
    const plan = planChanges({
      before: [rule()],
      after: [],
      live: [rule({ tags: ['edited-in-kibana'] })],
      kibanaOnly,
    })

    expect(plan.steps).toEqual([])
    expect(plan.conflicts.length).toEqual(1)
  })

  it('keeps a rule that moved to kibana-only.json', () => {
    const plan = planChanges({
      before: [rule()],
      after: [],
      live: [rule()],
      kibanaOnly: new Set(['a']),
    })

    expect(plan).toEqual({ steps: [], conflicts: [] })
  })

  it('treats a moved file as the same rule', () => {
    // git reports a moved file as one removed and one added
    const plan = planChanges({
      before: [rule()],
      after: [rule()],
      live: [rule()],
      kibanaOnly,
    })

    expect(plan).toEqual({ steps: [], conflicts: [] })
  })
})

function rule(overrides: Partial<RuleFile> = {}): RuleFile {
  return {
    id: 'a',
    name: '[Test] Rule',
    enabled: true,
    tags: [],
    rule_type_id: '.es-query',
    consumer: 'alerts',
    schedule: { interval: '10m' },
    params: { threshold: [0] },
    ...overrides,
  }
}
