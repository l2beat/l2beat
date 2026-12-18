import { useQuery } from '@tanstack/react-query'
import { RefreshCwIcon } from 'lucide-react'
import { Badge } from '~/components/core/Badge'
import { Button } from '~/components/core/Button'
import { ErrorState } from '~/components/ErrorState'
import { LoadingState } from '~/components/LoadingState'
import { TablePageLayout } from '~/components/table/TablePageLayout'
import { useBackendTrpc } from '~/react-query/trpc'
import { UopsCoverageTable } from './table/UopsCoverageTable'
import { formatDay } from './types'

export function UopsCoverageStatusPage() {
  const trpc = useBackendTrpc()
  const { data, error, isError, isLoading, isFetching, refetch } = useQuery(
    trpc.activity.uopsCoverage.queryOptions(undefined, {
      refetchInterval: 3600_000,
    }),
  )

  const rows = data?.rows ?? []
  const worthFixing = rows.filter((row) => row.worthFixing).length
  const projects = new Set(rows.map((row) => row.projectId)).size
  const range = data
    ? `${formatDay(data.from)} to ${formatDay(data.to - 86_400)}`
    : 'the last 7 complete days'

  return (
    <TablePageLayout
      title="UOPS coverage"
      description={`Calls the UOPS counter counted as one in ${range} only because it does not read them: user operations sent to a smart account method no rule reads (account), and batches sent to a contract of a known standard that it does not list (contract), with the user operations they held. Open a row for the example and a draft rule. How to fix them: packages/shared/src/uops/README.md.`}
      actions={
        <Button
          variant="outline"
          size="sm"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          <RefreshCwIcon className={isFetching ? 'animate-spin' : ''} />
          Refresh
        </Button>
      }
      summary={
        <>
          <Badge variant={worthFixing > 0 ? 'destructive' : 'secondary'}>
            {worthFixing} worth fixing
          </Badge>
          <Badge variant="secondary">
            {data && data.total > rows.length
              ? `${rows.length} largest of ${data.total} gaps`
              : `${rows.length} gaps`}
          </Badge>
          <Badge variant="secondary">{projects} projects</Badge>
        </>
      }
    >
      {isLoading ? <LoadingState className="m-6" /> : null}
      {isError ? <ErrorState className="m-6" cause={error.message} /> : null}
      {!isLoading && !isError ? (
        <UopsCoverageTable data={rows} countedSince={data?.countedSince} />
      ) : null}
    </TablePageLayout>
  )
}
