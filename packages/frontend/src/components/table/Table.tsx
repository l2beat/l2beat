import { cva } from 'class-variance-authority'
import type * as React from 'react'
import {
  HighlightedTableRowProvider,
  useHighlightedTableRowContext,
} from '~/components/table/HighlightedTableRowContext'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { StickyTableHeader } from './StickyTableHeader'
import { TableTooltip } from './TableTooltip'
import {
  scrollToNextColumns,
  stickyTableHeaderClassNames,
  useStickyTableHeader,
} from './useStickyTableHeader'
import {
  getTableElementClassName,
  getTableOuterWrapperClassName,
  getTableScrollWrapperClassName,
} from './utils/classNames'

/**
 * Starts the edge hint at full strength on a table that overflows by less than
 * the fade's width, which would otherwise open part-way through fading out.
 */
const EDGE_HINT_RANGE =
  'max-lg:[animation-range:max(0%,100%-var(--table-edge-fade-width))_100%]!'

const Table = ({
  className,
  tableWrapperClassName,
  header,
  stickyHeader: isSticky = false,
  children,
  ...props
}: React.HTMLAttributes<HTMLTableElement> & {
  tableWrapperClassName?: string
} & TableHeaderProps) => {
  const sticky = useStickyTableHeader(isSticky)

  return (
    <div
      ref={sticky.root}
      className={cn(
        getTableOuterWrapperClassName(),
        isSticky && stickyTableHeaderClassNames.root,
      )}
    >
      {isSticky && (
        <StickyTableHeader
          header={sticky.header}
          track={sticky.track}
          pinned={sticky.pinned}
          tableProps={{
            ...props,
            className: getTableElementClassName(cn(className, 'table-fixed')),
          }}
        >
          {header}
        </StickyTableHeader>
      )}
      <div
        ref={sticky.scroller}
        className={cn(
          getTableScrollWrapperClassName(tableWrapperClassName),
          isSticky && stickyTableHeaderClassNames.scroller,
        )}
      >
        <HighlightedTableRowProvider>
          <table
            ref={sticky.table}
            className={getTableElementClassName(className)}
            cellSpacing={0}
            cellPadding={0}
            {...props}
          >
            {header}
            {children}
          </table>
        </HighlightedTableRowProvider>
      </div>
      <div aria-hidden className={cn('table-edge-fade', EDGE_HINT_RANGE)}>
        {/* A shortcut for a mouse without a sideways wheel; the table itself
            stays the way to reach its columns, so it takes no focus. */}
        <button
          type="button"
          tabIndex={-1}
          className={cn('table-edge-fade-chevron', EDGE_HINT_RANGE)}
          onClick={() => {
            if (sticky.root.current && sticky.scroller.current) {
              scrollToNextColumns(sticky.root.current, sticky.scroller.current)
            }
          }}
        >
          <ChevronIcon className="-rotate-90 size-3.5 text-secondary" />
        </button>
      </div>
    </div>
  )
}
Table.displayName = 'Table'

/**
 * `header` is the table's column groups and `thead`, rendered before the
 * children. `stickyHeader` keeps it in view while the page scrolls, by showing
 * a copy of it in its place, so it needs the header apart from the body. See
 * `useStickyTableHeader`.
 */
type TableHeaderProps =
  | { header?: React.ReactNode; stickyHeader?: false }
  | { header: React.ReactNode; stickyHeader: boolean }

const TableHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <thead
    className={cn(
      'group/header whitespace-pre py-2 align-bottom font-medium text-primary text-xs uppercase',
      className,
    )}
    {...props}
  />
)
TableHeader.displayName = 'TableHeader'

const TableBody = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) => (
  <tbody className={cn('[&_tr:last-child]:border-0', className)} {...props} />
)
TableBody.displayName = 'TableBody'

const TableHeaderRow = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) => (
  <tr className={className} {...props} />
)
TableHeaderRow.displayName = 'TableHeaderRow'

const TableRow = ({
  className,
  highlightId,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement> & {
  highlightId: string | undefined
}) => {
  const { highlightedIds } = useHighlightedTableRowContext()
  const isSelected =
    highlightId !== undefined && highlightedIds.includes(highlightId)
  // With multiple highlighted rows, scroll only to the first one so the
  // rows don't fight over the viewport.
  const isScrollTarget = isSelected && highlightId === highlightedIds[0]
  return (
    <tr
      className={cn(
        'group/row border-b border-b-divider transition-colors',
        isSelected && 'animate-row-highlight',
        className,
      )}
      ref={(node) => {
        if (node && isScrollTarget) {
          node.scrollIntoView({ block: 'center' })
        }
      }}
      {...props}
    />
  )
}
TableRow.displayName = 'TableRow'

/**
 * Columns sit 16px apart from lg up, or 12px in a dense table, for one with
 * too many columns to fit otherwise. Below lg every table is such a table.
 */
const columnGap = cva('pr-3', {
  variants: { dense: { false: 'lg:pr-4', true: undefined } },
  defaultVariants: { dense: false },
})

const TableHead = ({
  className,
  children,
  tooltip,
  align,
  dense,
  ...props
}: React.ThHTMLAttributes<HTMLTableCellElement> & {
  tooltip?: React.ReactNode
  align?: 'right' | 'center'
  dense?: boolean
}) => (
  <th
    className={cn(
      'h-10 py-2 text-left align-bottom font-medium text-[13px] uppercase',
      columnGap({ dense }),
      'first:pl-2 last:pr-2',
      className,
    )}
    {...props}
  >
    <div
      className={cn(
        'flex items-end gap-1.5 leading-none',
        align === 'center' && 'justify-center',
        align === 'right' && 'justify-end',
      )}
    >
      {children}
      {tooltip ? <TableTooltip>{tooltip}</TableTooltip> : null}
    </div>
  </th>
)
TableHead.displayName = 'TableHead'

const TableCell = ({
  className,
  children,
  align,
  dense,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement> & {
  align?: 'right' | 'center'
  dense?: boolean
}) => (
  <td
    className={cn(
      'group h-10 whitespace-pre p-0 align-middle text-xs transition-colors md:h-14 md:text-sm',
      columnGap({ dense }),
      'first:pl-3 last:pr-3',
      align === 'center' && 'text-center',
      align === 'right' && 'text-right',
      className,
    )}
    {...props}
  >
    {children}
  </td>
)
TableCell.displayName = 'TableCell'

export {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
}
