import { expect } from 'earl'
import type { PrivacyComplianceConfig } from '../types'
import { definePrivacyCompliance } from './privacyCompliance'

type FundsPower = PrivacyComplianceConfig['funds'][number]

function power(
  rung: FundsPower['rung'],
  extra: Partial<FundsPower> = {},
): FundsPower {
  return {
    rung,
    holders: rung === 1 ? undefined : [{ role: 'operator', entity: 'Acme' }],
    text: `Rung ${rung}.`,
    source: { title: 'Docs', url: 'https://example.com' },
    ...extra,
  }
}

/** The funds ladder of a project with these powers. */
function funds(powers: FundsPower[]) {
  return definePrivacyCompliance({
    description: '',
    privacy: [],
    funds: powers,
  }).ladders[1]
}

describe(definePrivacyCompliance.name, () => {
  it('puts a ladder without powers on its best rung', () => {
    const { ladders } = definePrivacyCompliance({
      description: '',
      privacy: [],
      funds: [],
    })

    expect(ladders).toEqual([
      {
        label: 'Privacy',
        layers: [
          {
            rungs: [
              {
                label: 'Nobody can see',
                description:
                  "No one can view users' activity without their consent.",
                powers: [],
              },
            ],
          },
        ],
      },
      {
        label: 'Funds',
        layers: [
          {
            rungs: [
              {
                label: 'Nobody can stop exit',
                description: 'No one can block or hold a withdrawal.',
                powers: [],
              },
            ],
          },
        ],
      },
    ])
  })

  it('shows every power under its own rung, the worst first', () => {
    const [layer] = funds([
      power(2),
      power(4, { text: 'First.' }),
      power(4, { text: 'Second.' }),
    ]).layers

    expect(layer.id).toEqual(undefined)
    expect(
      layer.rungs.map((rung) => [rung.label, rung.powers.map((p) => p.text)]),
    ).toEqual([
      ['Seized', ['First.', 'Second.']],
      ['Refused at entry, or public exit only', ['Rung 2.']],
    ])
  })

  it('shows the protocol and the reference app apart when the app adds a power', () => {
    const { layers } = funds([
      power(1),
      power(2, { layer: 'app' }),
      power(3, { layer: 'app' }),
    ])

    expect(
      layers.map((layer) => [layer.id, layer.rungs.map((rung) => rung.label)]),
    ).toEqual([
      ['protocol', ['Nobody can stop exit']],
      ['app', ['Frozen', 'Refused at entry, or public exit only']],
    ])
  })

  it('names the holders of a rung in its sentence, each entity once', () => {
    const [layer] = funds([
      power(4, {
        holders: [
          { role: 'ASP', entity: '0xbow' },
          { role: 'relayer', entity: '0xbow' },
        ],
      }),
      power(4, {
        holders: [{ role: 'ASP', entity: '0xbow' }, { role: 'screener key' }],
      }),
    ]).layers

    expect(layer.rungs[0].description).toEqual(
      "0xbow (ASP, relayer) and the screener key, holder not identified, can take users' funds.",
    )
  })

  it('says so when no holder of a rung is identified', () => {
    const { ladders } = definePrivacyCompliance({
      description: '',
      privacy: [
        {
          rung: 3,
          holders: [{ role: 'auditor key' }],
          text: 'A key decrypts every note.',
          source: { contract: 'Pool' },
        },
      ],
      funds: [],
    })

    expect(ladders[0].layers[0].rungs[0].description).toEqual(
      "The auditor key, holder not identified, can view users' activity without their consent and without a record the user can check.",
    )
  })

  it('gives a disclosure the name and the sentence of its level', () => {
    const { disclosure } = definePrivacyCompliance({
      description: '',
      privacy: [],
      funds: [],
      disclosure: {
        level: 2,
        tool: { name: 'The app', url: 'https://example.com/app' },
        text: 'The app shares one account.',
        verifiableWithoutOperator: true,
        singleVerifier: true,
        source: { title: 'Docs', url: 'https://example.com' },
      },
    })

    expect(disclosure?.label).toEqual('One account, bounded')
    expect(disclosure?.description).toEqual(
      "The user can reveal one account's activity for a limited time, or revocably.",
    )
  })

  it('rejects a power on rung 2 or worse without a holder, and a holder on rung 1', () => {
    expect(() => funds([power(2, { holders: [] })])).toThrow()
    expect(() =>
      funds([power(1, { holders: [{ role: 'operator' }] })]),
    ).toThrow()
  })

  it('rejects a rung 1 power next to another power on its layer', () => {
    expect(() => funds([power(1), power(3)])).toThrow()
  })

  it('rejects an app power without a protocol power on its ladder', () => {
    expect(() => funds([power(2, { layer: 'app' })])).toThrow()
  })
})
