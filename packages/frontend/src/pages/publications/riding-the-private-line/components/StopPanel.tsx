import type { ReactNode } from 'react'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import {
  getStopChange,
  type MapLane,
  type TripMap,
} from '../trips/compareTrips'
import { getReceived, WATCHERS } from '../trips/trips'
import type { LaneUse, Place, Stop } from '../trips/types'
import { WatchMarkIcon } from './marks'

/** What the selected stop gets and what each watcher makes of it. */
export function StopPanel({
  map,
  selected,
}: {
  map: TripMap
  selected: string
}) {
  const { trip, other, lanes } = map
  const place = trip.places[selected]
  if (place) return <PlaceDetails place={place} lanes={lanes} />

  const column = map.columns.find(({ key }) => key === selected)
  if (!column) return null
  const { stop, number, ghost } = column
  const otherName = other?.name.toLowerCase()
  const phase = trip.phases[stop.phase]
  const before = map.shared.get(stop.id)
  const change = !ghost && before && getStopChange(stop, before)

  return (
    <div className="flex flex-col gap-3" aria-live="polite">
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
      <Watching stop={stop} />
    </div>
  )
}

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
        {host}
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
            <li
              key={use.lane}
              className="flex items-center gap-1.5 rounded-full border border-divider bg-surface-primary px-2.5 py-1.5 font-medium text-label-value-13"
            >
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
