import { formatCount } from '../format'

export interface BarListRow {
  label: string
  value: number
  /** Shown under the label, e.g. a second count. */
  detail?: string
}

/**
 * Horizontal bars on a linear scale, so small values stay small. Rows share
 * one grid so every track starts and ends at the same x.
 */
export function BarList({ rows }: { rows: BarListRow[] }) {
  const max = Math.max(...rows.map((row) => row.value), 1)
  return (
    <ul className="grid grid-cols-[minmax(min-content,max-content)_1fr_max-content] items-center gap-x-3 gap-y-3">
      {rows.map((row) => (
        <li key={row.label} className="col-span-3 grid grid-cols-subgrid">
          <div>
            <p className="font-semibold text-label-value-14">{row.label}</p>
            {row.detail && (
              <p className="text-label-value-12 text-secondary">{row.detail}</p>
            )}
          </div>
          <div className="h-3 rounded-sm bg-surface-secondary">
            <div
              className="h-full min-w-0.5 rounded-sm bg-brand"
              style={{ width: `${(row.value / max) * 100}%` }}
            />
          </div>
          <span className="text-right font-medium text-label-value-14 tabular-nums">
            {formatCount(row.value)}
          </span>
        </li>
      ))}
    </ul>
  )
}
