import { expect } from 'earl'
import { type KibanaRule, toRuleFile } from './RuleFile'

describe(toRuleFile.name, () => {
  it('keeps the definition and drops what Kibana fills in', () => {
    const rule = toRuleFile({
      ...kibanaRule(),
      // @ts-expect-error fields of Kibana's answer that the schema ignores
      updated_by: 'someone',
      execution_status: { status: 'ok' },
    })

    expect(rule).toEqual({
      id: 'rule-1',
      name: '[Test] Rule',
      enabled: true,
      tags: ['test'],
      rule_type_id: '.es-query',
      consumer: 'alerts',
      schedule: { interval: '10m' },
      alert_delay: { active: 3 },
      params: {
        searchType: 'esqlQuery',
        esqlQuery: { esql: ['FROM logs-*', '| WHERE a == 1'] },
        threshold: [0],
      },
    })
  })

  it('leaves out an alert delay the rule does not have', () => {
    const rule = toRuleFile({ ...kibanaRule(), alert_delay: null })

    expect(Object.keys(rule)).not.toInclude('alert_delay')
  })

  it('refuses a rule with actions', () => {
    expect(() =>
      toRuleFile({ ...kibanaRule(), actions: [{ id: 'connector' }] }),
    ).toThrow('Rule uses a setting that rule files do not support')
  })
})

function kibanaRule(): KibanaRule {
  return {
    id: 'rule-1',
    name: '[Test] Rule',
    enabled: true,
    tags: ['test'],
    rule_type_id: '.es-query',
    consumer: 'alerts',
    schedule: { interval: '10m' },
    alert_delay: { active: 3 },
    params: {
      searchType: 'esqlQuery',
      esqlQuery: { esql: 'FROM logs-*\n| WHERE a == 1' },
      threshold: [0],
    },
    actions: [],
    throttle: null,
    notify_when: null,
  }
}
