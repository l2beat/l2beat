import type { PrivacyAdversaryId } from '@l2beat/config'
import type { ReactNode } from 'react'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  getStopChange,
  type MapLane,
  type TripMap,
} from '../trips/compareTrips'
import { getReceived, WATCHERS } from '../trips/trips'
import type { LaneUse, Place, Stop, Trip, Verdict } from '../trips/types'
import type { Selection } from './mapState'
import { VERDICT_TEXT, VerdictDot, WatchMarkIcon } from './marks'

/**
 * The detail of what is open on the map: a stop, with what it gets and what
 * each watcher makes of it, a place, a step of the advice or a watcher.
 */
export function DetailPanel({
  map,
  selected,
}: {
  map: TripMap
  selected: Selection
}) {
  const { trip, other, lanes } = map
  if (selected.type === 'place') {
    const place = trip.places[selected.id]
    return place ? <PlaceDetails place={place} lanes={lanes} /> : null
  }
  if (selected.type === 'step')
    return <StepDetails trip={trip} index={selected.number - 1} />
  if (selected.type === 'watcher') {
    const watcher = WATCHERS.find(({ id }) => id === selected.id)
    return watcher ? (
      <WatcherDetails
        trip={trip}
        other={other}
        id={watcher.id}
        name={watcher.name}
      />
    ) : null
  }
  const column = map.columns.find(({ key }) => key === selected.id)
  if (!column) return null
  const { stop, number, ghost } = column
  const otherName = other?.name.toLowerCase()
  const phase = trip.phases[stop.phase]
  const before = map.shared.get(stop.id)
  const change = !ghost && before && getStopChange(stop, before)

  return (
    <div className="grid gap-x-8 gap-y-4 md:grid-cols-2" aria-live="polite">
      <div className="flex flex-col gap-3">
        <Heading
          eyebrow={
            ghost
              ? `Only on the ${otherName}${DOT_SEPARATOR}stop ${number} of ${other?.stops.length} there`
              : `Stop ${number} of ${trip.stops.length}${DOT_SEPARATOR}${phase?.name}${stop.sometimes ? `${DOT_SEPARATOR}only sometimes` : ''}`
          }
          name={stop.name}
          what={stop.what}
          host={stop.edge ? `${stop.host}, behind ${stop.edge}` : stop.host}
        />
        <p className="text-paragraph-15">{stop.text}</p>
        <Received label="Gets" uses={getReceived(stop)} lanes={lanes} />
        {other && !ghost && (
          <div className="text-paragraph-14 text-secondary">
            {!change && <p>New, the {otherName} has no such stop.</p>}
            {change && change.lost.length + change.gained.length === 0 && (
              <p>Gets the same on the {otherName}.</p>
            )}
            {change && change.lost.length > 0 && (
              <p>
                On the {otherName} it also gets: {names(change.lost, lanes)}.
              </p>
            )}
            {change && change.gained.length > 0 && (
              <p>Only on this trip it gets: {names(change.gained, lanes)}.</p>
            )}
          </div>
        )}
      </div>
      <Watching stop={stop} />
    </div>
  )
}

function StepDetails({ trip, index }: { trip: Trip; index: number }) {
  const step = trip.advice[index]
  if (!step) return null
  const against = WATCHERS.filter(({ id }) =>
    trip.verdicts[id].steps?.includes(index + 1),
  )
  return (
    <div className="flex flex-col gap-3" aria-live="polite">
      <div>
        <Eyebrow>
          Step {index + 1} of {trip.advice.length}
          {DOT_SEPARATOR}the review's advice
        </Eyebrow>
        <h3 className="mt-1.5 text-heading-20">{step.name}</h3>
      </div>
      <p className="text-paragraph-15 [overflow-wrap:anywhere]">
        <WithCode text={step.text} />
      </p>
      {step.note && (
        <p className="text-paragraph-14">
          <strong>On this trip:</strong> {step.note}
        </p>
      )}
      {against.length > 0 && (
        <div>
          <Eyebrow>Against</Eyebrow>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {against.map(({ id, name }) => (
              <li key={id} className={CHIP}>
                <VerdictDot verdict={trip.verdicts[id]} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/** Backticks mark code, like a file name or a link to paste. */
function WithCode({ text }: { text: string }) {
  return text.split('`').map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="rounded bg-surface-secondary px-1 font-mono text-[0.9em]"
      >
        {part}
      </code>
    ) : (
      part
    ),
  )
}

function WatcherDetails({
  trip,
  other,
  id,
  name,
}: {
  trip: Trip
  other: Trip | undefined
  id: PrivacyAdversaryId
  name: string
}) {
  const verdict = trip.verdicts[id]
  const before = other?.verdicts[id]
  return (
    <div className="flex flex-col gap-3" aria-live="polite">
      <div>
        <Eyebrow>
          Watcher{DOT_SEPARATOR}
          {trip.projected
            ? 'our projection'
            : `verdict on the ${trip.name.toLowerCase()}`}
        </Eyebrow>
        <h3 className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-heading-20">
          {name}
          <span className={cn('font-bold', VERDICT_TEXT[verdict.sentiment])}>
            {verdict.value}
          </span>
        </h3>
        {before && before.sentiment !== verdict.sentiment && (
          <p className="mt-1 text-paragraph-13 text-secondary">
            On the {other?.name.toLowerCase()}: {before.value}
          </p>
        )}
      </div>
      <VerdictDetails verdict={verdict} />
      <p className="text-paragraph-13 text-secondary">
        The stops it watches are lit on the map.
      </p>
    </div>
  )
}

function VerdictDetails({ verdict }: { verdict: Verdict }) {
  return (
    <div className="flex flex-col gap-2 text-paragraph-15">
      {verdict.note && <p>{verdict.note}</p>}
      {verdict.advised && (
        <p className="text-secondary">
          The review, on the advised trip: {verdict.advised}.
        </p>
      )}
      <p>“{verdict.short}”</p>
      {verdict.asks ? (
        <ul className="list-disc pl-4">
          {verdict.asks.map((ask) => (
            <li key={ask}>{ask}</li>
          ))}
        </ul>
      ) : (
        <p>“{verdict.more}”</p>
      )}
    </div>
  )
}

const CHIP =
  'flex items-center gap-1.5 rounded-full border border-divider bg-surface-primary px-2.5 py-1.5 font-medium text-label-value-13 uppercase'

function names(uses: LaneUse[], lanes: MapLane[]) {
  return uses
    .map((use) => lanes.find((lane) => lane.id === use.lane)?.name)
    .join(', ')
}

function PlaceDetails({ place, lanes }: { place: Place; lanes: MapLane[] }) {
  return (
    <div className="flex flex-col gap-3" aria-live="polite">
      <Heading name={place.name} what={place.what} host={place.host} />
      <p className="text-paragraph-15">{place.text}</p>
      {place.keeps && (
        <Received label="Keeps" uses={place.keeps} lanes={lanes} />
      )}
    </div>
  )
}

function Heading({
  eyebrow,
  name,
  what,
  host,
}: {
  eyebrow?: string
  name: string
  what?: string
  host: string
}) {
  return (
    <div>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h3 className="mt-1.5 text-heading-20">
        {name}
        {what && <span className="font-medium text-secondary"> {what}</span>}
      </h3>
      <p className="mt-1 text-paragraph-13 text-secondary [overflow-wrap:anywhere]">
        {/* Trip data lists hosts with a plain space before the dot. */}
        {host.replace(/ · /g, DOT_SEPARATOR)}
      </p>
    </div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-subtitle-12 uppercase">{children}</p>
}

export function Received({
  label,
  uses,
  lanes,
}: {
  label: string
  uses: LaneUse[]
  lanes: MapLane[]
}) {
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {uses.map((use) => {
          const lane = lanes.find((lane) => lane.id === use.lane)
          if (!lane) return null
          return (
            <li key={use.lane} className={CHIP}>
              <span
                className="h-1 w-3.5 rounded-full"
                style={{ background: lane.color }}
              />
              {lane.name}
              {use.kind === 'sealed' && (
                <span className="font-normal text-secondary">sealed</span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Watching({ stop }: { stop: Stop }) {
  const watching = WATCHERS.flatMap(({ id, name }) => {
    const watch = stop.watch[id]
    return watch ? [{ id, name, watch }] : []
  })
  if (watching.length === 0) return null
  return (
    <div>
      <Eyebrow>Who watches here</Eyebrow>
      <ul className="mt-2 flex flex-col gap-3">
        {watching.map(({ id, name, watch }) => (
          <li key={id} className="flex gap-2">
            <WatchMarkIcon mark={watch.mark} />
            <div className="text-paragraph-14">
              <p className="font-bold">{name}</p>
              <p>{watch.quoted ? `“${watch.text}”` : watch.text}</p>
              {watch.onThisTrip && (
                <p className="text-secondary">{watch.onThisTrip}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
