interface ChipInput {
  key: string
  /** The dot's position, px from the track's left */
  x: number
  width: number
}

interface PlacedChip {
  key: string
  lane: 'above' | 'below'
  /** The chip's left edge, kept inside the track */
  left: number
}

const GAP = 4

/**
 * Chips centred on their dots, in two lanes: each goes above when it fits
 * there, else below, else where it covers least, in the given order. Chips
 * that still meet in a lane are moved apart, so each can be read
 */
export function placeChips(
  chips: ChipInput[],
  trackWidth: number,
): PlacedChip[] {
  const taken: Record<PlacedChip['lane'], [number, number][]> = {
    above: [],
    below: [],
  }
  const placed = chips.map((chip) => {
    const left = Math.min(
      Math.max(0, chip.x - chip.width / 2),
      Math.max(0, trackWidth - chip.width),
    )
    const span: [number, number] = [left - GAP, left + chip.width + GAP]
    // How much the chip would cover of those already in a lane
    const overlap = (lane: PlacedChip['lane']) =>
      taken[lane].reduce(
        (sum, [a, b]) =>
          sum + Math.max(0, Math.min(b, span[1]) - Math.max(a, span[0])),
        0,
      )
    const lane: PlacedChip['lane'] =
      overlap('above') <= overlap('below') ? 'above' : 'below'
    taken[lane].push(span)
    return { key: chip.key, lane, left, width: chip.width }
  })
  for (const lane of ['above', 'below'] as const) {
    spread(
      placed.filter((c) => c.lane === lane).sort((a, b) => a.left - b.left),
      trackWidth,
    )
  }
  return placed.map(({ key, lane, left }) => ({ key, lane, left }))
}

/** Moves chips that overlap to the right, then back to the left from the track's end */
function spread(chips: { left: number; width: number }[], trackWidth: number) {
  chips.forEach((chip, i) => {
    const before = chips[i - 1]
    if (before)
      chip.left = Math.max(chip.left, before.left + before.width + GAP)
  })
  for (let i = chips.length - 1; i >= 0; i--) {
    const chip = chips[i]
    const after = chips[i + 1]
    if (!chip) continue
    const end = after ? after.left - GAP : trackWidth
    chip.left = Math.max(0, Math.min(chip.left, end - chip.width))
  }
}
