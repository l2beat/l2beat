/** No block takes longer than this to show, also after a while in another tab */
const ALL_WITHIN = 0.3
const APART = 0.06

/** When each flow came on screen, with those that came together a beat apart */
export class FlowArrivals {
  private at: Map<string, number> | undefined

  /** `keys` are all there are now, oldest first; `t` is in seconds */
  update(keys: string[], t: number) {
    const known = this.at
    const added = keys.filter((key) => !known?.has(key))
    const apart = Math.min(APART, ALL_WITHIN / added.length)
    const startOf = new Map(added.map((key, i) => [key, t + i * apart]))
    this.at = new Map(
      keys.map((key) => [
        key,
        // What is there at the start has been there before
        known?.get(key) ??
          (known && startOf.get(key)) ??
          Number.NEGATIVE_INFINITY,
      ]),
    )
  }

  /** Below zero for one whose turn has not come, and endless for one from before the live ones */
  age(key: string, t: number) {
    return t - (this.at?.get(key) ?? Number.NEGATIVE_INFINITY)
  }
}
