/**
 * Turns the scanned blocks into the census snapshot that /pq shows.
 *
 *   PQ_CENSUS_RPC_URL=<node> ETHERSCAN_API_KEY=<key> \
 *     pnpm tsx scripts/pq-census/aggregate.ts [--days 365]
 *
 * It uses the newest run of scanned chunks that has no gap, so a scan that is
 * still backfilling yields a smaller window rather than a wrong one. State
 * (code, proxy slots, balances) is read at the window's last block. The daily
 * series counts only the UTC days the window covers in full.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { gunzipSync } from 'node:zlib'
import type {
  CensusCallerRole,
  CensusContract,
  CensusDay,
  CensusPrimitive,
  CensusSnapshot,
} from '../../src/pages/pqai/census/types'
import { KEYS } from './keys'
import { type BlockRecord, CACHE_DIR, CHUNK_SIZE } from './scan'
import { EIP1967_IMPLEMENTATION_SLOT, upgradeability } from './upgradeability'

const OUTPUT = path.join(__dirname, '../../src/pages/pqai/census/census.json')
/** First block of each UTC day, by date. Finalized history never changes. */
const DAY_STARTS = path.join(CACHE_DIR, '..', 'day-starts.json')
const DAY_SECONDS = 86_400
const TOP_CONTRACTS = 50
const TOP_DELEGATES = 15
const BLOCKS_PER_DAY = 7200
/**
 * Transaction types whose sender signs with secp256k1, which is every type
 * mainnet accepts until frame transactions (EIP-8141). The script stops on any
 * other type: the scan has to tell how those are signed first.
 */
const CURVE_SIGNED_TYPES = new Set(['0x0', '0x1', '0x2', '0x3', '0x4'])

/** Moduli that tell which curve or scheme a modexp call works on. */
const MODULI: Record<string, CensusPrimitive> = {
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

function primitiveOf(record: (string | number)[]): CensusPrimitive | undefined {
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

// PUSH4 of validatePaymasterUserOp for EntryPoint v0.6 and v0.7.
const PAYMASTER_SELECTORS = ['63f465c77e', '6352b7512c']
interface CallerStats {
  transactions: number
  primitives: Set<CensusPrimitive>
}

async function main() {
  const rpcUrl = required('PQ_CENSUS_RPC_URL')
  const etherscanKey = required('ETHERSCAN_API_KEY')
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
  const byPrimitive = new Map<
    CensusPrimitive,
    { transactions: number; callers: Set<string> }
  >()
  const callers = new Map<string, CallerStats>()

  for (const chunk of chunks) {
    for (const block of readChunk(chunk)) {
      const day = daily[dayOf(days, block.b)]
      total += block.n
      if (day) day.transactions += block.n
      for (const tx of block.x) {
        const txPrimitives = new Set<CensusPrimitive>()
        const txCallers = new Map<string, Set<CensusPrimitive>>()
        for (const record of tx.c) {
          if (record[3] === 1) continue
          const primitive = primitiveOf(record)
          if (!primitive) continue
          txPrimitives.add(primitive)
          const set = txCallers.get(record[1]) ?? new Set()
          set.add(primitive)
          txCallers.set(record[1], set)
        }
        if (txPrimitives.size === 0) continue
        withPreQuantum++
        if (day) day.withPreQuantum++
        for (const primitive of txPrimitives) {
          const entry = byPrimitive.get(primitive) ?? {
            transactions: 0,
            callers: new Set<string>(),
          }
          entry.transactions++
          byPrimitive.set(primitive, entry)
        }
        for (const [caller, primitives] of txCallers) {
          const stats = callers.get(caller) ?? {
            transactions: 0,
            primitives: new Set<CensusPrimitive>(),
          }
          stats.transactions++
          for (const primitive of primitives) {
            stats.primitives.add(primitive)
            byPrimitive.get(primitive)?.callers.add(caller)
          }
          callers.set(caller, stats)
        }
      }
    }
  }

  console.log(
    `${chunks.length} chunks, ${days.length} full days, ${callers.size} callers, reading state at ${toBlock}`,
  )

  const roles = await classifyCallers(node, [...callers.keys()])
  const roleTotals = new Map<
    CensusCallerRole,
    { callers: number; transactions: number }
  >()
  const delegates = new Map<
    string,
    { accounts: number; transactions: number }
  >()
  for (const [address, stats] of callers) {
    const { role, delegate } = roles.get(address) ?? { role: 'contract' }
    const entry = roleTotals.get(role) ?? { callers: 0, transactions: 0 }
    entry.callers++
    entry.transactions += stats.transactions
    roleTotals.set(role, entry)
    if (delegate) {
      const d = delegates.get(delegate) ?? { accounts: 0, transactions: 0 }
      d.accounts++
      d.transactions += stats.transactions
      delegates.set(delegate, d)
    }
  }

  const etherscan = new Etherscan(etherscanKey)
  const topContracts: CensusContract[] = []
  const ranked = [...callers.entries()]
    .filter(([address]) => roles.get(address)?.role === 'contract')
    .sort((a, b) => b[1].transactions - a[1].transactions)
    .slice(0, TOP_CONTRACTS)
  for (const [address, stats] of ranked) {
    const source = await etherscan.contract(address)
    const implementationName =
      source.implementation &&
      (await etherscan.contract(source.implementation)).name
    const entry = KEYS[address]
    topContracts.push({
      address,
      name: entry?.name || implementationName || source.name || undefined,
      primitives: [...stats.primitives],
      transactions: stats.transactions,
      upgradeability: entry?.upgrade ?? (await upgradeability(node, address)),
      key: entry
        ? {
            holders: entry.holders,
            why: entry.why,
            project: entry.project,
            tx: entry.tx,
          }
        : { holders: [] },
    })
  }
  const unassessed = topContracts.filter((c) => c.key.holders.length === 0)
  if (unassessed.length > 0) {
    console.warn(
      `No entry in keys.ts for:\n${unassessed.map((c) => `  ${c.address} ${c.name ?? ''}`).join('\n')}`,
    )
  }
  const unknown = topContracts.filter(
    (c) => c.upgradeability.upgradeable === undefined,
  )
  if (unknown.length > 0) {
    console.warn(
      `Code that delegates, with no upgrade entry in keys.ts:\n${unknown.map((c) => `  ${c.address} ${c.name ?? ''}`).join('\n')}`,
    )
  }

  const topDelegates = []
  for (const [address, d] of [...delegates.entries()]
    .sort((a, b) => b[1].accounts - a[1].accounts)
    .slice(0, TOP_DELEGATES)) {
    const source = await etherscan.contract(address)
    topDelegates.push({ address, name: source.name || undefined, ...d })
  }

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
    primitives: [...byPrimitive.entries()]
      .map(([id, e]) => ({
        id,
        transactions: e.transactions,
        callers: e.callers.size,
      }))
      .sort((a, b) => b.transactions - a.transactions),
    callerRoles: [...roleTotals.entries()]
      .map(([role, e]) => ({ role, ...e }))
      .sort((a, b) => b.transactions - a.transactions),
    daily,
    topContracts,
    topDelegates,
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

async function classifyCallers(node: Rpc, addresses: string[]) {
  const roles = new Map<string, { role: CensusCallerRole; delegate?: string }>()
  await pool(addresses, 8, async (address) => {
    const code: string = await node.call('eth_getCode', [address, node.block])
    if (code === '0x') {
      // It had code when it called. A nonce above zero means an EOA that has
      // since removed its EIP-7702 delegation; a contract created and destroyed
      // in one transaction leaves nothing behind.
      const nonce = await node.call('eth_getTransactionCount', [
        address,
        node.block,
      ])
      roles.set(address, { role: BigInt(nonce) > 0n ? 'eip7702' : 'no-code' })
    } else if (code.startsWith('0xef0100')) {
      roles.set(address, {
        role: 'eip7702',
        delegate: `0x${code.slice(8, 48)}`,
      })
    } else if (await isMultisig(node, address)) {
      roles.set(address, { role: 'multisig' })
    } else if (
      (await isSmartAccount(node, address)) &&
      !(await isPaymaster(node, address, code))
    ) {
      roles.set(address, { role: 'smart-account' })
    } else {
      roles.set(address, { role: 'contract' })
    }
  })
  return roles
}

/** Safe-style: answers getThreshold() with 1..100 and getOwners() with a list. */
async function isMultisig(node: Rpc, address: string) {
  const threshold = await node.tryCall(address, '0xe75235b8')
  if (!threshold || threshold.length !== 66) return false
  const t = Number(BigInt(threshold))
  if (t < 1 || t > 100) return false
  const owners = await node.tryCall(address, '0xa0e67e2b')
  return owners !== undefined && owners.length > 130
}

/** ERC-4337 accounts expose the EntryPoint they trust through entryPoint(). */
async function isSmartAccount(node: Rpc, address: string) {
  const entryPoint = await node.tryCall(address, '0xb0d691fe')
  return (
    entryPoint !== undefined &&
    entryPoint.length === 66 &&
    BigInt(entryPoint) !== 0n &&
    BigInt(entryPoint) < 2n ** 160n
  )
}

/**
 * Paymasters also report an EntryPoint. They are told apart by the
 * validatePaymasterUserOp selector (EntryPoint v0.6 and v0.7) in their code or
 * their EIP-1967 implementation's.
 */
async function isPaymaster(node: Rpc, address: string, code: string) {
  const has = (c: string) => PAYMASTER_SELECTORS.some((s) => c.includes(s))
  if (has(code)) return true
  const slot: string = await node.call('eth_getStorageAt', [
    address,
    EIP1967_IMPLEMENTATION_SLOT,
    node.block,
  ])
  if (BigInt(slot) === 0n) return false
  const implementation = `0x${slot.slice(-40)}`
  return has(await node.call('eth_getCode', [implementation, node.block]))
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

  /**
   * eth_call that yields undefined when the call reverts or halts. Any other
   * error, such as a rate limit or a pruned state, is thrown, so a node's
   * failure can't pass for a contract's answer.
   */
  async tryCall(to: string, data: string): Promise<string | undefined> {
    try {
      const result: string = await this.call('eth_call', [
        { to, data },
        this.block,
      ])
      return result === '0x' ? undefined : result
    } catch (error) {
      if (error instanceof RpcError && error.isExecutionFailure()) {
        return undefined
      }
      throw error
    }
  }
}

/**
 * How nodes report a call that reverted or halted: code 3 for a revert, and
 * the EVM's error in the message for a halt (such as "EVM error:
 * InvalidFEOpcode" or "out of gas"), under a code that differs by client.
 */
const EXECUTION_FAILURE =
  /revert|invalid opcode|invalid instruction|bad instruction|out of gas|stack (?:underflow|overflow|limit)|invalid jump|bad jump|write protection|static call|return data out of bounds|VM execution error|EVM error/i

class RpcError extends Error {
  readonly code: number | undefined
  readonly data: unknown

  constructor(error: { code?: number; message?: string; data?: unknown }) {
    super(JSON.stringify(error))
    this.code = error.code
    this.data = error.data
  }

  isExecutionFailure() {
    return this.code === 3 || EXECUTION_FAILURE.test(this.message)
  }
}

class Etherscan {
  private last = 0
  constructor(private readonly key: string) {}

  async contract(address: string) {
    // The free tier allows a few calls per second.
    const wait = this.last + 250 - Date.now()
    if (wait > 0) await new Promise((r) => setTimeout(r, wait))
    this.last = Date.now()
    const url = `https://api.etherscan.io/v2/api?chainid=1&module=contract&action=getsourcecode&address=${address}&apikey=${this.key}`
    const body = (await (await fetch(url)).json()) as {
      result: { ContractName: string; Implementation: string }[]
    }
    const r = Array.isArray(body.result) ? body.result[0] : undefined
    return {
      name: r?.ContractName ?? '',
      implementation: r?.Implementation || undefined,
    }
  }
}

async function pool<T>(
  items: T[],
  concurrency: number,
  fn: (item: T) => Promise<void>,
) {
  let next = 0
  let done = 0
  async function worker() {
    while (next < items.length) {
      const item = items[next++] as T
      await fn(item)
      if (++done % 5000 === 0) console.log(`  ${done}/${items.length}`)
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))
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
