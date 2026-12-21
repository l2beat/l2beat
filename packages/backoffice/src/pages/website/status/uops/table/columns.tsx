import { createColumnHelper, type TableOptions } from '@tanstack/react-table'
import { Button } from '~/components/core/Button'
import { ExternalLink } from '~/components/ExternalLink'
import {
  formatDay,
  formatShare,
  getNextStep,
  type UopsCoverageRow,
} from '../types'

const columnHelper = createColumnHelper<UopsCoverageRow>()

export const uopsCoverageColumns: TableOptions<UopsCoverageRow>['columns'] = [
  columnHelper.accessor('projectId', {
    header: 'Project',
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    meta: { csvHeader: 'Project', filter: { kind: 'select' } },
  }),
  columnHelper.accessor('kind', {
    header: 'Kind',
    meta: { csvHeader: 'Kind', filter: { kind: 'select' } },
  }),
  columnHelper.accessor('selector', {
    header: 'Selector',
    cell: ({ getValue }) => (
      <span className="font-mono text-xs">{getValue()}</span>
    ),
    meta: { csvHeader: 'Selector' },
  }),
  columnHelper.accessor((row) => row.signature ?? '', {
    id: 'signature',
    header: 'Method',
    cell: ({ getValue }) => (
      <span
        className="block max-w-64 truncate font-mono text-xs"
        title={getValue()}
      >
        {getValue() || '-'}
      </span>
    ),
    meta: { csvHeader: 'Method' },
  }),
  columnHelper.accessor('contract', {
    header: 'Contract',
    cell: ({ getValue }) => {
      const contract = getValue()
      return (
        <span className="font-mono text-xs" title={contract}>
          {contract ? `${contract.slice(0, 6)}…${contract.slice(-4)}` : '-'}
        </span>
      )
    },
    meta: { csvHeader: 'Contract' },
  }),
  columnHelper.accessor('share', {
    header: 'Share of UOPS',
    sortUndefined: 'last',
    cell: ({ row }) => formatShare(row.original.share),
    meta: { csvHeader: 'Share of UOPS' },
  }),
  columnHelper.accessor('count', {
    // User operations for account rows, transactions for contract rows
    header: 'Calls',
    cell: ({ getValue }) => getValue().toLocaleString('en-US'),
    meta: { csvHeader: 'Calls' },
  }),
  columnHelper.accessor('firstSeen', {
    header: 'First seen',
    cell: ({ getValue }) => formatDay(getValue()),
    meta: { csvHeader: 'First seen' },
  }),
  columnHelper.accessor('lastSeen', {
    header: 'Last seen',
    cell: ({ getValue }) => formatDay(getValue()),
    meta: { csvHeader: 'Last seen' },
  }),
  columnHelper.accessor(getNextStep, {
    id: 'nextStep',
    header: 'Start from',
    meta: { csvHeader: 'Start from', filter: { kind: 'select' } },
  }),
  columnHelper.accessor((row) => row.example.txHash, {
    id: 'example',
    header: 'Example',
    enableSorting: false,
    cell: ({ row }) => {
      const { txHash, url } = row.original.example
      const label = `${txHash.slice(0, 10)}…`
      return url ? (
        <ExternalLink
          className="font-mono text-xs"
          href={url}
          onClick={(event) => event.stopPropagation()}
        >
          {label}
        </ExternalLink>
      ) : (
        <span className="font-mono text-xs">{label}</span>
      )
    },
    meta: { csvHeader: 'Example transaction' },
  }),
  columnHelper.display({
    id: 'details',
    header: () => <span className="sr-only">Details</span>,
    // The row's own click handler opens the details: the button puts that
    // click within reach of the keyboard
    cell: ({ row }) => (
      <Button
        variant="outline"
        size="sm"
        aria-label={`Details of ${row.original.selector} on ${row.original.projectId}`}
      >
        Details
      </Button>
    ),
    meta: { excludeFromCsv: true },
  }),
]
