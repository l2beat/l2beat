import { type GasFeesTier, UnixTime } from '@l2beat/shared-pure'
import { skipToken, useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useTRPC } from '~/trpc/React'
import {
  isAddress,
  readIsBlockProducer,
  readSentTxs,
  resolveEnsName,
  type SentTxs,
} from './utils/blockscout'
import {
  compareTips,
  hoursToRead,
  type SentTx,
  type TipComparison,
} from './utils/compareTips'

/** The same year as the gas fees page's yearly figure */
const LOOKBACK_SECONDS = 365 * UnixTime.DAY
const STALE_MS = 5 * 60_000

export type OverpayProgress =
  | { stage: 'resolving'; name: string }
  | { stage: 'reading'; txs: SentTx[] }
  | { stage: 'comparing'; txs: SentTx[] }

export interface CheckedOverpay extends TipComparison {
  status: 'checked'
  /** The year the check covers, unix seconds */
  since: number
  /** There was more to read than one check reads */
  more: boolean
}

export type OverpayCheck =
  | { status: 'idle' }
  | { status: 'loading'; progress: OverpayProgress }
  | { status: 'error' }
  | { status: 'notFound' }
  /** Its transactions in its own blocks pay itself, so their tips aren't overpaid */
  | { status: 'blockProducer' }
  | CheckedOverpay

interface Sent extends SentTxs {
  status: 'sent'
  since: number
}

type Read = { status: 'notFound' } | { status: 'blockProducer' } | Sent

/**
 * One address's past year of tips against our tip for `tier` at the time.
 * `input` is an address or ENS name.
 */
export function useOverpayCheck(
  input: string | undefined,
  tier: GasFeesTier,
): {
  check: OverpayCheck
  isFetching: boolean
  /** Reads again what a failed check couldn't */
  retry: () => void
} {
  const trpc = useTRPC()
  const key = input?.toLowerCase()
  // Kept with the input it is for, so a new check doesn't show the last one's
  const [reading, setReading] = useState<{
    key: string | undefined
    progress: OverpayProgress
  }>()
  const sentQuery = useQuery({
    queryKey: ['gas-fees-overpay-txs', key],
    queryFn:
      input === undefined
        ? skipToken
        : () => readSent(input, (progress) => setReading({ key, progress })),
    staleTime: STALE_MS,
    retry: false,
  })
  // Annotated: the query result's own type doesn't narrow by status
  const read: Read | undefined = sentQuery.data
  const sent = read?.status === 'sent' ? read : undefined
  const hours = sent ? hoursToRead(sent.txs) : []
  const hourlyQuery = useQuery({
    ...trpc.gasFees.overpayHourlyTips.queryOptions({ hours }),
    enabled: sent !== undefined,
    staleTime: STALE_MS,
    retry: false,
  })
  const hourly = hourlyQuery.data
  const compared = useMemo(
    () => sent && hourly && compareTips(sent.txs, hourly, tier),
    [sent, hourly, tier],
  )

  return {
    check: toCheck(),
    isFetching: sentQuery.isFetching || hourlyQuery.isFetching,
    retry: () => {
      if (sentQuery.isError) void sentQuery.refetch()
      else if (hourlyQuery.isError) void hourlyQuery.refetch()
    },
  }

  function toCheck(): OverpayCheck {
    if (input === undefined) return { status: 'idle' }
    if (sentQuery.isError || hourlyQuery.isError) return { status: 'error' }
    // Also before the first fetch, as on the server render of a shared link
    if (!read) {
      return {
        status: 'loading',
        progress:
          reading && reading.key === key
            ? reading.progress
            : { stage: 'reading', txs: [] },
      }
    }
    if (read.status !== 'sent') return read
    const { since, txs, more } = read
    if (!compared) {
      return { status: 'loading', progress: { stage: 'comparing', txs } }
    }
    return { status: 'checked', since, more, ...compared }
  }
}

async function readSent(
  input: string,
  onProgress: (progress: OverpayProgress) => void,
): Promise<Read> {
  let address = input
  if (!isAddress(input)) {
    onProgress({ stage: 'resolving', name: input })
    const resolved = await resolveEnsName(input)
    if (!resolved) return { status: 'notFound' }
    address = resolved
  }
  onProgress({ stage: 'reading', txs: [] })
  const since = UnixTime.now() - LOOKBACK_SECONDS
  const [isBlockProducer, sent] = await Promise.all([
    readIsBlockProducer(address),
    readSentTxs(address, since, (txs) => onProgress({ stage: 'reading', txs })),
  ])
  if (isBlockProducer) return { status: 'blockProducer' }
  return { status: 'sent', since, ...sent }
}
