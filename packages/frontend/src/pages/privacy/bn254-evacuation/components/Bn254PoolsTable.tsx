import { formatCurrency, formatInteger } from '@l2beat/shared-pure'
import { NoDataBadge } from '~/components/badge/NoDataBadge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { PercentChange } from '~/components/PercentChange'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableHeaderRow,
  TableRow,
} from '~/components/table/Table'
import { TableLink } from '~/components/table/TableLink'
import type { Bn254EvacuationPool } from '~/server/features/privacy/bn254-evacuation/getBn254Evacuation'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import {
  PRIVACY_COLUMN_DESCRIPTIONS,
  PRIVACY_COLUMN_SECTION_IDS,
} from '../../privacySummaryColumns'
import { DotWithLabel } from '../../summary/components/DotWithLabel'
import { AWAITING_DATA, reachesPastAdvisory } from '../bn254Advisory'

const SINCE_ADVISORY = 'Since the advisory.'

export function Bn254PoolsTable({
  pools,
  tvsPending,
}: {
  pools: Bn254EvacuationPool[]
  /** Our value data has not reached past the advisory yet. */
  tvsPending: boolean
}) {
  return (
    <Table>
      <TableHeader>
        <TableHeaderRow>
          <TableHead>Pool</TableHead>
          <TableHead align="right" tooltip="Value the pool holds now, in USD.">
            Value secured
          </TableHead>
          <TableHead
            align="right"
            tooltip="Change in value secured since the last data point before the advisory. In USD, so it includes price moves. Green marks a fall, red a rise."
          >
            Change
          </TableHead>
          <TableHead
            align="right"
            tooltip="Value withdrawn since the advisory, for the tokens we index in the pool."
          >
            Withdrawn
          </TableHead>
          <TableHead
            align="right"
            tooltip="Value deposited since the advisory, for the tokens we index in the pool."
          >
            Deposited
          </TableHead>
          <TableHead
            align="center"
            tooltip={`Onchain exit window. ${PRIVACY_COLUMN_DESCRIPTIONS.exitWindow}`}
          >
            Exit window
          </TableHead>
        </TableHeaderRow>
      </TableHeader>
      <TableBody>
        {pools.map((pool) => (
          <TableRow key={pool.id} highlightId={undefined}>
            <TableCell>
              <TableLink href={pool.href}>
                <span className="flex items-center gap-2">
                  <img
                    src={pool.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 rounded-full"
                  />
                  <span className="font-bold">{pool.name}</span>
                </span>
              </TableLink>
            </TableCell>
            <TableCell align="right" className="font-bold tabular-nums">
              {pool.tvs.current !== undefined ? (
                formatCurrency(pool.tvs.current, 'usd')
              ) : (
                <NoDataBadge />
              )}
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <TvsChangeCell tvs={pool.tvs} pending={tvsPending} />
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell pool={pool} direction="withdrawals" />
            </TableCell>
            <TableCell align="right" className="tabular-nums">
              <FlowCell pool={pool} direction="deposits" />
            </TableCell>
            <TableCell align="center">
              <ExitWindowCell pool={pool} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

/**
 * The rating as the summary table shows it, with its explanation on hover.
 * Not PrivacyAssessmentCell: its risk tooltip pulls a chunk into every L2
 * project page once a third page kind shares it (e2e/nav-perf).
 */
function ExitWindowCell({ pool }: { pool: Bn254EvacuationPool }) {
  return (
    <Tooltip>
      <TooltipTrigger
        asChild
        disabledOnTouch
        aria-label={pool.exitWindow.value}
      >
        <TableLink
          href={`${pool.href}#${PRIVACY_COLUMN_SECTION_IDS.exitWindow}`}
        >
          <DotWithLabel
            dot={<PrivacySentimentDot sentiment={pool.exitWindow.sentiment} />}
            label={pool.exitWindow.value}
          />
        </TableLink>
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        {pool.exitWindow.description}
      </TooltipContent>
    </Tooltip>
  )
}

function TvsChangeCell({
  tvs,
  pending,
}: {
  tvs: Bn254EvacuationPool['tvs']
  pending: boolean
}) {
  if (tvs.current === undefined || tvs.atAdvisory === undefined) {
    return pending ? <Awaiting /> : <NoDataBadge />
  }
  const delta = tvs.current - tvs.atAdvisory
  return (
    <span className="inline-flex flex-col items-end">
      <span>{formatSignedCurrency(delta)}</span>
      {tvs.atAdvisory > 0 && (
        <PercentChange
          value={delta / tvs.atAdvisory}
          tooltip={SINCE_ADVISORY}
          disabledOnTouch
          lowerIsBetter
        />
      )}
    </span>
  )
}

function FlowCell({
  pool,
  direction,
}: {
  pool: Bn254EvacuationPool
  direction: 'withdrawals' | 'deposits'
}) {
  if (!pool.flows) {
    return <span className="text-secondary">Not indexed</span>
  }
  if (!reachesPastAdvisory(pool.flows.indexedUntil)) return <Awaiting />
  const usd =
    direction === 'withdrawals'
      ? pool.flows.withdrawalsUsd
      : pool.flows.depositsUsd
  const count =
    direction === 'withdrawals'
      ? pool.flows.withdrawalsCount
      : pool.flows.depositsCount
  return (
    <span className="inline-flex flex-col items-end">
      <span>{formatCurrency(usd, 'usd')}</span>
      <span className="text-secondary text-xs">
        {formatInteger(count)}{' '}
        {count === 1 ? direction.slice(0, -1) : direction}
      </span>
    </span>
  )
}

function Awaiting() {
  return <span className="text-secondary">{AWAITING_DATA}</span>
}

/** "+$1.2M" or "−$3.4M", with a true minus like PercentChange. */
export function formatSignedCurrency(value: number) {
  const formatted = formatCurrency(Math.abs(value), 'usd')
  if (formatted === formatCurrency(0, 'usd')) return formatted
  return `${value < 0 ? '−' : '+'}${formatted}`
}
