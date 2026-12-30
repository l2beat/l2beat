import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { cn } from '~/utils/cn'
import { formatShare } from './auditStatus'

const INTERVAL_TOOLTIPS = {
  lines:
    'Share of deployed fully audited lines of code, depending on the audit reading. Strict reading includes only files explicitly mentioned in reports. Relaxed reading assumes implicit dependencies are audited. Actual audit coverage is between strict and relaxed.',
  contracts:
    'Share of critical contracts whose entire counted source matches audited code. Strict reading counts only files explicitly mentioned in reports. Relaxed reading also counts their dependencies. Unverified contracts count as uncovered.',
}

type Share = { covered: number; total: number }

export function CoverageInterval({
  strict,
  relaxed,
  selected,
  floor = 0,
  metric = 'lines',
}: {
  strict: Share
  relaxed: Share
  floor?: number
  metric?: keyof typeof INTERVAL_TOOLTIPS
  selected?: 'protocolOnly' | 'relaxed'
}) {
  if (!strict.total || !relaxed.total) return <span>Unavailable</span>
  const position = ({ covered, total }: Share) =>
    (100 * ((100 * covered) / total - floor)) / (100 - floor)
  const start = position(strict)
  const end = position(relaxed)
  const endpoints = [
    { mode: 'protocolOnly', label: 'Strict', share: strict, value: start },
    { mode: 'relaxed', label: 'Relaxed', share: relaxed, value: end },
  ]
  return (
    <Tooltip>
      <TooltipTrigger className="relative block w-full min-w-44 cursor-help py-1 tabular-nums">
        <span className="flex items-baseline justify-between gap-2">
          {endpoints.map(({ mode, label, share }) => (
            <span
              key={mode}
              className={cn(
                'flex flex-col',
                mode === 'relaxed' ? 'items-end' : 'items-start',
              )}
            >
              <span
                className={
                  selected ? 'sr-only' : 'font-medium text-xs uppercase'
                }
              >
                {label}{' '}
              </span>
              <span
                className={cn(
                  selected ? 'text-xs' : 'text-2xl',
                  (!selected || selected === mode) && 'font-bold',
                )}
              >
                {formatShare(share.covered, share.total)}
              </span>
              {!selected && (
                <span className="text-xs">
                  {share.covered.toLocaleString('en-US')} of{' '}
                  {share.total.toLocaleString('en-US')}
                </span>
              )}
            </span>
          ))}
        </span>
        <span
          className={cn(
            'relative mx-1 block rounded-full bg-divider',
            selected ? 'mt-1.5 h-1' : 'mt-4 h-1.5',
          )}
        >
          <span
            className="absolute h-full bg-purple-50 dark:bg-chart-stacked-purple"
            style={{ left: `${start}%`, width: `${end - start}%` }}
          />
          {endpoints.map(({ mode, value }) => (
            <span
              key={mode}
              className={cn(
                '-translate-x-1/2 -translate-y-1/2 absolute top-1/2 rounded-full',
                selected ? 'size-2' : 'size-2.5',
                selected === mode
                  ? 'z-1 bg-brand'
                  : 'bg-purple-50 dark:bg-chart-stacked-purple',
              )}
              style={{ left: `${value}%` }}
            />
          ))}
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-80">
        {INTERVAL_TOOLTIPS[metric]}
      </TooltipContent>
    </Tooltip>
  )
}
