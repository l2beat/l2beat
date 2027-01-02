import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toStakingCompaniesHistory } from './getStakingCompaniesHistory'

const { DAY, HOUR } = UnixTime
const NOW = 100 * DAY

describe(toStakingCompaniesHistory.name, () => {
  const frames = [frame(96, 10), frame(97, 20), frame(98, 30), frame(99, 40)]

  it("gives each day's stake from the frame read on it, a column per company", () => {
    const history = toStakingCompaniesHistory(frames, [97 * DAY, 98 * DAY], NOW)

    expect(history).toEqual({
      totalEth: [1_097, 1_098],
      companies: { bitmine: [20, 30], coinbase: [97, 98] },
    })
  })

  it('gives a day without a frame the last one before it', () => {
    const history = toStakingCompaniesHistory(
      [frame(95, 5), frame(96, 10), frame(98, 30), frame(99, 40)],
      [96 * DAY, 97 * DAY, 98 * DAY],
      NOW,
    )

    expect(history?.companies.bitmine).toEqual([10, 10, 30])
  })

  it('gives the days after the latest frame that frame', () => {
    const history = toStakingCompaniesHistory(
      frames,
      [98 * DAY, 99 * DAY, NOW, NOW + DAY],
      NOW,
    )

    expect(history?.companies.bitmine).toEqual([30, 40, 40, 40])
  })

  it('gives the days before every frame the first', () => {
    const history = toStakingCompaniesHistory(
      frames,
      [90 * DAY, 91 * DAY, 96 * DAY, 97 * DAY],
      NOW,
    )

    expect(history?.companies.bitmine).toEqual([10, 10, 10, 20])
  })

  it('skips the frames of days that are not asked for', () => {
    const history = toStakingCompaniesHistory(frames, [96 * DAY, 99 * DAY], NOW)

    expect(history?.totalEth).toEqual([1_096, 1_099])
  })

  it('reads a company as zero on a day whose frame leaves it out', () => {
    const history = toStakingCompaniesHistory(
      [
        { ...frame(98, 30), companies: { coinbase: 98 } },
        { ...frame(99, 40), companies: { bitmine: 40, coinbase: 99 } },
      ],
      [98 * DAY, 99 * DAY],
      NOW,
    )

    expect(history?.companies).toEqual({ coinbase: [98, 99], bitmine: [0, 40] })
  })

  it('leaves out a company that only frames of other days have', () => {
    const history = toStakingCompaniesHistory(
      [
        { ...frame(98, 30), companies: { coinbase: 98 } },
        { ...frame(99, 40), companies: { bitmine: 40, coinbase: 99 } },
      ],
      [98 * DAY],
      NOW,
    )

    expect(history?.companies).toEqual({ coinbase: [98] })
  })

  it('gives no values for no days', () => {
    expect(toStakingCompaniesHistory(frames, [], NOW)).toEqual({
      totalEth: [],
      companies: {},
    })
  })

  it('gives none without frames', () => {
    expect(toStakingCompaniesHistory([], [NOW], NOW)).toEqual(undefined)
  })

  it('gives none when the latest frame is over 7 days old', () => {
    const latest = 99 * DAY + 12 * HOUR

    expect(
      toStakingCompaniesHistory(frames, [NOW], latest + 7 * DAY),
    ).not.toEqual(undefined)
    expect(
      toStakingCompaniesHistory(frames, [NOW], latest + 7 * DAY + 1),
    ).toEqual(undefined)
  })
})

/** The frame read at noon of a day. */
function frame(
  day: number,
  bitmine: number,
): EthereumStakingCompaniesHistoryRecord {
  return {
    timestamp: UnixTime(day * DAY + 12 * HOUR),
    epoch: day * 225,
    totalEth: 1_000 + day,
    companies: { bitmine, coinbase: day },
  }
}
