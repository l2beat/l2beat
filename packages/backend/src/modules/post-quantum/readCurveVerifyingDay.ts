import type { Logger } from '@l2beat/backend-tools'
import type { DuneQueryService, IRpcClient } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { v } from '@l2beat/validate'
import {
  type BlockFigures,
  countCurveVerifyingBlock,
} from './countCurveVerifyingBlock'
import {
  type CurveVerifyingDayQueryInput,
  getCurveVerifyingDayQuery,
  MAX_NODE_BLOCKS,
} from './getCurveVerifyingDayQuery'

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
  check_block_curve_verifying_transactions: v.union([v.number(), v.null()]),
  tx_types: v.union([v.array(v.string()), v.null()]),
})
export type CurveVerifyingRow = v.infer<typeof CurveVerifyingRow>

export interface CurveVerifyingDay {
  /** Whether the figures cover every block of the day with all its transactions and traces */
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
  const checkBlock = getCheckBlock(input)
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

  // Dune could change how it records traces, e.g. stop recording internal calls to precompiles, and every check above would still pass
  if (
    row.check_block_transactions !== null &&
    row.check_block_curve_verifying_transactions !== null
  ) {
    const onDune = {
      transactions: row.check_block_transactions,
      curveVerifyingTransactions: row.check_block_curve_verifying_transactions,
    }
    const onNode = countCurveVerifyingBlock(
      (await node.getBlockCallFrames(checkBlock)).map((trace) => trace.result),
    )
    if (
      onNode.transactions !== onDune.transactions ||
      onNode.curveVerifyingTransactions !== onDune.curveVerifyingTransactions
    ) {
      throw new Error('Curve verifying block differs on the node', {
        cause: {
          day: UnixTime.toYYYYMMDD(input.day),
          block: checkBlock,
          dune: onDune,
          node: onNode,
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
): Promise<{ figures: BlockFigures; unknownTxTypes: string[] }> {
  const [block, traces] = await Promise.all([
    node.getBlockWithTransactions(blockNumber),
    node.getBlockCallFrames(blockNumber),
  ])
  // The figures go into a day stored as complete with nothing else to check them.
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
  return {
    figures: countCurveVerifyingBlock(traces.map((trace) => trace.result)),
    unknownTxTypes: block.transactions
      .map((tx) =>
        tx.type === undefined ? 'none' : `0x${BigInt(tx.type).toString(16)}`,
      )
      .filter((type) => !KNOWN_NODE_TX_TYPES.has(type)),
  }
}
