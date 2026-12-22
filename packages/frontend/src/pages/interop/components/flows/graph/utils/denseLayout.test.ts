import { expect } from 'earl'
import { computeGraphLayout } from './computeGraphLayout'
import {
  getDenseGeometry,
  getSideLabels,
  SIDE_LABEL_HEIGHT,
} from './denseLayout'

describe(getDenseGeometry.name, () => {
  it('keeps names under the bubbles while they have room', () => {
    expect(getDenseGeometry(8, 350, 350)).toEqual(undefined)
    expect(getDenseGeometry(12, 600, 650)).toEqual(undefined)
  })

  it('moves names into a list on phones from 9 or 10 chains', () => {
    expect(getDenseGeometry(9, 350, 350)?.hasLabels).toEqual(false)
    expect(getDenseGeometry(10, 398, 350)?.hasLabels).toEqual(false)
  })

  it('moves names beside the circle sooner than into a list', () => {
    expect(getDenseGeometry(12, 500, 650)?.hasLabels).toEqual(true)
    expect(getDenseGeometry(12, 500, 500)).toEqual(undefined)
  })

  it('has labels when they fit beside the circle', () => {
    expect(getDenseGeometry(25, 700, 900)).toEqual({
      circleRadius: 283,
      hasLabels: true,
    })
  })

  it('shrinks the circle to make room for labels', () => {
    expect(getDenseGeometry(25, 700, 700)).toEqual({
      circleRadius: 218,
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

describe(getSideLabels.name, () => {
  // As wide as "BNB Smart Chain", the longest name
  const LABEL_WIDTH = 100

  it('keeps labels within the available space when all bubbles are large', () => {
    for (const [count, size, width] of [
      [13, 600, 650],
      [16, 600, 750],
      [25, 700, 700],
    ] as const) {
      const geometry = getDenseGeometry(count, size, width)
      expect(geometry?.hasLabels).toEqual(true)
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
