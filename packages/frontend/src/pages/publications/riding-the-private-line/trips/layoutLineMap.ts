import type { MapColumn } from './compareTrips'

const PADDING = 6
const MACHINE_WIDTH = 44
const POOL_WIDTH = 44
const POOL_GAP = 10
/** Room for the verdicts. */
const VERDICT_WIDTH = 96
const PHASE_GAP = 8
/** Distance from a machine or the pool to the nearest stop, in stops. */
const EDGE = 0.62
/** A column after a ghost sits closer, since a ghost draws less. */
const AFTER_GHOST = 0.68
const MAX_STEP = 82

export interface LineMapLayout {
  width: number
  step: number
  /** Centre and band edges of each column, by its key. */
  columns: Map<string, { x: number; left: number; right: number }>
  /** Before and after the pool. */
  machines: [Box, Box]
  pool: Box
}

interface Box {
  x: number
  width: number
}

/** Spreads the columns over the width, or past it when they need more room. */
export function layoutLineMap(
  columns: MapColumn[],
  available: number,
  minStep: number,
): LineMapLayout {
  const previous = (i: number) => {
    const column = columns[i - 1]
    return column?.afterPool === columns[i]?.afterPool ? column : undefined
  }
  // Steps and phase gaps before each column, the first of a side excluded.
  const steps = columns.map((_, i) => {
    const before = previous(i)
    if (!before) return 0
    return before.ghost ? AFTER_GHOST : 1
  })
  const gaps = columns.map((column, i) => {
    const before = previous(i)
    return before && before.stop.phase !== column.stop.phase ? PHASE_GAP : 0
  })
  const last = columns[columns.length - 1]
  const right = Math.max(VERDICT_WIDTH, last ? getNameReach(last) : 0)
  const fixed =
    PADDING + MACHINE_WIDTH * 2 + POOL_WIDTH + POOL_GAP + right + sum(gaps)
  const step = Math.max(
    minStep,
    Math.min(MAX_STEP, (available - fixed) / (sum(steps) + EDGE * 4)),
  )

  const before: Box = { x: PADDING, width: MACHINE_WIDTH }
  let x = before.x + before.width + step * EDGE
  let pool: Box = { x, width: POOL_WIDTH }
  let after: Box = { x, width: MACHINE_WIDTH }
  const centres = columns.map((column, i) => {
    if (i > 0 && !previous(i) && column.afterPool) {
      pool = { x: x + step * EDGE, width: POOL_WIDTH }
      after = { x: pool.x + pool.width + POOL_GAP, width: MACHINE_WIDTH }
      x = after.x + after.width + step * EDGE
    } else {
      x += step * (steps[i] ?? 0) + (gaps[i] ?? 0)
    }
    return round(x)
  })

  return {
    width: Math.ceil(Math.max(x + right, available)),
    step,
    columns: new Map(
      columns.map((column, i) => {
        const centre = centres[i] ?? 0
        const toEdge = (neighbour: number | undefined) =>
          Math.min(
            step,
            Math.abs((neighbour ?? Number.POSITIVE_INFINITY) - centre),
          ) / 2
        const next = previous(i + 1) ? centres[i + 1] : undefined
        return [
          column.key,
          {
            x: centre,
            left: centre - toEdge(previous(i) ? centres[i - 1] : undefined),
            right: centre + toEdge(next),
          },
        ]
      }),
    ),
    machines: [before, after],
    pool,
  }
}

/**
 * How far a stop's slanted name reaches past its column. Estimated on the wide
 * side from the 11.5px text, since the server cannot measure it.
 */
function getNameReach({ stop }: MapColumn) {
  const length = stop.name.length * 6.5 + stop.what.length * 5.7
  return length * Math.SQRT1_2 + 4
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}

function round(value: number) {
  return Math.round(value * 10) / 10
}
