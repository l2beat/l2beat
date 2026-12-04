import { type GasFeesTier, UnixTime } from '@l2beat/shared-pure'
import { skipToken, useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { useTRPC } from '~/trpc/React'
import {
  isAddress,
  readIsBlockProducer,
  readOwnBlocks,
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
import { GweiLookupError, isGweiName, resolveGweiName } from './utils/gweiNames'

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
  /** `source` is whose read failed: Blockscout's, the .gwei name lookup's, or ours of our estimates */
  | { status: 'error'; source: 'blockscout' | 'gweiName' | 'estimates' }
  | { status: 'notFound' }
  /** It produced more blocks than a check reads, so its transactions in them, which pay itself, can't be told apart */
  | { status: 'blockProducer' }
  | CheckedOverpay

interface Sent extends SentTxs {
  status: 'sent'
  since: number
  /** The blocks the address produced itself, among those its transactions are in */
  ownBlocks: ReadonlySet<number>
}

type Read = { status: 'notFound' } | { status: 'blockProducer' } | Sent

/**
 * One address's latest tips, from the past year, against our tip for `tier` at the time.
 * `input` is an address, or an ENS or .gwei name.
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
        : ({ signal }) =>
            readSent(input, signal, (progress) => {
              // A read that was stopped for a newer check has no loader to move
              if (!signal.aborted) setReading({ key, progress })
            }),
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
  // Only a read with transactions asks for estimates; without one the query is off and may still hold another check's error
  const estimatesFailed = sent !== undefined && hourlyQuery.isError
  const hourly = hourlyQuery.data
  const compared = useMemo(
    () => sent && hourly && compareTips(sent.txs, sent.ownBlocks, hourly, tier),
    [sent, hourly, tier],
  )

  return {
    check: toCheck(),
    isFetching: sentQuery.isFetching || hourlyQuery.isFetching,
    retry: () => {
      if (sentQuery.isError) void sentQuery.refetch()
      else if (estimatesFailed) void hourlyQuery.refetch()
    },
  }

  function toCheck(): OverpayCheck {
    if (input === undefined) return { status: 'idle' }
    if (sentQuery.isError) {
      const source =
        sentQuery.error instanceof GweiLookupError ? 'gweiName' : 'blockscout'
      return { status: 'error', source }
    }
    if (estimatesFailed) return { status: 'error', source: 'estimates' }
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
  signal: AbortSignal,
  onProgress: (progress: OverpayProgress) => void,
): Promise<Read> {
  let address = input
  if (!isAddress(input)) {
    onProgress({ stage: 'resolving', name: input })
    const resolved = isGweiName(input)
      ? await resolveGweiName(input, signal)
      : await resolveEnsName(input, signal)
    if (!resolved) return { status: 'notFound' }
    address = resolved
  }
  onProgress({ stage: 'reading', txs: [] })
  const since = UnixTime.now() - LOOKBACK_SECONDS
  const [isBlockProducer, sent] = await Promise.all([
    readIsBlockProducer(address, signal),
    readSentTxs(address, since, signal, (txs) =>
      onProgress({ stage: 'reading', txs }),
    ),
  ])
  const oldest = sent.txs.at(-1)
  const ownBlocks =
    isBlockProducer && oldest
      ? await readOwnBlocks(address, oldest.blockNumber, signal)
      : new Set<number>()
  if (!ownBlocks) return { status: 'blockProducer' }
  return { status: 'sent', since, ownBlocks, ...sent }
}
