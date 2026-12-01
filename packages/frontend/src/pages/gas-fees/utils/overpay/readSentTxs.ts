import { v } from '@l2beat/validate'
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
/** 50 transactions a page; 4 pages keep a check to a few seconds */
const MAX_PAGES = 4
export const MAX_TXS = MAX_PAGES * 50
const TIMEOUT_MS = 10_000

export const ADDRESS = /^0x[0-9a-fA-F]{40}$/

const Hash = v.object({ hash: v.string() })
const EnsDomain = v.object({
  resolved_address: v.union([Hash, v.null()]).optional(),
})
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
/**
 * The address an input names: itself when it's an address, or what an ENS
 * name resolves to, undefined when the name resolves to nothing
 */
export async function resolveAddress(
  input: string,
): Promise<string | undefined> {
  if (ADDRESS.test(input)) return input
  const json = await getJson(`${BENS}/${encodeURIComponent(input)}`)
  if (json === undefined) return undefined
  return EnsDomain.parse(json).resolved_address?.hash
}

export async function readSentTxs(
  address: string,
  since: number,
  /** Called with every transaction read so far, after each page */
  onPage?: (txs: SentTx[]) => void,
): Promise<SentTxs> {
  const infoJson = await getJson(`${BLOCKSCOUT}/addresses/${address}`)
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
      await getJson(`${BLOCKSCOUT}/addresses/${address}/transactions?${query}`),
    )
    params = page.next_page_params
    for (const item of page.items) {
      const tx = toSentTx(item, address)
      if (tx) txs.push(tx)
    }
    reachedSince = (txs.at(-1)?.timestamp ?? Number.POSITIVE_INFINITY) < since
    onPage?.(txs.filter((t) => t.timestamp >= since))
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

async function getJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (response.status === 404) return undefined
  if (!response.ok) {
    throw new Error(`Blockscout responded ${response.status}`)
  }
  return response.json()
}
