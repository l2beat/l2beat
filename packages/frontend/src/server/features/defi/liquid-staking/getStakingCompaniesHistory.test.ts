import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toStakingCompaniesHistory } from './getStakingCompaniesHistory'

const { DAY, HOUR } = UnixTime
const NOW = 100 * DAY

describe(toStakingCompaniesHistory.name, () => {
  const frames = [frame(96, 10), frame(97, 20), frame(98, 30), frame(99, 40)]

  it('gives the frames read on the days, a column per company', () => {
    const history = toStakingCompaniesHistory(frames, 97 * DAY, 98 * DAY, NOW)

    expect(history).toEqual({
      timestamps: [97 * DAY + 12 * HOUR, 98 * DAY + 12 * HOUR],
      totalEth: [1_097, 1_098],
      companies: { bitmine: [20, 30], coinbase: [97, 98] },
    })
  })

  it('starts at the last frame before a first day that has none', () => {
    const history = toStakingCompaniesHistory(
      [frame(95, 5), frame(96, 10), frame(98, 30), frame(99, 40)],
      97 * DAY,
      98 * DAY,
      NOW,
    )

    expect(history?.timestamps).toEqual([
      96 * DAY + 12 * HOUR,
      98 * DAY + 12 * HOUR,
    ])
  })

  it('gives the frames it has when the days reach past them', () => {
    const history = toStakingCompaniesHistory(frames, 90 * DAY, NOW + DAY, NOW)

    expect(history?.timestamps).toEqual(frames.map((f) => f.timestamp))
  })

  it('gives the first frame for days from before it', () => {
    const history = toStakingCompaniesHistory(frames, 90 * DAY, 91 * DAY, NOW)

    expect(history?.timestamps).toEqual([96 * DAY + 12 * HOUR])
  })

  it('reads a company as zero at a frame that leaves it out', () => {
    const history = toStakingCompaniesHistory(
      [
        { ...frame(98, 30), companies: { coinbase: 98 } },
        { ...frame(99, 40), companies: { bitmine: 40, coinbase: 99 } },
      ],
      98 * DAY,
      99 * DAY,
      NOW,
    )

    expect(history?.companies).toEqual({ coinbase: [98, 99], bitmine: [0, 40] })
  })

  it('gives none without frames', () => {
    expect(toStakingCompaniesHistory([], 0, NOW, NOW)).toEqual(undefined)
  })

  it('gives none when the latest frame is over 7 days old', () => {
    const latest = 99 * DAY + 12 * HOUR

    expect(
      toStakingCompaniesHistory(frames, 0, NOW, latest + 7 * DAY),
    ).not.toEqual(undefined)
    expect(
      toStakingCompaniesHistory(frames, 0, NOW, latest + 7 * DAY + 1),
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
