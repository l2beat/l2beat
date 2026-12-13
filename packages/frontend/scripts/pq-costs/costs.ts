/**
 * Computes what a post-quantum signature costs, for /pqai.
 *
 *   PQ_CENSUS_RPC_URL=<any mainnet RPC> tsx scripts/pq-costs/costs.ts
 *
 * PQ_CENSUS_RPC_IP works as in ../pq-census/scan.ts.
 *
 * The gas of a plain ETH transfer today is measured on mainnet, at the latest
 * finalized block. The post-quantum figures follow the drafts pinned below.
 * When a draft changes, update its constants and its pin.
 */
import { writeFileSync } from 'node:fs'
import path from 'node:path'
import type { CostsSnapshot } from '../../src/pages/pqai/costs/types'
import { createRpc, type Rpc } from '../pq-census/scan'

const OUTPUT = path.join(__dirname, '../../src/pages/pqai/costs/costs.json')

// leanSPHINCS parameters, from formal/Scheme/Spec.lean in
// ethereum/lean-sphincs at e03316dff00781c6e11a9ddaba15d3f6b63a87d5, the
// implementation EIP-8141 pins.
const HASH_BYTES = 18
const FORS_TREES = 16
const FORS_HEIGHT = 10
const WOTS_CHAINS = 36
const COUNTER_BYTES = 4
const LAYER_HEIGHTS = [18, 5, 5]

// v, r and s.
const SECP256K1_SIGNATURE_BYTES = 65

// EIP-8141 at ethereum/EIPs 2a8d5a46622e01fe04eb602965c33fdd1cc6d57f, the pin
// of src/pages/pqai/content/eip8141.ts.
const FRAME_TX_INTRINSIC_COST = 12_000
const FRAME_TX_PER_FRAME_COST = 475
const TX_VALUE_COST = 6_000
const STANDARD_TOKEN_COST = 4
const FLOOR_GAS_PER_BYTE = 64
const NONZERO_BYTE_TOKENS = 4
const LEANSPHINCS_PUBLIC_KEY_SIZE = 36
const LEANSPHINCS_SIGNATURE_SIZE = 5_646
const LEANSPHINCS_VERIFICATION_GAS = 21_200
// A proof frame's data: the claim's key and msg, then the proof (pk || sig).
const CLAIM_BYTES = 64
// The key is keccak256(pk), taken to have no zero bytes, and a zero msg stands
// for the transaction's signature hash.
const CLAIM_ZERO_BYTES = 32
// The public mempool's cap on the validation prefix's execution limits, proof
// frames included.
const MAX_VERIFY_GAS = 100_000
// EIP-2929, as repriced by EIP-8038 (ethereum/EIPs b0c9c52b789d0fd7fcc44896456b43daa67b8ca5)
// in Glamsterdam. Only the sender starts
// warm, and frame targets are charged on entry.
const WARM_ACCESS = 100
const COLD_ACCOUNT_ACCESS = 3_000

// The gas limit Sepolia schedules for Glamsterdam (EIP-8261), in
// eth-clients/sepolia metadata/config.yaml at 237ad0dcfa4b93921fbfb178b2317b52d3c3e767.
// Mainnet schedules none yet: once it does, the script stops until this is
// that schedule's latest limit.
const GAS_LIMIT = 200_000_000
const MAINNET_CONFIG =
  'https://raw.githubusercontent.com/eth-clients/mainnet/main/metadata/config.yaml'
// EIP-1559. The base fee rises while blocks run above the target, so the
// target is what blocks hold over time. Glamsterdam keeps the multiplier
// (EIP-8037 only changes which gas counts toward it).
const ELASTICITY_MULTIPLIER = 2
const GAS_TARGET = GAS_LIMIT / ELASTICITY_MULTIPLIER

/**
 * A minimal leanSPHINCS account's check, which approves when the transaction
 * proves (LEANSPHINCS_VERIFIER, its key, the signature hash), the key held in
 * its code. Gas per EIP-8141 (TXPARAM 2, HASCLAIM 3, APPROVE nothing beyond
 * memory) and the usual opcode costs. A real wallet's check costs more.
 */
const MINIMAL_CHECK: [opcode: string, gas: number][] = [
  ['PUSH1 SIG_HASH', 3],
  ['TXPARAM', 2],
  ['PUSH32 key', 3],
  ['PUSH2 verifier', 3],
  ['HASCLAIM', 3],
  ['PUSH1 ok', 3],
  ['JUMPI', 10],
  ['JUMPDEST', 1],
  ['PUSH1 3', 3],
  ['PUSH0', 2],
  ['PUSH0', 2],
  ['APPROVE', 0],
]

// EIP-7934: 10 MiB less a 2 MiB margin.
const MAX_RLP_BLOCK_SIZE = 8 * 1024 * 1024

const MIN_TRANSFERS_SAMPLED = 10

async function main() {
  const rpcUrl = process.env.PQ_CENSUS_RPC_URL
  if (!rpcUrl) throw new Error('Set PQ_CENSUS_RPC_URL')
  const rpc = createRpc(rpcUrl, process.env.PQ_CENSUS_RPC_IP)

  // A FORS opening per tree (a secret and its path), and per layer a counter,
  // the WOTS+C chain values and the path, after the randomizer.
  const leanSphincsBytes =
    HASH_BYTES +
    FORS_TREES * (HASH_BYTES + FORS_HEIGHT * HASH_BYTES) +
    LAYER_HEIGHTS.reduce(
      (sum, height) =>
        sum + COUNTER_BYTES + WOTS_CHAINS * HASH_BYTES + height * HASH_BYTES,
      0,
    )
  if (leanSphincsBytes !== LEANSPHINCS_SIGNATURE_SIZE) {
    throw new Error(
      `Parameters give ${leanSphincsBytes} B, EIP-8141 says ${LEANSPHINCS_SIGNATURE_SIZE}`,
    )
  }

  // The fewest frames a transfer from a leanSPHINCS account takes: a proof
  // frame with its public key and signature, a VERIFY frame in which the
  // account approves, and a SENDER frame carrying 1 ETH to an existing address
  // with no code. A transaction pays the larger of its standard gas and its
  // floor gas (EIP-8141 prices all RLP-encoded frame bytes at 64 gas/byte).
  const proofPayloadBytes = LEANSPHINCS_PUBLIC_KEY_SIZE + leanSphincsBytes
  const proofFrameDataBytes = CLAIM_BYTES + proofPayloadBytes
  const overhead =
    FRAME_TX_INTRINSIC_COST + 3 * FRAME_TX_PER_FRAME_COST + TX_VALUE_COST
  // Proof bytes are priced as non-zero, whatever they hold.
  const dataTokens =
    (CLAIM_BYTES - CLAIM_ZERO_BYTES) * NONZERO_BYTE_TOKENS +
    CLAIM_ZERO_BYTES +
    proofPayloadBytes * NONZERO_BYTE_TOKENS
  const checkGas = MINIMAL_CHECK.reduce((sum, [, gas]) => sum + gas, 0)
  // A proof frame pays its whole limit: the verifier's cost and its access,
  // warm since protocol verifiers start in the frame's access set.
  const proofFrameGas = WARM_ACCESS + LEANSPHINCS_VERIFICATION_GAS
  const verifyFrameGas = WARM_ACCESS + checkGas
  const validationGas = proofFrameGas + verifyFrameGas
  const standardGas =
    overhead +
    STANDARD_TOKEN_COST * dataTokens +
    validationGas +
    COLD_ACCOUNT_ACCESS

  const proofFrameRlpBytes = rlpFrameLength({
    mode: 3,
    flags: 0,
    hasTarget: true,
    executionLimit: proofFrameGas,
    stateLimit: 0,
    valueWei: 0n,
    dataLength: proofFrameDataBytes,
  })
  const senderFrameRlpBytes = rlpFrameLength({
    mode: 2,
    flags: 0,
    hasTarget: true,
    executionLimit: COLD_ACCOUNT_ACCESS,
    stateLimit: 0,
    valueWei: 10n ** 18n,
    dataLength: 0,
  })
  const verifyFrameRlpBytes = rlpFrameLength({
    mode: 1,
    flags: 3,
    hasTarget: false,
    executionLimit: verifyFrameGas,
    stateLimit: 0,
    valueWei: 0n,
    dataLength: 0,
  })
  const otherFramesRlpBytes = verifyFrameRlpBytes + senderFrameRlpBytes
  const proofFrameFloorGas = proofFrameRlpBytes * FLOOR_GAS_PER_BYTE
  const otherFramesFloorGas = otherFramesRlpBytes * FLOOR_GAS_PER_BYTE
  const signatureGas = proofFrameFloorGas
  const floorGas =
    FRAME_TX_INTRINSIC_COST + proofFrameFloorGas + otherFramesFloorGas
  const terms = [
    { label: 'Frame transaction base cost', gas: FRAME_TX_INTRINSIC_COST },
    {
      label: `Proof frame, ${proofFrameRlpBytes.toLocaleString('en-US')} RLP bytes at the floor`,
      gas: proofFrameFloorGas,
    },
    {
      label: `Verify and sender frames, ${otherFramesRlpBytes.toLocaleString('en-US')} RLP bytes at the floor`,
      gas: otherFramesFloorGas,
    },
  ]
  if (standardGas > floorGas) {
    throw new Error(`The standard gas (${standardGas}) sets the charge`)
  }
  const total = floorGas
  if (
    Math.floor(
      MAX_RLP_BLOCK_SIZE / (proofFrameRlpBytes + otherFramesRlpBytes),
    ) <
    GAS_LIMIT / total
  ) {
    throw new Error('Block size, not gas, limits transfers per block')
  }
  // With the account's check at the mempool cap: raising VERIFY's execution
  // limit increases its RLP byte length, which raises the floor slightly too.
  const maxVerifyFrameRlpBytes = rlpFrameLength({
    mode: 1,
    flags: 3,
    hasTarget: false,
    executionLimit: MAX_VERIFY_GAS - proofFrameGas,
    stateLimit: 0,
    valueWei: 0n,
    dataLength: 0,
  })
  const maxFloorGas =
    FRAME_TX_INTRINSIC_COST +
    (proofFrameRlpBytes + maxVerifyFrameRlpBytes + senderFrameRlpBytes) *
      FLOOR_GAS_PER_BYTE
  const maxStandard = standardGas - validationGas + MAX_VERIFY_GAS
  const maxInMempool = Math.max(maxFloorGas, maxStandard)

  const mainnetResponse = await fetch(MAINNET_CONFIG)
  if (!mainnetResponse.ok) {
    throw new Error(`${MAINNET_CONFIG}: HTTP ${mainnetResponse.status}`)
  }
  const scheduled = scheduledGasLimit(await mainnetResponse.text())
  if (scheduled !== undefined && scheduled !== GAS_LIMIT) {
    throw new Error(
      `${MAINNET_CONFIG} schedules a gas limit of ${scheduled}: set GAS_LIMIT to it`,
    )
  }

  const block = await rpc('eth_getBlockByNumber', ['finalized', true])
  const transfer = await measurePlainTransfer(rpc, block)

  const snapshot: CostsSnapshot = {
    measuredAt: new Date().toISOString().slice(0, 10),
    block: Number(block.number),
    gasTarget: GAS_TARGET,
    plainTransfer: transfer,
    signatureBytes: {
      secp256k1: SECP256K1_SIGNATURE_BYTES,
      leanSphincs: leanSphincsBytes,
    },
    pqTransfer: {
      total,
      standardGas,
      verificationGas: LEANSPHINCS_VERIFICATION_GAS,
      maxInMempool,
      signatureGas,
      terms,
    },
    transfersPerBlock: {
      today: Math.floor(GAS_TARGET / transfer.gas),
      postQuantum: Math.floor(GAS_TARGET / total),
    },
  }
  writeFileSync(OUTPUT, `${JSON.stringify(snapshot, null, 2)}\n`)
  console.log(snapshot)
}

function rlpUintLength(value: bigint): number {
  if (value === 0n) return 1
  if (value < 128n) return 1
  const hex = value.toString(16)
  const byteLen = Math.ceil(hex.length / 2)
  return 1 + byteLen
}

function rlpBytesLength(byteLen: number): number {
  if (byteLen === 0) return 1
  if (byteLen <= 55) return 1 + byteLen
  const lenBytes = Math.ceil(byteLen.toString(16).length / 2)
  return 1 + lenBytes + byteLen
}

function rlpListLength(payloadBytes: number): number {
  if (payloadBytes <= 55) return 1 + payloadBytes
  const lenBytes = Math.ceil(payloadBytes.toString(16).length / 2)
  return 1 + lenBytes + payloadBytes
}

/** Exact RLP byte length of [mode, flags, target, [execution, state], value, data]. */
function rlpFrameLength(frame: {
  mode: number
  flags: number
  hasTarget: boolean
  executionLimit: number
  stateLimit: number
  valueWei: bigint
  dataLength: number
}): number {
  const limitsPayload =
    rlpUintLength(BigInt(frame.executionLimit)) +
    rlpUintLength(BigInt(frame.stateLimit))
  const framePayload =
    rlpUintLength(BigInt(frame.mode)) +
    rlpUintLength(BigInt(frame.flags)) +
    (frame.hasTarget ? rlpBytesLength(20) : 1) +
    rlpListLength(limitsPayload) +
    rlpUintLength(frame.valueWei) +
    rlpBytesLength(frame.dataLength)
  return rlpListLength(framePayload)
}

/**
 * The latest limit in a config.yaml's GAS_LIMIT_SCHEDULE, as Sepolia's lists
 * them, or undefined when it has none.
 */
function scheduledGasLimit(config: string): number | undefined {
  const schedule = config.match(/^GAS_LIMIT_SCHEDULE:\s*\n((?:[ \t-].*\n?)*)/m)
  if (!schedule) return undefined
  const limits = [...(schedule[1] ?? '').matchAll(/GAS_LIMIT:\s*(\d+)/g)]
  const latest = limits.at(-1)?.[1]
  if (latest === undefined) {
    throw new Error('GAS_LIMIT_SCHEDULE lists no GAS_LIMIT')
  }
  return Number(latest)
}

/**
 * The most common gas used by the block's plain ETH transfers: legacy, access
 * list or EIP-1559 transactions with no data and no access list, to an
 * address without code.
 */
async function measurePlainTransfer(
  rpc: Rpc,
  // biome-ignore lint/suspicious/noExplicitAny: JSON-RPC results are untyped
  block: any,
): Promise<{ gas: number; sampled: number }> {
  const counts = new Map<number, number>()
  for (const tx of block.transactions) {
    if (!['0x0', '0x1', '0x2'].includes(tx.type)) continue
    if (tx.input !== '0x' || !tx.to || tx.accessList?.length) continue
    const code = await rpc('eth_getCode', [tx.to, block.number])
    if (code !== '0x') continue
    const receipt = await rpc('eth_getTransactionReceipt', [tx.hash])
    const gas = Number(receipt.gasUsed)
    counts.set(gas, (counts.get(gas) ?? 0) + 1)
  }
  const sampled = [...counts.values()].reduce((a, b) => a + b, 0)
  if (sampled < MIN_TRANSFERS_SAMPLED) {
    throw new Error(`Only ${sampled} plain transfers in ${block.number}, rerun`)
  }
  const [gas] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] as [
    number,
    number,
  ]
  return { gas, sampled }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
