import type { GasFeesTipLevelDay } from '@l2beat/database'
import { UnixTime } from '@l2beat/shared-pure'
import { type DayPeriod, toDayPeriod } from '../days'

export const SET_ONCE_SPEEDS = ['nextBlock', 'twoBlocks', 'minute'] as const
export type SetOnceSpeed = (typeof SET_ONCE_SPEEDS)[number]

/**
 * What an option must have kept, in each window and on its worst day. Next
 * block can't ask for more than 95%: even at 2 gwei about 1% arrive too late
 * for it. The slower two ask for more, because at 95% and 90% a pick made on a
 * day was followed by a week under 95% in 16 of 287 replayed weeks; at 97% and
 * 95%, in none (2 Dec 2025 to 29 Nov 2026).
 */
const SET_ONCE_RULES: Record<
  SetOnceSpeed,
  { count: keyof LandedCounts; windowShare: number; worstDayShare: number }
> = {
  nextBlock: {
    count: 'nextBlockCount',
    windowShare: 0.95,
    worstDayShare: 0.9,
  },
  twoBlocks: {
    count: 'within24sCount',
    windowShare: 0.97,
    worstDayShare: 0.95,
  },
  minute: { count: 'within60sCount', windowShare: 0.97, worstDayShare: 0.95 },
}

/** Round tips a person would type, cheapest first. The mempool data starts at 0.01 gwei */
const SET_ONCE_CANDIDATES_GWEI = [
  0.01, 0.02, 0.03, 0.05, 0.1, 0.2, 0.3, 0.5, 1, 2,
] as const
const SET_ONCE_WINDOWS = [7, 30, 90] as const
/** A tip stands for the transactions tipping 1× to 1.26× it, as the tier grading does */
const TIP_BAND = 1.26
/** A day with fewer transactions in the band is noise, not a worst day */
const MIN_DAY_TXS = 500

type LandedCounts = Pick<
  GasFeesTipLevelDay,
  'txCount' | 'nextBlockCount' | 'within24sCount' | 'within60sCount'
>

export interface SetOnceOption {
  speed: SetOnceSpeed
  /** What it had to keep, from SET_ONCE_RULES */
  windowShare: number
  worstDayShare: number
  /** undefined when no candidate up to 2 gwei kept the rule */
  tipGwei: number | undefined
  /** The target speed's share in each window, newest window first */
  windows: { days: number; share: number }[]
  worstDay: { timestamp: number; share: number } | undefined
  /** Over the longest window, the share for every speed */
  shares: Record<SetOnceSpeed, number>
}

export interface SetOnceTips {
  /** The longest window's days */
  period: DayPeriod
  options: SetOnceOption[]
}

/**
 * For each speed, the cheapest round tip that would have kept the speed's rule
 * in every window ending on the newest complete day. Reads what happened to
 * transactions that tipped about as much, so it says "would have", not "will".
 */
export function toSetOnceTips(
  levelDays: GasFeesTipLevelDay[],
): SetOnceTips | undefined {
  const days = [...new Set(levelDays.map((d) => d.timestamp))].sort(
    (a, b) => a - b,
  )
  const last = days.at(-1)
  if (last === undefined) return undefined
  const longest = Math.max(...SET_ONCE_WINDOWS)
  const inWindow = (windowDays: number) => {
    const from = last - (windowDays - 1) * UnixTime.DAY
    return days.filter((d) => d >= from)
  }
  const period = toDayPeriod(inWindow(longest))
  if (!period) return undefined

  const counts = bandCounts(levelDays)
  const options = SET_ONCE_SPEEDS.map((speed): SetOnceOption => {
    const rule = SET_ONCE_RULES[speed]
    const judge = (tip: number) => {
      const windows = SET_ONCE_WINDOWS.map((windowDays) => ({
        days: windowDays,
        share: share(counts(tip, inWindow(windowDays)), rule.count),
      }))
      const worstDay = findWorstDay(
        inWindow(longest).map((day) => ({ day, c: counts(tip, [day]) })),
        rule.count,
      )
      const kept =
        windows.every((w) => w.share >= rule.windowShare) &&
        worstDay !== undefined &&
        worstDay.share >= rule.worstDayShare
      return { tip, windows, worstDay, kept }
    }
    const judged = SET_ONCE_CANDIDATES_GWEI.map(judge)
    const pick = judged.find((j) => j.kept)
    // Without a pick, show how the most expensive candidate fell short
    const shown = pick ?? judged.at(-1)
    const longestCounts = shown && counts(shown.tip, inWindow(longest))
    return {
      speed,
      windowShare: rule.windowShare,
      worstDayShare: rule.worstDayShare,
      tipGwei: pick?.tip,
      windows: shown?.windows ?? [],
      worstDay: shown?.worstDay,
      shares: Object.fromEntries(
        SET_ONCE_SPEEDS.map((s) => [
          s,
          longestCounts ? share(longestCounts, SET_ONCE_RULES[s].count) : 0,
        ]),
      ) as Record<SetOnceSpeed, number>,
    }
  })
  return { period, options }
}

function bandCounts(levelDays: GasFeesTipLevelDay[]) {
  const byDay = new Map<number, GasFeesTipLevelDay[]>()
  for (const row of levelDays) {
    const rows = byDay.get(row.timestamp) ?? []
    rows.push(row)
    byDay.set(row.timestamp, rows)
  }
  return (tipGwei: number, days: number[]): LandedCounts => {
    const fromWei = tipGwei * 1e9
    const total = {
      txCount: 0,
      nextBlockCount: 0,
      within24sCount: 0,
      within60sCount: 0,
    }
    for (const day of days) {
      for (const row of byDay.get(day) ?? []) {
        // A level starting at the tip is in, though float wei may sit a hair below it
        if (row.tipFromWei < fromWei * 0.999) continue
        if (row.tipFromWei >= fromWei * TIP_BAND) continue
        total.txCount += row.txCount
        total.nextBlockCount += row.nextBlockCount
        total.within24sCount += row.within24sCount
        total.within60sCount += row.within60sCount
      }
    }
    return total
  }
}

function share(counts: LandedCounts, key: keyof LandedCounts): number {
  return counts.txCount === 0 ? 0 : counts[key] / counts.txCount
}

function findWorstDay(
  days: { day: number; c: LandedCounts }[],
  key: keyof LandedCounts,
): SetOnceOption['worstDay'] {
  let worst: SetOnceOption['worstDay']
  for (const { day, c } of days) {
    if (c.txCount < MIN_DAY_TXS) continue
    const s = share(c, key)
    if (!worst || s < worst.share) worst = { timestamp: day, share: s }
  }
  return worst
}
