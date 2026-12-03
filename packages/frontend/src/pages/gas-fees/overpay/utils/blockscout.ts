import { v } from '@l2beat/validate'
import { MAX_PAGES, MAX_TXS } from '../limits'
import type { SentTx } from './compareTips'

/**
 * Blockscout's public Ethereum API lists an address's transactions with each
 * block's base fee, so one call gives the tip each one paid. Our RPC can't
 * list transactions by address. Read in the reader's browser, so its rate
 * limit is each reader's own: from our server, every reader would share one.
 */
const BLOCKSCOUT = 'https://eth.blockscout.com/api/v2'
/** Blockscout's name service: ENS names on chain 1 */
const BENS = 'https://bens.services.blockscout.com/api/v1/1/domains'
const TIMEOUT_MS = 10_000

/** Any casing: unlike EthereumAddress, a mixed-case address isn't held to its checksum */
const ADDRESS = /^0x[0-9a-fA-F]{40}$/
/** An ENS name: labels and dots, ending in a top-level name. Not a pasted link. */
const ENS_NAME = /^[^\s./:?#@]+(\.[^\s./:?#@]+)+$/

const Hash = v.object({ hash: v.string() })
const EnsDomain = v.object({
  resolved_address: v.union([Hash, v.null()]).optional(),
})
const BlockscoutTx = v.object({
  hash: v.string(),
  block_number: v.union([v.number(), v.null()]),
  timestamp: v.union([v.string(), v.null()]),
  to: v.union([Hash, v.null()]),
  gas_price: v.union([v.string(), v.null()]),
  base_fee_per_gas: v.union([v.string(), v.null()]),
  gas_used: v.union([v.string(), v.null()]),
})
const PageParams = v.record(
  v.string(),
  v.union([v.string(), v.number(), v.null()]),
)
const TxPage = v.object({
  items: v.array(BlockscoutTx),
  next_page_params: v.union([PageParams, v.null()]),
})
const BlockPage = v.object({
  items: v.array(v.object({ height: v.number() })),
  next_page_params: v.union([PageParams, v.null()]),
})
const AddressInfo = v.object({
  has_validated_blocks: v.union([v.boolean(), v.null()]).optional(),
})

export interface SentTxs {
  txs: SentTx[]
  /** The read stopped at its limit with more to read, since `since` or older */
  more: boolean
}

export function isAddress(value: string): boolean {
  return ADDRESS.test(value)
}

/** What a check takes: an address, or an ENS name to resolve to one */
export function isAddressInput(value: string): boolean {
  return isAddress(value) || ENS_NAME.test(value)
}

/** The address an ENS name resolves to, undefined when it resolves to nothing */
export async function resolveEnsName(
  name: string,
  signal: AbortSignal,
): Promise<string | undefined> {
  // 400 is its answer to a name that can't be one
  const json = await getJson(
    `${BENS}/${encodeURIComponent(name)}`,
    signal,
    [400, 404],
  )
  if (json === undefined) return undefined
  return EnsDomain.parse(json).resolved_address?.hash
}

/** The address has produced blocks: its own transactions in them pay itself */
export async function readIsBlockProducer(
  address: string,
  signal: AbortSignal,
): Promise<boolean> {
  const json = await getJson(`${BLOCKSCOUT}/addresses/${address}`, signal)
  // Undefined for an address Blockscout has never seen
  return (
    json !== undefined && AddressInfo.parse(json).has_validated_blocks === true
  )
}

/**
 * The blocks the address produced, from `fromBlock` up. Undefined when it
 * produced more of them than one check reads.
 */
export async function readOwnBlocks(
  address: string,
  fromBlock: number,
  signal: AbortSignal,
): Promise<Set<number> | undefined> {
  const blocks = new Set<number>()
  let params: v.infer<typeof PageParams> | null = {}
  // Newest first, like the transactions
  for (let pages = 0; params && pages < MAX_PAGES; pages++) {
    const page = BlockPage.parse(
      await getJson(
        `${BLOCKSCOUT}/addresses/${address}/blocks-validated?${toQuery(params)}`,
        signal,
      ),
    )
    params = page.next_page_params
    for (const { height } of page.items) {
      if (height >= fromBlock) blocks.add(height)
      // Reached, so whatever the next page holds is older
      if (height <= fromBlock) return blocks
    }
  }
  return params === null ? blocks : undefined
}

/** Mined transactions the address sent, newest first, down to `since` */
export async function readSentTxs(
  address: string,
  since: number,
  signal: AbortSignal,
  /** Called with every transaction read so far, after each page */
  onPage: (txs: SentTx[]) => void,
): Promise<SentTxs> {
  const txs: SentTx[] = []
  let params: v.infer<typeof PageParams> | null = {}
  let reachedSince = false
  let full = false
  for (
    let pages = 0;
    params && !reachedSince && !full && pages < MAX_PAGES;
    pages++
  ) {
    const page = TxPage.parse(
      await getJson(
        `${BLOCKSCOUT}/addresses/${address}/transactions?${toQuery({ filter: 'from', ...params })}`,
        signal,
      ),
    )
    params = page.next_page_params
    for (const item of page.items) {
      // Before the tip is read: a pre-London transaction has none, and ends the read all the same
      if (item.timestamp !== null && toUnixSeconds(item.timestamp) < since) {
        reachedSince = true
        break
      }
      const tx = toSentTx(item)
      if (!tx) continue
      if (txs.length === MAX_TXS) {
        full = true
        break
      }
      txs.push(tx)
    }
    onPage([...txs])
  }
  return { txs, more: full || (params !== null && !reachedSince) }
}

function toSentTx(item: v.infer<typeof BlockscoutTx>): SentTx | undefined {
  // Pending, or pre-London without a base fee, so no tip to read
  if (
    item.block_number === null ||
    item.timestamp === null ||
    item.gas_price === null ||
    item.base_fee_per_gas === null ||
    item.gas_used === null
  ) {
    return undefined
  }
  const tipWei = BigInt(item.gas_price) - BigInt(item.base_fee_per_gas)
  return {
    hash: item.hash,
    blockNumber: item.block_number,
    timestamp: toUnixSeconds(item.timestamp),
    to: item.to?.hash ?? null,
    tipGwei: Number(tipWei) / 1e9,
    gasUsed: Number(item.gas_used),
  }
}

function toUnixSeconds(isoTime: string): number {
  return Math.floor(Date.parse(isoTime) / 1000)
}

/**
 * Undefined when Blockscout doesn't know what was asked for. `signal` stops
 * the read when the check it is for is no longer wanted.
 */
async function getJson(
  url: string,
  signal: AbortSignal,
  unknownStatuses: readonly number[] = [404],
): Promise<unknown> {
  // By hand: Safari before 17.4 has no AbortSignal.any to join the two with
  const controller = new AbortController()
  const stop = () => controller.abort(signal.reason)
  if (signal.aborted) stop()
  signal.addEventListener('abort', stop)
  const timeout = setTimeout(
    () => controller.abort(new DOMException('Timed out', 'TimeoutError')),
    TIMEOUT_MS,
  )
  try {
    const response = await fetch(url, {
      headers: { accept: 'application/json' },
      signal: controller.signal,
    })
    if (unknownStatuses.includes(response.status)) return undefined
    if (!response.ok) {
      throw new Error(`Blockscout responded ${response.status}`)
    }
    return await response.json()
  } finally {
    clearTimeout(timeout)
    signal.removeEventListener('abort', stop)
  }
}

function toQuery(params: v.infer<typeof PageParams>): string {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== null) query.set(key, String(value))
  }
  return query.toString()
}
