import { useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { cn } from '~/utils/cn'
import {
  ADVISED_TRIP,
  countReceivers,
  DEFAULT_TRIP,
  getPoolIndex,
  getTrip,
  IDEAL_TRIP,
  PROTOCOL_NAMES,
  type ProtocolId,
  receives,
  TRIPS,
  WATCHERS,
} from '../trips/trips'
import type { Trip } from '../trips/types'
import { ArticleFigure } from './ArticleFigure'
import { Eyebrow } from './DetailPanel'
import { VerdictDot } from './marks'
import { TripStrip } from './TripStrip'

const VERDICT_VALUE_FILL = {
  good: 'fill-positive',
  warning: 'fill-warning',
  bad: 'fill-negative',
}

/** Sits on a grey figure, where the group's own track would vanish. */
const TRACK_ON_GREY =
  'bg-surface-tertiary primary-card:bg-surface-tertiary dark:bg-surface-tertiary'

/** The same buttons on each trip, so they stay put when it changes. */
const DATA = [
  ...new Map(
    // The advised trip has the stand-in IP next to the real one.
    [ADVISED_TRIP, DEFAULT_TRIP, IDEAL_TRIP]
      .flatMap((index) => getSharedLanes(getTrip('privacyPools', index)))
      .map((lane) => [lane.id, lane]),
  ).values(),
]

/** The most stops one side ever lists, to keep the article below still. */
const MAX_LISTED = Math.max(
  ...TRIPS.privacyPools.flatMap((trip) =>
    getSharedLanes(trip).flatMap(({ id }) => {
      const poolIndex = getPoolIndex(trip)
      return [trip.stops.slice(0, poolIndex), trip.stops.slice(poolIndex)].map(
        (stops) => stops.filter((stop) => receives(stop, id)).length,
      )
    }),
  ),
)

function getSharedLanes(trip: Trip) {
  return trip.lanes.filter((lane) => !lane.private)
}

/** Pick a piece of data and a trip, see who receives it on each side. */
export function WhoGetsWhatFigure() {
  const [tripIndex, setTripIndex] = useState(DEFAULT_TRIP)
  const [laneId, setLaneId] = useState('addr')
  const trip = getTrip('privacyPools', tripIndex)
  const lanes = getSharedLanes(trip)
  // The default trip has no stand-in IP, so that pick falls back to the IP.
  const lane = lanes.find(({ id }) => id === laneId) ?? lanes[0]
  if (!lane) return null

  const poolIndex = getPoolIndex(trip)
  const receivers = trip.stops.flatMap((stop, i) => {
    const use = receives(stop, lane.id)
    return use ? [{ stop, number: i + 1, sealed: use.kind === 'sealed' }] : []
  })
  const sides = [
    {
      title: 'Before the pool',
      stops: receivers.filter(({ number }) => number <= poolIndex),
    },
    {
      title: 'After the pool',
      stops: receivers.filter(({ number }) => number > poolIndex),
    },
  ]

  return (
    <ArticleFigure title="Who gets your data on Privacy Pools v2?">
      <div role="group" aria-label="Data" className="flex flex-wrap gap-1.5">
        {DATA.map(({ id, name, color }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === lane.id}
            disabled={!lanes.some((lane) => lane.id === id)}
            onClick={() => setLaneId(id)}
            className={cn(
              'flex h-9 items-center gap-2 rounded-full border px-3 font-medium text-label-value-13 focus-visible:outline-2 focus-visible:outline-brand disabled:opacity-40',
              id === lane.id
                ? 'border-brand bg-brand text-white'
                : 'border-divider bg-surface-primary',
            )}
          >
            <span
              className={cn(
                'h-1 w-4 rounded-full',
                // The swatch of a pink line would vanish on a pink button.
                id === lane.id && 'ring-1 ring-white',
              )}
              style={{ background: color }}
            />
            {name}
          </button>
        ))}
      </div>
      <RadioGroup
        name="private-line-who-gets-what"
        aria-label="Trip"
        variant="highlighted"
        className={cn('my-5', TRACK_ON_GREY)}
        value={tripIndex.toString()}
        onValueChange={(value) => setTripIndex(Number(value))}
      >
        {TRIPS.privacyPools.map(({ id, name }, i) => (
          <RadioGroupItem key={id} value={i.toString()}>
            {name}
          </RadioGroupItem>
        ))}
      </RadioGroup>
      <TripStrip
        // A stop picked on another trip or line says nothing about this one.
        key={`${trip.id}-${lane.id}`}
        hint="Select a stop to read everything it gets."
        rows={[
          {
            id: lane.id,
            trip,
            label: lane.name,
            value: `${countReceivers(trip, lane.id)} of ${trip.stops.length} stops`,
            shows: { lane: lane.id },
          },
        ]}
      />
      <div className="mt-3 grid grid-cols-2 gap-x-6 border-divider border-t pt-4">
        {sides.map(({ title, stops }) => (
          <div key={title}>
            <Eyebrow>{title}</Eyebrow>
            <ol
              className="mt-2 flex flex-col gap-1 text-paragraph-14"
              style={{
                minHeight: `calc(${MAX_LISTED} * (1lh + 4px))`,
              }}
            >
              {stops.map(({ stop, number, sealed }) => (
                <li key={stop.id} className="flex gap-2">
                  <span className="w-5 shrink-0 text-primary tabular-nums">
                    {number}
                  </span>
                  <span>
                    {stop.name}
                    {sealed && <span className="text-secondary"> sealed</span>}
                  </span>
                </li>
              ))}
              {stops.length === 0 && <li className="font-bold">Nobody</li>}
            </ol>
          </div>
        ))}
      </div>
    </ArticleFigure>
  )
}

/** The same route twice, with the check at a different station. */
const SCREENS: {
  protocol: ProtocolId
  /** Index in STATIONS. */
  gate: number
  check: string
  refused: string
}[] = [
  {
    protocol: 'privacyPools',
    gate: 1,
    check: "0xbow's latest list",
    refused: 'Refused: ragequit, in public',
  },
  {
    protocol: 'railgun',
    gate: 0,
    check: 'Proof of innocence',
    refused: 'Refused: broadcast the exit yourself',
  },
]
const STATIONS = ['Your wallet', 'The contract', 'Out']

/** The same route twice, with the check at a different station. */
export function ScreeningFigure() {
  return (
    <ArticleFigure title="Where the bouncer stands">
      <div className="flex flex-col gap-6">
        {SCREENS.map(({ protocol, gate, check, refused }) => (
          <div key={protocol}>
            <p className="font-bold text-label-value-15">
              {PROTOCOL_NAMES[protocol]}
            </p>
            <ol className="relative mt-3 grid grid-cols-3 pt-7">
              <li
                aria-hidden="true"
                className="absolute inset-x-2 top-[35px] h-1.5 rounded-full bg-brand"
              />
              {STATIONS.map((station, i) => (
                <li
                  key={station}
                  className={cn(
                    'relative flex flex-col items-start gap-2 text-label-value-13',
                    i === 1 && 'items-center',
                    i === 2 && 'items-end',
                  )}
                >
                  <span className="relative size-5 rounded-full border-[3px] border-primary bg-surface-primary">
                    {i === gate && (
                      <>
                        <span className="-top-3 absolute left-6 h-9 w-2 rounded-sm bg-primary" />
                        <span className="-top-7 absolute left-6 whitespace-nowrap font-bold">
                          {check}
                        </span>
                      </>
                    )}
                  </span>
                  <span className="uppercase tracking-wide">{station}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-paragraph-13 text-secondary">{refused}</p>
          </div>
        ))}
      </div>
    </ArticleFigure>
  )
}

export function FutureAdversaryFigure() {
  const rows = [
    { protocol: 'privacyPools', index: ADVISED_TRIP },
    { protocol: 'railgun', index: ADVISED_TRIP },
  ] as const
  return (
    <ArticleFigure title="Where the future adversary waits on the advised trips">
      <TripStrip
        hint="Select a mark to read what opens there."
        rows={rows.map(({ protocol, index }) => {
          const trip = getTrip(protocol, index)
          const verdict = trip.verdicts.futureAdversary
          return {
            id: trip.id,
            trip,
            label: PROTOCOL_NAMES[protocol],
            value: verdict.value,
            valueClassName: VERDICT_VALUE_FILL[verdict.sentiment],
            shows: { watcher: 'futureAdversary' },
          }
        })}
      />
    </ArticleFigure>
  )
}

/** Keeps the watchers' names in view while the verdicts scroll. */
const STICKY_CELL = 'sticky left-0 z-10 bg-surface-secondary'

export function ScoreboardFigure() {
  const columns = (['privacyPools', 'railgun'] as const).flatMap((protocol) =>
    [DEFAULT_TRIP, ADVISED_TRIP].map((index) => getTrip(protocol, index)),
  )
  return (
    <ArticleFigure title="What the advice changes">
      <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <table className="w-full min-w-[480px] text-label-value-13">
          <thead>
            <tr className="text-subtitle-12 uppercase">
              <td className={STICKY_CELL} />
              <th scope="colgroup" colSpan={2} className="pb-2 text-left">
                Privacy Pools v2
              </th>
              <th scope="colgroup" colSpan={2} className="pb-2 text-left">
                Railgun
              </th>
            </tr>
            <tr className="text-subtitle-12 uppercase">
              <td className={STICKY_CELL} />
              {columns.map(({ id, name }) => (
                <th key={id} scope="col" className="pb-3 text-left">
                  {name.replace(' trip', '')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WATCHERS.map((watcher) => (
              <tr key={watcher.id} className="border-divider border-t">
                <th
                  scope="row"
                  className={cn(STICKY_CELL, 'py-3 pr-3 text-left font-medium')}
                >
                  {watcher.name}
                </th>
                {columns.map((trip) => {
                  const verdict = trip.verdicts[watcher.id]
                  return (
                    <td key={trip.id} className="py-3 pr-2">
                      <span
                        className={cn(
                          'flex items-center gap-1.5 whitespace-nowrap font-medium text-primary',
                        )}
                      >
                        <VerdictDot verdict={verdict} />
                        {toShortVerdict(verdict.value)}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ArticleFigure>
  )
}

/** Every verdict here is about the link, so the table drops the word. */
function toShortVerdict(value: string) {
  const short = value.replace('Link ', '')
  return short.charAt(0).toUpperCase() + short.slice(1)
}
