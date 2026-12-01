import { v } from '@l2beat/validate'
import type { SentTx } from './compareTips'

/**
 * Blockscout's public Ethereum API lists an address's transactions with each
 * block's base fee, so one call gives the tip each one paid. Our RPC can't
 * list transactions by address. Queried from our server, so Blockscout sees
 * our server and not the reader's IP next to their address.
 */
const BLOCKSCOUT = 'https://eth.blockscout.com/api/v2'
/** 50 transactions a page; 4 pages keep a lookup to a few seconds */
const MAX_PAGES = 4
const TIMEOUT_MS = 10_000

const Hash = v.object({ hash: v.string() })
const BlockscoutTx = v.object({
  hash: v.string(),
  block_number: v.union([v.number(), v.null()]),
  timestamp: v.union([v.string(), v.null()]),
  from: Hash,
  to: v.union([Hash, v.null()]),
  gas_price: v.union([v.string(), v.null()]),
  base_fee_per_gas: v.union([v.string(), v.null()]),
  gas_used: v.union([v.string(), v.null()]),
})
const TxPage = v.object({
  items: v.array(BlockscoutTx),
  next_page_params: v.union([
    v.record(v.string(), v.union([v.string(), v.number(), v.null()])),
    v.null(),
  ]),
})
const AddressInfo = v.object({
  has_validated_blocks: v.union([v.boolean(), v.null()]).optional(),
})

export interface SentTxs {
  txs: SentTx[]
  /** The address sent more than we read, or older ones before `since` weren't read */
  more: boolean
  /** The address produced blocks: its own transactions in them pay itself */
  isBlockProducer: boolean
}

/** Mined transactions the address sent, newest first, down to `since` */
export async function readSentTxs(
  address: string,
  since: number,
): Promise<SentTxs> {
  const infoJson = await getJson(`/addresses/${address}`)
  // An address that never sent or received anything
  if (infoJson === undefined) {
    return { txs: [], more: false, isBlockProducer: false }
  }
  const info = AddressInfo.parse(infoJson)
  const txs: SentTx[] = []
  let params: Record<string, string | number | null> | null = {}
  let reachedSince = false
  for (let pages = 0; params && !reachedSince && pages < MAX_PAGES; pages++) {
    const query = new URLSearchParams({ filter: 'from' })
    for (const [key, value] of Object.entries(params)) {
      if (value !== null) query.set(key, String(value))
    }
    const page = TxPage.parse(
      await getJson(`/addresses/${address}/transactions?${query}`),
    )
    params = page.next_page_params
    for (const item of page.items) {
      const tx = toSentTx(item, address)
      if (tx) txs.push(tx)
    }
    reachedSince = (txs.at(-1)?.timestamp ?? Number.POSITIVE_INFINITY) < since
  }
  return {
    txs: txs.filter((t) => t.timestamp >= since),
    more: params !== null && !reachedSince,
    isBlockProducer: info.has_validated_blocks === true,
  }
}

function toSentTx(
  item: v.infer<typeof BlockscoutTx>,
  address: string,
): SentTx | undefined {
  // Pending, or pre-London without a base fee, so no tip to read
  if (
    item.block_number === null ||
    item.timestamp === null ||
    item.gas_price === null ||
    item.base_fee_per_gas === null ||
    item.gas_used === null ||
    item.from.hash.toLowerCase() !== address.toLowerCase()
  ) {
    return undefined
  }
  const tipWei = BigInt(item.gas_price) - BigInt(item.base_fee_per_gas)
  return {
    hash: item.hash,
    blockNumber: item.block_number,
    timestamp: Math.floor(Date.parse(item.timestamp) / 1000),
    to: item.to?.hash ?? null,
    tipGwei: Number(tipWei) / 1e9,
    gasUsed: Number(item.gas_used),
  }
}

async function getJson(path: string): Promise<unknown> {
  const response = await fetch(`${BLOCKSCOUT}${path}`, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (response.status === 404) return undefined
  if (!response.ok) {
    throw new Error(`Blockscout responded ${response.status}`)
  }
  return response.json()
}
