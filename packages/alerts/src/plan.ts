import type { RuleFile } from './RuleFile'

/**
 * `update` changes everything but `enabled`, which Kibana switches with a
 * request of its own: `setEnabled`. They are two steps, so a run that stops
 * between them leaves a state the next run can finish.
 */
export type Step = {
  type: 'create' | 'update' | 'setEnabled' | 'delete'
  rule: RuleFile
}

export interface Conflict {
  rule: RuleFile
  reason: string
}

export interface Plan {
  steps: Step[]
  /** Changes that are not made, because they would undo someone's work. */
  conflicts: Conflict[]
}

/**
 * Decides what to change in Kibana for the rule files a change touched.
 *
 * `before` and `after` are those files on each side of the change, and `live`
 * is what Kibana has. Only rules the change touched are considered, and only
 * when Kibana still has what the repo had before: a rule that someone edited
 * in Kibana in the meantime is reported and left alone.
 */
export function planChanges(input: {
  before: RuleFile[]
  after: RuleFile[]
  live: RuleFile[]
  kibanaOnly: Set<string>
}): Plan {
  const before = byId(input.before)
  const after = byId(input.after)
  const live = byId(input.live)

  const plan: Plan = { steps: [], conflicts: [] }
  for (const id of new Set([...before.keys(), ...after.keys()])) {
    const [was, is, now] = [before.get(id), after.get(id), live.get(id)]

    if (is === undefined) {
      // The file is gone. A rule that moved to kibana-only.json stays.
      if (was === undefined || now === undefined || input.kibanaOnly.has(id)) {
        continue
      }
      if (isSameRule(now, was)) {
        plan.steps.push({ type: 'delete', rule: was })
      } else {
        plan.conflicts.push({ rule: was, reason: EDITED_IN_KIBANA })
      }
    } else if (now === undefined) {
      if (was === undefined) {
        plan.steps.push({ type: 'create', rule: is })
      } else {
        plan.conflicts.push({ rule: is, reason: 'Kibana no longer has it.' })
      }
    } else if (was === undefined) {
      if (!isSameRule(now, is)) {
        plan.conflicts.push({
          rule: is,
          reason: 'Kibana already has a different rule with this id.',
        })
      }
    } else {
      const definition = merge(
        withoutEnabled(was),
        withoutEnabled(is),
        withoutEnabled(now),
      )
      const enabled = merge(was.enabled, is.enabled, now.enabled)

      if (definition === 'edited' || enabled === 'edited') {
        plan.conflicts.push({ rule: is, reason: EDITED_IN_KIBANA })
      } else if (
        is.rule_type_id !== now.rule_type_id ||
        is.consumer !== now.consumer
      ) {
        plan.conflicts.push({
          rule: is,
          reason:
            'Kibana cannot change rule_type_id or consumer of a rule. Remove this file and add the rule under a new id.',
        })
      } else {
        if (definition === 'apply') {
          plan.steps.push({ type: 'update', rule: is })
        }
        if (enabled === 'apply') {
          plan.steps.push({ type: 'setEnabled', rule: is })
        }
      }
    }
  }
  return plan
}

const EDITED_IN_KIBANA =
  'It was changed in Kibana since the repo last matched it. Run `pnpm pull` to take that change, then change the file again.'

/**
 * What to do with one part of a rule: nothing when Kibana has what the repo
 * wants, apply it when Kibana still has what the repo had, and otherwise
 * someone edited that part in Kibana.
 */
function merge(
  was: unknown,
  is: unknown,
  now: unknown,
): 'done' | 'apply' | 'edited' {
  if (canonical(now) === canonical(is)) {
    return 'done'
  }
  return canonical(now) === canonical(was) ? 'apply' : 'edited'
}

function withoutEnabled({ enabled: _, ...definition }: RuleFile) {
  return definition
}

export function isSameRule(a: RuleFile, b: RuleFile): boolean {
  return canonical(a) === canonical(b)
}

/** JSON with object keys in order, so the order of keys does not count. */
function canonical(value: unknown): string {
  return JSON.stringify(value, (_, x) =>
    typeof x === 'object' && x !== null && !Array.isArray(x)
      ? Object.fromEntries(
          Object.entries(x)
            .filter(([, v]) => v !== undefined)
            .sort(([a], [b]) => (a < b ? -1 : 1)),
        )
      : x,
  )
}

function byId(rules: RuleFile[]): Map<string, RuleFile> {
  return new Map(rules.map((x) => [x.id, x]))
}
