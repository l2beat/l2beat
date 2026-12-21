import { type ReactNode, useRef } from 'react'
import { useElementSize } from '~/hooks/useElementSize'
import { cn } from '~/utils/cn'
import { DEFAULT_TRIP, getLane, getTrip } from '../trips/trips'
import { ArticleFigure } from './ArticleFigure'
import { Eyebrow } from './DetailPanel'
import { MACHINE_FILL } from './LineMap'
import {
  GhostDot,
  LaneLine,
  PoolShape,
  SealedDot,
  VERDICT_FILL,
  WATCH_MARK_LEGEND,
  WatchMarkIcon,
  WatchMarkShape,
} from './marks'

const STEPS: { title: string; text: string }[] = [
  {
    title: 'Lines',
    text: 'your IP address and your deposit address leave your machine.',
  },
  {
    title: 'Stops',
    text: 'Alchemy reads both. The bar joins what one party gets together.',
  },
  {
    title: 'Pool',
    text: 'deposits mix here. You deposit on its left and withdraw on its right.',
  },
  {
    title: 'Both sides',
    text: 'Alchemy gets your deposit address again while you withdraw.',
  },
  {
    title: 'Watchers',
    text: 'one row per adversary we rate. Each mark is a stop it sees.',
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
              <strong>{title}:</strong> {text}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-paragraph-15">
        Each map has a tab per trip. The default trip uses the app as it comes.
        The advised trip follows every step of our review's advice. "Compare
        with" shows another trip through the one you picked. The rosette sums up
        the trip's five verdicts.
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
          <PoolShape
            x={pool.left}
            width={pool.right - pool.left}
            top={48}
            bottom={132}
            ripples={[(IP_Y + ADDRESS_Y) / 2]}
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
      label: 'Not on this trip',
      text: `only the ${otherName} has it. A stop that is gone has its name crossed out.`,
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
      label: 'New stop',
      text: `the ${otherName} does not have it.`,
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
      label: 'Gets something new',
      text: 'the stop is on both trips but gets this line only on this one.',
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
                <LaneLine
                  lane={{ color: 'var(--secondary)', standIn: true }}
                  x1={3}
                  x2={37}
                  y={11}
                />
              </LegendIcon>
            ),
            label: 'Exit IP',
            text: 'the stop sees a VPN or Tor address in place of yours.',
          },
          {
            icon: (
              <LegendIcon>
                <LaneLine lane={label} x1={3} x2={37} y={11} partial />
              </LegendIcon>
            ),
            label: 'Partly there',
            text: 'from here on hidden inside a proof or sent only sometimes.',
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
            label: 'End of the line',
            text: 'nobody further right gets it.',
          },
        ]}
      />
      <LegendGroup
        title="Stops"
        items={[
          {
            icon: (
              <LegendIcon>
                <SealedDot x={20} y={11} />
              </LegendIcon>
            ),
            label: 'Cannot read it',
            text: 'the stop holds the data encrypted, hashed or inside a proof.',
          },
          {
            icon: (
              <LegendIcon>
                <StopDot x={20} y={11} sometimes />
              </LegendIcon>
            ),
            label: 'Only sometimes',
            text: 'not on every trip, like an error report.',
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
            label: 'Middleman in front',
            text: 'Vercel, Cloudflare or Google relay the data and see it too.',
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
            label: 'Same operator',
            text: 'one party runs these stops and can compare what each got.',
          },
        ]}
      />
      <LegendGroup
        title="Places and steps"
        items={[
          {
            icon: (
              <LegendIcon>
                <rect
                  x={10}
                  y={1}
                  width={20}
                  height={20}
                  rx={7}
                  style={{ fill: MACHINE_FILL }}
                  className="stroke-positive"
                  strokeWidth={2}
                />
              </LegendIcon>
            ),
            label: 'Your machine',
            text: 'what stays here reaches nobody.',
          },
          {
            icon: (
              <LegendIcon>
                <path
                  d="M3 6v10M3 11H37M37 6v10"
                  className="fill-none stroke-primary"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
                <circle cx={20} cy={11} r={8.5} className="fill-primary" />
                <text
                  x={20}
                  y={14.7}
                  textAnchor="middle"
                  className="fill-primary-invert font-bold text-[10.5px]"
                >
                  1
                </text>
              </LegendIcon>
            ),
            label: 'Step of the advice',
            text: 'the brace covers its stops. Tap it to read the step.',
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
            label: 'Verdict',
            text: "next to each watcher's name. Green is private, yellow at risk, red exposed.",
          },
        ]}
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
            <strong>{label}:</strong> {text}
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
