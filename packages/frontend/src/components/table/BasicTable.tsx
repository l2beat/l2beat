import { unique } from '@l2beat/shared-pure'
import type {
  Cell,
  Header,
  HeaderGroup,
  Row,
  Table as TanstackTable,
} from '@tanstack/react-table'
import { flexRender } from '@tanstack/react-table'
import range from 'lodash/range'
import React from 'react'
import { useHighlightedTableRowContext } from '~/components/table/HighlightedTableRowContext'
import { cn } from '~/utils/cn'
import { Skeleton } from '../core/Skeleton'
import {
  getPersistedColumnAttributes,
  getPersistedTableAttributes,
  getPrePaintHideScript,
} from './persistedColumnVisibility'
import {
  getHeaderAriaSort,
  ValueAndChangeSortingHeader,
} from './sorting/ValueAndChangeSortingHeader'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
} from './Table'
import { TableEmptyState } from './TableEmptyState'
import { stickyTableColumnRowProps } from './useStickyTableHeader'
import { applyBasicTableRowSorting } from './utils/applyBasicTableRowSorting'
import {
  getBasicTableBodyCellClassName,
  getBasicTableColumnFillerClassName,
  getBasicTableGroupedHeaderCellClassName,
  getBasicTableHeaderCellClassName,
} from './utils/classNames'
import {
  getPinnedCellProps,
  getPinnedHeaderCellProps,
} from './utils/commonPinningStyles'
import { getBasicTableAdditionalRowIndex } from './utils/getBasicTableAdditionalRowIndex'
import { getBasicTableGroupParams } from './utils/getBasicTableGroupParams'
import { getBasicTableHeaderSections } from './utils/getBasicTableHeaderSections'
import { getBasicTableRowSpanDenominator } from './utils/getBasicTableRowSpanDenominator'
import {
  getRenderedCells,
  getRenderedColSpan,
  getRenderedHeaders,
} from './utils/renderedTableColumns'
import {
  getRowClassNames,
  getRowClassNamesWithoutOpacity,
  type RowBackgroundColor,
} from './utils/rowType'

export type BasicTableRow = {
  slug?: string
  backgroundColor?: RowBackgroundColor
}

export interface BasicTableProps<T extends BasicTableRow> {
  table: TanstackTable<T>
  isLoading?: boolean
  skeletonCount?: number
  /**
   * Custom row sorting function
   * It is used after tanstack sorting is applied
   * For example, it allows to keep Ethereum at the top in the Activity table
   */
  rowSortingFn?: (a: Row<T>, b: Row<T>) => number
  /**
   * Custom sub component render function
   */
  renderSubComponent?: (props: { row: Row<T> }) => React.ReactElement
  getHighlightId?: (ctx: T) => string
  tableWrapperClassName?: string
  /**
   * Keeps the header in view while the table scrolls under the top of its
   * scroll area. On by default; turn it off for small tables shown as part of
   * a card or list, where a moving header adds nothing.
   */
  stickyHeader?: boolean
  /**
   * Trims the row and header heights. For tables shown alongside other content
   * rather than as a page's main subject.
   */
  compact?: boolean
  /** Narrows the gap between columns, for a table with many of them. */
  dense?: boolean
}

type BasicTableCellData = {
  isLastInGroup: boolean
  props: React.ComponentProps<typeof TableCell>
}

type BasicTableVisibleCellData<T extends BasicTableRow> = {
  index: number
  cell: Cell<T, unknown>
  additionalRows: React.ReactNode[] | undefined
  isHidden: boolean
  colSpan: number | undefined
  meta: Cell<T, unknown>['column']['columnDef']['meta']
  rowSpan: number
}

export function BasicTable<T extends BasicTableRow>(props: BasicTableProps<T>) {
  if (props.table.getRowCount() === 0 && !props.isLoading) {
    return <TableEmptyState />
  }

  const { groupedHeader, actualHeader } = getBasicTableHeaderSections(
    props.table.getHeaderGroups(),
  )

  const rows = applyBasicTableRowSorting(
    props.table.getRowModel().rows,
    props.rowSortingFn,
  )

  const persistedColumns = props.table.options.meta?.persistedColumns
  const header = (
    <>
      <ColGroup groupedHeader={groupedHeader} actualHeader={actualHeader} />
      <TableHeader>
        {groupedHeader && (
          <BasicTableGroupedHeaderRow groupedHeader={groupedHeader} />
        )}
        <BasicTableActualHeaderRow
          actualHeader={actualHeader}
          compact={props.compact}
          dense={props.dense}
        />
        <BasicTableHeaderDividerRow />
      </TableHeader>
    </>
  )

  return (
    <>
      {persistedColumns && (
        <script
          dangerouslySetInnerHTML={{
            __html: getPrePaintHideScript(persistedColumns.tableId),
          }}
        />
      )}
      <Table
        tableWrapperClassName={props.tableWrapperClassName}
        header={header}
        stickyHeader={props.stickyHeader ?? true}
        {...getPersistedTableAttributes(props.table)}
      >
        <TableBody>
          {rows.map((row) => (
            <BasicTableRow
              key={row.id}
              {...getBasicTableRowProps(row, props)}
            />
          ))}
          {rows.length === 0 &&
            props.isLoading &&
            range(props.skeletonCount ?? 10).map((i) => {
              return (
                <TableRow highlightId={undefined} key={i}>
                  <TableCell colSpan={100}>
                    <Skeleton className="h-6 w-full md:h-8" />
                  </TableCell>
                </TableRow>
              )
            })}
          {groupedHeader && <RowFiller headers={groupedHeader.headers} />}
        </TableBody>
      </Table>
    </>
  )
}

function BasicTableGroupedHeaderRow<T>({
  groupedHeader,
}: {
  groupedHeader: HeaderGroup<T>
}) {
  const shouldRenderGroupedHeaderRow = groupedHeader.headers.some(
    (header) => !header.isPlaceholder && !!header.column.columnDef.header,
  )
  if (!shouldRenderGroupedHeaderRow) {
    return null
  }

  return (
    <TableHeaderRow>
      {getRenderedHeaders(groupedHeader.headers).map(
        (header, index, headers) => {
          const isLast = index === headers.length - 1
          return (
            <React.Fragment key={header.id}>
              <th
                colSpan={getRenderedColSpan(header)}
                className={getBasicTableGroupedHeaderCellClassName({
                  isPlaceholder: header.isPlaceholder,
                  hasHeader: !!header.column.columnDef.header,
                  isPinned: header.column.getIsPinned() !== false,
                })}
                {...getPinnedHeaderCellProps(header.column)}
              >
                {!header.isPlaceholder &&
                  !!header.column.columnDef.header &&
                  flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
              </th>
              {!header.isPlaceholder && !isLast && (
                <BasicTableColumnFiller as="th" />
              )}
            </React.Fragment>
          )
        },
      )}
    </TableHeaderRow>
  )
}

function BasicTableActualHeaderRow<T>({
  actualHeader,
  compact,
  dense,
}: {
  actualHeader: HeaderGroup<T>
  compact: boolean | undefined
  dense: boolean | undefined
}) {
  return (
    <TableHeaderRow {...stickyTableColumnRowProps}>
      {getRenderedHeaders(actualHeader.headers).map(
        (header, index, headers) => {
          const isLast = index === headers.length - 1
          const groupParams = getBasicTableGroupParams(header.column)
          return (
            <React.Fragment key={`${actualHeader.id}-${header.id}`}>
              <TableHead
                dense={dense}
                colSpan={getRenderedColSpan(header)}
                className={getBasicTableHeaderCellClassName({
                  groupParams,
                  isPinned: header.column.getIsPinned() !== false,
                  headClassName: header.column.columnDef.meta?.headClassName,
                  compact,
                  isSortable: header.column.getCanSort(),
                  align: header.column.columnDef.meta?.align,
                })}
                align={header.column.columnDef.meta?.align}
                tooltip={header.column.columnDef.meta?.tooltip}
                aria-sort={
                  header.isPlaceholder ? undefined : getHeaderAriaSort(header)
                }
                {...getPinnedHeaderCellProps(header.column)}
                {...getPersistedColumnAttributes(header.column)}
              >
                {header.isPlaceholder ? null : (
                  <ValueAndChangeSortingHeader header={header} />
                )}
              </TableHead>
              {groupParams?.isLastInGroup && !isLast && (
                <BasicTableColumnFiller as="th" />
              )}
            </React.Fragment>
          )
        },
      )}
    </TableHeaderRow>
  )
}

export function BasicTableHeaderDividerRow() {
  return (
    <TableHeaderRow>
      <th colSpan={100} className="mx-0.5 h-0.5 rounded-full bg-divider" />
    </TableHeaderRow>
  )
}

type BasicTableRowProps<T extends BasicTableRow> = Pick<
  BasicTableProps<T>,
  'renderSubComponent' | 'compact' | 'dense'
> & {
  row: Row<T>
  visibleCells: Cell<T, unknown>[]
  isExpanded: boolean
  highlightId: string | undefined
}

export function getBasicTableRowProps<T extends BasicTableRow>(
  row: Row<T>,
  props: Omit<BasicTableProps<T>, 'table'>,
): BasicTableRowProps<T> {
  const isExpanded = row.getIsExpanded()
  return {
    row,
    visibleCells: row.getVisibleCells(),
    isExpanded,
    highlightId: props.getHighlightId?.(row.original) ?? row.original.slug,
    renderSubComponent: isExpanded ? props.renderSubComponent : undefined,
    compact: props.compact,
    dense: props.dense,
  }
}

/**
 * Skips rows whose props are the same as in the last render, so expanding one
 * row or sorting does not render hundreds.
 *
 * A cell may read its row's entry, index and expanded state, the columns, and
 * React contexts. The rest of the table's state, such as the sort order, does
 * not render the row again, so `lint/tableCellInputs.grit` keeps cells off it.
 *
 * This needs a table whose data, columns and controlled state, such as its
 * column pinning, stay the same objects between renders.
 */
const BasicTableRow = React.memo(
  BasicTableRowContent,
  haveSameBasicTableRowProps,
) as typeof BasicTableRowContent

/**
 * `row` is left out, as TanStack copies every row on each sort. The copies
 * share `visibleCells`, which TanStack makes anew when the row's entry or
 * index, the table's data, or the columns' definitions, order, visibility or
 * pinning change.
 */
export function haveSameBasicTableRowProps<T extends BasicTableRow>(
  { row: _prevRow, ...prev }: BasicTableRowProps<T>,
  { row: _nextRow, ...next }: BasicTableRowProps<T>,
) {
  return Object.entries(next).every(([name, value]) =>
    Object.is(value, prev[name as keyof typeof prev]),
  )
}

function BasicTableRowContent<T extends BasicTableRow>({
  row,
  visibleCells,
  isExpanded,
  highlightId,
  ...props
}: BasicTableRowProps<T>) {
  const { highlightedIds } = useHighlightedTableRowContext()
  const { cells, denominator } = prepareBasicTableVisibleCells(visibleCells)

  const cellDataMap = new Map<number, BasicTableCellData>()

  const isHighlighted =
    highlightId !== undefined && highlightedIds.includes(highlightId)

  const shouldRenderSubComponentRow = isExpanded && !!props.renderSubComponent
  const renderedSubComponent = shouldRenderSubComponentRow
    ? props.renderSubComponent?.({ row })
    : undefined

  for (const cellData of cells) {
    if (cellData.isHidden) {
      continue
    }

    const groupParams = getBasicTableGroupParams(cellData.cell.column)

    const cellProps: React.ComponentProps<typeof TableCell> = {
      align: cellData.meta?.align,
      dense: props.dense,
      className: getBasicTableBodyCellClassName({
        groupParams,
        isSortable: cellData.cell.column.getCanSort(),
        align: cellData.meta?.align,
        isPinned: cellData.cell.column.getIsPinned() !== false,
        rowBackgroundColor: row.original.backgroundColor,
        isHighlighted,
        cellClassName: cellData.meta?.cellClassName,
        compact: props.compact,
      }),
      ...getPinnedCellProps(cellData.cell.column),
      ...getPersistedColumnAttributes(cellData.cell.column),
    }

    cellDataMap.set(cellData.index, {
      isLastInGroup: groupParams?.isLastInGroup ?? false,
      props: cellProps,
    })
  }

  return (
    <>
      <TableRow
        highlightId={highlightId}
        className={cn(
          getRowClassNames(row.original.backgroundColor),
          shouldRenderSubComponentRow && renderedSubComponent && 'border-none!',
        )}
      >
        {cells.map((cellData) => {
          if (cellData.isHidden) {
            return null
          }

          const currentCell = cellDataMap.get(cellData.index)
          if (!currentCell) {
            return null
          }

          const prevCell = cellDataMap.get(cellData.index - 1)
          return (
            <React.Fragment key={`${row.id}-${cellData.cell.id}`}>
              {prevCell && prevCell.isLastInGroup && (
                <BasicTableColumnFiller as="td" rowSpan={cellData.rowSpan} />
              )}
              <TableCell
                rowSpan={cellData.rowSpan}
                colSpan={cellData.colSpan}
                {...currentCell.props}
              >
                {flexRender(
                  cellData.cell.column.columnDef.cell,
                  cellData.cell.getContext(),
                )}
              </TableCell>
            </React.Fragment>
          )
        })}
      </TableRow>
      {range(denominator - 1).map((additionalRowIndex) => {
        return (
          <TableRow
            key={`additional-row-${additionalRowIndex}`}
            highlightId={highlightId}
            className={getRowClassNames(row.original.backgroundColor)}
          >
            {cells.map((cellData) => {
              const additionalRows = cellData.additionalRows
              if (!additionalRows) {
                return null
              }

              const actualIndex = getBasicTableAdditionalRowIndex(
                additionalRowIndex,
                cellData.rowSpan,
              )
              if (actualIndex === undefined) {
                return null
              }

              const additionalRow = additionalRows[actualIndex]
              if (!additionalRow) {
                return null
              }

              const cellProps = cellDataMap.get(cellData.index)
              const prevCell = cellDataMap.get(cellData.index - 1)
              return (
                <React.Fragment
                  key={`${cellData.cell.id}-${additionalRowIndex}`}
                >
                  {prevCell && prevCell.isLastInGroup && (
                    <BasicTableColumnFiller
                      as="td"
                      rowSpan={cellData.rowSpan}
                    />
                  )}
                  <TableCell
                    rowSpan={cellData.rowSpan}
                    {...cellProps?.props}
                    className={cn(cellProps?.props.className, 'first:pl-0')}
                  >
                    {additionalRow}
                  </TableCell>
                </React.Fragment>
              )
            })}
          </TableRow>
        )
      })}
      {shouldRenderSubComponentRow && (
        <tr className="border-divider border-b">
          {/* 2nd row is a custom 1 cell row */}
          <td
            colSpan={getRenderedCells(visibleCells).length}
            className="max-w-0"
          >
            {renderedSubComponent}
          </td>
        </tr>
      )}
    </>
  )
}

function prepareBasicTableVisibleCells<T extends BasicTableRow>(
  visibleCells: Cell<T, unknown>[],
): { cells: BasicTableVisibleCellData<T>[]; denominator: number } {
  const preparedCells = getRenderedCells(visibleCells).map((cell, index) => {
    const { meta } = cell.column.columnDef
    const context = cell.getContext()
    const additionalRows = meta?.additionalRows?.(context)
    const rowCount = (additionalRows?.length ?? 0) + 1

    return {
      index,
      cell,
      additionalRows,
      isHidden: !!(meta?.hideIfNull && cell.renderValue() === null),
      colSpan: meta?.colSpan ? meta.colSpan(context) : undefined,
      meta,
      rowSpan: rowCount,
    }
  })

  const uniqueRowsCount = unique(preparedCells.map((cell) => cell.rowSpan))
  const denominator = getBasicTableRowSpanDenominator(uniqueRowsCount)

  return {
    denominator,
    cells: preparedCells.map((cell) => ({
      ...cell,
      rowSpan: denominator / cell.rowSpan,
    })),
  }
}

/**
 * One `col` per rendered column, fillers included. Grouped columns get their
 * tint from the column groups, and the sticky header copy sizes its fixed
 * layout through the `col`s.
 */
function ColGroup<T>({
  groupedHeader,
  actualHeader,
}: {
  groupedHeader: HeaderGroup<T> | undefined
  actualHeader: HeaderGroup<T>
}) {
  if (!groupedHeader) {
    return (
      <colgroup>
        {getRenderedHeaders(actualHeader.headers).map((header) => (
          <col key={header.id} />
        ))}
      </colgroup>
    )
  }

  return getRenderedHeaders(groupedHeader.headers).map(
    (header, index, headers) => {
      const isLast = index === headers.length - 1
      return (
        <React.Fragment key={header.id}>
          <colgroup
            className={cn(!header.isPlaceholder && 'bg-header-secondary')}
          >
            {range(getRenderedColSpan(header)).map((i) => (
              <col key={`${header.id}-${i}`} />
            ))}
          </colgroup>
          {!header.isPlaceholder && !isLast && (
            <colgroup className={getBasicTableColumnFillerClassName()}>
              <col />
            </colgroup>
          )}
        </React.Fragment>
      )
    },
  )
}

function RowFiller<T, V>(props: { headers: Header<T, V>[] }) {
  return (
    <tr aria-hidden>
      {getRenderedHeaders(props.headers).map((header, index, headers) => {
        const isLast = index === headers.length - 1
        return (
          <React.Fragment key={header.id}>
            <td
              colSpan={getRenderedColSpan(header)}
              className={cn(
                'h-4',
                !header.isPlaceholder && 'rounded-b-lg',
                header.column.getIsPinned() &&
                  getRowClassNamesWithoutOpacity(null),
              )}
              {...getPinnedCellProps(header.column)}
            />
            {!header.isPlaceholder && !isLast && (
              <BasicTableColumnFiller as="td" />
            )}
          </React.Fragment>
        )
      })}
    </tr>
  )
}

function BasicTableColumnFiller({
  as: Comp,
  rowSpan,
  colSpan,
}: {
  as: 'th' | 'td'
  rowSpan?: number
  colSpan?: number
}) {
  return (
    <Comp
      className={getBasicTableColumnFillerClassName()}
      rowSpan={rowSpan}
      colSpan={colSpan}
    />
  )
}
