const GLIDE_SECONDS = 0.9

/** A number on its way to another, from wherever it is when that changes */
export class Glide {
  private from = 0
  to = 0
  private since: number | undefined

  aim(to: number, t: number, isAtOnce: boolean) {
    if (isAtOnce || this.since === undefined) {
      this.from = to
      this.since = Number.NEGATIVE_INFINITY
    } else if (to !== this.to) {
      this.from = this.at(t)
      this.since = t
    }
    this.to = to
  }

  at(t: number) {
    return this.from + (this.to - this.from) * ease(t - (this.since ?? t))
  }

  isMoving(t: number) {
    return this.since !== undefined && t - this.since < GLIDE_SECONDS
  }
}

/** One curve for all that moves, so tiles and the scale stay together */
export function ease(seconds: number) {
  return 1 - (1 - clamp01(seconds / GLIDE_SECONDS)) ** 5
}

export function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}
