import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { useEffect, useRef, useState } from 'react'
import { useResizeObserver } from '~/hooks/useResizeObserver'
import { N, TARGET_SUM, V } from '../../crypto/constants'
import { EXPECTED_TRIALS } from '../../crypto/cost'
import { codewordDigits, digitSum } from '../../crypto/encoding'
import { keccak256 } from '../../crypto/keccak'
import { encodingDigest } from '../../crypto/ots'
import { otsKeyOfIndex } from '../../crypto/types'
import { KAT } from '../../kat'
import { DigitStrip } from './DigitStrip'
import { Field, Hex, Pill, WidgetFrame } from './ui'

const PK_SEED = KAT.publicKey.subarray(0, N)
const KEY = otsKeyOfIndex('bottom', 0)
/** Counters tried per animation frame: about half a second for an average search. */
const PER_FRAME = 60
const MIN_SUM = 215
const MAX_SUM = 385
const AVERAGE = 300

interface Search {
  counter: number
  histogram: number[]
  found?: { counter: number; digits: number[] }
}

const emptySearch = (): Search => ({
  counter: 0,
  histogram: Array.from({ length: MAX_SUM - MIN_SUM + 1 }, () => 0),
})

function signedValue(text: string) {
  return keccak256(new TextEncoder().encode(text)).slice(0, N)
}

/** The counter search of one WOTS+C signature, on real Keccak-256. */
export function CounterSearch() {
  const [text, setText] = useState('Hello, leanSPHINCS')
  const [search, setSearch] = useState(emptySearch)
  const [running, setRunning] = useState(false)
  const [history, setHistory] = useState<{ text: string; tries: number }[]>([])
  const frame = useRef<number | undefined>(undefined)
  const value = signedValue(text)

  useEffect(
    () => () => {
      if (frame.current !== undefined) cancelAnimationFrame(frame.current)
    },
    [],
  )

  function stop() {
    if (frame.current !== undefined) cancelAnimationFrame(frame.current)
    frame.current = undefined
  }

  function start(searched: string) {
    stop()
    const message = signedValue(searched)
    let state = emptySearch()
    setSearch(state)
    setRunning(true)
    const tick = () => {
      const histogram = state.histogram.slice()
      let counter = state.counter
      for (let i = 0; i < PER_FRAME; i++, counter++) {
        const digits = codewordDigits(
          encodingDigest(keccak256, PK_SEED, KEY, message, counter),
        )
        const sum = digitSum(digits)
        if (sum >= MIN_SUM && sum <= MAX_SUM) {
          histogram[sum - MIN_SUM] = (histogram[sum - MIN_SUM] ?? 0) + 1
        }
        if (sum === TARGET_SUM) {
          state = {
            counter: counter + 1,
            histogram,
            found: { counter, digits },
          }
          setSearch(state)
          setRunning(false)
          const tries = counter + 1
          setHistory((h) =>
            h.some((entry) => entry.text === searched)
              ? h
              : [...h, { text: searched, tries }].slice(-12),
          )
          frame.current = undefined
          return
        }
      }
      state = { counter, histogram }
      setSearch(state)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }

  const tries = search.counter
  const average =
    history.reduce((s, entry) => s + entry.tries, 0) / history.length

  const tryAnother = () => {
    const next = `Random value ${Math.floor(Math.random() * 1_000_000)}`
    setText(next)
    start(next)
  }

  return (
    <WidgetFrame
      title="Search for a valid counter"
      hint={`Each step hashes your ${N}-byte value with the next counter through real Keccak-256 in your browser and sums the ${V} base-16 digits. The search halts at the first sum of ${TARGET_SUM}. The chart shows sums from ${MIN_SUM} to ${MAX_SUM}, which leaves out a few rare ones.`}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end">
        <label className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-semibold text-label-value-12 uppercase">
            Your text
          </span>
          <input
            type="text"
            value={text}
            maxLength={80}
            onChange={(e) => {
              stop()
              setRunning(false)
              setText(e.target.value)
              setSearch(emptySearch())
            }}
            className="h-9 rounded-md border border-divider bg-surface-primary px-2.5 text-label-value-15 focus-visible:border-brand focus-visible:outline-none"
          />
        </label>
        <div className="flex gap-1.5">
          <Pill
            variant="primary"
            disabled={running || !!search.found}
            onClick={() => start(text)}
            className="h-9 px-3"
          >
            Find the counter
          </Pill>
          <Pill disabled={running} onClick={tryAnother} className="h-9 px-3">
            Try another value
          </Pill>
        </div>
      </div>
      <Field
        label="Value it signs"
        detail={`the first ${N} bytes of the Keccak-256 of your text`}
      >
        <Hex bytes={value} />
      </Field>
      <Histogram histogram={search.histogram} />
      <div className="grid grid-cols-2 gap-2">
        <Readout label="Tries in this search">
          {formatNumberWithCommas(tries)}
        </Readout>
        <Readout label="Tries in an average search">
          {formatNumberWithCommas(Math.round(EXPECTED_TRIALS))}
        </Readout>
      </div>
      {/* Mounted from the start so screen readers announce the result once, not every histogram frame. */}
      <p role="status" className="sr-only">
        {search.found
          ? `Found counter ${formatNumberWithCommas(search.found.counter)} after ${formatNumberWithCommas(tries)} tries.`
          : ''}
      </p>
      {search.found && (
        <div className="flex flex-col gap-2 rounded-md bg-surface-primary p-3">
          <p className="text-paragraph-14 md:text-paragraph-15">
            <span className="font-semibold">
              Counter {formatNumberWithCommas(search.found.counter)}.
            </span>{' '}
            Its {V} digits sum to {TARGET_SUM}, so the signature reveals each
            chain at its digit’s position and attaches this 4-byte counter. A
            verifier checks it with a single hash. Because the search always
            starts at 0, the same value always yields the same counter.
          </p>
          <DigitStrip digits={search.found.digits} />
        </div>
      )}
      {history.length > 1 && (
        <p className="text-paragraph-14">
          Your last {history.length} values took{' '}
          {history.map((h) => formatNumberWithCommas(h.tries)).join(', ')}{' '}
          tries, an average of {formatNumberWithCommas(Math.round(average))}.
          Each try succeeds with the same chance, so a search can end at once or
          run several times the average.
        </p>
      )}
    </WidgetFrame>
  )
}

function Readout({ label, children }: { label: string; children: string }) {
  return (
    <div className="flex rounded-md bg-surface-primary p-2">
      {/* The value sits on the bottom edge, level with its neighbour's when one label wraps. */}
      <Field label={label} className="flex-1 justify-between">
        <span className="font-semibold text-label-value-16 tabular-nums">
          {children}
        </span>
      </Field>
    </div>
  )
}

const HEIGHT = 140
const AXIS = 22
/** Width of one character of the 11px marker labels, rounded up. */
const CHAR = 5.8
const LABEL_GAP = 4

function Histogram({ histogram }: { histogram: number[] }) {
  const ref = useRef<HTMLDivElement>(null)
  // Zero while the level is hidden, and unknown before the first layout.
  const width = useResizeObserver({ ref }).width || 600
  const max = Math.max(1, ...histogram)
  const bins = histogram.length
  const slot = width / bins
  const x = (sum: number) => (sum - MIN_SUM + 0.5) * slot
  const plot = HEIGHT - AXIS
  const ticks = [225, 250, 275, 300, 325, 350, 375]
  const averageLabel = `Average ${AVERAGE}`
  const targetLabel = `Target ${TARGET_SUM}`
  // The average's label reads right of its line and the target's left of its
  // own. Where they would meet, the average's moves to the left of its line.
  const averageFits =
    x(AVERAGE) + LABEL_GAP + averageLabel.length * CHAR + LABEL_GAP <=
    x(TARGET_SUM) - LABEL_GAP - targetLabel.length * CHAR
  const markers = [
    { sum: AVERAGE, label: averageLabel, before: !averageFits },
    { sum: TARGET_SUM, label: targetLabel, before: true },
  ]
  return (
    <div ref={ref} className="min-w-0">
      <svg
        width={width}
        height={HEIGHT}
        role="img"
        aria-label={`How often each digit sum came up. Sums cluster around ${AVERAGE}, while ${TARGET_SUM} is far in the tail.`}
        className="block overflow-visible"
      >
        {histogram.map((count, i) => {
          const h = count > 0 ? Math.max((count / max) * (plot - 16), 2) : 0
          const sum = MIN_SUM + i
          return (
            <rect
              key={sum}
              x={i * slot + slot * 0.1}
              y={plot - h}
              width={Math.max(slot * 0.8, 1)}
              height={h}
              className={sum === TARGET_SUM ? 'fill-primary' : 'fill-brand'}
            />
          )
        })}
        <line
          x1={0}
          x2={width}
          y1={plot}
          y2={plot}
          className="stroke-divider"
        />
        {markers.map(({ sum, label, before }) => (
          <g key={sum}>
            <line
              x1={x(sum)}
              x2={x(sum)}
              y1={0}
              y2={plot}
              strokeDasharray="3 3"
              className="stroke-secondary"
            />
            <text
              x={x(sum) + (before ? -LABEL_GAP : LABEL_GAP)}
              y={10}
              textAnchor={before ? 'end' : 'start'}
              className="fill-primary font-medium text-[11px]"
            >
              {label}
            </text>
          </g>
        ))}
        {ticks.map((t) => (
          <text
            key={t}
            x={x(t)}
            y={HEIGHT - 6}
            textAnchor="middle"
            className="fill-secondary text-[11px]"
          >
            {t}
          </text>
        ))}
      </svg>
      <p className="mt-1 text-center text-label-value-12 text-secondary">
        Digit sum of each try
      </p>
    </div>
  )
}
