import type { FlowsGraphLayout } from './computeGraphLayout'

/** The circle's radius as a share of the graph, with names under the bubbles. */
export const REGULAR_CIRCLE_SHARE = 0.4
/**
 * The least arc per chain at which names stay under the bubbles. Names may
 * touch a neighbour slightly before that, which is still easier to follow than
 * a different layout: this switches at 13 chains on a 390px phone, 22 on a
 * laptop.
 */
const MIN_REGULAR_ARC = 70
const MAX_CIRCLE_SHARE = 0.42
/** A circle smaller than this wastes the graph, so names go in the list. */
const MIN_LABELLED_CIRCLE_SHARE = 0.25
/**
 * Share of the arc between neighbours a bubble's radius may take up in the
 * dense layout. Below half, so bubbles never touch.
 */
export const DENSE_BUBBLE_ARC_SHARE = 0.46
/** Fits "BNB Smart Chain", the longest name. */
const SIDE_LABEL_WIDTH = 100
/** Vertical space of a side label: a name line and a net flow line. */
export const SIDE_LABEL_HEIGHT = 28
const SIDE_LABEL_GAP = 6

export interface DenseGeometry {
  circleRadius: number
  /**
   * Whether names fit beside the circle. When they don't (phones), the graph
   * shows icons only and the chains are listed under it.
   */
  hasLabels: boolean
}

/** Returns undefined when names have enough room under the bubbles. */
export function getDenseGeometry(
  chainCount: number,
  size: number,
  availableWidth: number,
): DenseGeometry | undefined {
  const arcPerChain = (2 * Math.PI * size * REGULAR_CIRCLE_SHARE) / chainCount
  if (arcPerChain >= MIN_REGULAR_ARC) return undefined

  const maxRadius = size * MAX_CIRCLE_SHARE
  // Around the circle there has to be room for the largest bubble, which grows
  // with the circle, then the gap and the label.
  const bubbleShare = (2 * Math.PI * DENSE_BUBBLE_ARC_SHARE) / chainCount
  let labelledRadius = Math.floor(
    (Math.min(
      availableWidth / 2 - SIDE_LABEL_WIDTH,
      size / 2 - SIDE_LABEL_HEIGHT,
    ) -
      SIDE_LABEL_GAP) /
      (1 + bubbleShare),
  )
  // Half of the labels are stacked on each side, so the circle has to be about
  // as tall as that stack for labels to stay next to their bubbles.
  const minLabelledRadius = Math.max(
    (chainCount * SIDE_LABEL_HEIGHT) / 4 - 30,
    size * MIN_LABELLED_CIRCLE_SHARE,
  )
  // Labels that move apart reach further up and down, less so on a smaller circle
  while (
    labelledRadius >= minLabelledRadius &&
    getLabelsReach(chainCount, labelledRadius, bubbleShare) > size / 2
  ) {
    labelledRadius--
  }
  const hasLabels = labelledRadius >= minLabelledRadius

  return { circleRadius: hasLabels ? labelledRadius : maxRadius, hasLabels }
}

/** How far labels reach above or below the centre when all bubbles are large. */
function getLabelsReach(
  chainCount: number,
  circleRadius: number,
  bubbleShare: number,
) {
  const radius = circleRadius * bubbleShare
  const layout: FlowsGraphLayout = new Map(
    Array.from({ length: chainCount }, (_, i) => {
      const angle = (2 * Math.PI * i) / chainCount - Math.PI / 2
      const x = circleRadius * Math.cos(angle)
      const y = circleRadius * Math.sin(angle)
      return [`${i}`, { x, y, radius, angle }]
    }),
  )
  const reaches = [...getSideLabels(layout, 0).values()].map(({ y }) =>
    Math.abs(y),
  )
  return Math.max(...reaches) + SIDE_LABEL_HEIGHT / 2
}

export interface SideLabel {
  x: number
  /** Vertical centre of the label. */
  y: number
  textAnchor: 'start' | 'middle' | 'end'
}

/**
 * Places horizontal labels outside the circle, next to their bubbles. Where
 * neighbours would overlap, labels move away from the horizontal axis, into
 * the free space above and below the circle.
 */
export function getSideLabels(
  layout: FlowsGraphLayout,
  center: number,
): Map<string, SideLabel> {
  const labels = new Map<string, SideLabel>()
  const quadrants = new Map<string, { id: string; label: SideLabel }[]>()
  const poles: { id: string; label: SideLabel; up: boolean }[] = []

  for (const [id, node] of layout) {
    const cos = Math.cos(node.angle)
    const sin = Math.sin(node.angle)
    const offset = node.radius + SIDE_LABEL_GAP
    const isPole = Math.abs(cos) < 1e-6
    const label: SideLabel = {
      x: node.x + offset * cos,
      y: node.y + (offset + SIDE_LABEL_HEIGHT / 2) * sin,
      textAnchor: isPole ? 'middle' : cos > 0 ? 'start' : 'end',
    }
    labels.set(id, label)

    const up = node.y < center
    if (isPole) {
      poles.push({ id, label, up })
      continue
    }
    const key = `${cos > 0}-${up}`
    quadrants.set(key, [...(quadrants.get(key) ?? []), { id, label }])
  }

  // Closest label to the horizontal axis on each side, so that the first
  // labels above and below it keep their distance too.
  for (const isRight of [true, false]) {
    let previousY: number | undefined
    const below = quadrants.get(`${isRight}-false`) ?? []
    for (const { label } of below.sort((a, b) => a.label.y - b.label.y)) {
      if (previousY !== undefined) {
        label.y = Math.max(label.y, previousY + SIDE_LABEL_HEIGHT)
      }
      previousY = label.y
    }
    previousY = below[0]?.label.y
    const above = quadrants.get(`${isRight}-true`) ?? []
    for (const { label } of above.sort((a, b) => b.label.y - a.label.y)) {
      if (previousY !== undefined) {
        label.y = Math.min(label.y, previousY - SIDE_LABEL_HEIGHT)
      }
      previousY = label.y
    }
  }

  // The top and bottom labels are centred, so they reach over the start of
  // their neighbours' labels and have to clear them.
  for (const { label, up } of poles) {
    const neighbours = [true, false].flatMap((isRight) =>
      (quadrants.get(`${isRight}-${!up ? 'false' : 'true'}`) ?? [])
        .filter((n) => Math.abs(n.label.x - label.x) < POLE_LABEL_HALF_WIDTH)
        .map((n) => n.label.y),
    )
    if (neighbours.length === 0) continue
    label.y = up
      ? Math.min(label.y, Math.min(...neighbours) - SIDE_LABEL_HEIGHT)
      : Math.max(label.y, Math.max(...neighbours) + SIDE_LABEL_HEIGHT)
  }

  return labels
}

const POLE_LABEL_HALF_WIDTH = 55
