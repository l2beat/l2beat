import { UnixTime } from '@l2beat/shared-pure'
import {
  type ComponentProps,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from 'react'
import { type DayButtonProps, DayPicker } from 'react-day-picker'
import { EM_DASH } from '~/consts/characters'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { formatTimestamp } from '~/utils/dates'

/** Two UTC days as start-of-day timestamps, both included */
export interface DayRange {
  from: number
  to: number
}

interface Props {
  /** The applied range, shown until the visitor starts picking a new one */
  value: DayRange | undefined
  onChange: (range: DayRange) => void
  /** The first and last days that can be picked */
  min: number
  max: number
  /** Carries a pick in progress over to another calendar that replaces this */
  draftRef?: RefObject<CalendarDraft | undefined>
  className?: string
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

type End = 'from' | 'to'

/**
 * What the next click on a day does: start a new range, finish the one the
 * last click started (in either order), or change one end and keep the other
 */
type Picking =
  | { kind: 'start' }
  | { kind: 'finish'; kept: number }
  | { kind: 'change'; end: End; kept: number }

export interface CalendarDraft {
  month: number
  view: 'days' | 'months'
  picking: Picking
  hovered: number | undefined
}

/**
 * Picks a range of UTC days. Clicking two days sets both ends, in either
 * order. Clicking FROM or TO first keeps the other end, so one more click
 * changes just that one, and days past the kept end can't be picked. Until
 * the last click the range follows the pointer, so the visitor sees what it
 * will apply.
 */
export function RangeCalendar({
  value,
  onChange,
  min,
  max,
  draftRef,
  className,
}: Props) {
  const [initial] = useState<CalendarDraft>(
    () =>
      draftRef?.current ?? {
        month: startOfMonth(value?.to ?? max),
        view: 'days',
        picking: { kind: 'start' },
        hovered: undefined,
      },
  )
  const [month, setMonth] = useState(initial.month)
  const [view, setView] = useState(initial.view)
  const [picking, setPicking] = useState(initial.picking)
  const [hovered, setHovered] = useState(initial.hovered)
  useEffect(() => {
    if (draftRef) draftRef.current = { month, view, picking, hovered }
  }, [draftRef, month, view, picking, hovered])
  const bodyRef = useRef<HTMLDivElement>(null)

  // The end that stays, once the next click is the last one
  const kept = picking.kind === 'start' ? undefined : picking.kept
  const pending = kept !== undefined
  // The end the next click sets
  const editing: End =
    picking.kind === 'change'
      ? picking.end
      : picking.kind === 'finish'
        ? 'to'
        : 'from'
  const shown = pending ? ordered(kept, hovered ?? kept) : value

  const firstMonth = startOfMonth(min)
  const lastMonth = startOfMonth(max)
  const step = view === 'days' ? 1 : 12
  const previous = clamp(addMonths(month, -step), firstMonth, lastMonth)
  const next = clamp(addMonths(month, step), firstMonth, lastMonth)
  // At the first or last month a step stops short, which in the month grid
  // can leave it in the same year
  const goesNowhere = (target: number) =>
    view === 'days' ? target === month : yearOf(target) === yearOf(month)

  function goTo(target: number) {
    if (target === month) return
    slideIn(bodyRef.current, target > month ? 1 : -1)
    setMonth(target)
  }

  function reset() {
    setPicking({ kind: 'start' })
    setHovered(undefined)
  }

  function pick(day: number) {
    if (picking.kind === 'start') {
      setPicking({ kind: 'finish', kept: day })
      setHovered(day)
      return
    }
    reset()
    // A one-day range has a single daily point, so it changes nothing
    if (day !== picking.kept) onChange(ordered(picking.kept, day))
  }

  // Changing one end can't move it past the other, which would change both
  const crossesKept = (day: number) =>
    picking.kind === 'change' &&
    (picking.end === 'from' ? day > picking.kept : day < picking.kept)

  function edit(end: End) {
    if (!value) return
    if (pending && editing === end) {
      reset()
      return
    }
    const changing = end === 'from' ? value.from : value.to
    setPicking({
      kind: 'change',
      end,
      kept: end === 'from' ? value.to : value.from,
    })
    setHovered(changing)
    setView('days')
    goTo(startOfMonth(changing))
  }

  const isDay = (date: Date, day: number | undefined) => toDay(date) === day
  const band = shown && shown.from < shown.to ? shown : undefined

  return (
    <div
      data-slot="calendar"
      className={cn(
        'w-fit select-none [--cell-height:--spacing(9)] [--cell-width:calc((100vw-(--spacing(12)))/7)] md:[--cell-width:--spacing(10)]',
        className,
      )}
    >
      <RangeReadout
        shown={shown}
        // Until the pointer leaves the kept day, the end being set is blank
        blank={pending && hovered === kept ? editing : undefined}
        tentative={pending && hovered !== kept ? hovered : undefined}
        editing={editing}
        onEdit={value ? edit : undefined}
      />

      <div className="flex items-center justify-between gap-2 px-2 pt-3 pb-2">
        <button
          type="button"
          aria-expanded={view === 'months'}
          aria-label={
            view === 'days'
              ? `${formatMonth(month)}, choose month and year`
              : `${yearOf(month)}, back to days`
          }
          onClick={() => setView(view === 'days' ? 'months' : 'days')}
          className={cn(
            'group/caption flex h-8 items-center gap-1.5 rounded-md px-2 font-semibold text-label-value-14',
            'transition-colors duration-150 hover:bg-surface-secondary',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
          )}
        >
          {view === 'days' ? formatMonth(month) : yearOf(month)}
          <ChevronIcon
            className={cn(
              'size-2.5 fill-current transition-transform duration-200 ease-out-quint motion-reduce:transition-none',
              view === 'months' && 'rotate-180',
            )}
          />
        </button>
        <div className="flex items-center gap-0.5">
          <NavButton
            direction="previous"
            label={view === 'days' ? 'Previous month' : 'Previous year'}
            disabled={goesNowhere(previous)}
            onClick={() => goTo(previous)}
          />
          <NavButton
            direction="next"
            label={view === 'days' ? 'Next month' : 'Next year'}
            disabled={goesNowhere(next)}
            onClick={() => goTo(next)}
          />
        </div>
      </div>

      <div ref={bodyRef} className="px-2 pb-2">
        {view === 'days' ? (
          <DayPicker
            timeZone="UTC"
            hideNavigation
            // The band runs through the neighbouring months' days, so a range
            // that starts or ends outside this month visibly continues
            showOutsideDays
            fixedWeeks
            month={UnixTime.toDate(month)}
            onMonthChange={(date) => goTo(toDay(date))}
            // No startMonth or endMonth: they hide the days beyond them, and
            // every month needs its six full weeks. The arrows above stop at
            // the first and last month, and days out of range are disabled
            disabled={(date) => {
              const day = toDay(date)
              return day < min || day > max || crossesKept(day)
            }}
            onDayClick={(date, modifiers) => {
              if (!modifiers.disabled) pick(toDay(date))
            }}
            onDayMouseEnter={(date, modifiers) => {
              if (pending && !modifiers.disabled) setHovered(toDay(date))
            }}
            onDayFocus={(date, modifiers) => {
              if (pending && !modifiers.disabled) setHovered(toDay(date))
            }}
            modifiers={{
              // For screen readers, which the styling below doesn't reach:
              // the applied range, or the end that stays while picking
              selected: (date) =>
                pending
                  ? isDay(date, kept)
                  : value !== undefined &&
                    toDay(date) >= value.from &&
                    toDay(date) <= value.to,
              // Solid: the applied ends, or the end that stays
              endpoint: (date) =>
                pending
                  ? isDay(date, kept)
                  : isDay(date, value?.from) || isDay(date, value?.to),
              // Outlined: the end the next click would set
              preview_end: (date) =>
                pending && hovered !== kept && isDay(date, hovered),
              band_start: (date) => isDay(date, band?.from),
              band_end: (date) => isDay(date, band?.to),
              band_middle: (date) =>
                band !== undefined &&
                toDay(date) > band.from &&
                toDay(date) < band.to,
            }}
            modifiersClassNames={
              pending ? PENDING_BAND_CLASSES : APPLIED_BAND_CLASSES
            }
            formatters={{
              formatWeekdayName: (date) => WEEKDAYS[date.getUTCDay()] ?? '',
            }}
            classNames={{
              root: 'w-fit',
              months: 'relative',
              month: 'flex flex-col',
              month_caption: 'sr-only',
              month_grid: 'block',
              weekdays: 'mb-1 flex',
              weekday:
                'flex h-6 w-(--cell-width) items-center justify-center font-medium text-[10px] uppercase tracking-wide',
              weeks: 'block',
              // The grid's first and last days are the only band ends that can
              // run on past what's shown, so the band is square there
              week: 'mt-0.5 flex first:mt-0 first:[&>td:first-child]:rounded-l-none last:[&>td:last-child]:rounded-r-none',
              day: 'relative h-(--cell-height) w-(--cell-width) p-0',
            }}
            components={{ DayButton: CalendarDayButton, MonthGrid: DayGrid }}
          />
        ) : (
          <MonthGrid
            month={month}
            firstMonth={firstMonth}
            lastMonth={lastMonth}
            today={max}
            onSelect={(target) => {
              setMonth(target)
              setView('days')
            }}
          />
        )}
      </div>
    </div>
  )
}

// The ends join the band, so they are square on the band's side, except
// where the band wraps to the next row
const BAND_ENDS = {
  band_start: '[&:not(:last-child)>button]:rounded-r-none',
  band_end: '[&:not(:first-child)>button]:rounded-l-none',
}

const APPLIED_BAND_CLASSES = {
  ...BAND_ENDS,
  band_middle: 'bg-surface-secondary first:rounded-l-md last:rounded-r-md',
}

const PENDING_BAND_CLASSES = {
  ...BAND_ENDS,
  band_middle: 'bg-surface-secondary/60 first:rounded-l-md last:rounded-r-md',
}

function RangeReadout({
  shown,
  blank,
  tentative,
  editing,
  onEdit,
}: {
  shown: DayRange | undefined
  blank: End | undefined
  /** The day under the pointer, which the next click would set */
  tentative: number | undefined
  editing: End
  onEdit: ((end: End) => void) | undefined
}) {
  const field = (end: End, label: string) => {
    const day = blank === end ? undefined : shown?.[end]
    return (
      <ReadoutField
        label={label}
        day={day}
        tentative={day !== undefined && day === tentative}
        active={editing === end}
        onClick={onEdit && (() => onEdit(end))}
      />
    )
  }
  return (
    <div
      aria-live="polite"
      className="relative grid grid-cols-2 border-divider border-b"
    >
      {field('from', 'From')}
      {field('to', 'To')}
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute bottom-[-1px] left-0 h-0.5 w-1/2 bg-brand',
          'transition-transform duration-200 ease-out-quint motion-reduce:transition-none',
          editing === 'to' && 'translate-x-full',
        )}
      />
    </div>
  )
}

function ReadoutField({
  label,
  day,
  tentative,
  active,
  onClick,
}: {
  label: string
  day: number | undefined
  tentative: boolean
  active: boolean
  onClick: (() => void) | undefined
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      disabled={!onClick}
      onClick={onClick}
      className={cn(
        'flex flex-col items-start gap-1.5 px-3 pt-3 pb-2.5 text-left [&+&]:border-divider [&+&]:border-l',
        'transition-colors duration-150 enabled:hover:bg-surface-secondary/60',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset',
      )}
    >
      <span className="font-medium text-[10px] uppercase leading-none tracking-wide">
        {label}
      </span>
      <span
        className={cn(
          'font-semibold text-label-value-14 tabular-nums',
          day === undefined && 'text-secondary',
          // Not applied yet: lighter, but still a value, so still primary
          tentative && 'font-normal',
        )}
      >
        {day === undefined ? EM_DASH : formatTimestamp(day)}
      </span>
    </button>
  )
}

function NavButton({
  direction,
  label,
  disabled,
  onClick,
}: {
  direction: 'previous' | 'next'
  label: string
  disabled: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex size-8 items-center justify-center rounded-md transition-colors duration-150',
        'hover:bg-surface-secondary disabled:pointer-events-none disabled:opacity-30',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
      )}
    >
      <ChevronIcon
        className={cn(
          'size-3 fill-current',
          direction === 'previous' ? 'rotate-90' : '-rotate-90',
        )}
      />
    </button>
  )
}

// Selection runs through pick, not DayPicker's own range mode, which is what
// would tell screen readers the grid holds more than one selected day
function DayGrid(props: ComponentProps<'table'>) {
  return <table {...props} aria-multiselectable />
}

function CalendarDayButton({
  day: _day,
  modifiers,
  className,
  ...props
}: DayButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  // DayPicker moves focus between days with the arrow keys
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <button
      ref={ref}
      className={cn(
        'relative flex size-full items-center justify-center rounded-md font-medium text-label-value-14 tabular-nums',
        'transition-colors duration-150 motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset',
        modifiers.today && 'font-bold text-brand-deep',
        modifiers.outside && 'font-normal text-secondary',
        modifiers.band_middle
          ? 'hover:bg-surface-tertiary'
          : 'hover:bg-surface-secondary',
        modifiers.preview_end &&
          'bg-surface-primary ring-2 ring-brand ring-inset hover:bg-surface-primary',
        modifiers.endpoint &&
          'bg-brand font-medium text-white hover:bg-brand focus-visible:ring-primary',
        modifiers.disabled &&
          'cursor-default font-normal text-secondary opacity-50 hover:bg-transparent',
        // Past the last day the next month's days still fill the six weeks,
        // a step fainter so the month's own last day stays visible
        modifiers.disabled && modifiers.outside && 'opacity-30',
        className,
      )}
      {...props}
    />
  )
}

function MonthGrid({
  month,
  firstMonth,
  lastMonth,
  today,
  onSelect,
}: {
  month: number
  firstMonth: number
  lastMonth: number
  today: number
  onSelect: (month: number) => void
}) {
  const year = yearOf(month)
  const thisMonth = startOfMonth(today)

  return (
    // As tall and wide as the days, so switching views keeps the popover's size
    <div className="grid h-[calc(--spacing(7)+var(--cell-height)*6+--spacing(2.5))] w-[calc(var(--cell-width)*7)] grid-cols-3 grid-rows-4 gap-1">
      {FULL_MONTHS.map((fullName, i) => {
        const name = fullName.slice(0, 3)
        const target = Date.UTC(year, i, 1) / 1000
        const selected = target === month
        return (
          <button
            key={name}
            type="button"
            disabled={target < firstMonth || target > lastMonth}
            aria-pressed={selected}
            aria-label={`${fullName} ${year}`}
            onClick={() => onSelect(target)}
            // The whole cell takes the click, the pill inside shows the state
            className="group/month flex items-center justify-center rounded-md focus-visible:outline-none disabled:pointer-events-none"
          >
            <span
              className={cn(
                'flex h-(--cell-height) w-16 items-center justify-center rounded-md font-medium text-label-value-14 uppercase',
                'transition-colors duration-150 group-hover/month:bg-surface-secondary',
                'group-focus-visible/month:ring-2 group-focus-visible/month:ring-brand group-focus-visible/month:ring-inset',
                'group-disabled/month:font-normal group-disabled/month:text-secondary group-disabled/month:opacity-50',
                target === thisMonth && 'font-bold text-brand-deep',
                selected && 'bg-brand text-white group-hover/month:bg-brand',
              )}
            >
              {name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function slideIn(element: HTMLElement | null, direction: 1 | -1) {
  if (!element) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  element.animate(
    [
      { opacity: 0, transform: `translateX(${direction * 8}px)` },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 180, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
}

function toDay(date: Date) {
  return UnixTime.toStartOf(UnixTime.fromDate(date), 'day')
}

function ordered(a: number, b: number): DayRange {
  return a <= b ? { from: a, to: b } : { from: b, to: a }
}

function startOfMonth(timestamp: number) {
  const date = UnixTime.toDate(timestamp)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1) / 1000
}

function addMonths(month: number, count: number) {
  const date = UnixTime.toDate(month)
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + count, 1) / 1000
}

function clamp(value: number, lo: number, hi: number) {
  return Math.min(Math.max(value, lo), hi)
}

function yearOf(month: number) {
  return UnixTime.toDate(month).getUTCFullYear()
}

function formatMonth(month: number) {
  const date = UnixTime.toDate(month)
  return `${FULL_MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

const FULL_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
