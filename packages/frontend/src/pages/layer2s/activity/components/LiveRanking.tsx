import { UnixTime } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import {
  LIVE_METRICS,
  type LiveMetric,
} from '~/components/chart/activity/live/liveMetrics'
import { RadioGroup, RadioGroupItem } from '~/components/core/RadioGroup'
import { LiveIndicator } from '~/components/LiveIndicator'
import type { L2ActivityEntry } from '~/server/features/layer2s/activity/getL2ActivityEntries'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import {
  emptySeries,
  lastMinute,
  projectSeries,
  sampleSeries,
} from './liveSeries'

const metrics = ['uops', 'tps', 'gas'] as const
const labels = { uops: 'UOPS', tps: 'TPS', gas: 'Gas/s' }
const colors = {
  uops: 'var(--chart-pink)',
  tps: 'var(--chart-cyan)',
  gas: 'var(--chart-yellow)',
}

export function LiveRanking({
  entries,
  sample,
}: {
  entries: L2ActivityEntry[]
  /** Simulated data, for local development without the live indexer */
  sample: boolean
}) {
  const trpc = useTRPC()
  const query = useQuery(
    trpc.activity.liveRanking.queryOptions(undefined, {
      enabled: !sample,
      refetchInterval: 5000,
      retry: false,
    }),
  )
  const [selection, setSelection] = useState<{
    index: number
    points: ReturnType<typeof emptySeries>
    end: number
  }>()
  const [now, setNow] = useState(0)
  const [metric, setMetric] = useState<LiveMetric>('uops')
  useEffect(() => {
    setNow(UnixTime.now())
    const timer = setInterval(() => setNow(UnixTime.now()), 5000)
    return () => clearInterval(timer)
  }, [])
  const data = query.data
  // Measured on the browser's clock alone, which may disagree with the server's
  const stale =
    !sample &&
    (!data || query.isError || now * 1000 - query.dataUpdatedAt > 60_000)
  const series = projectSeries(stale ? [] : (data?.rows ?? []))
  const total = emptySeries()
  const projects = entries.filter((e) => e.id !== 'ethereum')
  const ranked = projects
    .flatMap((entry) => {
      const points = sample ? sampleSeries(entry.id, now) : series.get(entry.id)
      if (!points) return []
      points.forEach((point, i) => {
        const sum = total[i]
        if (sum) for (const key of metrics) sum[key] += point[key]
      })
      return [{ entry, value: lastMinute(points, metric) }]
    })
    .sort((a, b) => b.value - a.value)
  const top = ranked.slice(0, 7)
  const max = top[0]?.value || 1
  const available = !!now && ranked.length > 0
  const end = sample ? Math.floor(now / 10) * 10 : (data?.to ?? 0)
  const points = selection?.points ?? total
  const intervalEnd =
    selection && selection.end - (points.length - 1 - selection.index) * 10
  const period = intervalEnd
    ? formatTime(intervalEnd - 10) + '–' + formatTime(intervalEnd) + ' UTC'
    : '5-minute history'
  // Inspection freezes the bars, so they don't move under the pointer. A new
  // gesture starts from the latest data.
  function inspect(index: number | undefined, fresh = false) {
    setSelection(
      index === undefined
        ? undefined
        : fresh || !selection
          ? { index, points: total, end }
          : { ...selection, index },
    )
  }

  return (
    <section className="flex min-w-0 flex-col border-divider border-b pb-5 xl:border-b-0 xl:border-l xl:pb-0 xl:pl-5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <h2 className="flex items-center gap-2 text-heading-18">
          {!sample && <LiveIndicator disabled={!available} />}
          {sample ? 'Sample activity' : 'Live activity'}
        </h2>
        {available && (
          <span className="text-secondary text-xs">
            {ranked.length} of {projects.length} projects
          </span>
        )}
      </div>
      {!available ? (
        <p className="py-8 text-sm">
          {!now || (!sample && query.isLoading)
            ? 'Loading activity…'
            : query.isError
              ? 'Could not load live activity.'
              : 'No recent blocks available for these projects.'}
        </p>
      ) : (
        <>
          {!sample && data && (
            <div className="mt-3 text-secondary text-xs tabular-nums">
              {/* While inspecting, the time of the frozen snapshot */}
              As of {formatTime(selection?.end ?? data.to)} UTC
            </div>
          )}
          <div className="mt-2 grid grid-cols-3 gap-4">
            {metrics.map((key) => (
              <div key={key} className="min-w-0">
                <div className="font-medium text-xs">{labels[key]}</div>
                <div className="font-semibold text-lg tabular-nums tracking-tight">
                  {LIVE_METRICS[key].formatRate(
                    selection
                      ? (points[selection.index]?.[key] ?? 0)
                      : lastMinute(total, key),
                  )}
                </div>
                <Bars
                  values={points.map((p) => p[key])}
                  metric={key}
                  selected={selection?.index}
                  inspect={inspect}
                  period={period}
                />
              </div>
            ))}
          </div>
          <div className="mt-1 flex justify-between text-secondary text-xs">
            <span className="tabular-nums">{period}</span>
            <span>10s per bar</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-divider border-t pt-4">
            <div>
              <h3 className="font-semibold text-sm">Top projects</h3>
              <div className="text-secondary text-xs">1-minute averages</div>
            </div>
            <RadioGroup
              variant="highlighted"
              name="rankBy"
              aria-label="Rank projects by"
              value={metric}
              onValueChange={(v) => setMetric(v as LiveMetric)}
            >
              {metrics.map((key) => (
                <RadioGroupItem value={key} key={key}>
                  {labels[key]}
                </RadioGroupItem>
              ))}
            </RadioGroup>
          </div>
          <div
            className="relative mt-1 flex-1"
            style={{
              minHeight: top.length * 42,
              maxHeight: top.length * 60,
            }}
          >
            {top.map(({ entry, value }, i) => (
              <div
                key={entry.id}
                className="absolute inset-x-0 flex items-center gap-2 text-sm motion-safe:transition-transform motion-safe:duration-700"
                style={{
                  height: 100 / top.length + '%',
                  transform: 'translateY(' + 100 * i + '%)',
                }}
              >
                <img src={entry.icon} alt="" className="size-5 rounded-full" />
                <span
                  className="w-[28%] truncate font-medium"
                  title={entry.name}
                >
                  {entry.name}
                </span>
                <div className="h-3 flex-1 rounded-xs bg-surface-secondary">
                  <div
                    className="h-full rounded-xs motion-safe:transition-[width] motion-safe:duration-700"
                    style={{
                      width: (100 * value) / max + '%',
                      background: colors[metric],
                    }}
                  />
                </div>
                <strong className="w-16 text-right tabular-nums">
                  {LIVE_METRICS[metric].formatRate(value)}
                </strong>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

function formatTime(seconds: number) {
  return new Date(seconds * 1000).toISOString().slice(11, 19)
}

function Bars({
  values,
  metric,
  selected,
  inspect,
  period,
}: {
  values: number[]
  metric: LiveMetric
  selected: number | undefined
  inspect: (index: number | undefined, fresh?: boolean) => void
  period: string
}) {
  const max = Math.max(...values, 0)
  const format = LIVE_METRICS[metric].formatRate
  const last = values.length - 1
  const index = selected ?? last
  function selectAt(element: HTMLInputElement, x: number, fresh = false) {
    const rect = element.getBoundingClientRect()
    const position = Math.floor(((x - rect.left) / rect.width) * values.length)
    inspect(Math.max(0, Math.min(last, position)), fresh)
  }
  return (
    <div className="relative mt-2 flex h-16 gap-px border-divider border-b has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand">
      {values.map((v, i) => (
        <div
          key={i}
          className={cn(
            'flex flex-1 items-end',
            selected === i && 'bg-surface-secondary',
          )}
        >
          <div
            className="w-full rounded-t-xs motion-safe:transition-[height] motion-safe:duration-500"
            style={{
              height: (100 * v) / (max || 1) + '%',
              background: colors[metric],
              // The last minute, which the headline values average, is brighter.
              opacity:
                selected === i
                  ? 1
                  : selected !== undefined
                    ? 0.3
                    : i >= 24
                      ? 1
                      : 0.48,
            }}
          />
        </div>
      ))}
      <input
        type="range"
        min={0}
        max={last}
        value={index}
        aria-label={labels[metric] + ' over the last 5 minutes'}
        aria-valuetext={
          period + ', ' + format(values[index] ?? 0) + ' ' + labels[metric]
        }
        className="absolute inset-0 m-0 size-full cursor-crosshair touch-pan-y opacity-0"
        onChange={(event) => inspect(event.currentTarget.valueAsNumber)}
        onPointerDown={(event) => {
          event.preventDefault()
          event.currentTarget.focus({ preventScroll: true })
          selectAt(event.currentTarget, event.clientX, true)
        }}
        onPointerMove={(event) => selectAt(event.currentTarget, event.clientX)}
        onPointerLeave={(event) => {
          if (event.pointerType !== 'touch') inspect(undefined)
        }}
        onPointerCancel={() => inspect(undefined)}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) inspect(index)
        }}
        onBlur={() => inspect(undefined)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') event.currentTarget.blur()
        }}
      />
    </div>
  )
}
