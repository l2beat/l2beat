import { assert } from '@l2beat/shared-pure'
import {
  createColumnHelper,
  createTable,
  getCoreRowModel,
  getExpandedRowModel,
  getSortedRowModel,
  type TableOptionsResolved,
  type TableState,
} from '@tanstack/react-table'
import { expect } from 'earl'
import {
  type BasicTableProps,
  getBasicTableRowProps,
  haveSameBasicTableRowProps,
} from './BasicTable'

interface Entry {
  slug: string
  value: number
}

const A = { slug: 'a', value: 1 }
const B = { slug: 'b', value: 3 }
const C = { slug: 'c', value: 2 }

/**
 * Why: BasicTable skips rows whose props are the same as before. One that skips
 * too much shows stale cells, one that skips too little makes expanding or
 * sorting a long table freeze a phone.
 * How: a real TanStack table takes each change a table on the site can make,
 * and every row's props are compared across it.
 */
describe('BasicTable rows', () => {
  describe('skips rows that show the same', () => {
    it('when another row expands', () => {
      const table = setup()
      expect(table.changedBy({ state: { expanded: { b: true } } })).toEqual([
        'b',
      ])
    })

    it('when the order changes', () => {
      const table = setup()
      const change = { state: { sorting: [{ id: 'value', desc: true }] } }
      expect(table.changedBy(change)).toEqual([])
      expect(table.order()).toEqual(['b', 'c', 'a'])
    })

    it('when the parent passes new functions that change nothing', () => {
      const table = setup()
      expect(
        table.changedBy({
          props: {
            getHighlightId: (entry) => entry.slug,
            renderSubComponent: () => null as never,
          },
        }),
      ).toEqual([])
    })
  })

  describe('renders rows again', () => {
    const everyRow = ['a', 'b', 'c']
    const changes: Record<string, Change> = {
      'when their entries are replaced': {
        options: { data: [{ ...A }, { ...B }, { ...C }] },
      },
      // A cell may read the other rows, as the program hashes' name does.
      'when the data is replaced, even by the same entries': {
        options: { data: [A, B, C] },
      },
      'when the columns are replaced': { options: { columns: getColumns() } },
      'when a column is hidden': {
        state: { columnVisibility: { value: false } },
      },
      'when a column is pinned': {
        state: { columnPinning: { left: ['value'] } },
      },
      'when the columns are reordered': {
        state: { columnOrder: ['value', 'slug'] },
      },
      'when their highlight ids change': {
        props: { getHighlightId: (entry) => `new-${entry.slug}` },
      },
      'when the table turns compact': { props: { compact: true } },
      'when the table turns dense': { props: { dense: true } },
      'when they all expand': { state: { expanded: true } },
    }
    for (const [name, change] of Object.entries(changes)) {
      it(name, () => {
        expect(setup().changedBy(change)).toEqual(everyRow)
      })
    }

    it('when filtering out a row above changes their number', () => {
      const table = setup()
      expect(table.changedBy({ options: { data: [B, C] } })).toEqual(['b', 'c'])
      expect(table.indexes()).toEqual([0, 1])
    })

    it('when an open row gets new details, and only that row', () => {
      const table = setup()
      table.changedBy({ state: { expanded: { c: true } } })
      expect(
        table.changedBy({
          props: { renderSubComponent: () => null as never },
        }),
      ).toEqual(['c'])
    })
  })
})

interface Change {
  options?: Partial<TableOptionsResolved<Entry>>
  state?: Partial<TableState>
  props?: Omit<BasicTableProps<Entry>, 'table'>
}

function setup() {
  let props: Change['props'] = {}
  const table = createTable<Entry>({
    data: [A, B, C],
    columns: getColumns(),
    getRowId: (entry) => entry.slug,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    renderFallbackValue: null,
    state: {},
    onStateChange: () => {},
  })
  table.setOptions((prev) => ({ ...prev, state: table.initialState }))

  const getRowProps = () =>
    new Map(
      table
        .getRowModel()
        .rows.map((row) => [row.id, getBasicTableRowProps(row, props ?? {})]),
    )

  return {
    order: () => table.getRowModel().rows.map((row) => row.id),
    indexes: () => table.getRowModel().rows.map((row) => row.index),
    /** The ids of the rows still shown that the change renders again. */
    changedBy(change: Change) {
      const before = getRowProps()
      props = { ...props, ...change.props }
      table.setOptions((prev) => ({
        ...prev,
        ...change.options,
        state: { ...prev.state, ...change.state },
      }))
      return [...getRowProps()]
        .filter(([id, next]) => {
          const prev = before.get(id)
          assert(prev, `expected row ${id} before the change`)
          return !haveSameBasicTableRowProps(prev, next)
        })
        .map(([id]) => id)
    },
  }
}

function getColumns() {
  const columnHelper = createColumnHelper<Entry>()
  return [columnHelper.accessor('slug', {}), columnHelper.accessor('value', {})]
}
