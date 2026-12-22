import { assert } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { computeGraphLayout } from './computeGraphLayout'
import {
  getDenseGeometry,
  getSideLabels,
  SIDE_LABEL_HEIGHT,
} from './denseLayout'

describe(getDenseGeometry.name, () => {
  it('keeps names under the bubbles while they have room', () => {
    expect(getDenseGeometry(12, 350, 350)).toEqual(undefined)
    expect(getDenseGeometry(21, 600, 650)).toEqual(undefined)
  })

  it('changes the layout once names run into each other', () => {
    expect(getDenseGeometry(13, 350, 350)?.hasLabels).toEqual(false)
    expect(getDenseGeometry(22, 600, 650)?.hasLabels).toEqual(true)
  })

  it('has labels when they fit beside the circle', () => {
    expect(getDenseGeometry(26, 700, 900)).toEqual({
      circleRadius: 284,
      hasLabels: true,
    })
  })

  it('shrinks the circle to make room for labels', () => {
    expect(getDenseGeometry(26, 700, 700)).toEqual({
      circleRadius: 219,
      hasLabels: true,
    })
  })

  it('drops labels and fills the width on phones', () => {
    expect(getDenseGeometry(25, 350, 350)).toEqual({
      circleRadius: 147,
      hasLabels: false,
    })
  })
})

describe(computeGraphLayout.name, () => {
  const layoutOf = (volumes: number[]) =>
    computeGraphLayout(
      volumes.map((_, i) => `chain-${i}`),
      volumes.map((totalVolume, i) => ({ chainId: `chain-${i}`, totalVolume })),
      600,
      false,
    )

  it('shrinks bubbles of the regular layout that would overlap', () => {
    // Large next to small, except for the last and first: both are large
    const volumes = Array.from({ length: 21 }, (_, i) => (i < 11 ? 100 : 20))
    const nodes = [...layoutOf(volumes).values()]
    for (const [i, a] of nodes.entries()) {
      const b = nodes[(i + 1) % nodes.length]
      assert(b)
      expect(a.radius + b.radius).toBeLessThanOrEqual(
        Math.hypot(a.x - b.x, a.y - b.y) + 1e-6,
      )
    }
  })

  it('keeps bubble sizes when they fit', () => {
    const largest = Math.max(
      ...[...layoutOf([100, 1, 1, 1, 1, 1]).values()].map((n) => n.radius),
    )
    expect(largest).toEqual(50)
  })
})

describe(getSideLabels.name, () => {
  // As wide as "BNB Smart Chain", the longest name
  const LABEL_WIDTH = 100

  it('keeps labels within the available space when all bubbles are large', () => {
    for (const [count, size, width] of [
      [22, 600, 650],
      [24, 600, 750],
      [26, 700, 700],
      [20, 400, 550],
      [25, 400, 550],
      [25, 480, 700],
      [31, 480, 700],
      [31, 600, 750],
    ] as const) {
      const geometry = getDenseGeometry(count, size, width)
      if (!geometry?.hasLabels) continue

      const ids = Array.from({ length: count }, (_, i) => `chain-${i}`)
      const layout = computeGraphLayout(
        ids,
        ids.map((chainId) => ({ chainId, totalVolume: 1 })),
        size,
        false,
        undefined,
        geometry?.circleRadius,
      )
      const labels = [...getSideLabels(layout, size / 2).values()]
      const rise = labels.map(
        (label) => Math.abs(label.y - size / 2) + SIDE_LABEL_HEIGHT / 2,
      )
      expect(Math.max(...rise)).toBeLessThanOrEqual(size / 2)
      const reach = labels
        .filter((label) => label.textAnchor !== 'middle')
        .map((label) => Math.abs(label.x - size / 2) + LABEL_WIDTH)
      expect(Math.max(...reach)).toBeLessThanOrEqual(width / 2)
    }
  })

  it('never overlaps labels with each other', () => {
    for (let count = 8; count <= 40; count++) {
      for (const [size, width] of [
        [480, 700],
        [600, 750],
        [750, 900],
      ] as const) {
        const geometry = getDenseGeometry(count, size, width)
        if (!geometry?.hasLabels) continue

        const ids = Array.from({ length: count }, (_, i) => `chain-${i}`)
        const volumes = ids.map((chainId, i) => ({
          chainId,
          totalVolume: 1 / (i + 1) ** 2,
        }))
        const layout = computeGraphLayout(
          ids,
          volumes,
          size,
          false,
          undefined,
          geometry.circleRadius,
        )
        const boxes = [...getSideLabels(layout, size / 2).values()].map((l) => {
          const left =
            l.textAnchor === 'start'
              ? l.x
              : l.textAnchor === 'end'
                ? l.x - LABEL_WIDTH
                : l.x - LABEL_WIDTH / 2
          return { left, right: left + LABEL_WIDTH, y: l.y }
        })

        const overlaps = boxes.flatMap((a, i) =>
          boxes
            .slice(i + 1)
            .filter(
              (b) =>
                a.left < b.right &&
                b.left < a.right &&
                Math.abs(a.y - b.y) < SIDE_LABEL_HEIGHT - 0.01,
            ),
        )
        expect(overlaps).toEqual([])
      }
    }
  })
})
