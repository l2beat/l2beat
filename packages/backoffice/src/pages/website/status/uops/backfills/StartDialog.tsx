import { UnixTime } from '@l2beat/shared-pure'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '~/components/core/Button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '~/components/core/Dialog'
import { Input } from '~/components/core/Input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/core/Select'
import { useBackendTrpc } from '~/react-query/trpc'
import { dateInputToTimestamp } from '~/utils/dateInputToTimestamp'
import { formatDay } from '../types'
import { duration, formatCount } from './backfills'

export function StartDialog({
  projects,
  close,
}: {
  projects: string[]
  close: (id?: string) => void
}) {
  const trpc = useBackendTrpc()
  const queryClient = useQueryClient()
  const yesterday = UnixTime.toStartOf(UnixTime.now(), 'day') - UnixTime.DAY
  const [projectId, setProject] = useState('')
  const [first, setFirst] = useState(formatDay(yesterday - UnixTime.DAY))
  const [last, setLast] = useState(formatDay(yesterday))
  const [note, setNote] = useState('')
  const range = {
    projectId,
    firstDay: dateInputToTimestamp(first),
    lastDay: dateInputToTimestamp(last),
  }
  const valid =
    !!projectId &&
    !!first &&
    !!last &&
    first <= last &&
    last <= formatDay(yesterday)
  const preview = useQuery(
    trpc.activity.previewUopsBackfill.queryOptions(range, {
      enabled: valid,
      retry: false,
      staleTime: 0,
    }),
  )
  const start = useMutation(
    trpc.activity.startUopsBackfill.mutationOptions({
      onSuccess: ({ id }) => {
        void queryClient.invalidateQueries(
          trpc.activity.uopsBackfills.queryFilter(),
        )
        toast.success('Backfill queued')
        close(id)
      },
      onError: (error) => {
        toast.error(error.message)
      },
    }),
  )
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !start.isPending) close()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New UOPS backfill</DialogTitle>
          <DialogDescription>
            Choose up to 30 closed UTC days. Include the deploy day once the
            activity indexer has passed it.
          </DialogDescription>
        </DialogHeader>
        <label className="grid gap-1.5 text-sm" htmlFor="project">
          Project
          <Select value={projectId} onValueChange={setProject}>
            <SelectTrigger id="project" className="w-full">
              <SelectValue placeholder="Choose a project" />
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p} value={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </label>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <label className="grid min-w-0 gap-1.5">
            First day
            <Input
              type="date"
              max={last || formatDay(yesterday)}
              value={first}
              onChange={(e) => setFirst(e.target.value)}
            />
          </label>
          <label className="grid min-w-0 gap-1.5">
            Last day
            <Input
              type="date"
              min={first}
              max={formatDay(yesterday)}
              value={last}
              onChange={(e) => setLast(e.target.value)}
            />
          </label>
        </div>
        <label className="grid gap-1.5 text-sm">
          Reason (optional)
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Which counting rule changed?"
          />
        </label>
        <div role="status" className="rounded-md bg-muted p-3 text-sm">
          {!valid ? (
            projectId ? (
              'Choose a valid range ending before today.'
            ) : (
              'Select a project to estimate the work.'
            )
          ) : preview.isFetching ? (
            'Checking activity rows…'
          ) : preview.error ? (
            <span className="text-destructive">{preview.error.message}</span>
          ) : (
            preview.data && (
              <>
                <strong>
                  {preview.data.days} {preview.data.days === 1 ? 'day' : 'days'}{' '}
                  · {formatCount(preview.data.blocks)} blocks · at least{' '}
                  {duration(preview.data.minimumMinutes * 60)}
                </strong>
                <p>
                  {preview.data.skipped > 0
                    ? `${preview.data.skipped} skipped. `
                    : ''}
                  Queueing and retries can add time. Review before applying.
                </p>
              </>
            )
          )}
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            disabled={start.isPending}
            onClick={() => close()}
          >
            Cancel
          </Button>
          <Button
            disabled={
              !valid ||
              !preview.data?.blocks ||
              preview.isFetching ||
              preview.isError ||
              start.isPending
            }
            onClick={() =>
              start.mutate({ ...range, note: note.trim() || undefined })
            }
          >
            Start backfill
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
