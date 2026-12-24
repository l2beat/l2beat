import { v } from '@l2beat/validate'

/**
 * A rule as it is written in `rules/`. The field names are Kibana's, so a file
 * reads like the rule's API payload. Two things differ: fields Kibana fills in
 * by itself are left out, and an ES|QL query is a list of lines.
 */
export type RuleFile = v.infer<typeof RuleFile>
export const RuleFile = v.strictObject({
  id: v.string(),
  name: v.string(),
  enabled: v.boolean(),
  tags: v.array(v.string()),
  rule_type_id: v.enum(['.es-query', '.index-threshold']),
  consumer: v.string(),
  schedule: v.strictObject({ interval: v.string() }),
  alert_delay: v.strictObject({ active: v.number() }).optional(),
  params: v.record(v.string(), v.unknown()),
})

/** The part of Kibana's answer for a rule that we read. */
export type KibanaRule = v.infer<typeof KibanaRule>
export const KibanaRule = v.object({
  id: v.string(),
  name: v.string(),
  enabled: v.boolean(),
  tags: v.array(v.string()),
  rule_type_id: v.string(),
  consumer: v.string(),
  schedule: v.object({ interval: v.string() }),
  alert_delay: v.union([v.object({ active: v.number() }), v.null()]).optional(),
  params: v.record(v.string(), v.unknown()),
  actions: v.array(v.unknown()),
  throttle: v.union([v.string(), v.null()]).optional(),
  notify_when: v.union([v.string(), v.null()]).optional(),
  flapping: v.unknown().optional(),
  last_run: v
    .union([
      v.object({
        outcome: v.string(),
        outcome_msg: v.union([v.array(v.string()), v.null()]).optional(),
      }),
      v.null(),
    ])
    .optional(),
})

/**
 * Why Kibana could not run an enabled rule the last time it tried, if it
 * could not. A rule runs with the API key that last wrote it, so this is how
 * a key that was deleted or cannot read the rule's index shows up.
 */
export function getRunFailure(rule: KibanaRule): string | undefined {
  if (rule.enabled && rule.last_run?.outcome === 'failed') {
    return rule.last_run.outcome_msg?.join(' ') || 'Kibana gives no reason.'
  }
}

export function toRuleFile(rule: KibanaRule): RuleFile {
  // A rule file has no place for these, so a rule that uses one cannot be
  // written down without losing it. Actions also name connectors, which hold
  // webhook URLs.
  const unsupported = [
    rule.actions.length > 0 && 'actions',
    rule.throttle != null && 'throttle',
    rule.notify_when != null && 'notify_when',
    rule.flapping != null && 'flapping',
  ].filter((x) => x !== false)
  if (unsupported.length > 0) {
    throw new Error('Rule uses a setting that rule files do not support', {
      cause: { rule: rule.name, unsupported },
    })
  }

  const esql = readEsql(rule.params)
  if (esql !== undefined && typeof esql !== 'string') {
    throw new Error('ES|QL query from Kibana is not a string', {
      cause: { rule: rule.name },
    })
  }

  return RuleFile.parse({
    id: rule.id,
    name: rule.name,
    enabled: rule.enabled,
    tags: rule.tags,
    rule_type_id: rule.rule_type_id,
    consumer: rule.consumer,
    schedule: { interval: rule.schedule.interval },
    ...(rule.alert_delay && {
      alert_delay: { active: rule.alert_delay.active },
    }),
    params:
      esql === undefined
        ? rule.params
        : withEsql(rule.params, esql.split('\n')),
  })
}

/** What Kibana takes when a rule is created. */
export function toCreateBody(rule: RuleFile) {
  return {
    ...toUpdateBody(rule),
    enabled: rule.enabled,
    rule_type_id: rule.rule_type_id,
    consumer: rule.consumer,
  }
}

/** What Kibana takes for a rule it has. The rest of a rule cannot change. */
export function toUpdateBody(rule: RuleFile) {
  const esql = getEsql(rule)
  return {
    name: rule.name,
    tags: rule.tags,
    schedule: rule.schedule,
    ...(rule.alert_delay && { alert_delay: rule.alert_delay }),
    params: esql === undefined ? rule.params : withEsql(rule.params, esql),
    actions: [],
  }
}

/** The ES|QL query of a rule as one string, if it has one. */
export function getEsql(rule: RuleFile): string | undefined {
  const lines = readEsql(rule.params)
  if (lines === undefined) {
    return undefined
  }
  if (!Array.isArray(lines) || lines.some((x) => typeof x !== 'string')) {
    throw new Error('ES|QL query has to be a list of lines', {
      cause: { rule: rule.name },
    })
  }
  return lines.join('\n')
}

function readEsql(params: Record<string, unknown>): unknown {
  return (params.esqlQuery as { esql?: unknown } | undefined)?.esql
}

function withEsql(
  params: Record<string, unknown>,
  esql: unknown,
): Record<string, unknown> {
  return { ...params, esqlQuery: { ...(params.esqlQuery as object), esql } }
}
