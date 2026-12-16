import { expect } from 'earl'
import {
  parseCsvLine,
  readEntities,
  summariseCompanies,
} from './summariseCompanies'

const ENTITIES = [
  'entity,name,kind,parent,organisation,url',
  'bitmine,BitMine,treasury_company,,bitmine,',
  'coinbase,Coinbase,exchange,,coinbase,',
  'coinbase/custody,"Coinbase custody clients, provider not identified",custody_staking,coinbase,coinbase,',
  'kraken,Kraken,exchange,,kraken,',
  'lido,Lido,protocol,,lido,',
]

describe(summariseCompanies.name, () => {
  it('sums confident and inferred stake apart, and leaves out stake without a basis', async () => {
    const summary = await summarise([
      [2048, 'bitmine', 'asserted'],
      [32, 'coinbase', 'derived'],
      [32, 'coinbase', 'inferred'],
      [96, 'kraken', 'inferred'],
      [32, 'kraken', ''],
    ])

    expect(summary).toEqual({
      totalEth: 2240,
      attributedEth: 2080,
      validators: 5,
      companies: [
        {
          id: 'bitmine',
          name: 'BitMine',
          kind: 'treasury_company',
          eth: 2048,
          validators: 1,
          inferredEth: 0,
          inferredValidators: 0,
        },
        {
          id: 'kraken',
          name: 'Kraken',
          kind: 'exchange',
          eth: 0,
          validators: 0,
          inferredEth: 96,
          inferredValidators: 1,
        },
        {
          id: 'coinbase',
          name: 'Coinbase',
          kind: 'exchange',
          eth: 32,
          validators: 1,
          inferredEth: 32,
          inferredValidators: 1,
        },
      ],
    })
  })

  it('leaves out the protocols whose validators the page reads itself', async () => {
    const summary = await summarise([
      [3200, 'lido', 'derived'],
      [320, 'etherfi', 'derived'],
      [320, 'rocket-pool', 'derived'],
      [320, 'stakewise', 'derived'],
      [32, 'bitmine', 'asserted'],
    ])

    expect(summary.companies.map((company) => company.id)).toEqual(['bitmine'])
    expect(summary.attributedEth).toEqual(32)
  })

  it('stores organisations from a tenth of a percent with inferred stake, but counts all confident stake as attributed', async () => {
    const summary = await summarise([
      [31_000, '', ''],
      [31, 'coinbase', 'asserted'],
      [16, 'bitmine', 'asserted'],
      [16, 'bitmine', 'inferred'],
    ])

    expect(summary.companies.map((company) => company.id)).toEqual(['bitmine'])
    expect(summary.attributedEth).toEqual(47)
  })

  it('names an organisation missing from the entities by its id', async () => {
    const summary = await summarise([[32, 'newcorp', 'asserted']])

    expect(summary.companies).toEqual([
      {
        id: 'newcorp',
        name: 'newcorp',
        kind: '',
        eth: 32,
        validators: 1,
        inferredEth: 0,
        inferredValidators: 0,
      },
    ])
  })

  it('throws on a missing column', async () => {
    await expect(
      summariseCompanies(
        lines(['validator_index,effective_balance_eth,organisation', '0,32,x']),
        new Map(),
      ),
    ).toBeRejectedWith('Stakalytics columns missing')
  })

  it('throws on a balance that is not a number', async () => {
    await expect(
      summariseCompanies(
        lines([
          'effective_balance_eth,organisation,allocator_basis',
          ',bitmine,asserted',
        ]),
        new Map(),
      ),
    ).toBeRejectedWith('Stakalytics balance is not a number')
  })

  it('throws on an empty file', async () => {
    await expect(summariseCompanies(lines([]), new Map())).toBeRejectedWith(
      'Stakalytics file is empty',
    )
  })
})

describe(readEntities.name, () => {
  it('reads names, quoted or not, and kinds', async () => {
    const entities = await readEntities(lines(ENTITIES))

    expect(entities.get('bitmine')).toEqual({
      name: 'BitMine',
      kind: 'treasury_company',
    })
    expect(entities.get('coinbase/custody')).toEqual({
      name: 'Coinbase custody clients, provider not identified',
      kind: 'custody_staking',
    })
  })

  it('throws on a cut or misquoted row', async () => {
    for (const row of ['okx,OKX,exchange', 'okx,"OKX,exchange,,okx,']) {
      await expect(readEntities(lines([...ENTITIES, row]))).toBeRejectedWith(
        'Stakalytics row is malformed',
      )
    }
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

  it('keeps empty trailing cells', () => {
    expect(parseCsvLine('a,,')).toEqual(['a', '', ''])
  })
})

async function summarise(rows: [number, string, string][]) {
  return summariseCompanies(
    lines([
      // The real file has more columns, in another order.
      'validator_index,effective_balance_eth,credentials_prefix,organisation,allocator,allocator_basis',
      ...rows.map(([eth, organisation, basis], i) =>
        [i, eth, '0x02', organisation, organisation, basis].join(','),
      ),
    ]),
    await readEntities(lines(ENTITIES)),
  )
}

async function* lines(values: string[]): AsyncGenerator<string> {
  for (const value of values) yield value
}
