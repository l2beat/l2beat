import { formatSeconds } from '@l2beat/shared-pure'
import { CustomLink } from '~/components/link/CustomLink'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
} from '~/components/table/Table'
import type { PrivacyApprovedListResponse } from '~/server/features/privacy/approved-list/getPrivacyApprovedList'
import { formatTimestamp } from '~/utils/dates'

type Removal = PrivacyApprovedListResponse['removals'][number]

export function PrivacyApprovedListRemovals({
  removals,
}: {
  removals: Removal[]
}) {
  return (
    <Table>
      <TableHeader>
        <TableHeaderRow>
          <TableHead>Time</TableHead>
          <TableHead align="right">Removed</TableHead>
          <TableHead className="pl-6!">Came back</TableHead>
          <TableHead align="right">Still off</TableHead>
          <TableHead align="right" className="max-sm:hidden">
            Transaction
          </TableHead>
        </TableHeaderRow>
      </TableHeader>
      <TableBody>
        {removals.map((removal) => (
          <RemovalRow key={removal.txHash} removal={removal} />
        ))}
      </TableBody>
    </Table>
  )
}

function RemovalRow({ removal }: { removal: Removal }) {
  const time = formatTimestamp(removal.timestamp, { mode: 'datetime' })
  const hash = `${removal.txHash.slice(0, 6)}…${removal.txHash.slice(-4)}`
  return (
    <TableRow highlightId={undefined} className="*:h-10 md:*:h-10">
      <TableCell className="tabular-nums">
        <time dateTime={new Date(removal.timestamp * 1000).toISOString()}>
          {/* A phone has no transaction column, so there the time is the link */}
          {removal.txUrl ? (
            <>
              <CustomLink href={removal.txUrl} className="sm:hidden">
                {time}
              </CustomLink>
              <span className="max-sm:hidden">{time}</span>
            </>
          ) : (
            time
          )}
        </time>
      </TableCell>
      <TableCell align="right" className="font-medium tabular-nums">
        {removal.removed}
      </TableCell>
      <TableCell className="pl-6!">
        {describeReturned(removal.returned)}
      </TableCell>
      <TableCell
        align="right"
        className={
          removal.stillOff > 0
            ? 'font-medium text-negative tabular-nums'
            : 'text-secondary tabular-nums'
        }
      >
        {removal.stillOff}
      </TableCell>
      <TableCell align="right" className="max-sm:hidden">
        {removal.txUrl ? (
          <CustomLink href={removal.txUrl}>{hash}</CustomLink>
        ) : (
          hash
        )}
      </TableCell>
    </TableRow>
  )
}

/** "2 after 11m, 1 after 17h 24m", or a dash while none came back. */
export function describeReturned(returned: Removal['returned']): string {
  if (returned.length === 0) return '—'
  return returned
    .map(
      ({ count, afterSeconds }) =>
        `${count} after ${formatSeconds(afterSeconds)}`,
    )
    .join(', ')
}
