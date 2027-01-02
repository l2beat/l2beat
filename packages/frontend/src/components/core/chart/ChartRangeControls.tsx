import { UnixTime } from '@l2beat/shared-pure'
import { type RefObject, useId, useRef, useState } from 'react'
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '~/components/core/Drawer'
import {
  type CalendarDraft,
  type DayRange,
  RangeCalendar,
} from '~/components/core/RangeCalendar'
import { selectTriggerClassnames } from '~/components/core/selectTriggerClassnames'
import { useBreakpoint } from '~/hooks/useBreakpoint'
import { useIsClient } from '~/hooks/useIsClient'
import { useTracking } from '~/hooks/useTracking'
import { CalendarIcon } from '~/icons/Calendar'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { type ChartRange, optionToRange } from '~/utils/range/range'
import { Popover, PopoverContent, PopoverTrigger } from '../Popover'
import { Skeleton } from '../Skeleton'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip/Tooltip'
import { VerticalSeparator } from '../VerticalSeparator'
import {
  type ChartRangeOptionValue,
  rangeToOption,
} from './utils/rangeToOption'

export { rangeToOption, type ChartRangeOptionValue }

interface ChartRangeOption {
  value: ChartRangeOptionValue
  disabled?: boolean
  /** Shown in a tooltip in the bar and as text under the options in the drawer */
  disabledReason?: string
  label: string
}

interface Props {
  name: string
  value: ChartRange
  setValue: (range: ChartRange) => void
  options: ChartRangeOption[]
  /**
   * Shows every option in a bar that fills its container, at every width,
   * instead of collapsing to a drawer on phones. For a bar with a row of its
   * own, where there is room for all the options.
   */
  fullWidth?: boolean
}

export function ChartRangeControls({
  name,
  value,
  setValue,
  options,
  fullWidth = false,
}: Props) {
  // Shared by the drawer and the popover, so the picker stays open and only
  // changes form when a resize, such as unfolding a phone, crosses `md`
  const [isOpen, setIsOpen] = useState(false)
  const calendarDraftRef = useRef<CalendarDraft>(undefined)

  function onOpenChange(open: boolean) {
    // A picker opened anew starts from the applied range
    if (open) calendarDraftRef.current = undefined
    setIsOpen(open)
  }

  const { track } = useTracking()
  const isClient = useIsClient()
  const breakpoint = useBreakpoint()

  const showSelect = !fullWidth && (breakpoint === 'xs' || breakpoint === 'sm')

  if (!isClient) {
    return (
      <Skeleton
        className={cn('h-8', fullWidth ? 'w-full' : 'w-14 md:w-[320px]')}
      />
    )
  }
  const selectedOption = rangeToOption(
    value,
    options.map((option) => option.value),
  )

  function onDayRangeChange(range: DayRange) {
    setValue([
      range.from,
      Math.min(
        UnixTime.toStartOf(UnixTime.now(), 'hour'),
        range.to + UnixTime.DAY - 1,
      ),
    ])
    track('chartRangeSelected', { name, value: 'custom' })
  }

  if (showSelect) {
    return (
      <Drawer
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            track('chartRangeSelected', { name, value: selectedOption })
          }
          onOpenChange(open)
        }}
      >
        <DrawerTrigger
          aria-label={
            selectedOption === 'custom' ? 'Custom date range' : undefined
          }
          className={cn(
            selectTriggerClassnames,
            'z-0 h-8 bg-surface-primary primary-card:bg-surface-secondary',
          )}
        >
          {selectedOption === 'custom' ? (
            <CalendarIcon className="size-5 shrink-0" />
          ) : (
            options.find((option) => option.value === selectedOption)?.label
          )}
          <ChevronIcon className="size-2.5 fill-current stroke-[1.8px] transition-transform group-data-[state=open]/trigger:rotate-180 md:size-3" />
        </DrawerTrigger>
        <DrawerHeader className="sr-only">
          <DrawerTitle className="sr-only">Select time range</DrawerTitle>
        </DrawerHeader>
        <DrawerContent className="primary-card">
          <p className="mb-2 font-medium text-label-value-12 text-secondary">
            Predefined
          </p>
          <PredefinedOptions
            layout="drawer"
            name={name}
            options={options}
            setValue={(range) => {
              setValue(range)
              setIsOpen(false)
            }}
            selectedOption={selectedOption}
          />
          <p className="mt-4 font-medium text-label-value-12 text-secondary">
            Custom
          </p>
          <ChartRangeCalendar
            className="mx-auto"
            draftRef={calendarDraftRef}
            value={value}
            onChange={(range) => {
              onDayRangeChange(range)
              setIsOpen(false)
            }}
          />
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Popover open={isOpen} onOpenChange={onOpenChange}>
      <PredefinedOptions
        layout={fullWidth ? 'full-width-bar' : 'bar'}
        name={name}
        options={options}
        setValue={setValue}
        selectedOption={selectedOption}
      >
        <VerticalSeparator />
        <PopoverTrigger
          aria-label="Custom date range"
          data-state={selectedOption === 'custom' ? 'checked' : 'unchecked'}
          className={cn(
            'flex w-9 items-center justify-center p-0',
            'h-full rounded-md',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 focus-visible:ring-offset-transparent',
            // unset the ring inset from the popover trigger classnames
            'focus-visible:[--tw-ring-inset:_]!',
            // the popover trigger's own chip background would show on the track
            'bg-transparent primary-card:bg-transparent',
            'data-[state=checked]:bg-pure-white primary-card:data-[state=checked]:bg-pure-white dark:data-[state=checked]:bg-black dark:primary-card:data-[state=checked]:bg-black',
          )}
        >
          <CalendarIcon className="size-5 shrink-0" />
        </PopoverTrigger>
      </PredefinedOptions>
      <PopoverContent
        align="end"
        className="!p-0 !bg-surface-primary"
        // The calendar is nearly as wide as a phone, so it keeps off the
        // screen's edges when the bar spans the screen.
        collisionPadding={8}
      >
        <ChartRangeCalendar
          draftRef={calendarDraftRef}
          value={value}
          onChange={(range) => {
            onDayRangeChange(range)
            setIsOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

/**
 * `bar` sits inline in the chart header, so it stays 32px tall and explains a
 * disabled option in a tooltip, which the app's Tooltip opens on tap too.
 * `full-width-bar` is the same bar with its options stretched to fill a row.
 * `drawer` is the touch layout: options are 40px tall so they are easy to
 * hit, and the reasons are written out under them, as nothing hovers there.
 */
type PredefinedOptionsLayout = 'bar' | 'full-width-bar' | 'drawer'

function PredefinedOptions({
  layout,
  name,
  options,
  setValue,
  selectedOption,
  children,
}: {
  layout: PredefinedOptionsLayout
  name: string
  options: ChartRangeOption[]
  setValue: (range: ChartRange) => void
  selectedOption: ChartRangeOptionValue | 'custom'
  children?: React.ReactNode
}) {
  const { track } = useTracking()
  const idPrefix = useId()
  const isBar = layout !== 'drawer'
  const disabledReasons = groupDisabledReasons(options).map((group, i) => ({
    ...group,
    id: `${idPrefix}-${i}`,
  }))

  const group = (
    <div
      className={cn(
        'group/radio-group items-center gap-1 rounded-lg p-1 font-medium',
        layout === 'bar' && 'inline-flex h-8 w-max',
        layout === 'full-width-bar' && 'flex h-8 w-full',
        layout === 'drawer' && 'flex w-full',
        // Off a card the page is already --surface-secondary, so the track
        // steps one darker and keeps the white pill used inside cards
        'bg-surface-tertiary primary-card:bg-surface-secondary dark:bg-surface-secondary',
      )}
    >
      {options.map((option) => {
        const disabledReason = option.disabled
          ? option.disabledReason
          : undefined
        // A natively disabled button takes no focus or taps, so a bar option
        // with a reason stays focusable and only announces itself disabled,
        // letting its tooltip open on hover, tap and focus
        const explainsInTooltip = isBar && !!disabledReason
        const button = (
          <button
            key={option.value}
            onClick={() => {
              if (option.disabled) return
              const range = optionToRange(option.value)
              setValue(range)
              track('chartRangeSelected', { name, value: option.value })
            }}
            type="button"
            disabled={option.disabled && !explainsInTooltip}
            aria-disabled={explainsInTooltip || undefined}
            aria-describedby={
              layout === 'drawer'
                ? disabledReasons.find((r) => r.reason === disabledReason)?.id
                : undefined
            }
            data-state={
              selectedOption === option.value ? 'checked' : 'unchecked'
            }
            className={cn(
              'rounded-md px-2 text-xs disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 md:text-sm',
              layout === 'bar' && 'h-full',
              layout === 'full-width-bar' && 'h-full flex-1',
              layout === 'drawer' && 'h-10 min-w-0 flex-1 px-1',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 focus-visible:ring-offset-transparent',
              'data-[state=checked]:bg-pure-white dark:data-[state=checked]:bg-black',
            )}
          >
            {option.label}
          </button>
        )
        if (!explainsInTooltip) {
          return button
        }
        return (
          <Tooltip key={option.value}>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent>{disabledReason}</TooltipContent>
          </Tooltip>
        )
      })}
      {children}
    </div>
  )

  if (isBar) {
    return group
  }
  return (
    <>
      {group}
      {disabledReasons.map(({ reason, labels, id }) => (
        <p key={id} id={id} className="mt-2 text-label-value-12 text-secondary">
          <span className="font-medium text-primary">{labels.join(', ')}:</span>{' '}
          {reason}
        </p>
      ))}
    </>
  )
}

/** One line per reason, as options are usually disabled for the same one */
function groupDisabledReasons(options: ChartRangeOption[]) {
  const groups: { reason: string; labels: string[] }[] = []
  for (const option of options) {
    if (!option.disabled || !option.disabledReason) continue
    const group = groups.find((g) => g.reason === option.disabledReason)
    if (group) {
      group.labels.push(option.label)
    } else {
      groups.push({ reason: option.disabledReason, labels: [option.label] })
    }
  }
  return groups
}

// 2020-01-01, before the first day any chart has data for
const FIRST_DAY = 1577836800

function ChartRangeCalendar({
  className,
  draftRef,
  value,
  onChange,
}: {
  className?: string
  draftRef: RefObject<CalendarDraft | undefined>
  value: ChartRange
  onChange: (range: DayRange) => void
}) {
  const [from, to] = value
  return (
    <RangeCalendar
      className={className}
      draftRef={draftRef}
      // A range from the first data point has no day to show as its start
      value={
        from === null
          ? undefined
          : {
              from: UnixTime.toStartOf(from, 'day'),
              to: UnixTime.toStartOf(to, 'day'),
            }
      }
      onChange={onChange}
      min={FIRST_DAY}
      max={UnixTime.toStartOf(UnixTime.now(), 'day')}
    />
  )
}
