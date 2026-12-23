import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { defineParties, NO_TRUSTED_SETUP, noticeSentiment } from './parties'

describe(noticeSentiment.name, () => {
  it('uses the notice left after a forced wait', () => {
    expect(noticeSentiment(7 * UnixTime.DAY - 1, 'holdings')).toEqual('bad')
    expect(noticeSentiment(7 * UnixTime.DAY, 'holdings')).toEqual('warning')
    expect(noticeSentiment(30 * UnixTime.DAY - 1, 'holdings')).toEqual(
      'warning',
    )
    expect(noticeSentiment(30 * UnixTime.DAY, 'holdings')).toEqual('good')
  })
  it('limits exposure to the current action', () => {
    expect(noticeSentiment(7 * UnixTime.DAY - 1, 'action')).toEqual('warning')
    expect(noticeSentiment(7 * UnixTime.DAY, 'action')).toEqual('good')
  })
})
describe(defineParties.name, () => {
  const good = { sentiment: 'good', text: 'Hidden.' } as const
  const unreviewed = { sentiment: 'UnderReview', text: 'Unknown.' } as const
  const bad = { sentiment: 'bad', text: 'Visible.' } as const
  const config = {
    scope: 'Withdraw ETH on Ethereum.',
    public: { privacy: good },
    app: { privacy: bad, safety: bad },
    servers: { privacy: good, liveness: good, safety: unreviewed },
    keyholders: { privacy: bad, liveness: good, safety: unreviewed },
    codebreaker: { privacy: good, safety: NO_TRUSTED_SETUP },
  }
  it('breaks ties by property and preserves known exposures during a review', () => {
    const { slices } = defineParties(config)
    expect(slices.map((s) => s.value)).toEqual([
      'Low risk',
      'Safety at risk',
      'Not reviewed',
      'Privacy at risk',
      'Low risk',
    ])
  })
  it('distinguishes a fallback from a blocked action', () => {
    const { slices } = defineParties({
      ...config,
      servers: {
        privacy: good,
        liveness: { sentiment: 'warning', text: 'You can submit directly.' },
        safety: good,
      },
      keyholders: {
        privacy: good,
        liveness: { sentiment: 'bad', text: 'The signer can veto any ballot.' },
        safety: good,
      },
    })
    expect(slices.find((s) => s.id === 'servers')).toEqual(
      expect.subset({
        property: 'liveness',
        sentiment: 'warning',
        value: 'Limited liveness',
      }),
    )
    expect(slices.find((s) => s.id === 'keyholders')).toEqual(
      expect.subset({
        property: 'liveness',
        sentiment: 'bad',
        value: 'Liveness at risk',
      }),
    )
  })
  it('accepts an improvement only for a colour below the one it names', () => {
    const define = (
      sentiment: 'good' | 'warning' | 'bad' | 'UnderReview',
      to: 'good' | 'warning',
    ) =>
      defineParties({
        ...config,
        keyholders: {
          ...config.keyholders,
          safety: {
            sentiment,
            text: 'The owner can upgrade the pool.',
            improvement: { to, text: 'Delay upgrades by 7 days.' },
          },
        },
      })
    const error = 'keyholders safety: the improvement must name a better colour'
    expect(() => define('bad', 'warning')).not.toThrow()
    expect(() => define('warning', 'good')).not.toThrow()
    expect(() => define('warning', 'warning')).toThrow(error)
    expect(() => define('good', 'good')).toThrow(error)
    expect(() => define('UnderReview', 'good')).toThrow(error)
  })
  it('requires Codebreaker to include existing public information', () => {
    expect(() =>
      defineParties({ ...config, public: { privacy: bad } }),
    ).toThrow('Codebreaker must account for what Public can already see')
  })
})
