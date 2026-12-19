interface FlagInput {
  /** Its line, px */
  x: number
  /** Room for its dot and name, from just past the line; undefined for a marker that is never named */
  width: number | undefined
}

interface PlacedFlag {
  /** 0 is the lane next to the plot; undefined when no lane has room for even its dot */
  lane: number | undefined
  /** The side of its line its name runs to; undefined for a dot */
  name: 'right' | 'left' | undefined
}

type Span = [number, number]

/** Half the room a dot takes, px */
const DOT = 5

/**
 * Flags in lanes above the plot, given left to right. No name covers another
 * and no line crosses a name: each flag takes the highest lane where its name
 * fits and its line meets no name on the way down, so flags close together
 * step down to the right. A name runs right of its line, or left where it
 * would pass the plot's right edge. One without room for its name on either
 * side is a dot in the lowest lane, where that is free
 */
export function placeFlags<T extends FlagInput>(
  flags: T[],
  laneCount: number,
  [left, right]: Span,
): (T & PlacedFlag)[] {
  const names: Span[][] = Array.from({ length: laneCount }, () => [])
  const lines: { x: number; lane: number }[] = []
  const free = (lane: number, [from, to]: Span) =>
    (names[lane] ?? []).every(([a, b]) => to < a || from > b)
  const dotAt = (x: number): Span => [x - DOT, x + DOT]
  const lineIsClear = (x: number, lane: number) =>
    names.slice(0, lane).every((_, below) => free(below, dotAt(x)))
  const crossesNoLine = (lane: number, [from, to]: Span) =>
    lines.every((line) => line.lane <= lane || line.x < from || line.x > to)

  const placed = flags.map((flag): T & PlacedFlag => {
    const dot = { ...flag, lane: undefined, name: undefined }
    if (flag.width === undefined) return dot
    const toRight: Span = [flag.x - DOT, flag.x - DOT + flag.width]
    const toLeft: Span = [flag.x + DOT - flag.width, flag.x + DOT]
    const name =
      toRight[1] <= right ? 'right' : toLeft[0] >= left ? 'left' : undefined
    if (name === undefined) return dot
    const span = name === 'right' ? toRight : toLeft
    for (let lane = laneCount - 1; lane >= 0; lane--) {
      if (
        free(lane, span) &&
        lineIsClear(flag.x, lane) &&
        crossesNoLine(lane, span)
      ) {
        names[lane]?.push(span)
        lines.push({ x: flag.x, lane })
        return { ...flag, lane, name }
      }
    }
    return dot
  })
  // Dots go in after every name, so none takes a name's place
  return placed.map((flag) =>
    flag.name
      ? flag
      : { ...flag, lane: free(0, dotAt(flag.x)) ? 0 : undefined },
  )
}
