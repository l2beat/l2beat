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
      ['protocol', ['Nobody can stop an exit']],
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
      "0xbow (ASP, relayer) and the screener key (role-holding entity unknown) can take users' funds.",
    )
  })

  it('rejects powers that would make the rung sentence false', () => {
    // A power on rung 2 or worse without a holder, and a holder on rung 1.
    expect(() => funds([power(2, { holders: [] })])).toThrow()
    expect(() =>
      funds([power(1, { holders: [{ role: 'operator' }] })]),
    ).toThrow()
    // Rung 1 says no one has a power, so it stands alone on its layer.
    expect(() => funds([power(1), power(3)])).toThrow()
    // The app is shown apart from a protocol, which then needs a power.
    expect(() => funds([power(2, { layer: 'app' })])).toThrow()
  })
})
