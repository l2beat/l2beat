import { useQuery } from '@tanstack/react-query'
import { RefreshCwIcon } from 'lucide-react'
import { Badge } from '~/components/core/Badge'
import { Button } from '~/components/core/Button'
import { ErrorState } from '~/components/ErrorState'
import { LoadingState } from '~/components/LoadingState'
import { TablePageLayout } from '~/components/table/TablePageLayout'
import { useBackendTrpc } from '~/react-query/trpc'
import {
  SIGNIFICANT_SHARE,
  UndecodedUopsTable,
} from './table/UndecodedUopsTable'
import type { UndecodedUopsRow } from './types'

export function UopsCoverageStatusPage() {
  const trpc = useBackendTrpc()
  const { data, error, isError, isLoading, isFetching, refetch } = useQuery(
    trpc.activity.undecodedUops.queryOptions(undefined, {
      refetchInterval: 3600_000,
    }),
  )

  const rows: UndecodedUopsRow[] = data ?? []
  const significant = rows.filter(
    (row) => (row.share ?? 0) >= SIGNIFICANT_SHARE,
  ).length
  const chains = new Set(rows.map((row) => row.chain)).size

  return (
    <TablePageLayout
      title="UOPS coverage"
      description="User operations that an ERC-4337 EntryPoint sent in the last 7 days to a smart account method the UOPS counter does not decode, so each counted as one and any batch inside it was missed. An agent fixes them from packages/shared/src/uops/AGENTS.md and opens a PR for review."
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
          <Badge variant={significant > 0 ? 'destructive' : 'secondary'}>
            {significant} above 1% of a chain's UOPS
          </Badge>
          <Badge variant="secondary">{rows.length} methods</Badge>
          <Badge variant="secondary">{chains} chains</Badge>
        </>
      }
    >
      {isLoading ? <LoadingState className="m-6" /> : null}
      {isError ? <ErrorState className="m-6" cause={error.message} /> : null}
      {!isLoading && !isError ? <UndecodedUopsTable data={rows} /> : null}
    </TablePageLayout>
  )
}
