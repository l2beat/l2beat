import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { Badge } from '~/components/core/Badge'
import { Button } from '~/components/core/Button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '~/components/core/Dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '~/components/core/Sheet'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/components/core/Table'
import { ErrorState } from '~/components/ErrorState'
import { LoadingState } from '~/components/LoadingState'
import { useBackendTrpc } from '~/react-query/trpc'
import { formatTimestamp } from '~/utils/formatTimestamp'
import { formatDay } from '../types'
import {
  availableActions,
  type Backfill,
  dayRange,
  formatCount,
} from './backfills'

export function BackfillSheet({
  id,
  close,
  select,
}: {
  id: string
  close: () => void
  select: (id: string) => void
}) {
  const trpc = useBackendTrpc()
  const { data, error, isLoading } = useQuery(
    trpc.activity.uopsBackfill.queryOptions(
      { id },
      { refetchInterval: 5000, staleTime: 0 },
    ),
  )
  const job = data?.job
  return (
    <Sheet
      open
      onOpenChange={(open) => {
        if (!open) close()
      }}
    >
      <SheetContent className="top-environment-banner h-[calc(100svh-var(--spacing-environment-banner))] w-full gap-0 sm:max-w-3xl">
        <SheetHeader className="border-b p-6">
          <SheetTitle>UOPS backfill {job && `· ${job.projectId}`}</SheetTitle>
          <SheetDescription>
            {job ? `${dayRange(job)} UTC · ${job.status}` : 'Daily comparison'}
          </SheetDescription>
        </SheetHeader>
        {isLoading && <LoadingState className="m-6" />}
        {error && <ErrorState className="m-6" cause={error.message} />}
        {data && !error && (
          <>
            <Comparison data={data} />
            <Actions data={data} select={select} />
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function Comparison({ data: { job, days } }: { data: Backfill }) {
  const passed = days.filter((d) => d.status === 'passed')
  const skipped = days.filter((d) => d.status === 'skipped')
  const flagged = passed.filter((d) => d.note)
  const delta = passed.reduce(
    (sum, d) => sum + d.uopsCount - (d.storedUopsCount ?? 0),
    0,
  )
  return (
    <div className="min-h-0 flex-1 overflow-y-auto text-sm">
      <div className="space-y-3 p-6">
        {job.note && <p className="wrap-anywhere">{job.note}</p>}
        {job.error && (
          <p className="wrap-anywhere text-destructive">{job.error}</p>
        )}
        {job.waitingReason && (
          <p>
            {job.waitingReason}{' '}
            {job.waitingSince &&
              `Since ${formatTimestamp(job.waitingSince)} UTC`}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{passed.length} passed</Badge>
          <Badge variant="secondary">{skipped.length} skipped</Badge>
          <Badge variant="secondary">{flagged.length} flagged</Badge>
          {passed.length > 0 && (
            <strong className="ml-auto">
              {delta > 0 ? '+' : ''}
              {formatCount(delta)} UOPS on passing days
            </strong>
          )}
        </div>
      </div>
      <Table className="tabular-nums">
        <TableHeader>
          <TableRow>
            <TableHead>UTC day</TableHead>
            <TableHead className="text-right">Stored UOPS</TableHead>
            <TableHead className="text-right">Recounted</TableHead>
            <TableHead className="text-right">Change</TableHead>
            <TableHead>Review</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {days.map((day) => {
            const complete =
              day.nextBlock > day.end && day.nextBlock > day.start
            const change =
              complete && day.storedUopsCount !== null
                ? day.uopsCount - day.storedUopsCount
                : null
            return (
              <TableRow key={day.day}>
                <TableCell>{formatDay(day.day)}</TableCell>
                <TableCell className="text-right">
                  {formatCount(day.storedUopsCount)}
                </TableCell>
                <TableCell className="text-right">
                  {complete ? formatCount(day.uopsCount) : '—'}
                </TableCell>
                <TableCell className="text-right">
                  {change !== null && change > 0 ? '+' : ''}
                  {formatCount(change)}
                </TableCell>
                <TableCell className="whitespace-normal">
                  {day.status === 'skipped' ? (
                    <span className="font-medium text-destructive">
                      Skipped · {day.note}
                    </span>
                  ) : day.note ? (
                    <span className="font-medium text-amber-700 dark:text-amber-400">
                      Flagged · {day.note}
                    </span>
                  ) : day.status === 'passed' ? (
                    'Passed'
                  ) : (
                    'Pending'
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
      <div className="space-y-1 px-6 py-5 text-muted-foreground text-xs">
        <p>
          Created by {job.createdBy} on {formatTimestamp(job.createdAt)} UTC
        </p>
        {job.appliedAt && (
          <p>
            Applied by {job.appliedBy} on {formatTimestamp(job.appliedAt)} UTC
          </p>
        )}
        {job.revertedAt && (
          <p>Reverted on {formatTimestamp(job.revertedAt)} UTC</p>
        )}
        <p>
          Commit {job.commitSha?.slice(0, 10) ?? 'unknown'} · Rules{' '}
          {job.rulesHash.slice(0, 10)} · Adjustment{' '}
          {job.adjustCountHash.slice(0, 10)}
        </p>
      </div>
    </div>
  )
}

type Action = ReturnType<typeof availableActions>[number]
const descriptions: Record<Action, string> = {
  Apply:
    'Publish recounted UOPS for passing days and retained hours. Flagged days are included. Transaction counts stay unchanged.',
  Revert:
    'Restore the original UOPS counts where this job published them. Any conflicting edit stops the entire revert.',
  Resume:
    'Continue from the saved block. Check provider throttling and live traffic first.',
  Restart:
    'Create a new job for the same dates using the current rules. Recount from the first block.',
  Cancel:
    'Stop this job and discard its unpublished result. The record stays in the job history.',
}

function Actions({
  data,
  select,
}: {
  data: Backfill
  select: (id: string) => void
}) {
  const { job, days } = data
  const [action, setAction] = useState<Action>()
  const trpc = useBackendTrpc()
  const queryClient = useQueryClient()
  const options = {
    onError: (error: { message: string }) => {
      toast.error(error.message)
    },
    onSettled: () => {
      setAction(undefined)
      void queryClient.invalidateQueries(
        trpc.activity.uopsBackfills.queryFilter(),
      )
      void queryClient.invalidateQueries(
        trpc.activity.uopsBackfill.queryFilter({ id: job.id }),
      )
    },
  }
  const mutations = {
    Apply: useMutation(
      trpc.activity.applyUopsBackfill.mutationOptions(options),
    ),
    Revert: useMutation(
      trpc.activity.revertUopsBackfill.mutationOptions(options),
    ),
    Cancel: useMutation(
      trpc.activity.cancelUopsBackfill.mutationOptions(options),
    ),
    Resume: useMutation(
      trpc.activity.resumeUopsBackfill.mutationOptions(options),
    ),
    Restart: useMutation(
      trpc.activity.restartUopsBackfill.mutationOptions({
        ...options,
        onSuccess: ({ id }) => select(id),
      }),
    ),
  }
  const actions = availableActions(data)
  if (!actions.length) return null
  const pending = Object.values(mutations).some((m) => m.isPending)
  const skipped = days.filter((d) => d.status === 'skipped')
  return (
    <SheetFooter className="flex-row flex-wrap justify-start border-t px-6">
      {actions.map((a) => (
        <Button
          key={a}
          disabled={pending}
          variant={
            a === 'Cancel'
              ? 'outline'
              : a === 'Revert'
                ? 'destructive'
                : 'default'
          }
          onClick={() => setAction(a)}
        >
          {a} {a === 'Apply' ? 'UOPS' : 'backfill'}
        </Button>
      ))}
      {action && actions.includes(action) && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open && !pending) setAction(undefined)
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {action} {job.projectId} backfill?
              </DialogTitle>
              <DialogDescription>{dayRange(job)} UTC</DialogDescription>
            </DialogHeader>
            <p className="text-sm">{descriptions[action]}</p>
            {action === 'Apply' && (
              <div className="max-h-[40vh] overflow-auto rounded-md bg-muted p-3 text-sm">
                <strong>
                  {skipped.length} skipped{' '}
                  {skipped.length === 1 ? 'day' : 'days'}
                </strong>
                {skipped.map((d) => (
                  <p key={d.day}>
                    {formatDay(d.day)} · {d.note}
                  </p>
                ))}
              </div>
            )}
            <DialogFooter>
              <Button
                variant="outline"
                disabled={pending}
                onClick={() => setAction(undefined)}
              >
                Go back
              </Button>
              <Button
                variant={
                  action === 'Cancel' || action === 'Revert'
                    ? 'destructive'
                    : 'default'
                }
                disabled={pending}
                onClick={() => mutations[action].mutate({ id: job.id })}
              >
                Confirm {action.toLowerCase()}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </SheetFooter>
  )
}
