import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { CustomLink } from '~/components/link/CustomLink'
import { useElementSize } from '~/hooks/useElementSize'
import { usePrefersReducedMotion } from '~/hooks/usePrefersReducedMotion'
import { CloseIcon } from '~/icons/Close'
import { getPrivacyAdversariesSectionHref } from '~/pages/privacy/adversaries/privacyAdversaryUi'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { compareTrips } from '../trips/compareTrips'
import { getLineMapRows } from '../trips/lineMapRows'
import {
  getTrip,
  PROJECT_HREFS,
  PROTOCOL_NAMES,
  type ProtocolId,
  RIDDEN_ON,
  TRIPS,
} from '../trips/trips'
import { DetailPanel } from './DetailPanel'
import { getComparisonLegend, LegendItems } from './HowToReadFigure'
import { LineMap } from './LineMap'
import { mapReducer } from './mapState'
import { TripRosette } from './TripRosette'

/** A way to open the map, which the article links to. */
export interface MapView {
  /** Anchor that the article links to. */
  id: string
  trip: number
  comparison?: number
}

interface Props {
  protocol: ProtocolId
  /**
   * The first is how the map opens, and its id is the figure's. A link to any
   * of them scrolls here and opens the map that way.
   */
  views: [MapView, ...MapView[]]
  /** What to look for on each trip, by its index. True with or without a comparison. */
  guides: Record<number, string>
}

/**
 * One protocol's map: pick a trip, lay another one under it, tap a stop, a
 * step or a watcher to open its detail under the map. The rosette on top sums
 * up the trip's verdicts and links to the review.
 */
export function LineMapFigure({ protocol, views, guides }: Props) {
  const [first, ...others] = views
  const [
    { trip: tripIndex, comparison: otherIndex, watcher, selected },
    dispatch,
  ] = useReducer(mapReducer, { trip: first.trip, comparison: first.comparison })

  // The article mentions a trip once its map is on the page, with a link to
  // one of the views. Following it opens the map on that trip.
  const viewsRef = useRef(views)
  useEffect(() => {
    const open = (hash: string) => {
      const next = viewsRef.current.find(({ id }) => `#${id}` === hash)
      if (!next) return
      dispatch({ type: 'open', trip: next.trip, comparison: next.comparison })
    }
    open(window.location.hash)
    const onHashChange = () => open(window.location.hash)
    // A second tap on the same link changes no hash.
    const onClick = (event: MouseEvent) => {
      const link =
        event.target instanceof Element
          ? event.target.closest('a[href^="#"]')
          : null
      if (link) open(link.getAttribute('href') ?? '')
    }
    window.addEventListener('hashchange', onHashChange)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('hashchange', onHashChange)
      document.removeEventListener('click', onClick)
    }
  }, [])

  const trip = getTrip(protocol, tripIndex)
  const other =
    otherIndex === undefined ? undefined : getTrip(protocol, otherIndex)
  const map = useMemo(() => compareTrips(trip, other), [trip, other])

  const figureRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const { width } = useElementSize(scrollRef)
  const compareLabelId = useId()
  const reducedMotion = usePrefersReducedMotion()

  const close = () => {
    // The close button is about to go, so focus returns to what opened it.
    getAnchor(scrollRef.current)
      ?.closest<SVGElement>('[role="button"]')
      ?.focus({ preventScroll: true })
    dispatch({ type: 'close' })
  }

  // The notch on the detail points at what is open on the map, while that is
  // in view.
  const [notch, setNotch] = useState<number>()
  const placeNotch = useCallback(() => {
    const box = scrollRef.current
    const figure = figureRef.current
    const anchor = selected && getAnchor(box)
    if (!box || !figure || !anchor) return setNotch(undefined)
    const { left, width } = anchor.getBoundingClientRect()
    const view = box.getBoundingClientRect()
    const labels = getLabels(box)
    const viewLeft = labels?.contains(anchor)
      ? view.left
      : (labels?.getBoundingClientRect().right ?? view.left)
    const centre = left + width / 2
    setNotch(
      centre < viewLeft + 12 || centre > view.right - 12
        ? undefined
        : centre - figure.getBoundingClientRect().left,
    )
  }, [selected])
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new width or map moves the anchors
  useLayoutEffect(placeNotch, [placeNotch, width, map])

  // A detail that opens below the fold scrolls its top into view.
  useEffect(() => {
    const panel = panelRef.current
    if (!selected || !panel) return
    const room = window.innerHeight - panel.getBoundingClientRect().top
    if (room >= 160) return
    window.scrollBy({
      top: 240 - room,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [selected, reducedMotion])

  const measured = width > 0
  const reviewHref = getPrivacyAdversariesSectionHref(PROJECT_HREFS[protocol])

  return (
    <div id={first.id} className="my-10 scroll-mt-6">
      {others.map(({ id }) => (
        <span key={id} id={id} className="block scroll-mt-6" />
      ))}
      {guides[tripIndex] && (
        <p className="mx-auto mb-5 max-w-[720px] text-paragraph-16">
          {guides[tripIndex]}
        </p>
      )}
      <figure
        ref={figureRef}
        className="-mx-4 relative border-divider border-y md:mx-0 md:rounded-lg md:border-x"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && selected) close()
        }}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 p-4 md:px-5">
          <div className="mr-auto flex items-center gap-3 md:gap-4">
            <TripRosette trip={trip} projectHref={PROJECT_HREFS[protocol]} />
            <div>
              <p className="text-heading-20">{PROTOCOL_NAMES[protocol]}</p>
              <p className="mt-0.5 font-medium text-paragraph-14">
                {trip.question}
              </p>
              <p className="mt-1 text-paragraph-13 text-secondary">
                {trip.projected
                  ? 'Snapshot of a design, nobody has ridden it'
                  : `Snapshot, ridden on ${RIDDEN_ON}`}
                {DOT_SEPARATOR}
                <CustomLink href={reviewHref} className="whitespace-nowrap">
                  Full review
                </CustomLink>
              </p>
            </div>
          </div>
          <RadioGroup
            name={`line-map-${protocol}`}
            aria-label="Trip"
            variant="highlighted"
            value={tripIndex.toString()}
            onValueChange={(value) =>
              dispatch({ type: 'trip', index: Number(value) })
            }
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
                  onClick={() => dispatch({ type: 'compare', index: i })}
                  className={cn(
                    'h-8 rounded-lg border px-2.5 font-medium text-label-value-13 focus-visible:outline-2 focus-visible:outline-brand',
                    i === otherIndex
                      ? 'border-brand bg-brand text-white'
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
          onScroll={placeNotch}
          onFocus={(event) =>
            revealFromLabels(event.currentTarget, event.target)
          }
          className="overflow-x-auto overscroll-x-contain border-divider border-t"
          style={{ minHeight: getLineMapRows(map.lanes).height }}
        >
          {measured && (
            <LineMap
              map={map}
              width={width}
              selected={selected}
              onSelect={(target) => dispatch({ type: 'select', target })}
              watcher={watcher}
            />
          )}
        </div>
        {selected ? (
          <div
            ref={panelRef}
            className="relative border-divider border-t bg-surface-secondary p-4 pr-12 md:p-5 md:pr-14"
          >
            {notch !== undefined && (
              <span
                aria-hidden="true"
                className="-top-[7px] -ml-1.5 absolute size-3 rotate-45 border-divider border-t border-l bg-surface-secondary"
                style={{ left: notch }}
              />
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Close the detail"
              className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-lg can-hover:hover:bg-surface-tertiary focus-visible:outline-2 focus-visible:outline-brand"
            >
              <CloseIcon className="size-3.5 fill-primary" />
            </button>
            <DetailPanel map={map} selected={selected} />
          </div>
        ) : (
          <p className="border-divider border-t px-4 py-3 text-paragraph-13 text-secondary md:px-5">
            Tap a stop, a numbered step or a watcher to read it.
          </p>
        )}
        {other && (
          <LegendItems
            items={getComparisonLegend(other.name.toLowerCase())}
            className="grid gap-x-6 gap-y-2 border-divider border-t p-4 md:grid-cols-3 md:px-5"
          />
        )}
      </figure>
    </div>
  )
}

/** The shape on the map whose detail is open. */
function getAnchor(box: HTMLElement | null) {
  return box?.querySelector('[data-anchor="true"]')
}

/** The names that stay put while the map scrolls under them. */
function getLabels(box: HTMLElement) {
  return box.querySelector('[data-labels]')
}

/**
 * The browser takes a stop under the labels for visible, so a keyboard user
 * would lose sight of the focus. Pointer focus must not scroll: the stop would
 * move away between press and release.
 */
function revealFromLabels(box: HTMLElement, target: Element) {
  const labels = getLabels(box)
  if (!labels || labels.contains(target) || !target.matches(':focus-visible'))
    return
  const band = target.querySelector('rect') ?? target
  const hidden =
    labels.getBoundingClientRect().right - band.getBoundingClientRect().left
  if (hidden > 0) box.scrollBy({ left: -hidden - 4 })
}
