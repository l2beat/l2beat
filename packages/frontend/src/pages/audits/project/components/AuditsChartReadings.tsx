import {
  AUDITS_READING_MODE_META,
  AUDITS_READING_MODES,
  type AuditsReadingMode,
} from '~/components/audits/AuditsReadingMode'
import { Checkbox } from '~/components/core/Checkbox'
import { ChartDataIndicator } from '~/components/core/chart/ChartDataIndicator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { InfoIcon } from '~/icons/Info'

/**
 * A reading keeps its line whichever others are shown. The relaxed one is
 * dashed because it often runs exactly on the strict one, which then shows
 * through the gaps.
 */
export const READING_LINES: Record<
  AuditsReadingMode,
  { color: string; dash?: string }
> = {
  protocolOnly: { color: 'var(--chart-pink)' },
  relaxed: { color: 'var(--chart-ethereum)', dash: '6 4' },
  withLibs: { color: 'var(--chart-yellow)' },
}

export function ReadingIndicator({ mode }: { mode: AuditsReadingMode }) {
  const { color, dash } = READING_LINES[mode]
  return (
    <ChartDataIndicator
      type={{ shape: 'line', strokeDasharray: dash }}
      backgroundColor={color}
    />
  )
}

/** Adds and removes the lines of the chart, and is its legend. */
export function AuditsChartReadings({
  shown,
  setShown,
}: {
  shown: AuditsReadingMode[]
  setShown: (shown: AuditsReadingMode[]) => void
}) {
  return (
    <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
      <legend className="sr-only">Readings shown on the chart</legend>
      {AUDITS_READING_MODES.map((mode) => {
        const isShown = shown.includes(mode)
        return (
          <div key={mode} className="flex items-center gap-1.5">
            <Checkbox
              name={`auditsChartReading-${mode}`}
              checked={isShown}
              // The chart always has a line.
              disabled={isShown && shown.length === 1}
              onCheckedChange={() =>
                setShown(
                  AUDITS_READING_MODES.filter((other) =>
                    other === mode ? !isShown : shown.includes(other),
                  ),
                )
              }
            >
              <span className="flex items-center gap-1.5">
                <ReadingIndicator mode={mode} />
                {AUDITS_READING_MODE_META[mode].label}
              </span>
            </Checkbox>
            <Tooltip>
              <TooltipTrigger aria-label="More info">
                <InfoIcon className="size-3.5" />
              </TooltipTrigger>
              <TooltipContent>
                {AUDITS_READING_MODE_META[mode].description}
              </TooltipContent>
            </Tooltip>
          </div>
        )
      })}
    </fieldset>
  )
}
