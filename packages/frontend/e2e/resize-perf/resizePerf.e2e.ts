import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { type CDPSession, expect, type Page, test } from 'playwright/test'
import { isUnderCeiling } from '../blobs-perf/blobsPage'

/**
 * Ratchet for drag-resizing the window: every page gets a ceiling on the
 * work one drag may cost, and the ceiling only moves down.
 *
 * The drag is 30 viewport steps issued as fast as the page can take them,
 * like a user pulling the window edge. It is repeated and the best run
 * counts: a regression shows up in every drag, while a stall from a busy CI
 * runner shows up in one, so the minimum tracks the code and not the machine.
 * It stops at the first drag to pass (see "Best of a few runs" in ../README.md).
 * Counts are the proxy because they are stable across machines. Script time
 * and slow frames are logged, not asserted, as they vary with the runner's
 * CPU (see ../README.md).
 *
 * Lower a ceiling by running with UPDATE_CEILINGS=1, which rewrites
 * ceilings.json from the current run plus the margins below.
 */
const CEILINGS_FILE = join(__dirname, 'ceilings.json')
const STEPS = 30
const DRAGS = 3
const FROM_WIDTH = 1400
const TO_WIDTH = 800
const HEIGHT = 900
// Layout counts swing by up to a fifth between runs of the same build, and
// every chart may settle twice if a step stalls.
const MARGIN = {
  layouts: (n: number) => Math.ceil(n * 1.25),
  chartRerenders: (n: number) => n * 2,
}

type Measurement = {
  layouts: number
  chartRerenders: number
  scriptMs: number
  styleRecalcs: number
  framesOver50: number
  maxFrameMs: number
}
type Ceilings = Record<string, Pick<Measurement, keyof typeof MARGIN>>
type Probes = Pick<
  Measurement,
  'chartRerenders' | 'framesOver50' | 'maxFrameMs'
>

const ceilings: Ceilings = JSON.parse(readFileSync(CEILINGS_FILE, 'utf8'))
const measured: Ceilings = {}

for (const path of Object.keys(ceilings)) {
  test(`drag-resize ${path} stays under its ceiling`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: FROM_WIDTH, height: HEIGHT },
    })
    const page = await context.newPage()
    const cdp = await context.newCDPSession(page)
    await cdp.send('Performance.enable')
    await page.goto(path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    const observedCharts = await page.evaluate(installProbes)
    // Else a selector change would pass the ratchet at 0 re-renders.
    expect(observedCharts, `charts observed on ${path}`).toBeGreaterThan(0)
    await page.waitForTimeout(300)

    const runs: Measurement[] = []
    while (runs.length < DRAGS && !isUnderCeiling(runs, ceilings[path])) {
      runs.push(await measureDrag(page, cdp))
      await page.setViewportSize({ width: FROM_WIDTH, height: HEIGHT })
      await page.waitForTimeout(500)
    }
    await context.close()

    const result = bestOf(runs)
    measured[path] = result
    console.log(path, JSON.stringify(result))

    if (process.env.UPDATE_CEILINGS) return
    const ceiling = ceilings[path]
    expect(ceiling).toBeDefined()
    for (const key of Object.keys(MARGIN) as (keyof typeof MARGIN)[]) {
      expect(result[key], `${key} on ${path}`).toBeLessThanOrEqual(
        ceiling![key],
      )
    }
  })
}

// Merged into the file, so a filtered or interrupted run cannot drop a page,
// and clamped to the existing ceiling, so a noisy run cannot raise one. A
// ceiling that has to go up (a new page, an accepted regression) is edited
// by hand.
test.afterAll(() => {
  if (!process.env.UPDATE_CEILINGS) return
  const next: Ceilings = { ...ceilings }
  for (const [path, result] of Object.entries(measured)) {
    const existing = ceilings[path]
    next[path] = {
      layouts: lowerOf(existing?.layouts, MARGIN.layouts(result.layouts)),
      chartRerenders: lowerOf(
        existing?.chartRerenders,
        MARGIN.chartRerenders(result.chartRerenders),
      ),
    }
  }
  writeFileSync(CEILINGS_FILE, `${JSON.stringify(next, null, 2)}\n`)
})

async function measureDrag(page: Page, cdp: CDPSession): Promise<Measurement> {
  await page.evaluate(resetProbes)
  const before = await metrics(cdp)
  for (let step = 1; step <= STEPS; step++) {
    const width = Math.round(
      FROM_WIDTH + ((TO_WIDTH - FROM_WIDTH) * step) / STEPS,
    )
    await page.setViewportSize({ width, height: HEIGHT })
  }
  await page.waitForTimeout(500)
  const after = await metrics(cdp)
  const probes = (await page.evaluate(readProbes)) as Probes
  return {
    layouts: after.LayoutCount - before.LayoutCount,
    chartRerenders: probes.chartRerenders,
    scriptMs: Math.round((after.ScriptDuration - before.ScriptDuration) * 1000),
    styleRecalcs: after.RecalcStyleCount - before.RecalcStyleCount,
    framesOver50: probes.framesOver50,
    maxFrameMs: probes.maxFrameMs,
  }
}

function bestOf(runs: Measurement[]): Measurement {
  const best = { ...runs[0]! }
  for (const key of Object.keys(best) as (keyof Measurement)[]) {
    best[key] = Math.min(...runs.map((r) => r[key]))
  }
  return best
}

function lowerOf(existing: number | undefined, measured: number) {
  return existing === undefined ? measured : Math.min(existing, measured)
}

async function metrics(cdp: CDPSession) {
  const { metrics } = await cdp.send('Performance.getMetrics')
  const byName = Object.fromEntries(metrics.map((m) => [m.name, m.value]))
  return {
    LayoutCount: byName.LayoutCount ?? 0,
    RecalcStyleCount: byName.RecalcStyleCount ?? 0,
    ScriptDuration: byName.ScriptDuration ?? 0,
  }
}

// Strings rather than closures: tsx injects a __name helper the page lacks.
const installProbes = `(() => {
  const w = window
  w.__frameGaps = []
  w.__chartRerenders = 0
  let last = performance.now()
  const loop = () => {
    const now = performance.now()
    w.__frameGaps.push(now - last)
    last = now
    requestAnimationFrame(loop)
  }
  requestAnimationFrame(loop)
  const observer = new MutationObserver((mutations) => { w.__chartRerenders += mutations.length })
  // A chart re-renders a resized scene into a new viewBox.
  const charts = document.querySelectorAll('svg.ts-chart')
  for (const svg of charts) {
    observer.observe(svg, { attributes: true, attributeFilter: ['viewBox'] })
  }
  return charts.length
})()`

const resetProbes = `(() => {
  window.__frameGaps = []
  window.__chartRerenders = 0
})()`

const readProbes = `(() => {
  const gaps = window.__frameGaps
  return {
    chartRerenders: window.__chartRerenders,
    framesOver50: gaps.filter((g) => g > 50).length,
    maxFrameMs: Math.round(Math.max(...gaps)),
  }
})()`
