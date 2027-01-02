// The line of the unaudited-lines charts. The value only changes at an
// event, so the series is a step; each change is drawn as a short S-curve
// centered on its event, which reads softer than a right angle and still
// keeps the line flat wherever nothing happened.

export interface EasedPoint {
  /** Where the value starts to hold. */
  x: number
  y: number
}

/**
 * An SVG path through the steps: flat from each point to the next, with the
 * change eased over at most `width` px. A change next to another one gets
 * half the gap between them, so curves never overlap.
 */
export function getEasedStepPath(
  points: EasedPoint[],
  xEnd: number,
  width: number,
): string | undefined {
  const first = points[0]
  const last = points[points.length - 1]
  if (first === undefined || last === undefined) return undefined
  let path = `M${round(first.x)} ${round(first.y)}`
  for (let i = 1; i < points.length; i++) {
    const point = points[i]
    const previous = points[i - 1]
    if (point === undefined || previous === undefined) continue
    if (Math.abs(point.y - previous.y) < 0.05) continue
    const nextX = points[i + 1]?.x ?? xEnd
    const before = Math.max(0, Math.min(width / 2, (point.x - previous.x) / 2))
    const after = Math.max(0, Math.min(width / 2, (nextX - point.x) / 2))
    path += ` L${round(point.x - before)} ${round(previous.y)}`
    path += ` C${round(point.x)} ${round(previous.y)} ${round(point.x)} ${round(point.y)} ${round(point.x + after)} ${round(point.y)}`
  }
  return `${path} L${round(xEnd)} ${round(last.y)}`
}

/**
 * Where an event's marker sits: on the curve, which passes halfway between
 * the two values at the event's x. An event that changed nothing sits on the
 * flat line.
 */
export function getEventMarkerY(y: number, previousY: number | undefined) {
  return previousY === undefined ? y : (y + previousY) / 2
}

function round(value: number) {
  return Math.round(value * 10) / 10
}
