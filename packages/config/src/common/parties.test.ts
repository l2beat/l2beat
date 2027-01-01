import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { defineParties, noticeSentiment } from './parties'

describe(noticeSentiment.name, () => {
  it('turns yellow at 7 days and green at 30', () => {
    expect(noticeSentiment(7 * UnixTime.DAY - 1)).toEqual('bad')
    expect(noticeSentiment(7 * UnixTime.DAY)).toEqual('warning')
    expect(noticeSentiment(30 * UnixTime.DAY - 1)).toEqual('warning')
    expect(noticeSentiment(30 * UnixTime.DAY)).toEqual('good')
  })
})
describe(defineParties.name, () => {
  const good = { sentiment: 'good', text: 'Hidden.' } as const
  const unreviewed = { sentiment: 'UnderReview', text: 'Unknown.' } as const
  const bad = { sentiment: 'bad', text: 'Visible.' } as const
  const config = {
    scope: 'Withdraw ETH on Ethereum.',
    public: { privacy: good },
    app: { who: 'App', privacy: bad, safety: bad },
    servers: {
      who: 'Server',
      privacy: good,
      liveness: good,
      safety: unreviewed,
    },
    keyholders: {
      who: 'Multisig',
      privacy: bad,
      liveness: good,
      safety: unreviewed,
    },
    codebreaker: { privacy: good, safety: good },
  }
  it('names every power in the worst colour and keeps known exposures during a review', () => {
    const { slices } = defineParties(config)
    expect(slices.map((s) => s.value)).toEqual([
      'Low risk',
      'Can expose you and take funds',
      'Not reviewed',
      'Can expose you',
      'Low risk',
    ])
  })
  it('distinguishes a fallback from a blocked action', () => {
    const { slices } = defineParties({
      ...config,
      servers: {
        who: 'Server',
        privacy: good,
        liveness: { sentiment: 'warning', text: 'You can submit directly.' },
        safety: good,
      },
      keyholders: {
        who: 'Multisig',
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
        value: 'Can stop you',
      }),
    )
  })
  it('explains a tie by the power that weighs most', () => {
    const app = defineParties(config).slices.find((s) => s.id === 'app')
    expect(app?.property).toEqual('safety')
  })
  it('lets a cell name its own effect', () => {
    const { slices } = defineParties({
      ...config,
      keyholders: {
        who: 'Multisig',
        privacy: good,
        liveness: { ...bad, verdict: 'lock funds' },
        safety: good,
      },
    })
    expect(slices.find((s) => s.id === 'keyholders')?.value).toEqual(
      'Can lock funds',
    )
  })
  it('shows a pool without a privacy promise as public by design', () => {
    const { slices } = defineParties({
      scope: 'Lend ETH on Ethereum.',
      public: { privacy: { sentiment: 'neutral', text: 'Loans are public.' } },
      app: { who: 'App', safety: good },
      servers: { who: 'Server', liveness: good, safety: good },
      keyholders: { who: 'Multisig', liveness: good, safety: good },
      codebreaker: { safety: good },
    })
    expect(slices[0]?.value).toEqual('Public by design')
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
})
