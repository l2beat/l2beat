import type { Browser, CDPSession, Page } from 'playwright/test'

/**
 * What the /blobs ratchets share: the page opened at the belt once it is
 * live, the chain's clock, and the counts read from a trace.
 */

export const SLOT_MS = 12_000
const GENESIS_MS = 1606824023_000

/** /blobs scrolled to the belt, as a visitor watches it, once it is live */
export async function openBlobs(
  browser: Browser,
  width: number,
  height: number,
) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
  })
  const page = await context.newPage()
  await page.addInitScript(countBeltPaints)
  const cdp = await context.newCDPSession(page)
  await cdp.send('Performance.enable')
  await page.goto('/blobs', { waitUntil: 'load' })
  await page.addStyleTag({ content: STOP_LIVE_PING })
  await page.evaluate(PAUSE_SVG_ANIMATIONS)
  await page.locator('canvas[role=img]').scrollIntoViewIfNeeded()
  // the status itself, as it has a short and a long wording, one per width
  await page.getByRole('status').filter({ hasText: 'Live' }).waitFor()
  await page.evaluate(installFrameProbe)
  return { page, cdp, close: () => context.close() }
}

export function untilNextSlotMs() {
  const intoSlot = (Date.now() - GENESIS_MS) % SLOT_MS
  return SLOT_MS - intoSlot
}

export function currentSlot() {
  return Math.floor((Date.now() - GENESIS_MS) / SLOT_MS)
}

/**
 * How many rows of the posters table the block of each slot washed as it
 * landed: one per poster in it, the unattributed sharing one. 0 for a slot
 * that was missed or has left the belt
 */
export async function rowsLandedBySlot(
  page: Page,
): Promise<Map<number, number>> {
  const response = await page.request.get(
    `/api/trpc/da.liveBlobs?input=${encodeURIComponent('{}')}`,
  )
  const { blocks } = (await response.json()).result.data as {
    blocks: { slot: number; batches?: { projectId?: string }[] }[]
  }
  return new Map(
    blocks.map((block) => [
      block.slot,
      new Set((block.batches ?? []).map((batch) => batch.projectId)).size,
    ]),
  )
}

export interface TraceEvent {
  name: string
  ph: string
  /** Microseconds */
  ts: number
  args?: { elementCount?: number }
}

export function traceEvents(trace: Buffer): TraceEvent[] {
  const parsed = JSON.parse(trace.toString('utf8'))
  return Array.isArray(parsed) ? parsed : parsed.traceEvents
}

/** Elements each style recalculation went through, summed over the trace */
export function countRestyledElements(events: TraceEvent[]) {
  let restyled = 0
  for (const event of events) {
    if (event.name === 'UpdateLayoutTree' && event.ph === 'X') {
      restyled += event.args?.elementCount ?? 0
    }
  }
  return restyled
}

export async function metrics(cdp: CDPSession) {
  const { metrics } = await cdp.send('Performance.getMetrics')
  const byName = Object.fromEntries(metrics.map((m) => [m.name, m.value]))
  return {
    LayoutCount: byName.LayoutCount ?? 0,
    ScriptDuration: byName.ScriptDuration ?? 0,
  }
}

/** Each count at its lowest over the runs, as the ratchet compares the best */
export function bestOf<T extends Record<string, number>>(runs: T[]): T {
  const [first] = runs
  if (!first) throw new Error('No runs to take the best of')
  const best = { ...first }
  for (const key of Object.keys(best) as (keyof T)[]) {
    best[key] = Math.min(...runs.map((r) => r[key])) as T[keyof T]
  }
  return best
}

/** Whether the best of `runs` passes already, so another could not change it */
export function isUnderCeiling<C extends Record<string, number>>(
  runs: (C & Record<string, number>)[],
  ceiling: C | undefined,
): boolean {
  if (runs.length === 0 || !ceiling || process.env.UPDATE_CEILINGS) return false
  const best: Record<string, number | undefined> = bestOf(runs)
  return Object.entries(ceiling).every(
    ([key, max]) => (best[key] ?? Number.POSITIVE_INFINITY) <= max,
  )
}

export function lowerOf(existing: number | undefined, measured: number) {
  return existing === undefined ? measured : Math.min(existing, measured)
}

// Strings rather than closures: tsx injects a __name helper the page lacks.

// Headless Chromium runs even an opacity-only CSS animation on the main
// thread, so the LIVE dot's ping would restyle and paint every frame and hide
// any other per-frame cost; a browser with a GPU runs it on the compositor
const STOP_LIVE_PING = '.animate-ping { animation: none !important; }'

// The logo in the navbar beats for a second every five, laying out every frame
// of it, at a phase the slots know nothing of: a watch meets one beat or two,
// and its layouts would swing by 60 or so with it
const PAUSE_SVG_ANIMATIONS = `document
  .querySelectorAll('svg')
  .forEach((svg) => svg.pauseAnimations())`

// The belt clears its canvas once for every frame it paints; the mark puts
// that frame on the trace's clock
export const BELT_PAINT_MARK = 'belt-paint'
const countBeltPaints = `(() => {
  window.__beltPaints = 0
  const clearRect = CanvasRenderingContext2D.prototype.clearRect
  CanvasRenderingContext2D.prototype.clearRect = function (...args) {
    if (this.canvas.isConnected) {
      window.__beltPaints++
      performance.mark('${BELT_PAINT_MARK}')
    }
    return clearRect.apply(this, args)
  }
})()`

const installFrameProbe = `(() => {
  const w = window
  w.__frameGaps = []
  let last = performance.now()
  const loop = (now) => {
    w.__frameGaps.push(now - last)
    last = now
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
})()`

export const resetProbes = `(() => {
  window.__frameGaps = []
  window.__beltPaints = 0
  performance.clearMarks('${BELT_PAINT_MARK}')
})()`

// Over budget at 60 Hz, with a little slack for timer jitter
export const readProbes = `(() => {
  const gaps = window.__frameGaps
  return {
    beltPaints: window.__beltPaints,
    framesOverBudget: gaps.filter((g) => g > 20).length,
    maxFrameMs: Math.round(Math.max(...gaps)),
  }
})()`
