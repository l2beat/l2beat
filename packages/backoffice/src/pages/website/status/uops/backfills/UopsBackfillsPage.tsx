import { useQuery } from '@tanstack/react-query'
import { createColumnHelper, type TableOptions } from '@tanstack/react-table'
import { PlusIcon, RefreshCwIcon } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '~/components/core/Badge'
import { Button } from '~/components/core/Button'
import { ErrorState } from '~/components/ErrorState'
import { LoadingState } from '~/components/LoadingState'
import { TablePageLayout } from '~/components/table/TablePageLayout'
import { TanStackTable } from '~/components/table/TanStackTable'
import { useTanStackTable } from '~/components/table/useTanStackTable'
import { useBackendTrpc } from '~/react-query/trpc'
import { formatTimestamp } from '~/utils/formatTimestamp'
import { BackfillSheet } from './BackfillSheet'
import { dayRange, duration, formatCount, type Job } from './backfills'
import { StartDialog } from './StartDialog'

export function UopsBackfillsPage() {
  const trpc = useBackendTrpc()
  const [selected, setSelected] = useState<string>()
  const [starting, setStarting] = useState(false)
  const { data, error, refetch, isFetching, isLoading } = useQuery(
    trpc.activity.uopsBackfills.queryOptions(undefined, {
      refetchInterval: 5000,
      staleTime: 0,
    }),
  )
  const jobs = data?.jobs ?? []
  return (
    <TablePageLayout
      title="UOPS backfills"
      description="Recount closed UTC days. Open a job to review daily counts before publishing. Refreshes every 5 seconds."
      actions={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void refetch()}
            disabled={isFetching}
          >
            <RefreshCwIcon className={isFetching ? 'animate-spin' : ''} />
            Refresh
          </Button>
          <Button
            size="sm"
            disabled={!data?.projects.length}
            onClick={() => setStarting(true)}
          >
            <PlusIcon />
            New backfill
          </Button>
        </>
      }
      summary={
        <>
          <Badge variant="secondary">{jobs.length} jobs</Badge>
          <Badge variant="secondary">
            {
              jobs.filter((j) => ['running', 'queued'].includes(j.status))
                .length
            }{' '}
            active
          </Badge>
          <Badge variant="secondary">
            {
              jobs.filter((j) => j.status === 'computed' && !j.rulesChanged)
                .length
            }{' '}
            for review
          </Badge>
        </>
      }
    >
      {isLoading && <LoadingState className="m-6" />}
      {error && <ErrorState className="m-6" cause={error.message} />}
      {data && <JobsTable jobs={data.jobs} select={setSelected} />}
      {starting && data && (
        <StartDialog
          projects={data.projects}
          close={(id) => {
            setStarting(false)
            if (id) setSelected(id)
          }}
        />
      )}
      {selected && (
        <BackfillSheet
          key={selected}
          id={selected}
          close={() => setSelected(undefined)}
          select={setSelected}
        />
      )}
    </TablePageLayout>
  )
}

function JobsTable({
  jobs,
  select,
}: {
  jobs: Job[]
  select: (id: string) => void
}) {
  const options = useTanStackTable({
    data: jobs,
    columns,
    getRowId: (j) => j.id,
    searchPlaceholder: 'Search projects and jobs',
    initialSorting: [{ id: 'createdAt', desc: true }],
  })
  return (
    <TanStackTable
      table={options.table}
      fillHeight
      enableVirtualization={false}
      pageSizeOption={options.pageSizeOption}
      onPageSizeOptionChange={options.setPageSizeOption}
      totalRowsCount={options.totalRowsCount}
      filteredRowsCount={options.filteredRowsCount}
      searchValue={options.searchValue}
      onSearchValueChange={options.setSearchValue}
      searchPlaceholder={options.searchPlaceholder}
      isSearchPending={options.isSearchPending}
      onRowClick={(row) => select(row.id)}
      emptyMessage={jobs.length ? 'No matching jobs.' : 'No backfills yet.'}
    />
  )
}

const column = createColumnHelper<Job>()
const columns: TableOptions<Job>['columns'] = [
  column.accessor('projectId', {
    header: 'Project',
    meta: { filter: { kind: 'select' } },
    cell: ({ getValue }) => (
      <button
        type="button"
        className="cursor-pointer font-medium hover:underline"
      >
        {getValue()}
      </button>
    ),
  }),
  column.accessor(dayRange, { id: 'range', header: 'UTC days' }),
  column.accessor(
    (j) => (j.waitingReason && j.status !== 'paused' ? 'waiting' : j.status),
    {
      id: 'status',
      header: 'State',
      meta: { filter: { kind: 'select' } },
      cell: ({ getValue }) => {
        const state = getValue()
        return (
          <Badge
            variant={
              state === 'failed' || state === 'stale'
                ? 'destructive'
                : state === 'computed'
                  ? 'default'
                  : 'secondary'
            }
          >
            {state}
          </Badge>
        )
      },
    },
  ),
  column.accessor('processed', {
    header: 'Blocks',
    cell: ({ row }) => {
      const { processed, remaining } = row.original
      return (
        <div className="space-y-1 tabular-nums">
          {formatCount(processed)} / {formatCount(processed + remaining)}
          {remaining > 0 && (
            <progress
              aria-label="Blocks recounted"
              className="block h-1 w-full accent-primary"
              value={processed}
              max={processed + remaining}
            />
          )}
        </div>
      )
    },
  }),
  column.accessor('etaSeconds', {
    header: 'ETA',
    cell: ({ getValue }) => {
      const eta = getValue()
      return eta === null ? '—' : duration(eta)
    },
  }),
  column.accessor((j) => j.waitingReason ?? j.error ?? j.note, {
    id: 'details',
    header: 'Details',
    cell: ({ row, getValue }) => (
      <div className="wrap-anywhere max-w-72 whitespace-normal">
        {getValue() ?? '—'}
        {row.original.waitingSince && (
          <div className="text-muted-foreground text-xs">
            Since {formatTimestamp(row.original.waitingSince)} UTC
          </div>
        )}
      </div>
    ),
  }),
  column.accessor('createdAt', {
    header: 'Created (UTC)',
    cell: ({ getValue }) => formatTimestamp(getValue()),
  }),
]
