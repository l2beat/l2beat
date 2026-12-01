import { expect } from 'earl'
import { parseCsvLine, summariseCompanies } from './summariseCompanies'

const MANIFEST = {
  licence: 'CC-BY-4.0',
  through_epoch: 100,
  through_time: '2026-11-28T12:00:23Z',
}
const ENTITIES = [
  'entity,name,kind,parent,organisation,url',
  'bitmine,BitMine,treasury_company,,bitmine,',
  'coinbase,Coinbase,exchange,,coinbase,',
  'kraken,Kraken,exchange,,kraken,',
  'lido,Lido,protocol,,lido,',
].join('\n')

function validators(rows: [number, string, string][]) {
  return [
    'validator_index,effective_balance_eth,organisation,allocator_basis',
    ...rows.map(([eth, organisation, basis], i) =>
      [i, eth, organisation, basis].join(','),
    ),
  ].join('\n')
}

describe(summariseCompanies.name, () => {
  it('counts only stake attributed from contracts or recorded evidence', () => {
    const snapshot = summariseCompanies(
      MANIFEST,
      validators([
        [2048, 'bitmine', 'asserted'],
        [32, 'coinbase', 'asserted'],
        [32, 'coinbase', 'inferred'],
        [64, 'kraken', 'inferred'],
        [32, '', ''],
      ]),
      ENTITIES,
    )

    expect(snapshot.totalEth).toEqual(2208)
    expect(snapshot.validators).toEqual(5)
    expect(snapshot.companies).toEqual([
      {
        id: 'bitmine',
        name: 'BitMine',
        kind: 'treasury_company',
        eth: 2048,
        validators: 1,
      },
      {
        id: 'coinbase',
        name: 'Coinbase',
        kind: 'exchange',
        eth: 32,
        validators: 1,
      },
    ])
  })

  it('leaves out the protocols whose validators the page reads itself', () => {
    const snapshot = summariseCompanies(
      MANIFEST,
      validators([
        [3200, 'lido', 'derived'],
        [32, 'bitmine', 'asserted'],
      ]),
      ENTITIES,
    )

    expect(snapshot.companies.map((company) => company.id)).toEqual(['bitmine'])
  })

  it('leaves organisations under a tenth of a percent with the rest', () => {
    const snapshot = summariseCompanies(
      MANIFEST,
      validators([
        [31_000, '', ''],
        [31, 'coinbase', 'asserted'],
        [32, 'bitmine', 'asserted'],
      ]),
      ENTITIES,
    )

    expect(snapshot.companies.map((company) => company.id)).toEqual(['bitmine'])
  })

  it('reads the epoch and its time from the manifest', () => {
    const snapshot = summariseCompanies(MANIFEST, validators([]), ENTITIES)

    expect(snapshot.epoch).toEqual(100)
    expect(snapshot.timestamp).toEqual(1795867223)
    expect(snapshot.licence).toEqual('CC-BY-4.0')
  })
})

describe(parseCsvLine.name, () => {
  it('splits on commas outside quotes', () => {
    expect(parseCsvLine('a,"b, c",,"d ""e"""')).toEqual([
      'a',
      'b, c',
      '',
      'd "e"',
    ])
  })
})
