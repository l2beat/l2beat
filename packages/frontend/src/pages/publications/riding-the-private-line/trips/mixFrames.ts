import type { TripMap } from './compareTrips'
import type { LineMapLayout } from './layoutLineMap'
import type { Rows } from './lineMapRows'

/** A map and where each of its parts is drawn. */
export interface MapFrame {
  map: TripMap
  layout: LineMapLayout
  rows: Rows
  /** Both ends of each line, by its key. */
  lines: Map<string, [number, number]>
}

/** Moves what both maps have. What only `to` has is already in its place. */
export function mixFrames(
  from: MapFrame,
  to: MapFrame,
  progress: number,
): MapFrame {
  // Exact at both ends, unlike a + (b - a) * progress.
  const mixNumber = (a: number, b: number) => a * (1 - progress) + b * progress
  const mixYs = <K>(a: Map<K, number>, b: Map<K, number>) =>
    new Map([...b].map(([key, y]) => [key, mixNumber(a.get(key) ?? y, y)]))
  const mixBox = (a: typeof to.layout.pool, b: typeof to.layout.pool) => ({
    x: mixNumber(a.x, b.x),
    width: mixNumber(a.width, b.width),
  })
  const [layoutA, layoutB] = [from.layout, to.layout]
  const [rowsA, rowsB] = [from.rows, to.rows]
  return {
    map: to.map,
    layout: {
      width: mixNumber(layoutA.width, layoutB.width),
      step: mixNumber(layoutA.step, layoutB.step),
      columns: new Map(
        [...layoutB.columns].map(([key, b]) => {
          const a = layoutA.columns.get(key) ?? b
          return [
            key,
            {
              x: mixNumber(a.x, b.x),
              left: mixNumber(a.left, b.left),
              right: mixNumber(a.right, b.right),
            },
          ]
        }),
      ),
      machines: [
        mixBox(layoutA.machines[0], layoutB.machines[0]),
        mixBox(layoutA.machines[1], layoutB.machines[1]),
      ],
      pool: mixBox(layoutA.pool, layoutB.pool),
    },
    rows: {
      lanes: mixYs(rowsA.lanes, rowsB.lanes),
      watchers: mixYs(rowsA.watchers, rowsB.watchers),
      lastLane: mixNumber(rowsA.lastLane, rowsB.lastLane),
      phases: mixNumber(rowsA.phases, rowsB.phases),
      rail: mixNumber(rowsA.rail, rowsB.rail),
      lastWatcher: mixNumber(rowsA.lastWatcher, rowsB.lastWatcher),
      height: mixNumber(rowsA.height, rowsB.height),
    },
    // A line that now ends at another stop grows or shrinks to it.
    lines: new Map(
      [...to.lines].map(([key, end]) => {
        const start = from.lines.get(key) ?? end
        return [key, [mixNumber(start[0], end[0]), mixNumber(start[1], end[1])]]
      }),
    ),
  }
}
