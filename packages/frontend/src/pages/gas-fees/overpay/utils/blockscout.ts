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

/** Any casing: unlike EthereumAddress, a mixed-case address isn't held to its checksum */
const ADDRESS = /^0x[0-9a-fA-F]{40}$/
/** An ENS name: labels and dots, ending in a top-level name */
const ENS_NAME = /^[^\s.]+(\.[^\s.]+)+$/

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
const PageParams = v.record(
  v.string(),
  v.union([v.string(), v.number(), v.null()]),
)
const TxPage = v.object({
  items: v.array(BlockscoutTx),
  next_page_params: v.union([PageParams, v.null()]),
})
const AddressInfo = v.object({
  has_validated_blocks: v.union([v.boolean(), v.null()]).optional(),
})

export interface SentTxs {
  txs: SentTx[]
  /** The address sent more since `since` than one check reads */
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
): Promise<string | undefined> {
  const json = await getJson(`${BENS}/${encodeURIComponent(name)}`)
  if (json === undefined) return undefined
  return EnsDomain.parse(json).resolved_address?.hash
}

/** The address produced blocks: its own transactions in them pay itself */
export async function readIsBlockProducer(address: string): Promise<boolean> {
  const json = await getJson(`${BLOCKSCOUT}/addresses/${address}`)
  // Undefined for an address Blockscout has never seen
  return (
    json !== undefined && AddressInfo.parse(json).has_validated_blocks === true
  )
}

/** Mined transactions the address sent, newest first, down to `since` */
export async function readSentTxs(
  address: string,
  since: number,
  /** Called with every transaction read so far, after each page */
  onPage: (txs: SentTx[]) => void,
): Promise<SentTxs> {
  const txs: SentTx[] = []
  let params: v.infer<typeof PageParams> | null = {}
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
      if (!tx) continue
      if (tx.timestamp < since) {
        reachedSince = true
        break
      }
      txs.push(tx)
    }
    onPage([...txs])
  }
  return { txs, more: params !== null && !reachedSince }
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
    timestamp: Math.floor(Date.parse(item.timestamp) / 1000),
    to: item.to?.hash ?? null,
    tipGwei: Number(tipWei) / 1e9,
    gasUsed: Number(item.gas_used),
  }
}

/** Undefined when Blockscout doesn't know what was asked for */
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
