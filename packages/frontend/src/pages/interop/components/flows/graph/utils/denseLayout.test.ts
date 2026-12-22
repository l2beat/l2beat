import { expect } from 'earl'
import { computeGraphLayout } from './computeGraphLayout'
import {
  getDenseGeometry,
  getSideLabels,
  SIDE_LABEL_HEIGHT,
} from './denseLayout'

describe(getDenseGeometry.name, () => {
  it('keeps names under the bubbles while they have room', () => {
    expect(getDenseGeometry(9, 350, 350)).toEqual(undefined)
    expect(getDenseGeometry(12, 600, 650)).toEqual(undefined)
  })

  it('moves names into a list on phones from 10 chains', () => {
    expect(getDenseGeometry(10, 350, 350)?.hasLabels).toEqual(false)
  })

  it('moves names beside the circle sooner than into a list', () => {
    expect(getDenseGeometry(13, 600, 650)?.hasLabels).toEqual(true)
    expect(getDenseGeometry(13, 500, 500)?.hasLabels).toEqual(undefined)
  })

  it('has labels when they fit beside the circle', () => {
    expect(getDenseGeometry(25, 700, 900)).toEqual({
      circleRadius: 294,
      hasLabels: true,
    })
  })

  it('shrinks the circle to make room for labels', () => {
    expect(getDenseGeometry(25, 700, 700)).toEqual({
      circleRadius: 220,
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
