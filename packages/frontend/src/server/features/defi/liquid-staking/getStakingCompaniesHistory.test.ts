import type { EthereumStakingCompaniesHistoryRecord } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { toStakingCompaniesHistory } from './getStakingCompaniesHistory'

const WEEK = 7 * UnixTime.DAY
const NOW = 100 * WEEK

describe(toStakingCompaniesHistory.name, () => {
  const frames = [frame(96, 10), frame(97, 20), frame(98, 30), frame(99, 40)]

  it('gives the frames around the days, a column per company', () => {
    const history = toStakingCompaniesHistory(
      frames,
      97 * WEEK + UnixTime.DAY,
      98 * WEEK - UnixTime.DAY,
      NOW,
    )

    expect(history).toEqual({
      timestamps: [97 * WEEK, 98 * WEEK],
      totalEth: [1_097, 1_098],
      companies: { bitmine: [20, 30], coinbase: [97, 98] },
    })
  })

  it('keeps a frame on the first or the last day as the edge', () => {
    const history = toStakingCompaniesHistory(frames, 97 * WEEK, 98 * WEEK, NOW)

    expect(history?.timestamps).toEqual([97 * WEEK, 98 * WEEK])
  })

  it('gives the frames it has when the days reach past them', () => {
    const history = toStakingCompaniesHistory(
      frames,
      90 * WEEK,
      NOW + UnixTime.DAY,
      NOW,
    )

    expect(history?.timestamps).toEqual(frames.map((f) => f.timestamp))
  })

  it('reads a company as zero at a frame that leaves it out', () => {
    const history = toStakingCompaniesHistory(
      [
        { ...frame(98, 30), companies: { coinbase: 98 } },
        { ...frame(99, 40), companies: { bitmine: 40, coinbase: 99 } },
      ],
      98 * WEEK,
      99 * WEEK,
      NOW,
    )

    expect(history?.companies).toEqual({ coinbase: [98, 99], bitmine: [0, 40] })
  })

  it('gives none without frames', () => {
    expect(toStakingCompaniesHistory([], 0, NOW, NOW)).toEqual(undefined)
  })

  it('gives none when the latest frame is over 7 days old', () => {
    expect(
      toStakingCompaniesHistory(frames, 0, NOW, 99 * WEEK + 7 * UnixTime.DAY),
    ).not.toEqual(undefined)
    expect(
      toStakingCompaniesHistory(
        frames,
        0,
        NOW,
        99 * WEEK + 7 * UnixTime.DAY + 1,
      ),
    ).toEqual(undefined)
  })
})

function frame(
  week: number,
  bitmine: number,
): EthereumStakingCompaniesHistoryRecord {
  return {
    timestamp: UnixTime(week * WEEK),
    epoch: week * 1_575,
    totalEth: 1_000 + week,
    companies: { bitmine, coinbase: week },
  }
}
