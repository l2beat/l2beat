import { UnixTime } from '@l2beat/shared-pure'
import { dehydrate, hydrate } from '@tanstack/react-query'
import { expect } from 'earl'
import { createQueryClient } from '~/trpc/queryClient'
import { roundQueryState } from './roundQueryState'

describe(roundQueryState.name, () => {
  const KEY = [['defi', 'chart'], { input: { range: [null, 1] } }]
  const OTHER_KEY = [['defi', 'otherChart']]

  function round(data: unknown) {
    const client = createQueryClient()
    client.setQueryData(KEY, data)
    return roundQueryState(dehydrate(client), [{ queryKey: KEY }]).queries[0]
      ?.state.data
  }

  const CASES: [name: string, value: unknown, expected: unknown][] = [
    ['a fraction', 0.025596975912911026, 0.0255969759129],
    ['an amount', 3340698.339708547, 3340698.33971],
    ['a negative', -3340698.339708547, -3340698.33971],
    ['a very small number', 1.2345678901234e-12, 1.23456789012e-12],
    ['a very large fraction', 105128206783.52556, 105128206784],
    ['a large integer', 105128206783, 105128206783],
    ['a timestamp', 1766620800, 1766620800],
    ['a short number', 2945.3672, 2945.3672],
    ['a value just under a round one', 2999.9999, 2999.9999],
    [
      'a value that would round up to a short one',
      34129999.99999996,
      34129999.99999996,
    ],
    [
      'a value that would round down to one',
      0.02000000000004,
      0.02000000000004,
    ],
    ['zero', 0, 0],
    ['null', null, null],
    ['undefined', undefined, undefined],
    ['a string', '0.025596975912911026', '0.025596975912911026'],
    ['a boolean', true, true],
  ]
  for (const [name, value, expected] of CASES) {
    it(`rounds or keeps ${name}`, () => {
      expect(round([{ nested: { value } }])).toEqual([
        { nested: { value: expected } },
      ])
    })
  }

  it('rounds only the given queries and leaves the source data alone', () => {
    const client = createQueryClient()
    const data = [1.23456789012345]
    client.setQueryData(KEY, data)
    client.setQueryData(OTHER_KEY, data)

    const [rounded, other] = roundQueryState(dehydrate(client), [
      { queryKey: KEY },
    ]).queries

    expect(rounded?.state.data).toEqual([1.23456789012])
    expect(other?.state.data).toEqual([1.23456789012345])
    expect(client.getQueryData(KEY)).toEqual([1.23456789012345])
  })

  it('leaves the exact fields alone', () => {
    const client = createQueryClient()
    client.setQueryData(KEY, [
      { supply: 121318700.5854325, notStaked: 85625966.99909884 },
    ])

    const state = roundQueryState(dehydrate(client), [
      { queryKey: KEY, exactFields: ['supply'] },
    ])

    expect(state.queries[0]?.state.data).toEqual([
      { supply: 121318700.5854325, notStaked: 85625966.9991 },
    ])
  })

  it('hydrates as the same query, as old as before, so nothing refetches', () => {
    const server = createQueryClient()
    const updatedAt = Date.now() - UnixTime.MINUTE * 1000
    server.setQueryData(KEY, [1.23456789012345], { updatedAt })
    const sent = JSON.parse(
      JSON.stringify(roundQueryState(dehydrate(server), [{ queryKey: KEY }])),
    )

    const browser = createQueryClient()
    hydrate(browser, sent)

    expect(browser.getQueryData(KEY)).toEqual([1.23456789012])
    expect(browser.getQueryState(KEY)?.dataUpdatedAt).toEqual(updatedAt)
  })
})
