import { expect } from 'earl'
import { UnixTime } from '../types/UnixTime.js'
import {
  computeLiquidStakingTvlInEth,
  getLatestAtOrBefore,
  getLiquidStakingChartDays,
  getLiquidStakingLatestValues,
  getLiquidStakingTvlToken,
  LIQUID_STAKING_FIRST_DAY,
} from './liquidStakingLatest.js'

describe(getLatestAtOrBefore.name, () => {
  it('takes the latest point at or before each timestamp, within the max age', () => {
    const points = [
      { timestamp: 100, value: 1 },
      { timestamp: 200, value: 2 },
    ]

    expect(
      getLatestAtOrBefore([50, 100, 150, 200, 250, 260], points, 50),
    ).toEqual([null, 1, 1, 2, 2, null])
  })
})

describe(getLiquidStakingChartDays.name, () => {
  const DAY = UnixTime.DAY

  it('lists the days from the start of the range to the last one, with a yield window before', () => {
    const from = UnixTime(LIQUID_STAKING_FIRST_DAY + 10 * DAY)
    const end = from + 2 * DAY + 5 * UnixTime.HOUR

    const started = getLiquidStakingChartDays([from, end], 'started')
    const ended = getLiquidStakingChartDays([from, end], 'ended')

    expect(started.days).toEqual([from, from + DAY, from + 2 * DAY])
    expect(ended.days).toEqual([from, from + DAY])
    expect(started.lookback).toEqual(UnixTime(from - 30 * DAY))
  })

  it('starts no earlier than the first day with a full window behind it', () => {
    const { from } = getLiquidStakingChartDays(
      [null, LIQUID_STAKING_FIRST_DAY + DAY],
      'started',
    )

    expect(from).toEqual(LIQUID_STAKING_FIRST_DAY)
  })
})

describe(computeLiquidStakingTvlInEth.name, () => {
  const DAY = UnixTime.DAY

  it('counts a rebasing token at one ETH', () => {
    const result = computeLiquidStakingTvlInEth(
      [DAY],
      { id: 'lido-stETH', rebasing: true },
      [{ timestamp: DAY, tokenId: 'lido-stETH', amount: 100 }],
      [],
    )

    expect(result).toEqual([100])
  })

  it('values other tokens at the latest rate, within two days', () => {
    const result = computeLiquidStakingTvlInEth(
      [DAY, 2 * DAY, 4 * DAY],
      { id: 'rocketpool-rETH', rebasing: false },
      [DAY, 2 * DAY, 4 * DAY].map((timestamp) => ({
        timestamp,
        tokenId: 'rocketpool-rETH',
        amount: 100,
      })),
      [{ timestamp: DAY, exchangeRate: 1_200_000_000_000_000_000n }],
    )

    expect(result).toEqual([120, 120, null])
  })

  it('treats a zero rate as a bad read', () => {
    const result = computeLiquidStakingTvlInEth(
      [DAY],
      { id: 'rocketpool-rETH', rebasing: false },
      [{ timestamp: DAY, tokenId: 'rocketpool-rETH', amount: 100 }],
      [{ timestamp: DAY, exchangeRate: 0n }],
    )

    expect(result).toEqual([null])
  })

  it('gives null where the TVL counts another token', () => {
    const result = computeLiquidStakingTvlInEth(
      [DAY, 2 * DAY],
      { id: 'lido-stETH', rebasing: true },
      [
        { timestamp: DAY, tokenId: 'lido-stETH', amount: 100 },
        { timestamp: 2 * DAY, tokenId: 'lido-stETH', amount: 100 },
        { timestamp: 2 * DAY, tokenId: 'lido-wstETH', amount: 50 },
      ],
      [],
    )

    expect(result).toEqual([100, null])
  })
})

describe(getLiquidStakingTvlToken.name, () => {
  it("is a rate-tracked protocol's configured token, and none untracked", () => {
    expect(
      getLiquidStakingTvlToken({
        id: 'xeth',
        liquidStaking: {
          tracking: { contracts: { type: 'rate', symbol: 'xETH' } },
        },
      }),
    ).toEqual({ id: 'xeth-xETH', rebasing: false })
    expect(getLiquidStakingTvlToken({ id: 'xeth', liquidStaking: {} })).toEqual(
      undefined,
    )
  })
})

describe(getLiquidStakingLatestValues.name, () => {
  it('takes the latest value of each chart, unless it is over 30 days old', () => {
    const today = UnixTime.toStartOf(UnixTime.now(), 'day')
    const stale = today - 40 * UnixTime.DAY

    const summary = getLiquidStakingLatestValues('lido', undefined, {
      yield: [point(stale, { lido: 0.03 }), point(today, { lido: null })].map(
        (p) => ({ ...p, network: null, ethStaked: null, ethStakedUsd: null }),
      ),
      costOfExit: [
        { ...point(stale, { lido: 1 }), estimated: [] },
        { ...point(today - UnixTime.DAY, { lido: 2 }), estimated: ['lido'] },
        { ...point(today, { lido: null }), estimated: [] },
      ],
    })

    expect(summary.yield).toEqual(undefined)
    expect(summary.costOfExit).toEqual({
      value: 2,
      timestamp: today - UnixTime.DAY,
      estimated: true,
    })
  })

  it('divides the TVL in ETH by the latest ETH staked at or before it', () => {
    const today = UnixTime.toStartOf(UnixTime.now(), 'day')
    const yesterday = today - UnixTime.DAY

    const summary = getLiquidStakingLatestValues(
      'lido',
      { valueUsd: 30_000_000_000, valueEth: 8_000_000, timestamp: today - 1 },
      {
        yield: [
          {
            ...point(yesterday, {}),
            network: null,
            ethStaked: 32_000_000,
            ethStakedUsd: null,
          },
          {
            ...point(today, {}),
            network: null,
            ethStaked: 40_000_000,
            ethStakedUsd: null,
          },
        ],
        costOfExit: [],
      },
    )

    expect(summary.totalValueLockedUsd).toEqual(30_000_000_000)
    expect(summary.totalValueLockedEth).toEqual(8_000_000)
    expect(summary.stakedEthShare).toEqual({
      value: 0.25,
      timestamp: yesterday,
    })
  })

  it('has no share without the TVL in ETH or a stake under 3 days older', () => {
    const today = UnixTime.toStartOf(UnixTime.now(), 'day')
    const yieldChart = (timestamp: number) => [
      {
        ...point(timestamp, {}),
        network: null,
        ethStaked: 32_000_000,
        ethStakedUsd: null,
      },
    ]

    const withoutEth = getLiquidStakingLatestValues(
      'lido',
      { valueUsd: 30_000_000_000, timestamp: today },
      { yield: yieldChart(today), costOfExit: [] },
    )
    const stale = getLiquidStakingLatestValues(
      'lido',
      { valueUsd: 30_000_000_000, valueEth: 8_000_000, timestamp: today },
      { yield: yieldChart(today - 4 * UnixTime.DAY), costOfExit: [] },
    )

    expect(withoutEth.stakedEthShare).toEqual(undefined)
    expect(stale.stakedEthShare).toEqual(undefined)
  })
})

function point(timestamp: number, projects: Record<string, number | null>) {
  return { timestamp, projects }
}
