/**
 * Measures how much ETH sits in accounts whose public key is already onchain.
 *
 *   PQ_CENSUS_RPC_URL=<Erigon archive node> \
 *     tsx scripts/pq-census/exposure.ts [--streams 4]
 *
 * PQ_CENSUS_RPC_IP works as in scan.ts.
 *
 * A key goes onchain with the first signature the chain records: sending a
 * transaction, or authorizing an EIP-7702 delegation. Both raise the account's
 * nonce. Walks every account at one finalized block with Erigon's
 * debug_accountRange and sorts it into:
 * - `sent`: no code and a nonce above zero;
 * - `delegated`: EIP-7702 delegated, so it has signed an authorization;
 * - `bunkerMode`: no code and nonce zero, so no signature onchain yet (the
 *   key can still have leaked through messages signed offchain);
 * - `contracts`: every other account with code, except the beacon deposit
 *   contract.
 *
 * Accounts are walked in 256 ranges by first address byte, saved one file per
 * range under `.cache/exposure/<block>/`, so an interrupted run resumes.
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import {
  EXPOSURE_CATEGORIES as CATEGORIES,
  type ExposureCategory as Category,
  type ExposureSnapshot,
} from '../../src/pages/pqai/census/types'
import { CACHE_DIR, createRpc, type Rpc, waitForTip } from './scan'

const OUTPUT = path.join(__dirname, '../../src/pages/pqai/census/exposure.json')
const RANGES_DIR = path.join(CACHE_DIR, '..', 'exposure')
const EMPTY_CODE_HASH =
  '0xc5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470'
/**
 * Left out: its balance is every deposit ever made (94M ETH in December 2026), which no
 * one can withdraw from it. Staked ETH lives on the beacon chain.
 */
const DEPOSIT_CONTRACT = '0x00000000219ab540356cbb839cbe05303d7705fa'
const PAGE_SIZE = 5000
const CHECK_BATCH = 2000
type Totals = Record<Category, { accounts: number; wei: string }>

/**
 * Takes 32-byte words holding addresses as calldata and returns one word per
 * address: 1 when its code starts with 0xef0100, an EIP-7702 delegation
 * (EIP-3541 keeps contracts from starting with 0xef), else 0.
 *
 *   i = 0
 *   loop: if i >= calldatasize goto end
 *         extcodecopy(calldataload(i), 0, 0, 3)
 *         mstore(32 + i, mload(0) >> 232 == 0xef0100)
 *         i += 32; goto loop
 *   end:  return(32, calldatasize)
 */
const DELEGATION_CHECKER =
  '0x5f5b803611156100275760035f5f83353c5f5160e81c62ef0100148160200152602001610001565b50366020f3'
const CHECKER_ADDRESS = '0x00000000000000000000000000000000000c0de1'

interface Account {
  address: string
  balance: string
  nonce: number
  codeHash: string
}

async function main() {
  const rpcUrl = process.env.PQ_CENSUS_RPC_URL
  if (!rpcUrl) throw new Error('Set PQ_CENSUS_RPC_URL')
  const streams = Number(argValue('--streams') ?? 4)
  const rpc = createRpc(rpcUrl, process.env.PQ_CENSUS_RPC_IP, streams * 2)

  const block = await pinnedBlock(rpc)
  const dir = path.join(RANGES_DIR, String(block.number))
  mkdirSync(dir, { recursive: true })
  const classifier = new Classifier(rpc, block.hex)

  const todo = Array.from({ length: 256 }, (_, i) => i).filter(
    (i) => !existsSync(rangePath(dir, i)),
  )
  console.log(`block ${block.number}: ${todo.length} of 256 ranges to walk`)
  const started = Date.now()
  let done = 0
  await Promise.all(
    Array.from({ length: streams }, async () => {
      for (;;) {
        const range = todo.shift()
        if (range === undefined) return
        await waitForTip(rpc)
        const totals = await walkRange(
          rpc,
          block.hex,
          `0x${hexByte(range)}${'00'.repeat(19)}`,
          BigInt(range + 1) << 152n,
          classifier,
        )
        writeAtomically(rangePath(dir, range), JSON.stringify(totals))
        done++
        const minutes = (Date.now() - started) / 60_000
        console.log(
          `range ${hexByte(range)} done, ${done}/${todo.length + done} in ${minutes.toFixed(1)} min`,
        )
      }
    }),
  )

  const sums = Object.fromEntries(
    CATEGORIES.map((c) => [c, { accounts: 0, wei: 0n }]),
  ) as Record<Category, { accounts: number; wei: bigint }>
  for (let range = 0; range < 256; range++) {
    const totals: Totals = JSON.parse(
      readFileSync(rangePath(dir, range), 'utf8'),
    )
    for (const c of CATEGORIES) {
      sums[c].accounts += totals[c].accounts
      sums[c].wei += BigInt(totals[c].wei)
    }
  }
  const snapshot: ExposureSnapshot = {
    measuredAt: new Date().toISOString().slice(0, 10),
    block: block.number,
    timestamp: block.timestamp,
    ...(Object.fromEntries(
      CATEGORIES.map((c) => [
        c,
        { accounts: sums[c].accounts, ether: toEther(sums[c].wei) },
      ]),
    ) as Pick<ExposureSnapshot, Category>),
  }
  writeFileSync(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`)
  console.log(snapshot)
}

/** The finalized block at the first run, kept so a resumed run reads the same state. */
async function pinnedBlock(rpc: Rpc) {
  const pin = path.join(RANGES_DIR, 'block.json')
  if (existsSync(pin)) {
    return JSON.parse(readFileSync(pin, 'utf8')) as {
      number: number
      hex: string
      timestamp: number
    }
  }
  const header = await rpc('eth_getBlockByNumber', ['finalized', false])
  const block = {
    number: Number(header.number),
    hex: header.number as string,
    timestamp: Number(header.timestamp),
  }
  mkdirSync(RANGES_DIR, { recursive: true })
  writeAtomically(pin, JSON.stringify(block))
  return block
}

/** Writes through a temporary file, so an interrupted run leaves no partial record to resume from. */
function writeAtomically(file: string, content: string) {
  writeFileSync(`${file}.tmp`, content)
  renameSync(`${file}.tmp`, file)
}

/** Sums the accounts from `start` up to, not including, address `stop`. */
export async function walkRange(
  rpc: Rpc,
  block: string,
  from: string,
  stop: bigint,
  classifier: Classifier,
): Promise<Totals> {
  const sums = Object.fromEntries(
    CATEGORIES.map((c) => [c, { accounts: 0, wei: 0n }]),
  ) as Record<Category, { accounts: number; wei: bigint }>
  let start = from
  for (;;) {
    const page = await rpc('debug_accountRange', [
      block,
      start,
      PAGE_SIZE,
      true,
      true,
      false,
    ])
    const inRange = (Object.values(page.accounts) as Account[]).filter(
      (a) => BigInt(a.address) < stop,
    )
    const accounts = inRange.filter(
      (a) => a.address.toLowerCase() !== DEPOSIT_CONTRACT,
    )
    await classifier.classify(accounts)
    for (const account of accounts) {
      const category = classifier.categoryOf(account)
      sums[category].accounts++
      sums[category].wei += BigInt(account.balance)
    }
    const pastStop = inRange.length < Object.keys(page.accounts).length
    if (!page.next || pastStop) break
    start = `0x${Buffer.from(page.next, 'base64').toString('hex')}`
  }
  return Object.fromEntries(
    CATEGORIES.map((c) => [
      c,
      { accounts: sums[c].accounts, wei: sums[c].wei.toString() },
    ]),
  ) as Totals
}

/** Remembers, per code hash, whether that code is an EIP-7702 delegation. */
export class Classifier {
  private readonly delegation = new Map<string, boolean>()

  constructor(
    private readonly rpc: Rpc,
    private readonly block: string,
  ) {}

  async classify(accounts: Account[]) {
    const unknown = new Map<string, string>()
    for (const a of accounts) {
      if (a.codeHash !== EMPTY_CODE_HASH && !this.delegation.has(a.codeHash)) {
        unknown.set(a.codeHash, a.address)
      }
    }
    const entries = [...unknown]
    for (let i = 0; i < entries.length; i += CHECK_BATCH) {
      const batch = entries.slice(i, i + CHECK_BATCH)
      const flags = await this.check(batch.map(([, address]) => address))
      batch.forEach(([hash], j) => this.delegation.set(hash, flags[j] === true))
    }
  }

  categoryOf(account: Account): Category {
    if (account.codeHash === EMPTY_CODE_HASH) {
      return account.nonce > 0 ? 'sent' : 'bunkerMode'
    }
    return this.delegation.get(account.codeHash) ? 'delegated' : 'contracts'
  }

  async check(addresses: string[]): Promise<boolean[]> {
    const data = `0x${addresses.map((a) => a.slice(2).toLowerCase().padStart(64, '0')).join('')}`
    const result: string = await this.rpc('eth_call', [
      { to: CHECKER_ADDRESS, data, gas: '0x1c9c380' },
      this.block,
      { [CHECKER_ADDRESS]: { code: DELEGATION_CHECKER } },
    ])
    return addresses.map((_, i) =>
      result.slice(2 + i * 64, 2 + (i + 1) * 64).endsWith('1'),
    )
  }
}

function toEther(wei: bigint) {
  return Number(wei / 10n ** 18n)
}

function hexByte(n: number) {
  return n.toString(16).padStart(2, '0')
}

function rangePath(dir: string, range: number) {
  return path.join(dir, `${hexByte(range)}.json`)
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
