import type { PrivacyAdversaryId } from '@l2beat/config'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { useElementSize } from '~/hooks/useElementSize'
import { cn } from '~/utils/cn'
import { compareTrips } from '../trips/compareTrips'
import {
  getTrip,
  PROTOCOL_NAMES,
  type ProtocolId,
  RIDDEN_ON,
  TRIPS,
} from '../trips/trips'
import { getComparisonLegend, LegendItems } from './HowToReadFigure'
import { getLineMapRows, LineMap } from './LineMap'
import { StopPanel } from './StopPanel'
import { WatcherPanel } from './WatcherPanel'

interface Props {
  /** Anchor of the figure. */
  id?: string
  /** What to look for on the trip the map opens with. */
  guide: string
  protocol: ProtocolId
  initialTrip: number
  initialComparison?: number
}

/**
 * One protocol's map: pick a trip, lay another one under it, tap a stop or a
 * watcher to read it.
 */
export function LineMapFigure({
  id,
  guide,
  protocol,
  initialTrip,
  initialComparison,
}: Props) {
  const [tripIndex, setTripIndex] = useState(initialTrip)
  const [otherIndex, setOtherIndex] = useState(initialComparison)
  const [watcher, setWatcher] = useState<PrivacyAdversaryId>()
  const [selected, setSelected] = useState(
    () => getTrip(protocol, initialTrip).initialStop,
  )

  const trip = getTrip(protocol, tripIndex)
  const other =
    otherIndex === undefined ? undefined : getTrip(protocol, otherIndex)
  const map = useMemo(() => compareTrips(trip, other), [trip, other])

  const scrollRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(scrollRef)
  const compareLabelId = useId()

  // Brings the first selected stop into view where the map is wider than its
  // box. Later selections come from a tap on the map.
  const measured = width > 0
  useEffect(() => {
    const box = scrollRef.current
    if (!measured || !box) return
    const stop = box.querySelector('[data-stop][aria-pressed="true"]')
    if (!stop) return
    const offset =
      stop.getBoundingClientRect().left - box.getBoundingClientRect().left
    if (offset < box.clientWidth * 0.9) return
    box.scrollLeft = offset - box.clientWidth * 0.6
  }, [measured])

  const pickTrip = (index: number) => {
    setTripIndex(index)
    setSelected(getTrip(protocol, index).initialStop)
    if (index === otherIndex) setOtherIndex(undefined)
  }
  const toggleComparison = (index: number) => {
    setOtherIndex(index === otherIndex ? undefined : index)
    // A selected ghost leaves with the comparison.
    if (!trip.stops.some((stop) => stop.id === selected)) {
      setSelected(trip.initialStop)
    }
  }
  const toggleWatcher = (id: PrivacyAdversaryId) =>
    setWatcher((current) => (current === id ? undefined : id))

  return (
    <div id={id} className="my-10 scroll-mt-6">
      <p className="mx-auto mb-5 max-w-[720px] text-paragraph-16">
        <strong>What to look for.</strong> {guide}
      </p>
      <figure className="-mx-4 border-divider border-y md:mx-0 md:rounded-lg md:border-x">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 p-4 md:px-5">
          <div className="mr-auto">
            <p className="text-heading-20">{PROTOCOL_NAMES[protocol]}</p>
            <p className="mt-1 text-paragraph-13 text-secondary">
              {trip.projected
                ? 'Snapshot of a design, nobody has ridden it'
                : `Snapshot, ridden on ${RIDDEN_ON}`}
            </p>
          </div>
          <RadioGroup
            name={`line-map-${protocol}`}
            aria-label="Trip"
            value={tripIndex.toString()}
            onValueChange={(value) => pickTrip(Number(value))}
          >
            {TRIPS[protocol].map(({ id, name }, i) => (
              <RadioGroupItem key={id} value={i.toString()}>
                {name}
              </RadioGroupItem>
            ))}
          </RadioGroup>
          <div
            role="group"
            aria-labelledby={compareLabelId}
            className="flex flex-wrap items-center gap-2"
          >
            <span id={compareLabelId} className="text-label-value-13">
              Compare with
            </span>
            {TRIPS[protocol].map(({ id, name }, i) =>
              i === tripIndex ? null : (
                <button
                  key={id}
                  type="button"
                  aria-pressed={i === otherIndex}
                  onClick={() => toggleComparison(i)}
                  className={cn(
                    'h-8 rounded-lg border px-2.5 font-medium text-label-value-13 focus-visible:outline-2 focus-visible:outline-brand',
                    i === otherIndex
                      ? 'border-primary bg-primary text-primary-invert'
                      : 'border-divider',
                  )}
                >
                  {name}
                </button>
              ),
            )}
          </div>
        </div>

        <div
          ref={scrollRef}
          className="overflow-x-auto overscroll-x-contain border-divider border-t"
          style={{ minHeight: getLineMapRows(map.lanes).height }}
        >
          {measured && (
            <LineMap
              map={map}
              width={width}
              selected={selected}
              onSelect={setSelected}
              watcher={watcher}
              onWatcher={toggleWatcher}
            />
          )}
        </div>
        {other && (
          <LegendItems
            items={getComparisonLegend(other.name.toLowerCase())}
            className="grid gap-x-6 gap-y-2 border-divider border-t p-4 md:grid-cols-3 md:px-5"
          />
        )}

        <div className="grid border-divider border-t max-md:divide-y max-md:divide-divider md:grid-cols-2 md:divide-x md:divide-divider">
          <div className="p-4 md:p-5">
            <StopPanel map={map} selected={selected} />
          </div>
          <div className="p-4 md:p-5">
            <WatcherPanel
              trip={trip}
              other={other}
              watcher={watcher}
              onWatcher={toggleWatcher}
            />
          </div>
        </div>
        <figcaption className="border-divider border-t p-4 text-paragraph-13 text-secondary md:px-5">
          {trip.provenance}
        </figcaption>
      </figure>
    </div>
  )
}
