import { type ReactNode, useRef } from 'react'
import { useElementSize } from '~/hooks/useElementSize'
import { cn } from '~/utils/cn'
import { DEFAULT_TRIP, getLane, getTrip } from '../trips/trips'
import { ArticleFigure } from './ArticleFigure'
import { GhostDot, LaneLine, MACHINE_FILL } from './LineMap'
import {
  getRiverPath,
  SealedDot,
  VERDICT_FILL,
  WATCH_MARK_LEGEND,
  WatchMarkIcon,
  WatchMarkShape,
} from './marks'
import { Eyebrow } from './StopPanel'

const STEPS: { title: string; text: string }[] = [
  {
    title: 'Lines are your data.',
    text: 'Each line is one piece of it, like your IP address. It leaves your machine and runs left to right, in the order things happen.',
  },
  {
    title: 'Stops are who gets it.',
    text: 'A circle is somebody who receives that line. A bar joins the lines one party gets together. Here Alchemy gets both your IP and your deposit address.',
  },
  {
    title: 'The pool is where the trail should end.',
    text: 'Deposits mix in there. Left of it you deposit, right of it you withdraw.',
  },
  {
    title: 'The same line on both sides is the problem.',
    text: 'Alchemy gets your deposit address again while you withdraw, which helps tie the withdrawal to the deposit.',
  },
  {
    title: 'Watchers sit below.',
    text: 'Each row is one kind of observer, and each mark is a stop it sees. The red diamond is where privacy breaks.',
  },
]

/** The map's parts on a cut-down default trip, then every symbol it uses. */
export function HowToReadFigure() {
  return (
    <ArticleFigure title="How to read the maps">
      <ExampleMap />
      <ol className="mt-5 flex flex-col gap-3">
        {STEPS.map(({ title, text }, i) => (
          <li key={title} className="flex gap-3 text-paragraph-15">
            <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-label-value-12 text-primary-invert">
              {i + 1}
            </span>
            <p>
              <strong>{title}</strong> {text}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-paragraph-15">
        On the maps, tap a stop to read what it gets and who watches it. Tap a
        watcher to light up its stops.
      </p>
      <Legend />
    </ArticleFigure>
  )
}

const HEIGHT = 190
const IP_Y = 76
const ADDRESS_Y = 112
const WATCHER_Y = 164

/** Two lines and three stops of the real default trip. */
function ExampleMap() {
  const boxRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(boxRef)
  const trip = getTrip('privacyPools', DEFAULT_TRIP)
  const ip = getLane(trip, 'ip')
  const address = getLane(trip, 'addr')
  const verdict = trip.verdicts.networkObserver

  const before = width * 0.42
  const pool = { left: width * 0.54, right: width * 0.64 }
  const machine = { width: 16, after: width * 0.67 }
  const after = width * 0.79
  const last = width * 0.95
  const stops = [
    { x: before, name: 'Alchemy' },
    { x: after, name: 'Alchemy' },
    { x: last, name: '0xbow' },
  ]
  return (
    <div ref={boxRef} style={{ height: HEIGHT }}>
      {width > 0 && (
        <svg
          width={width}
          height={HEIGHT}
          viewBox={`0 0 ${width} ${HEIGHT}`}
          className="overflow-visible"
          role="img"
          aria-label="Example map: your IP and your deposit address both reach Alchemy before the pool and again after it."
        >
          <path
            d={getRiverPath(pool.left, pool.right, 48, 132)}
            className="fill-surface-info stroke-link"
            strokeWidth={1.4}
          />
          {[0, machine.after].map((x) => (
            <rect
              key={x}
              x={x + 1}
              y={52}
              width={machine.width}
              height={76}
              rx={6}
              style={{ fill: MACHINE_FILL }}
              className="stroke-positive"
              strokeWidth={2}
            />
          ))}
          <LaneLine lane={ip} x1={machine.width} x2={last} y={IP_Y} />
          <LaneLine
            lane={address}
            x1={machine.width}
            x2={before + 20}
            y={ADDRESS_Y}
          />
          <LaneLine
            lane={address}
            x1={machine.after + machine.width}
            x2={after}
            y={ADDRESS_Y}
          />
          {[
            { lane: ip, y: IP_Y },
            { lane: address, y: ADDRESS_Y },
          ].map(({ lane, y }) => (
            <text
              key={lane.id}
              x={machine.width + 8}
              y={y - 8}
              className="fill-primary font-medium text-xs"
            >
              {lane.name}
            </text>
          ))}
          {[before, after].map((x) => (
            <line
              key={x}
              x1={x}
              x2={x}
              y1={IP_Y}
              y2={ADDRESS_Y}
              className="stroke-primary"
              strokeWidth={6}
            />
          ))}
          {stops.map(({ x, name }) => (
            <g key={x}>
              <text
                x={x}
                y={44}
                textAnchor="middle"
                className="fill-primary font-bold text-xs"
              >
                {name}
              </text>
              <StopDot x={x} y={IP_Y} />
              {x !== last && <StopDot x={x} y={ADDRESS_Y} />}
            </g>
          ))}
          <text
            x={machine.width + 8}
            y={WATCHER_Y - 10}
            className="fill-primary font-medium text-xs"
          >
            Network observer
          </text>
          <line
            x1={machine.width + 8}
            x2={last}
            y1={WATCHER_Y}
            y2={WATCHER_Y}
            className="stroke-surface-tertiary"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <circle
            cx={8}
            cy={WATCHER_Y}
            r={5.5}
            className={VERDICT_FILL[verdict.sentiment]}
          />
          <WatchMarkShape mark="skipped" x={before} y={WATCHER_Y} />
          <WatchMarkShape mark="break" x={after} y={WATCHER_Y} />
          <Step n={1} x={9} y={14} />
          <Step n={2} x={before} y={14} />
          <Step n={3} x={(pool.left + pool.right) / 2} y={14} />
          <Step n={4} x={after} y={14} />
          <Step n={5} x={(pool.left + pool.right) / 2} y={WATCHER_Y} />
        </svg>
      )}
    </div>
  )
}

function Step({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} className="fill-primary" />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        className="fill-primary-invert font-bold text-xs"
      >
        {n}
      </text>
    </g>
  )
}

function StopDot({
  x,
  y,
  sometimes,
}: {
  x: number
  y: number
  sometimes?: boolean
}) {
  return (
    <circle
      cx={x}
      cy={y}
      r={6.5}
      className="fill-surface-primary stroke-primary"
      strokeWidth={2.6}
      strokeDasharray={sometimes ? '3 2.4' : undefined}
    />
  )
}

interface LegendItem {
  icon: ReactNode
  label: string
  text: string
}

/** The compared trips' symbols, also shown on a map while it compares. */
export function getComparisonLegend(otherName: string): LegendItem[] {
  return [
    {
      icon: (
        <LegendIcon>
          <GhostDot x={20} y={11} />
        </LegendIcon>
      ),
      label: 'Not on this trip.',
      text: `Only the ${otherName} has this. A stop that is gone also has its name crossed out.`,
    },
    {
      icon: (
        <LegendIcon>
          <rect
            x={9}
            width={22}
            height={22}
            rx={6}
            className="fill-primary/10"
          />
          <text
            x={20}
            y={16}
            textAnchor="middle"
            className="fill-primary font-bold text-sm"
          >
            +
          </text>
        </LegendIcon>
      ),
      label: 'New stop.',
      text: `The ${otherName} does not have it.`,
    },
    {
      icon: (
        <LegendIcon>
          <circle
            cx={20}
            cy={11}
            r={10}
            className="fill-none stroke-primary"
            strokeWidth={1.3}
          />
          <StopDot x={20} y={11} />
        </LegendIcon>
      ),
      label: 'Gets something new.',
      text: `This stop is on both trips, but gets this line only here, not on the ${otherName}.`,
    },
  ]
}

function Legend() {
  const trip = getTrip('privacyPools', DEFAULT_TRIP)
  const address = getLane(trip, 'addr')
  const label = getLane(trip, 'label')
  return (
    <div className="mt-6 grid gap-x-8 gap-y-6 border-divider border-t pt-5 sm:grid-cols-2">
      <LegendGroup
        title="Lines"
        items={[
          {
            icon: (
              <LegendIcon>
                <LaneLine lane={address} x1={3} x2={37} y={11} />
              </LegendIcon>
            ),
            label: 'Your data.',
            text: 'The real value, one line for each piece.',
          },
          {
            icon: (
              <LegendIcon>
                <LaneLine
                  lane={{ color: 'var(--secondary)', standIn: true }}
                  x1={3}
                  x2={37}
                  y={11}
                />
              </LegendIcon>
            ),
            label: 'Exit IP.',
            text: 'A stand-in for yours: the stop sees the address of a VPN or Tor.',
          },
          {
            icon: (
              <LegendIcon>
                <LaneLine lane={label} x1={3} x2={37} y={11} partial />
              </LegendIcon>
            ),
            label: 'Partly there.',
            text: 'From here on it is hidden inside a proof, or only sent sometimes.',
          },
          {
            icon: (
              <LegendIcon>
                <LaneLine lane={address} x1={3} x2={26} y={11} />
                <line
                  x1={34}
                  x2={34}
                  y1={6}
                  y2={16}
                  stroke={address.color}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              </LegendIcon>
            ),
            label: 'End of the line.',
            text: 'Nobody further right gets it.',
          },
        ]}
      />
      <LegendGroup
        title="Stops"
        items={[
          {
            icon: (
              <LegendIcon>
                <StopDot x={20} y={11} />
              </LegendIcon>
            ),
            label: 'Reads it.',
            text: 'This party gets the data in the clear.',
          },
          {
            icon: (
              <LegendIcon>
                <SealedDot x={20} y={11} />
              </LegendIcon>
            ),
            label: 'Cannot read it.',
            text: 'It holds the data encrypted, hashed or inside a proof.',
          },
          {
            icon: (
              <LegendIcon>
                <StopDot x={20} y={11} sometimes />
              </LegendIcon>
            ),
            label: 'Only sometimes.',
            text: 'This stop does not happen every time, like an error report.',
          },
          {
            icon: (
              <LegendIcon>
                <rect
                  x={9}
                  y={0.6}
                  width={22}
                  height={20.8}
                  rx={9}
                  className="fill-none stroke-secondary"
                  strokeWidth={1.2}
                  strokeDasharray="4 3"
                />
                <StopDot x={20} y={11} />
              </LegendIcon>
            ),
            label: 'Middleman in front.',
            text: 'The data passes through Vercel, Cloudflare or Google first, so they see it too.',
          },
          {
            icon: (
              <LegendIcon>
                <path
                  d="M6 11H34"
                  className="stroke-primary"
                  strokeWidth={1.5}
                />
                <circle cx={6} cy={11} r={4.5} className="fill-primary" />
                <circle cx={34} cy={11} r={4.5} className="fill-primary" />
              </LegendIcon>
            ),
            label: 'Same operator.',
            text: 'One party runs all of these stops and can compare what each one got.',
          },
        ]}
      />
      <LegendGroup
        title="Watchers"
        items={[
          ...(['sees', 'skipped', 'caution', 'break'] as const).map((mark) => ({
            icon: (
              <span className="flex w-10 shrink-0 justify-center">
                <WatchMarkIcon mark={mark} />
              </span>
            ),
            ...WATCH_MARK_LEGEND[mark],
          })),
          {
            icon: (
              <LegendIcon>
                {(['good', 'warning', 'bad'] as const).map((sentiment, i) => (
                  <circle
                    key={sentiment}
                    cx={7 + i * 13}
                    cy={11}
                    r={5}
                    className={VERDICT_FILL[sentiment]}
                  />
                ))}
              </LegendIcon>
            ),
            label: 'Verdict.',
            text: "Green is private, yellow at risk, red exposed. It stands next to the watcher's name.",
          },
        ]}
      />
      <LegendGroup
        title="When you compare trips"
        items={getComparisonLegend('other trip')}
      />
    </div>
  )
}

function LegendGroup({ title, items }: { title: string; items: LegendItem[] }) {
  return (
    <div>
      <Eyebrow>{title}</Eyebrow>
      <LegendItems items={items} className="mt-3 flex flex-col gap-2.5" />
    </div>
  )
}

export function LegendItems({
  items,
  className,
}: {
  items: LegendItem[]
  className?: string
}) {
  return (
    <ul className={className}>
      {items.map(({ icon, label, text }) => (
        <li
          key={label}
          className={cn('flex items-start gap-2.5 text-paragraph-13')}
        >
          {icon}
          <span>
            <strong>{label}</strong> {text}
          </span>
        </li>
      ))}
    </ul>
  )
}

function LegendIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 40 22"
      className="h-[22px] w-10 shrink-0 overflow-visible"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}
