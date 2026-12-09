/**
 * Records every call to a pre-quantum precompile made inside the EVM, block by
 * block, so the census can be rebuilt from raw observations.
 *
 *   PQ_CENSUS_RPC_URL=<archive node with debug_traceBlockByNumber> \
 *     pnpm tsx scripts/pq-census/scan.ts --days 30 [--concurrency 12]
 *
 * Set PQ_CENSUS_RPC_IP to connect to that address instead of resolving the
 * URL's host, for a node on your network behind a public hostname. TLS still
 * checks the hostname.
 *
 * Results land in `.cache/blocks/<first block>.jsonl.gz`, one file per chunk of
 * CHUNK_SIZE blocks and one line per block. A chunk that exists is skipped, so
 * an interrupted scan resumes where it stopped and a longer window only scans
 * the blocks it adds. Chunks are scanned newest first, so a partial scan always
 * covers the most recent blocks without gaps and later runs backfill older ones.
 */
import { existsSync, mkdirSync, renameSync, writeFileSync } from 'node:fs'
import http from 'node:http'
import https from 'node:https'
import { isIP } from 'node:net'
import path from 'node:path'
import { gzipSync } from 'node:zlib'

export const CHUNK_SIZE = 1000
export const CACHE_DIR = path.join(__dirname, '.cache', 'blocks')

export type CallRecord =
  | [number, string, string, 0 | 1, number]
  | [number, string, string, 0 | 1, number, number]
  | [number, string, string, 0 | 1, number, number, string]

export interface BlockRecord {
  /** Block number. */
  b: number
  /** Transactions in the block. */
  n: number
  /** Transactions that made at least one recorded call: hash, index, calls. */
  x: { h: string; i: number; c: CallRecord[] }[]
}

/** A frame of the node's native callTracer. */
interface CallFrame {
  type: string
  from: string
  to?: string
  input: string
  output?: string
  error?: string
  calls?: CallFrame[]
}

// biome-ignore lint/suspicious/noExplicitAny: JSON-RPC results are untyped
export type Rpc = (method: string, params: unknown[]) => Promise<any>

const BLOCKS_PER_DAY = 7200
// The node serves other things, so the scan waits while the node trails the
// chain by more than this.
const MAX_TIP_LAG_SECONDS = 60

async function main() {
  const rpcUrl = process.env.PQ_CENSUS_RPC_URL
  if (!rpcUrl) throw new Error('Set PQ_CENSUS_RPC_URL')
  const days = Number(argValue('--days') ?? 30)
  const concurrency = Number(argValue('--concurrency') ?? 12)
  const toArg = argValue('--to')
  const rpc = createRpc(rpcUrl, process.env.PQ_CENSUS_RPC_IP, concurrency)

  const head = toArg
    ? Number(toArg)
    : Number((await rpc('eth_getBlockByNumber', ['finalized', false])).number)
  const lastChunk = Math.floor(head / CHUNK_SIZE) * CHUNK_SIZE - CHUNK_SIZE
  const firstChunk =
    Math.floor((head - days * BLOCKS_PER_DAY) / CHUNK_SIZE) * CHUNK_SIZE
  mkdirSync(CACHE_DIR, { recursive: true })

  const todo: number[] = []
  for (let c = lastChunk; c >= firstChunk; c -= CHUNK_SIZE) {
    if (!existsSync(chunkPath(c))) todo.push(c)
  }
  console.log(
    `blocks ${firstChunk} to ${lastChunk + CHUNK_SIZE - 1}: ${todo.length} chunks to scan`,
  )

  const started = Date.now()
  for (const [done, chunk] of todo.entries()) {
    await waitForTip(rpc)
    const blocks = await scanChunk(rpc, chunk, concurrency)
    const file = chunkPath(chunk)
    writeFileSync(
      `${file}.tmp`,
      gzipSync(blocks.map((b) => JSON.stringify(b)).join('\n')),
    )
    renameSync(`${file}.tmp`, file)
    const rate = ((done + 1) * CHUNK_SIZE) / ((Date.now() - started) / 1000)
    const etaHours = ((todo.length - done - 1) * CHUNK_SIZE) / rate / 3600
    console.log(
      `chunk ${chunk} done, ${rate.toFixed(1)} blocks/s, ${etaHours.toFixed(1)}h left`,
    )
  }
}

async function scanChunk(rpc: Rpc, chunk: number, concurrency: number) {
  const results: BlockRecord[] = new Array(CHUNK_SIZE)
  let next = 0
  async function worker() {
    while (next < CHUNK_SIZE) {
      const i = next++
      results[i] = await traceBlock(rpc, chunk + i)
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))
  return results
}

export async function traceBlock(
  rpc: Rpc,
  block: number,
): Promise<BlockRecord> {
  const traces: { txHash: string; result: CallFrame }[] = await rpc(
    'debug_traceBlockByNumber',
    [`0x${block.toString(16)}`, { tracer: 'callTracer', timeout: '120s' }],
  )
  return {
    b: block,
    n: traces.length,
    x: traces.flatMap((t, i) => {
      const c = precompileCalls(t.result)
      return c.length > 0 ? [{ h: t.txHash, i, c }] : []
    }),
  }
}

/**
 * Keeps calls to ecrecover (0x01), modexp (0x05, its modulus tells RSA and
 * software curves apart), BN254 (0x06 to 0x08), KZG point evaluation (0x0a),
 * BLS12-381 (0x0b to 0x11) and P256VERIFY (0x100), made from inside the EVM, so
 * not the transaction's own call. The caller is the frame's `from`, which under
 * DELEGATECALL is the proxy, not the library.
 *
 * Each record is [precompile, caller, call type, reverted, output length] and,
 * for modexp, the modulus length and the modulus itself when it fits 64 bytes.
 */
function precompileCalls(transaction: CallFrame): CallRecord[] {
  const out: CallRecord[] = []
  const visit = (frame: CallFrame) => {
    const n = precompile(frame.to)
    if (n !== undefined) out.push(record(n, frame))
    frame.calls?.forEach(visit)
  }
  transaction.calls?.forEach(visit)
  return out
}

const PRECOMPILE_PREFIX = '0x'.padEnd(38, '0')

function precompile(to: string | undefined) {
  if (!to?.startsWith(PRECOMPILE_PREFIX)) return undefined
  const n = Number.parseInt(to.slice(38), 16)
  const tracked =
    n === 1 || (n >= 5 && n <= 8) || (n >= 10 && n <= 17) || n === 256
  return tracked ? n : undefined
}

function record(n: number, frame: CallFrame): CallRecord {
  const outputLength = frame.output ? (frame.output.length - 2) / 2 : 0
  const call: CallRecord = [
    n,
    frame.from.toLowerCase(),
    frame.type,
    frame.error ? 1 : 0,
    outputLength,
  ]
  if (n !== 5) return call
  // The input opens with the base, exponent and modulus lengths, 32 bytes each.
  const input = frame.input
  const baseLength = Number.parseInt(input.slice(58, 66), 16)
  const exponentLength = Number.parseInt(input.slice(122, 130), 16)
  const modulusLength = Number.parseInt(input.slice(186, 194), 16)
  if (!(modulusLength <= 64)) return [...call, modulusLength]
  const start = 194 + 2 * (baseLength + exponentLength)
  return [...call, modulusLength, input.slice(start, start + 2 * modulusLength)]
}

export async function waitForTip(rpc: Rpc) {
  for (;;) {
    const latest = await rpc('eth_getBlockByNumber', ['latest', false])
    const lag = Date.now() / 1000 - Number(latest.timestamp)
    if (lag <= MAX_TIP_LAG_SECONDS) return
    console.log(`node ${Math.round(lag)}s behind the chain, waiting`)
    await new Promise((r) => setTimeout(r, 30_000))
  }
}

export function createRpc(url: string, ip: string | undefined, sockets = 1) {
  const target = new URL(url)
  const client = target.protocol === 'https:' ? https : http
  const agent = new client.Agent({
    keepAlive: true,
    maxSockets: sockets + 1,
    lookup: ip
      ? (_host, options, callback) =>
          options.all
            ? callback(null, [{ address: ip, family: isIP(ip) }])
            : callback(null, ip, isIP(ip))
      : undefined,
  })
  const post = (body: string) =>
    new Promise<string>((resolve, reject) => {
      const req = client.request(
        target,
        {
          method: 'POST',
          agent,
          headers: { 'content-type': 'application/json' },
          timeout: 180_000,
        },
        (res) => {
          const chunks: Buffer[] = []
          res.on('data', (chunk: Buffer) => chunks.push(chunk))
          res.on('end', () => resolve(Buffer.concat(chunks).toString()))
          res.on('error', reject)
        },
      )
      req.on('timeout', () => req.destroy(new Error('RPC timed out')))
      req.on('error', reject)
      req.end(body)
    })

  return async (method: string, params: unknown[]) => {
    const body = JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })
    for (let attempt = 1; ; attempt++) {
      try {
        const response = JSON.parse(await post(body))
        if (response.error) throw new Error(JSON.stringify(response.error))
        return response.result
      } catch (error) {
        if (attempt >= 6) throw error
        await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt))
      }
    }
  }
}

function chunkPath(chunk: number) {
  return path.join(CACHE_DIR, `${chunk}.jsonl.gz`)
}

function argValue(name: string) {
  const i = process.argv.indexOf(name)
  return i === -1 ? undefined : process.argv[i + 1]
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
