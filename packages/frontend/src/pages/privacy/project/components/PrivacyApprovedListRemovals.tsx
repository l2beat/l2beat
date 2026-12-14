import { formatNumberWithCommas } from '@l2beat/shared-pure'
import { CustomLink } from '~/components/link/CustomLink'
import { BasicTableHeaderDividerRow } from '~/components/table/BasicTable'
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
import { cn } from '~/utils/cn'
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
          <TableHead align="right">Re-added</TableHead>
          <TableHead align="right">Still off</TableHead>
          <TableHead align="right">Transaction</TableHead>
        </TableHeaderRow>
        <BasicTableHeaderDividerRow />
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
  const hash = `${removal.txHash.slice(0, 6)}…${removal.txHash.slice(-4)}`
  return (
    <TableRow highlightId={undefined} className="*:h-10 md:*:h-10">
      <TableCell className="tabular-nums">
        {/* Date over time on phones, so the counts beside it stay in view. */}
        <time
          dateTime={new Date(removal.timestamp * 1000).toISOString()}
          className="flex whitespace-nowrap max-md:flex-col md:gap-1"
        >
          <span>
            {formatTimestamp(removal.timestamp)}
            <span className="max-md:hidden">,</span>
          </span>
          <span>{formatTimestamp(removal.timestamp, { mode: 'time' })}</span>
        </time>
      </TableCell>
      <TableCell align="right" className="font-medium tabular-nums">
        {formatNumberWithCommas(removal.removed)}
      </TableCell>
      <TableCell align="right" className="tabular-nums">
        {formatNumberWithCommas(removal.removed - removal.stillOff)}
      </TableCell>
      <TableCell
        align="right"
        className={cn(
          'tabular-nums',
          removal.stillOff > 0 && 'font-medium text-negative',
        )}
      >
        {formatNumberWithCommas(removal.stillOff)}
      </TableCell>
      <TableCell align="right">
        {removal.txUrl ? (
          <CustomLink href={removal.txUrl}>{hash}</CustomLink>
        ) : (
          hash
        )}
      </TableCell>
    </TableRow>
  )
}
