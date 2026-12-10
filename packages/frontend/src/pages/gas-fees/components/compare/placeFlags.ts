interface FlagInput {
  /** Its line, px */
  x: number
  /** Room for its dot and name, from just left of the line; undefined for a marker that is never named */
  width: number | undefined
}

interface PlacedFlag {
  /** 0 is the lane next to the plot; undefined when no lane has room for even its dot */
  lane: number | undefined
  named: boolean
}

type Span = [number, number]

/** Half the room a dot takes, px */
const DOT = 5

/**
 * Flags in lanes above the plot, given left to right. No name covers another
 * and no line crosses a name: each flag takes the highest lane where its name
 * fits and its line meets no name on the way down, so flags close together
 * step down to the right. One without room for its name is a dot in the
 * lowest lane, where that is free
 */
export function placeFlags<T extends FlagInput>(
  flags: T[],
  laneCount: number,
): (T & PlacedFlag)[] {
  const names: Span[][] = Array.from({ length: laneCount }, () => [])
  const free = (lane: number, [from, to]: Span) =>
    (names[lane] ?? []).every(([a, b]) => to < a || from > b)
  const dotAt = (x: number): Span => [x - DOT, x + DOT]
  const lineIsClear = (x: number, lane: number) =>
    names.slice(0, lane).every((_, below) => free(below, dotAt(x)))

  const placed = flags.map((flag): T & PlacedFlag => {
    if (flag.width === undefined)
      return { ...flag, lane: undefined, named: false }
    const span: Span = [flag.x - DOT, flag.x - DOT + flag.width]
    for (let lane = laneCount - 1; lane >= 0; lane--) {
      if (free(lane, span) && lineIsClear(flag.x, lane)) {
        names[lane]?.push(span)
        return { ...flag, lane, named: true }
      }
    }
    return { ...flag, lane: undefined, named: false }
  })
  // Dots go in after every name, so none takes a name's place
  return placed.map((flag) =>
    flag.named
      ? flag
      : { ...flag, lane: free(0, dotAt(flag.x)) ? 0 : undefined },
  )
}
