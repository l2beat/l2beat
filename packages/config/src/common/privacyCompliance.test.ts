import { expect } from 'earl'
import type { PrivacyCompliancePower } from '../types'
import { definePrivacyCompliance } from './privacyCompliance'

const SOURCE = { title: 'Docs', url: 'https://example.com' }

function power(
  ladder: PrivacyCompliancePower['ladder'],
  rung: PrivacyCompliancePower['rung'],
  extra: Partial<PrivacyCompliancePower> = {},
): PrivacyCompliancePower {
  return {
    ladder,
    rung,
    holders: rung === 1 ? undefined : [{ role: 'operator', entity: 'Acme' }],
    text: `${ladder} ${rung}.`,
    sources: [SOURCE],
    ...extra,
  }
}

describe(definePrivacyCompliance.name, () => {
  it('shows the worst power on each ladder', () => {
    const compliance = definePrivacyCompliance({
      description: '',
      powers: [power('privacy', 2), power('privacy', 3), power('funds', 3)],
    })
    const [privacy, funds] = compliance.ladders
    expect(privacy.id).toEqual('privacy')
    expect(privacy.rung).toEqual(3)
    expect(privacy.sentiment).toEqual('bad')
    expect(funds.rung).toEqual(3)
    expect(funds.sentiment).toEqual('bad')
  })

  it('shows every power under its own rung, the worst first', () => {
    const compliance = definePrivacyCompliance({
      description: '',
      powers: [
        power('privacy', 2),
        power('privacy', 3, { text: 'first.' }),
        power('privacy', 3, { text: 'second.' }),
      ],
    })
    const items = compliance.ladders[0].items
    expect(
      items.map((item) => [item.label, item.powers.map((p) => p.text)]),
    ).toEqual([
      ['Silent lens', ['first.', 'second.']],
      ['Logged lens', ['privacy 2.']],
    ])
    expect(items[0].layer).toEqual(undefined)
  })

  it('puts a ladder without powers on rung 1', () => {
    const compliance = definePrivacyCompliance({ description: '', powers: [] })
    for (const ladder of compliance.ladders) {
      expect(ladder.rung).toEqual(1)
      expect(ladder.sentiment).toEqual('good')
      expect(ladder.items.length).toEqual(1)
      expect(ladder.items[0].rung).toEqual(1)
      expect(ladder.items[0].powers).toEqual([])
    }
  })

  it('turns a logged lens red when it reaches past history', () => {
    const logged = definePrivacyCompliance({
      description: '',
      powers: [power('privacy', 2)],
    })
    const reaching = definePrivacyCompliance({
      description: '',
      powers: [power('privacy', 2, { reachesPastHistory: true })],
    })
    expect(logged.ladders[0].sentiment).toEqual('warning')
    expect(reaching.ladders[0].sentiment).toEqual('bad')
  })

  it('shows the protocol and the reference app apart when the app adds a power', () => {
    const compliance = definePrivacyCompliance({
      description: '',
      powers: [
        power('funds', 1),
        power('funds', 2, { layer: 'app' }),
        power('funds', 3, { layer: 'app' }),
      ],
      entryScreening: true,
    })
    const funds = compliance.ladders[1]
    expect(funds.rung).toEqual(3)
    expect(funds.items.map((item) => [item.layer, item.rung])).toEqual([
      ['protocol', 1],
      ['app', 3],
      ['app', 2],
    ])
  })

  it('rejects an app power without a protocol power on its ladder', () => {
    expect(() =>
      definePrivacyCompliance({
        description: '',
        powers: [power('funds', 2, { layer: 'app' })],
      }),
    ).toThrow()
  })

  it('rejects a power with more or fewer than one source', () => {
    for (const sources of [[], [SOURCE, SOURCE]]) {
      expect(() =>
        definePrivacyCompliance({
          description: '',
          powers: [power('funds', 2, { sources })],
        }),
      ).toThrow()
    }
  })

  it('names the holders of a rung in place of Someone', () => {
    const compliance = definePrivacyCompliance({
      description: '',
      powers: [
        power('funds', 4, {
          holders: [
            { role: 'ASP', entity: '0xbow' },
            { role: 'relayer', entity: '0xbow' },
          ],
        }),
        power('funds', 4, {
          holders: [{ role: 'ASP', entity: '0xbow' }, { role: 'screener key' }],
        }),
        power('privacy', 3, { holders: [{ role: 'auditor key' }] }),
      ],
    })
    const [privacy, funds] = compliance.ladders
    expect(funds.items[0].description).toEqual(
      "0xbow (ASP, relayer) and the screener key, holder not identified, can take users' funds.",
    )
    expect(privacy.items[0].description).toEqual(
      "The auditor key, holder not identified, can view users' activity without their consent and without a record the user can check.",
    )
  })

  it('rejects a power on rung 2 or worse without a holder, and a holder on rung 1', () => {
    expect(() =>
      definePrivacyCompliance({
        description: '',
        powers: [power('funds', 2, { holders: [] })],
      }),
    ).toThrow()
    expect(() =>
      definePrivacyCompliance({
        description: '',
        powers: [power('funds', 1, { holders: [{ role: 'operator' }] })],
      }),
    ).toThrow()
  })

  it('rejects a rung its ladder does not have', () => {
    expect(() =>
      definePrivacyCompliance({
        description: '',
        powers: [power('privacy', 4)],
      }),
    ).toThrow()
  })

  it('rejects entry screening without a funds power on rung 2 or worse', () => {
    expect(() =>
      definePrivacyCompliance({
        description: '',
        powers: [],
        entryScreening: true,
      }),
    ).toThrow()
  })

  it('rejects a rung 1 power next to another power on its layer', () => {
    expect(() =>
      definePrivacyCompliance({
        description: '',
        powers: [power('funds', 1), power('funds', 3)],
      }),
    ).toThrow()
  })
})
