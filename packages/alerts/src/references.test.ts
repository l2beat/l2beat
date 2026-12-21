import { expect } from 'earl'
import type { RuleFile } from './RuleFile'
import { getReferences } from './references'

describe(getReferences.name, () => {
  it('reads an ES|QL query', () => {
    const rule = esqlRule([
      'FROM l2beat-production-*, l2beat-tvs-production-*',
      '// Look for "Run failed" when this fires',
      '| WHERE message.keyword IN ("Heartbeat", "Metrics")',
      '  AND service.name.keyword NOT IN ("HourlyIndexer", "DailyIndexer")',
      '  AND NOT (service.name.keyword LIKE "BlockActivityIndexer:*"',
      '    OR service.name.keyword LIKE "GasFees*Indexer"',
      '    OR service.name.keyword LIKE "*:base")',
      '| EVAL ok = CASE(message == "Stored // live", 1, 0)',
      '| WHERE NOT message LIKE "<!DOCTYPE*" AND message != "Request timed out"',
      '| STATS events = COUNT(*) BY what = LEFT(message, 100)',
    ])

    expect(getReferences(rule, {})).toEqual({
      indices: ['l2beat-production-*', 'l2beat-tvs-production-*'],
      messages: ['Heartbeat', 'Metrics', 'Stored // live', 'Request timed out'],
      phrases: [],
      services: [
        { name: 'HourlyIndexer', prefix: false },
        { name: 'DailyIndexer', prefix: false },
        { name: 'BlockActivityIndexer', prefix: false },
      ],
    })
  })

  it('reads the KQL filter of an index threshold rule', () => {
    const rule = ruleWith('.index-threshold', {
      index: ['tokens-backend-*'],
      filterKuery:
        'service.name : "TokenIngestionLoop" and message.keyword : ("Drain finished" or "Drain \\"skipped\\"")',
    })

    expect(getReferences(rule, {})).toEqual({
      indices: ['tokens-backend-*'],
      messages: ['Drain finished', 'Drain "skipped"'],
      phrases: [],
      services: [{ name: 'TokenIngestionLoop', prefix: false }],
    })
  })

  it('reads a data view rule, with unquoted KQL values', () => {
    const rule = ruleWith('.es-query', {
      searchType: 'searchSource',
      searchConfiguration: {
        index: 'view-1',
        query: {
          language: 'kuery',
          query:
            'service.name.keyword :LiveBlobs* and message: "Stored live blocks" and message.keyword : (Heartbeat OR "Tick failed") and error.message.keyword : *is negative*',
        },
      },
    })

    expect(getReferences(rule, { 'view-1': 'a-*,b-*' })).toEqual({
      indices: ['a-*', 'b-*'],
      messages: ['Heartbeat', 'Tick failed'],
      // without `.keyword`, KQL looks for the words inside the message
      phrases: ['Stored live blocks'],
      services: [{ name: 'LiveBlobs', prefix: true }],
    })
  })

  it('refuses a data view that data-views.json does not have', () => {
    const rule = ruleWith('.es-query', {
      searchType: 'searchSource',
      searchConfiguration: { index: 'view-1', query: { query: '' } },
    })

    expect(() => getReferences(rule, {})).toThrow(
      'Data view is missing from data-views.json',
    )
  })
})

function esqlRule(lines: string[]): RuleFile {
  return ruleWith('.es-query', {
    searchType: 'esqlQuery',
    esqlQuery: { esql: lines },
  })
}

function ruleWith(
  rule_type_id: RuleFile['rule_type_id'],
  params: RuleFile['params'],
): RuleFile {
  return {
    id: 'id',
    name: '[Test] Rule',
    enabled: true,
    tags: [],
    rule_type_id,
    consumer: 'alerts',
    schedule: { interval: '10m' },
    params,
  }
}
