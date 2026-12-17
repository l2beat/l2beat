import { expect } from 'earl'
import { NO_FLOWS } from './bn254Stats'
import { getPools } from './getBn254Tracker'

describe(getPools.name, () => {
  const withdrawn = { ...NO_FLOWS, withdrawalsUsd: 100, withdrawalsCount: 1 }
  const pool = (id: string, label: string, denomination: string) => ({
    id,
    type: 'denomination' as const,
    label,
    denomination,
  })

  it('lists tokens by the value of their pools, and pools by amount', () => {
    const pools = getPools(
      [
        {
          token: { symbol: 'DAI' },
          buckets: [pool('dai-100', 'DAI 100', '100')],
        },
        {
          token: { symbol: 'ETH', iconUrl: 'eth.png' },
          buckets: [
            pool('eth-100', 'ETH 100', '100'),
            pool('eth-0.1', 'ETH 0.1', '0.1'),
            pool('eth-0.01', 'ETH 0.01', '0.01'),
          ],
        },
      ],
      new Map([['eth-0.1', withdrawn]]),
      new Map([
        ['dai-100', 5],
        ['eth-100', 10],
      ]),
    )

    expect(pools?.map((p) => p.label)).toEqual([
      'ETH 0.01',
      'ETH 0.1',
      'ETH 100',
      'DAI 100',
    ])
    expect(pools?.[2]).toEqual({
      id: 'eth-100',
      label: 'ETH 100',
      token: 'ETH',
      amount: '100',
      icon: 'eth.png',
      valueSecured: 10,
      flows: NO_FLOWS,
    })
    expect(pools?.[1]?.flows).toEqual(withdrawn)
    expect(pools?.[1]?.valueSecured).toEqual(undefined)
  })

  it('lists none for a protocol with a single pool', () => {
    expect(
      getPools(
        [{ token: { symbol: 'A' }, buckets: [pool('a', 'A 1', '1')] }],
        new Map(),
        new Map(),
      ),
    ).toEqual(undefined)
  })

  it('lists none for tokens that share one contract', () => {
    expect(
      getPools(
        ['ETH', 'USDC'].map((symbol) => ({
          token: { symbol },
          buckets: [{ id: symbol, type: 'pool' as const, label: symbol }],
        })),
        new Map(),
        new Map(),
      ),
    ).toEqual(undefined)
  })
})
