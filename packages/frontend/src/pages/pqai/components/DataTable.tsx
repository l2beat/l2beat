import type { ReactNode } from 'react'
import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { cn } from '~/utils/cn'

/** A plain table: Markdown cells, all-caps headers, sideways scroll on phones. */
export function DataTable({
  headers,
  rows,
  minWidth,
  numericFrom,
  columns,
}: {
  headers: string[]
  rows: (string | ReactNode)[][]
  /** Below this width the table scrolls sideways instead of squeezing. */
  minWidth?: string
  /** Columns from this index on hold numbers and align right. */
  numericFrom?: number
  /** Per-column classes, e.g. widths, which also fix the layout. */
  columns?: string[]
}) {
  return (
    <div className="overflow-x-auto">
      <table
        className={cn('w-full text-left', columns && 'table-fixed', minWidth)}
      >
        {columns && (
          <colgroup>
            {columns.map((column, i) => (
              <col key={i} className={column} />
            ))}
          </colgroup>
        )}
        <thead>
          <tr className="border-divider border-b font-medium text-[13px] text-primary uppercase">
            {headers.map((header, i) => (
              <th
                key={header}
                className={cn(
                  'py-2 pr-4 font-medium last:pr-0',
                  numericFrom !== undefined && i >= numericFrom && 'text-right',
                )}
              >
                <InlineMarkdown>{header}</InlineMarkdown>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr
              key={r}
              className="border-divider border-b text-label-value-14 last:border-b-0"
            >
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={cn(
                    'py-2.5 pr-4 align-top last:pr-0',
                    numericFrom !== undefined &&
                      i >= numericFrom &&
                      'whitespace-nowrap text-right tabular-nums',
                  )}
                >
                  {typeof cell === 'string' ? (
                    <InlineMarkdown>{cell}</InlineMarkdown>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function InlineMarkdown({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  return (
    <MathMarkdown inline className={cn('[&_code]:text-[0.875em]', className)}>
      {children}
    </MathMarkdown>
  )
}
