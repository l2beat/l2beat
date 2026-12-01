import type { GasFeesTipLevelDay } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { utcDay } from '../days'
import { toSetOnceTips } from './toSetOnceTips'

const LAST = utcDay('2026-11-29')
const dayAt = (back: number) => UnixTime(LAST - back * UnixTime.DAY)

/** 1,000 transactions at a tip level, landing at the given shares */
function level(
  back: number,
  gwei: number,
  nextBlock: number,
  within24s = 0.99,
  within60s = 1,
): GasFeesTipLevelDay {
  return {
    timestamp: dayAt(back),
    tipFromWei: gwei * 1e9,
    txCount: 1_000,
    nextBlockCount: nextBlock * 1_000,
    within24sCount: within24s * 1_000,
    within60sCount: within60s * 1_000,
  }
}

function ninetyDays(
  make: (back: number) => GasFeesTipLevelDay[],
): GasFeesTipLevelDay[] {
  return Array.from({ length: 90 }, (_, i) => make(89 - i)).flat()
}

describe(toSetOnceTips.name, () => {
  it('picks the cheapest round tip that kept each speed in every window', () => {
    const result = toSetOnceTips(
      ninetyDays((back) => [level(back, 0.01, 0.93), level(back, 0.3, 0.97)]),
    )

    const bySpeed = Object.fromEntries(
      result?.options.map((o) => [o.speed, o.tipGwei]) ?? [],
    )
    // 0.01 misses next block's 95%, but keeps 99% within 2 blocks and a minute
    expect(bySpeed).toEqual({ nextBlock: 0.3, twoBlocks: 0.01, minute: 0.01 })
    expect(result?.period.days).toEqual(90)
  })

  it('skips a tip whose worst day fell short, and names that day', () => {
    const result = toSetOnceTips(
      ninetyDays((back) => [
        level(back, 0.3, back === 40 ? 0.85 : 0.97),
        level(back, 0.5, 0.97),
      ]),
    )

    const nextBlock = result?.options.find((o) => o.speed === 'nextBlock')
    expect(nextBlock?.tipGwei).toEqual(0.5)
    // All days tie at 97%: the oldest stands
    expect(nextBlock?.worstDay).toEqual({ timestamp: dayAt(89), share: 0.97 })
  })

  it('has no tip when none up to 2 gwei kept the rule, and shows how 2 gwei did', () => {
    const result = toSetOnceTips(ninetyDays((back) => [level(back, 2, 0.9)]))

    const nextBlock = result?.options.find((o) => o.speed === 'nextBlock')
    expect(nextBlock?.tipGwei).toEqual(undefined)
    expect(nextBlock?.windows.map((w) => w.share)).toEqual([0.9, 0.9, 0.9])
  })

  it('has nothing to say without data', () => {
    expect(toSetOnceTips([])).toEqual(undefined)
  })
})
