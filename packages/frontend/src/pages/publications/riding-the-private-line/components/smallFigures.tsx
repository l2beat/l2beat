import { useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { cn } from '~/utils/cn'
import {
  ADVISED_TRIP,
  countReceivers,
  DEFAULT_TRIP,
  getPoolIndex,
  getReceived,
  getTrip,
  IDEAL_TRIP,
  PROTOCOL_NAMES,
  type ProtocolId,
  receives,
  TRIPS,
  WATCHERS,
} from '../trips/trips'
import type { WatchMark } from '../trips/types'
import { ArticleFigure } from './ArticleFigure'
import {
  VERDICT_TEXT,
  VerdictDot,
  WATCH_MARK_LEGEND,
  WatchMarkIcon,
} from './marks'
import { Eyebrow, Received } from './StopPanel'
import { TripStrip } from './TripStrip'

const VERDICT_VALUE_FILL = {
  good: 'fill-positive',
  warning: 'fill-warning',
  bad: 'fill-negative',
}

/** Sits on a grey figure, where the group's own track would vanish. */
const TRACK_ON_GREY =
  'bg-surface-tertiary primary-card:bg-surface-tertiary dark:bg-surface-tertiary'

export function WatchersFigure() {
  const trip = getTrip('privacyPools', DEFAULT_TRIP)
  return (
    <ArticleFigure title="Five watchers on the Privacy Pools v2 default trip">
      <TripStrip
        hint="Tap a mark to read what that watcher learns at that stop."
        rows={WATCHERS.map(({ id, name }) => ({
          id,
          trip,
          label: name,
          value: trip.verdicts[id].value,
          valueClassName: VERDICT_VALUE_FILL[trip.verdicts[id].sentiment],
          shows: { watcher: id },
        }))}
      />
      <MarkLegend marks={['sees', 'skipped', 'caution', 'break']} />
    </ArticleFigure>
  )
}

function MarkLegend({ marks }: { marks: WatchMark[] }) {
  return (
    <ul className="mt-3 grid gap-x-6 gap-y-2 border-divider border-t pt-4 sm:grid-cols-2">
      {marks.map((mark) => (
        <li key={mark} className="flex gap-2 text-paragraph-13">
          <WatchMarkIcon mark={mark} />
          <span>
            <strong>{WATCH_MARK_LEGEND[mark].label}</strong>{' '}
            {WATCH_MARK_LEGEND[mark].text}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** Pick a piece of data and a trip, see who receives it on each side. */
export function WhoGetsWhatFigure() {
  const [tripIndex, setTripIndex] = useState(DEFAULT_TRIP)
  const [laneId, setLaneId] = useState('addr')
  const trip = getTrip('privacyPools', tripIndex)
  const lanes = trip.lanes.filter((lane) => !lane.private)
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
        {lanes.map(({ id, name, color }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === lane.id}
            onClick={() => setLaneId(id)}
            className={cn(
              'flex h-9 items-center gap-2 rounded-full border px-3 font-medium text-label-value-13 focus-visible:outline-2 focus-visible:outline-brand',
              id === lane.id
                ? 'border-primary bg-primary text-primary-invert'
                : 'border-divider bg-surface-primary',
            )}
          >
            <span
              className={cn(
                'h-1 w-4 rounded-full',
                // The swatch of a black line would vanish on a black button.
                id === lane.id && 'ring-1 ring-primary-invert',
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
        hint="Tap a stop to read everything it gets."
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
            <ol className="mt-2 flex flex-col gap-1 text-paragraph-14">
              {stops.map(({ stop, number, sealed }) => (
                <li key={stop.id} className="flex gap-2">
                  <span className="w-5 shrink-0 text-secondary tabular-nums">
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

/** Where the deposit address turns up in the withdrawal session. */
export function StopFigure({ stopId }: { stopId: string }) {
  const trip = getTrip('privacyPools', DEFAULT_TRIP)
  const index = trip.stops.findIndex(({ id }) => id === stopId)
  const stop = trip.stops[index]
  if (!stop) return null
  return (
    <figure className="-mx-4 my-8 flex max-w-[720px] overflow-hidden border-divider border-y max-sm:flex-col md:mx-auto md:rounded-lg md:border-x">
      <p className="flex shrink-0 items-baseline gap-1.5 bg-brand px-4 py-3 font-medium text-brand-ink text-label-value-14 sm:w-32 sm:flex-col sm:items-center sm:justify-center">
        Stop
        <span className="font-bold text-[40px] leading-none sm:text-[56px]">
          {index + 1}
        </span>
        of {trip.stops.length}
      </p>
      <div className="flex flex-col gap-3 p-4 md:p-6">
        <p className="text-heading-20">
          {stop.name}
          <span className="font-medium text-secondary"> {stop.what}</span>
        </p>
        <p className="text-paragraph-15">{stop.text}</p>
        <Received label="Gets" uses={getReceived(stop)} lanes={trip.lanes} />
      </div>
    </figure>
  )
}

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
                  {station}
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
    <ArticleFigure title="Where the code-breaker waits on the advised trips">
      <TripStrip
        hint="Tap a mark to read what opens there."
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

export function ScoreboardFigure() {
  const columns = (['privacyPools', 'railgun'] as const).flatMap((protocol) =>
    [DEFAULT_TRIP, ADVISED_TRIP, IDEAL_TRIP].map((index) =>
      getTrip(protocol, index),
    ),
  )
  return (
    <ArticleFigure
      title="Five watchers, six trips"
      caption="The ideal trips are designs nobody can ride yet, and their verdicts are our projection."
    >
      <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <table className="w-full min-w-[600px] text-label-value-13">
          <thead>
            <tr className="text-subtitle-12 uppercase">
              <td />
              <th scope="colgroup" colSpan={3} className="pb-2 text-left">
                Privacy Pools v2
              </th>
              <th scope="colgroup" colSpan={3} className="pb-2 text-left">
                Railgun
              </th>
            </tr>
            <tr className="text-subtitle-12 uppercase">
              <td />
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
                <th scope="row" className="py-3 pr-3 text-left font-medium">
                  {watcher.name}
                </th>
                {columns.map((trip) => {
                  const verdict = trip.verdicts[watcher.id]
                  return (
                    <td key={trip.id} className="py-3 pr-2">
                      <span
                        className={cn(
                          'flex items-center gap-1.5 whitespace-nowrap font-medium',
                          VERDICT_TEXT[verdict.sentiment],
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
