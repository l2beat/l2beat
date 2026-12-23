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
    public: { see: good },
    app: { see: bad, take: bad },
    servers: { see: good, stop: good, take: unreviewed },
    keyholders: { see: bad, stop: good, take: unreviewed },
    codebreaker: { see: good, take: NO_TRUSTED_SETUP },
  }
  it('breaks ties by power and preserves known exposures during a review', () => {
    const { slices } = defineParties(config)
    expect(slices.map((s) => s.value)).toEqual([
      'Low risk',
      'Can take',
      'Not reviewed',
      'Can see',
      'Low risk',
    ])
  })
  it('distinguishes a fallback from a blocked action', () => {
    const { slices } = defineParties({
      ...config,
      servers: {
        see: good,
        stop: { sentiment: 'warning', text: 'You can submit directly.' },
        take: good,
      },
      keyholders: {
        see: good,
        stop: { sentiment: 'bad', text: 'The signer can veto any ballot.' },
        take: good,
      },
    })
    expect(slices.find((s) => s.id === 'servers')).toEqual(
      expect.subset({
        verb: 'stop',
        sentiment: 'warning',
        value: 'Can disrupt',
      }),
    )
    expect(slices.find((s) => s.id === 'keyholders')).toEqual(
      expect.subset({ verb: 'stop', sentiment: 'bad', value: 'Can stop' }),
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
          take: {
            sentiment,
            text: 'The owner can upgrade the pool.',
            improvement: { to, text: 'Delay upgrades by 7 days.' },
          },
        },
      })
    const error = 'keyholders take: the improvement must name a better colour'
    expect(() => define('bad', 'warning')).not.toThrow()
    expect(() => define('warning', 'good')).not.toThrow()
    expect(() => define('warning', 'warning')).toThrow(error)
    expect(() => define('good', 'good')).toThrow(error)
    expect(() => define('UnderReview', 'good')).toThrow(error)
  })
  it('requires Codebreaker to include existing public information', () => {
    expect(() => defineParties({ ...config, public: { see: bad } })).toThrow(
      'Codebreaker must account for what Public can already see',
    )
  })
})
