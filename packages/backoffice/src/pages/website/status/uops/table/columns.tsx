import { createColumnHelper, type TableOptions } from '@tanstack/react-table'
import { ExternalLink } from '~/components/ExternalLink'
import { formatShare } from '../format'
import { getFixInput, type UndecodedUopsRow } from '../types'

const UOPS_EXPLORER_URL = 'https://tools.ethbeat.org/uops'

const columnHelper = createColumnHelper<UndecodedUopsRow>()

export const undecodedUopsColumns: TableOptions<UndecodedUopsRow>['columns'] = [
  columnHelper.accessor((row) => row.projectId ?? row.chain, {
    id: 'chain',
    header: 'Chain',
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    meta: {
      csvHeader: 'Chain',
      filter: { kind: 'select' },
    },
  }),
  columnHelper.accessor('selector', {
    header: 'Selector',
    cell: ({ getValue }) => (
      <span className="font-mono text-xs">{getValue()}</span>
    ),
    meta: { csvHeader: 'Selector' },
  }),
  columnHelper.accessor((row) => row.analysis.signature ?? '', {
    id: 'signature',
    header: 'Method',
    cell: ({ getValue }) => (
      <span className="font-mono text-xs">{getValue() || '-'}</span>
    ),
    meta: { csvHeader: 'Method' },
  }),
  columnHelper.accessor((row) => row.share ?? -1, {
    id: 'share',
    header: 'Share of UOPS',
    cell: ({ row }) => formatShare(row.original.share),
    meta: { csvHeader: 'Share of UOPS' },
  }),
  columnHelper.accessor('count', {
    header: 'User operations',
    cell: ({ getValue }) => getValue().toLocaleString('en-US'),
    meta: { csvHeader: 'User operations' },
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
  columnHelper.accessor(getFixInput, {
    id: 'fixInput',
    header: 'Agent starts from',
    meta: {
      csvHeader: 'Agent starts from',
      filter: { kind: 'select' },
    },
  }),
  columnHelper.accessor((row) => row.example.txHash, {
    id: 'example',
    header: 'Example',
    enableSorting: false,
    cell: ({ row }) => {
      const { projectId, example } = row.original
      const label = `${example.txHash.slice(0, 10)}…`
      if (!projectId) {
        return <span className="font-mono text-xs">{label}</span>
      }
      return (
        <ExternalLink
          className="font-mono text-xs"
          href={`${UOPS_EXPLORER_URL}/${projectId}/block/${example.blockNumber}?tx=${example.txHash}`}
        >
          {label}
        </ExternalLink>
      )
    },
    meta: { csvHeader: 'Example transaction' },
  }),
]

function formatDay(timestamp: number): string {
  return new Date(timestamp * 1000).toISOString().slice(0, 10)
}
