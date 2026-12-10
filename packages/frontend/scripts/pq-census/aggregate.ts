/**
 * Turns the scanned blocks into the census snapshot behind the activity chart
 * on /pqai.
 *
 *   PQ_CENSUS_RPC_URL=<node> pnpm tsx scripts/pq-census/aggregate.ts [--days 365]
 *
 * It uses the newest run of scanned chunks that has no gap, so a scan that is
 * still backfilling yields a smaller window rather than a wrong one. The daily
 * series counts only the UTC days the window covers in full.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { gunzipSync } from 'node:zlib'
import type {
  CensusDay,
  CensusSnapshot,
} from '../../src/pages/pqai/census/types'
import { type BlockRecord, CACHE_DIR, CHUNK_SIZE } from './scan'

/** What a precompile call verifies: the curve or scheme behind it. */
type Primitive =
  | 'secp256k1'
  | 'p256'
  | 'bn254'
  | 'kzg'
  | 'bls12381'
  | 'rsa'
  | 'ed25519'

const OUTPUT = path.join(__dirname, '../../src/pages/pqai/census/census.json')
/** First block of each UTC day, by date. Finalized history never changes. */
const DAY_STARTS = path.join(CACHE_DIR, '..', 'day-starts.json')
const DAY_SECONDS = 86_400
const BLOCKS_PER_DAY = 7200
/**
 * Transaction types whose sender signs with secp256k1, which is every type
 * mainnet accepts until frame transactions (EIP-8141). The script stops on any
 * other type: the scan has to tell how those are signed first.
 */
const CURVE_SIGNED_TYPES = new Set(['0x0', '0x1', '0x2', '0x3', '0x4'])

/** Moduli that tell which curve or scheme a modexp call works on. */
const MODULI: Record<string, Primitive> = {
  // BN254 base field and scalar field
  '30644e72e131a029b85045b68181585d97816a916871ca8d3c208c16d87cfd47': 'bn254',
  '30644e72e131a029b85045b68181585d2833e84879b9709143e1f593f0000001': 'bn254',
  // secp256k1 base field and group order
  fffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f: 'secp256k1',
  fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141: 'secp256k1',
  // P-256 base field and group order
  ffffffff00000001000000000000000000000000ffffffffffffffffffffffff: 'p256',
  ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551: 'p256',
  // ed25519 base field and group order
  '7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed': 'ed25519',
  '1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed': 'ed25519',
  // BLS12-381 base field and scalar field
  '1a0111ea397fe69a4b1ba7b6434bacd764774b84f38512bf6730d2a0f6b0f6241eabfffeb153ffffb9feffffffffaaab':
    'bls12381',
  '73eda753299d7d483339d80809a1d80553bda402fffe5bfeffffffff00000001':
    'bls12381',
}

/** RSA keys of 1024 bits and more; smaller moduli are other arithmetic. */
const RSA_MIN_MODULUS_BYTES = 128

function primitiveOf(record: (string | number)[]): Primitive | undefined {
  const precompile = record[0] as number
  if (precompile === 1) return 'secp256k1'
  if (precompile === 256) return 'p256'
  if (precompile >= 6 && precompile <= 8) return 'bn254'
  if (precompile === 10) return 'kzg'
  if (precompile >= 11 && precompile <= 17) return 'bls12381'
  if (precompile === 5) {
    const modulusLength = record[5] as number
    if (modulusLength >= RSA_MIN_MODULUS_BYTES) return 'rsa'
    const modulus = record[6] as string | undefined
    return modulus ? MODULI[modulus.replace(/^0+/, '')] : undefined
  }
  return undefined
}

async function main() {
  const rpcUrl = required('PQ_CENSUS_RPC_URL')
  const targetDays = Number(argValue('--days') ?? 365)

  const chunks = contiguousChunks(
    Math.ceil((targetDays * BLOCKS_PER_DAY) / CHUNK_SIZE),
  )
  if (chunks.length === 0) throw new Error('No scanned chunks, run scan.ts')
  const fromBlock = chunks[chunks.length - 1] as number
  const toBlock = (chunks[0] as number) + CHUNK_SIZE - 1
  const node = new Rpc(rpcUrl, `0x${toBlock.toString(16)}`)
  // The page says every transaction is signed with secp256k1, which holds for
  // types 0 to 4. Frame transactions (EIP-8141) need not be. The chunks don't
  // keep transaction types, so the window must end before any fork that could
  // add a type, and the newest block is checked as well.
  await assertNoUncheckedFork(await node.timestamp(toBlock))
  const newest = await node.call('eth_getBlockByNumber', [node.block, true])
  for (const tx of newest.transactions) {
    if (!CURVE_SIGNED_TYPES.has(tx.type)) {
      throw new Error(`Transaction type ${tx.type} in block ${toBlock}`)
    }
  }
  const days = await fullDays(node, fromBlock, toBlock)
  const daily: CensusDay[] = days.map((day) => ({
    date: day.date,
    transactions: 0,
    withPreQuantum: 0,
  }))

  let total = 0
  let withPreQuantum = 0
  for (const chunk of chunks) {
    for (const block of readChunk(chunk)) {
      const day = daily[dayOf(days, block.b)]
      total += block.n
      if (day) day.transactions += block.n
      for (const tx of block.x) {
        // A call that reverted (record[3] === 1) verified nothing.
        const verifies = tx.c.some(
          (record) => record[3] !== 1 && primitiveOf(record) !== undefined,
        )
        if (!verifies) continue
        withPreQuantum++
        if (day) day.withPreQuantum++
      }
    }
  }

  console.log(`${chunks.length} chunks, ${days.length} full days`)

  const snapshot: CensusSnapshot = {
    generatedAt: new Date().toISOString().slice(0, 10),
    coverage: {
      fromBlock,
      toBlock,
      fromTimestamp: await node.timestamp(fromBlock),
      toTimestamp: await node.timestamp(toBlock),
      targetDays,
      complete: chunks.length * CHUNK_SIZE >= targetDays * BLOCKS_PER_DAY,
    },
    transactions: { total, withPreQuantum },
    daily,
  }
  writeFileSync(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`)
  console.log(`wrote ${OUTPUT}`)
}

interface Day {
  date: string
  start: number
  end: number
}

/**
 * The UTC days that lie wholly inside the blocks, each with its first and last
 * block. A day's first block is the first whose timestamp reaches midnight,
 * found by binary search and cached.
 */
async function fullDays(
  node: Rpc,
  fromBlock: number,
  toBlock: number,
): Promise<Day[]> {
  const cache: Record<string, number> = existsSync(DAY_STARTS)
    ? JSON.parse(readFileSync(DAY_STARTS, 'utf8'))
    : {}
  const toTime = await node.timestamp(toBlock)
  const starts: { date: string; block: number }[] = []
  let lo = fromBlock
  for (
    let midnight =
      Math.ceil((await node.timestamp(fromBlock)) / DAY_SECONDS) * DAY_SECONDS;
    midnight <= toTime;
    midnight += DAY_SECONDS
  ) {
    const date = new Date(midnight * 1000).toISOString().slice(0, 10)
    let block = cache[date]
    if (block === undefined) {
      let hi = toBlock
      while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2)
        if ((await node.timestamp(mid)) >= midnight) hi = mid
        else lo = mid + 1
      }
      block = lo
      cache[date] = block
    }
    starts.push({ date, block })
    lo = block
  }
  writeFileSync(DAY_STARTS, `${JSON.stringify(cache, null, 2)}\n`)
  return starts.slice(0, -1).map((start, i) => ({
    date: start.date,
    start: start.block,
    end: (starts[i + 1] as { block: number }).block - 1,
  }))
}

/** Index of the day holding the block, or -1 outside them. */
function dayOf(days: Day[], block: number) {
  let lo = 0
  let hi = days.length - 1
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    const day = days[mid] as Day
    if (block < day.start) hi = mid - 1
    else if (block > day.end) lo = mid + 1
    else return mid
  }
  return -1
}

const MAINNET_GENESIS =
  'https://raw.githubusercontent.com/eth-clients/mainnet/main/metadata/genesis.json'
/**
 * Mainnet forks known to add no transaction type that isn't signed with
 * secp256k1. Blob-parameter-only forks (bpo1, bpo2, ...) change blob limits
 * alone. Frame transactions come with Hegotá, whose execution fork is Bogotá.
 */
const CHECKED_FORKS = new Set([
  'shanghaiTime',
  'cancunTime',
  'pragueTime',
  'osakaTime',
])

/** Stops when the window reaches a fork scheduled after these scripts were checked. */
async function assertNoUncheckedFork(toTimestamp: number) {
  const res = await fetch(MAINNET_GENESIS)
  if (!res.ok) throw new Error(`${MAINNET_GENESIS}: HTTP ${res.status}`)
  const { config } = (await res.json()) as { config: Record<string, unknown> }
  for (const [key, time] of Object.entries(config)) {
    if (!key.endsWith('Time') || typeof time !== 'number') continue
    if (CHECKED_FORKS.has(key) || /^bpo\d+Time$/.test(key)) continue
    if (time <= toTimestamp) {
      throw new Error(
        `The window reaches ${key.replace(/Time$/, '')}: check whether it adds transactions not signed with secp256k1, then add it to CHECKED_FORKS`,
      )
    }
  }
}

/**
 * Newest chunk first, stopping at the first missing one or once `limit`
 * chunks cover the window: a refresh adds newer chunks and keeps the old ones.
 */
function contiguousChunks(limit: number) {
  const present = new Set(
    readdirChunks().map((f) => Number(f.replace('.jsonl.gz', ''))),
  )
  const newest = Math.max(...present)
  const chunks: number[] = []
  for (
    let c = newest;
    present.has(c) && chunks.length < limit;
    c -= CHUNK_SIZE
  ) {
    chunks.push(c)
  }
  return chunks
}

function readdirChunks(): string[] {
  if (!existsSync(CACHE_DIR)) return []
  return readdirSync(CACHE_DIR).filter((f) => f.endsWith('.jsonl.gz'))
}

function readChunk(chunk: number): BlockRecord[] {
  const file = path.join(CACHE_DIR, `${chunk}.jsonl.gz`)
  return gunzipSync(readFileSync(file))
    .toString()
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line))
}

class Rpc {
  constructor(
    private readonly url: string,
    readonly block: string,
  ) {}

  // biome-ignore lint/suspicious/noExplicitAny: JSON-RPC results are untyped
  async call(method: string, params: unknown[]): Promise<any> {
    for (let attempt = 1; ; attempt++) {
      try {
        const res = await fetch(this.url, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
          signal: AbortSignal.timeout(60_000),
        })
        const body = await res.json()
        if (body.error) throw new RpcError(body.error)
        return body.result
      } catch (error) {
        if (error instanceof RpcError || attempt >= 5) throw error
        await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt))
      }
    }
  }

  private readonly timestamps = new Map<number, number>()

  async timestamp(block: number) {
    let time = this.timestamps.get(block)
    if (time === undefined) {
      const header = await this.call('eth_getBlockByNumber', [
        `0x${block.toString(16)}`,
        false,
      ])
      time = Number(header.timestamp)
      this.timestamps.set(block, time)
    }
    return time
  }
}

class RpcError extends Error {
  readonly code: number | undefined
  readonly data: unknown

  constructor(error: { code?: number; message?: string; data?: unknown }) {
    super(JSON.stringify(error))
    this.code = error.code
    this.data = error.data
  }
}

function required(name: string) {
  const value = process.env[name]
  if (!value) throw new Error(`Set ${name}`)
  return value
}

function argValue(name: string) {
  const i = process.argv.indexOf(name)
  return i === -1 ? undefined : process.argv[i + 1]
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
