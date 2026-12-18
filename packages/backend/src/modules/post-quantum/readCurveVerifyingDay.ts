import type { Logger } from '@l2beat/backend-tools'
import type { DuneQueryService, IRpcClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import {
  type CurveVerifyingDayQueryInput,
  getCurveVerifyingDayQuery,
  MAX_NODE_BLOCKS,
} from './getCurveVerifyingDayQuery'
import { isCurveVerifyingTransaction } from './isCurveVerifyingTransaction'

interface BlockFigures {
  transactions: number
  curveVerifyingTransactions: number
}

export type CurveVerifyingDune = Pick<DuneQueryService, 'query'>
export type CurveVerifyingNode = Pick<
  IRpcClient,
  'getBlockCallFrames' | 'getBlockWithTransactions'
>

/**
 * Dune's names of the transaction types whose sender signs with secp256k1:
 * every type on mainnet until frame transactions (EIP-8141)
 */
const KNOWN_TX_TYPES = new Set([
  'Legacy',
  'AccessList',
  'DynamicFee',
  '3',
  'EIP-7702',
])
/** The same types as a node numbers them */
const KNOWN_NODE_TX_TYPES = new Set(['0x0', '0x1', '0x2', '0x3', '0x4'])

/** Block numbers of incomplete blocks kept for the log */
const INCOMPLETE_SAMPLE_SIZE = 10

const CurveVerifyingRow = v.object({
  blocks: v.number(),
  gas_mismatch_blocks: v.number(),
  roots_mismatch_blocks: v.number(),
  children_mismatch_blocks: v.number(),
  missing_blocks: v.union([v.array(v.number()), v.null()]),
  transactions: v.number(),
  curve_verifying_transactions: v.number(),
  check_block_transactions: v.union([v.number(), v.null()]),
  check_block: v.union([v.number(), v.null()]),
  check_block_hashes: v.union([v.array(v.string()), v.null()]),
  tx_types: v.union([v.array(v.string()), v.null()]),
})
export type CurveVerifyingRow = v.infer<typeof CurveVerifyingRow>

export interface CurveVerifyingDay {
  /** Whether every block passed the Dune checks or was read from the node */
  whole: boolean
  /** What Dune's check found */
  check: {
    blocks: number
    gasMismatchBlocks: number
    rootsMismatchBlocks: number
    childrenMismatchBlocks: number
    incompleteSample: number[]
  }
  figures: BlockFigures
  /** Transaction types of the day outside those known to be secp256k1-signed */
  unknownTxTypes: string[]
}

/**
 * Reads the day from Dune. With a node, the blocks Dune lacks, up to
 * `MAX_NODE_BLOCKS`, are read from it, and one block of the day is counted on
 * both to compare; a day with more is returned as Dune has it.
 */
export async function readCurveVerifyingDay(
  dune: CurveVerifyingDune,
  node: CurveVerifyingNode | undefined,
  logger: Logger,
  input: CurveVerifyingDayQueryInput,
): Promise<CurveVerifyingDay> {
  const checkBlock = node ? getCheckBlock(input) : undefined
  const rows = await dune.query(
    getCurveVerifyingDayQuery(input, checkBlock),
    'medium',
    v.array(CurveVerifyingRow),
  )
  const row = rows[0]
  if (rows.length !== 1 || row === undefined) {
    throw new Error('Curve verifying day malformed', {
      cause: { day: input.day },
    })
  }
  const fromDune = toCurveVerifyingDay(row)
  const missingBlocks = row.missing_blocks ?? []
  if (node === undefined || missingBlocks.length > MAX_NODE_BLOCKS) {
    return fromDune
  }

  // If every block needs repairing, there is nothing to compare.
  if (missingBlocks.length < input.lastBlock - input.firstBlock + 1) {
    const sample = row.check_block
    if (
      sample === null ||
      sample < input.firstBlock ||
      sample > input.lastBlock ||
      missingBlocks.includes(sample) ||
      row.check_block_transactions === null ||
      row.check_block_hashes === null
    ) {
      throw new Error('Invalid Dune sample block')
    }
    const onNode = await readNodeBlock(node, sample)
    const hashes = row.check_block_hashes
      .map((hash) => hash.toLowerCase())
      .sort()
    const nodeHashes = onNode.hashes.sort()
    if (
      onNode.figures.transactions !== row.check_block_transactions ||
      nodeHashes.length !== hashes.length ||
      nodeHashes.some((hash, i) => hash !== hashes[i])
    ) {
      throw new Error('Curve verifying block differs on the node', {
        cause: {
          day: UnixTime.toYYYYMMDD(input.day),
          block: sample,
          dune: {
            transactions: row.check_block_transactions,
            curveVerifyingTransactions: hashes.length,
          },
          node: onNode.figures,
          onlyOnDune: hashes.find((hash) => !nodeHashes.includes(hash)),
          onlyOnNode: nodeHashes.find((hash) => !hashes.includes(hash)),
        },
      })
    }
  }

  if (missingBlocks.length === 0) return fromDune
  logger.info('Reading blocks missing on Dune over RPC', {
    day: UnixTime.toYYYYMMDD(input.day),
    blocks: missingBlocks,
  })
  const figures = { ...fromDune.figures }
  const unknownTxTypes = new Set(fromDune.unknownTxTypes)
  // One at a time: a block's trace is about 1 MB
  for (const blockNumber of missingBlocks) {
    const block = await readNodeBlock(node, blockNumber)
    figures.transactions += block.figures.transactions
    figures.curveVerifyingTransactions +=
      block.figures.curveVerifyingTransactions
    for (const type of block.unknownTxTypes) unknownTxTypes.add(type)
  }
  return {
    ...fromDune,
    whole: true,
    figures,
    unknownTxTypes: [...unknownTxTypes],
  }
}

/** The block `firstBlock + (days since 1970 × 1009) mod blocks of the day`: about 3.4 hours later each day */
export function getCheckBlock(input: CurveVerifyingDayQueryInput): number {
  const blocks = input.lastBlock - input.firstBlock + 1
  return input.firstBlock + (((input.day / UnixTime.DAY) * 1009) % blocks)
}

export function toCurveVerifyingDay(row: CurveVerifyingRow): CurveVerifyingDay {
  const missingBlocks = row.missing_blocks ?? []
  return {
    whole: missingBlocks.length === 0,
    check: {
      blocks: row.blocks,
      gasMismatchBlocks: row.gas_mismatch_blocks,
      rootsMismatchBlocks: row.roots_mismatch_blocks,
      childrenMismatchBlocks: row.children_mismatch_blocks,
      incompleteSample: missingBlocks.slice(0, INCOMPLETE_SAMPLE_SIZE),
    },
    figures: {
      transactions: row.transactions,
      curveVerifyingTransactions: row.curve_verifying_transactions,
    },
    unknownTxTypes: (row.tx_types ?? []).filter(
      (type) => !KNOWN_TX_TYPES.has(type),
    ),
  }
}

async function readNodeBlock(
  node: CurveVerifyingNode,
  blockNumber: number,
): Promise<{
  figures: BlockFigures
  hashes: string[]
  unknownTxTypes: string[]
}> {
  const [block, traces] = await Promise.all([
    node.getBlockWithTransactions(blockNumber),
    node.getBlockCallFrames(blockNumber),
  ])
  // A node can answer with another block than the one asked for, and the two
  // calls can reach nodes on different forks: as many traces as transactions
  // would still pass, so each trace must name the transaction at its place
  if (
    block.number !== blockNumber ||
    traces.length !== block.transactions.length ||
    traces.some(
      (trace, i) =>
        trace.txHash === undefined ||
        trace.txHash.toLowerCase() !==
          block.transactions[i]?.hash.toLowerCase(),
    )
  ) {
    throw new Error('Node block is not the block asked for', {
      cause: {
        block: blockNumber,
        received: block.number,
        transactions: block.transactions.length,
        traces: traces.length,
      },
    })
  }
  const hashes = block.transactions
    .filter((_, i) => isCurveVerifyingTransaction(traces[i].result))
    .map((tx) => tx.hash.toLowerCase())
  return {
    figures: {
      transactions: traces.length,
      curveVerifyingTransactions: hashes.length,
    },
    hashes,
    unknownTxTypes: block.transactions
      .map((tx) =>
        tx.type === undefined ? 'none' : `0x${BigInt(tx.type).toString(16)}`,
      )
      .filter((type) => !KNOWN_NODE_TX_TYPES.has(type)),
  }
}
