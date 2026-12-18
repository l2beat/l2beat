import { Logger } from '@l2beat/backend-tools'
import type { EVMBlockWithTransactions, RpcCallFrame } from '@l2beat/shared'
import { UnixTime } from '@l2beat/shared-pure'
import { expect, mockFn, mockObject } from 'earl'
import { MAX_NODE_BLOCKS } from './getCurveVerifyingDayQuery'
import {
  type CurveVerifyingDune,
  type CurveVerifyingNode,
  type CurveVerifyingRow,
  getCheckBlock,
  readCurveVerifyingDay,
  toCurveVerifyingDay,
} from './readCurveVerifyingDay'

const DAY = UnixTime.fromDate(new Date('2026-11-13T00:00:00Z'))
const INPUT = { day: DAY, firstBlock: 100, lastBlock: 102 }
const CHECK_BLOCK = getCheckBlock(INPUT)
const OTHER_BLOCK = CHECK_BLOCK === 102 ? 100 : 102

describe(readCurveVerifyingDay.name, () => {
  it('without a node, returns the day as Dune has it', async () => {
    const dune = mockDune({ missing_blocks: [OTHER_BLOCK] })

    const day = await readCurveVerifyingDay(
      dune,
      undefined,
      Logger.SILENT,
      INPUT,
    )

    expect(day.whole).toEqual(false)
    expect(day.figures).toEqual(DUNE_FIGURES)
  })

  it('reads the blocks Dune lacks from the node and adds them', async () => {
    const node = mockNode()

    const day = await readCurveVerifyingDay(
      mockDune({ missing_blocks: [OTHER_BLOCK] }),
      node,
      Logger.SILENT,
      INPUT,
    )

    expect(day.whole).toEqual(true)
    expect(day.figures).toEqual({
      transactions: DUNE_FIGURES.transactions + 2,
      curveVerifyingTransactions: DUNE_FIGURES.curveVerifyingTransactions + 1,
    })
    expect(node.getBlockWithTransactions).toHaveBeenCalledTimes(2)
    expect(node.getBlockWithTransactions).toHaveBeenCalledWith(OTHER_BLOCK)
  })

  it(`leaves a day Dune lacks more than ${MAX_NODE_BLOCKS} blocks of to Dune`, async () => {
    const node = mockNode()
    const missing = Array.from({ length: MAX_NODE_BLOCKS + 1 }, (_, i) => i)

    const day = await readCurveVerifyingDay(
      mockDune({ missing_blocks: missing }),
      node,
      Logger.SILENT,
      INPUT,
    )

    expect(day.whole).toEqual(false)
    expect(node.getBlockCallFrames).not.toHaveBeenCalled()
    expect(node.getBlockWithTransactions).not.toHaveBeenCalled()
  })

  it('compares the check block with the node', async () => {
    const node = mockNode()

    const day = await readCurveVerifyingDay(
      mockDune({}),
      node,
      Logger.SILENT,
      INPUT,
    )

    expect(day.whole).toEqual(true)
    expect(node.getBlockWithTransactions).toHaveBeenOnlyCalledWith(CHECK_BLOCK)
    expect(node.getBlockCallFrames).toHaveBeenOnlyCalledWith(CHECK_BLOCK)
  })

  it('fails when the check block differs on the node', async () => {
    const error = await readCurveVerifyingDay(
      mockDune({ check_block_hashes: [] }),
      mockNode(),
      Logger.SILENT,
      INPUT,
    ).catch((e: Error) => e)

    expect(error).toBeA(Error)
    expect((error as Error).message).toEqual(
      'Curve verifying block differs on the node',
    )
    expect((error as Error).cause).toEqual({
      day: '2026-11-13',
      block: CHECK_BLOCK,
      dune: { transactions: 2, curveVerifyingTransactions: 0 },
      node: { transactions: 2, curveVerifyingTransactions: 1 },
      onlyOnDune: undefined,
      onlyOnNode: '0xaa00',
    })
  })

  it('rejects equal counts when different transactions qualify', async () => {
    await expect(
      readCurveVerifyingDay(
        mockDune({ check_block_hashes: ['0xaa01'] }),
        mockNode(),
        Logger.SILENT,
        INPUT,
      ),
    ).toBeRejectedWith('Curve verifying block differs on the node')
  })

  it('compares a replacement sample before repairing the preferred block', async () => {
    const node = mockNode()
    const day = await readCurveVerifyingDay(
      mockDune({ missing_blocks: [CHECK_BLOCK], check_block: OTHER_BLOCK }),
      node,
      Logger.SILENT,
      INPUT,
    )
    expect(day.whole).toEqual(true)
    expect(node.getBlockCallFrames).toHaveBeenCalledTimes(2)
    expect(node.getBlockCallFrames).toHaveBeenCalledWith(OTHER_BLOCK)
    expect(node.getBlockCallFrames).toHaveBeenCalledWith(CHECK_BLOCK)
  })

  it('requires a valid sample whenever Dune has a complete block', async () => {
    for (const sample of [null, CHECK_BLOCK, INPUT.lastBlock + 1]) {
      await expect(
        readCurveVerifyingDay(
          mockDune({ missing_blocks: [CHECK_BLOCK], check_block: sample }),
          mockNode(),
          Logger.SILENT,
          INPUT,
        ),
      ).toBeRejectedWith('Invalid Dune sample block')
    }
  })

  it('repairs without a sample when every block is missing', async () => {
    const node = mockNode()
    const day = await readCurveVerifyingDay(
      mockDune({
        missing_blocks: [100, 101, 102],
        check_block: null,
        check_block_transactions: null,
        check_block_hashes: null,
        transactions: 0,
        curve_verifying_transactions: 0,
      }),
      node,
      Logger.SILENT,
      INPUT,
    )
    expect(day.figures).toEqual({
      transactions: 6,
      curveVerifyingTransactions: 3,
    })
    expect(node.getBlockCallFrames).toHaveBeenCalledTimes(3)
  })

  for (const [purpose, row] of [
    ['daily sample', {}],
    [
      'missing block repair',
      {
        missing_blocks: [100, 101, 102],
        check_block: null,
        check_block_transactions: null,
        check_block_hashes: null,
      },
    ],
  ] satisfies [string, Partial<CurveVerifyingRow>][]) {
    it(`rejects a wrong block or mismatched traces during the ${purpose}`, async () => {
      for (const node of [
        mockNode(undefined, { number: (asked) => asked + 1 }),
        // As many traces as the block has transactions, but not of them
        mockNode(undefined, { traceHashes: ['0xaa00', '0xbb01'] }),
        // In another order
        mockNode(undefined, { traceHashes: ['0xaa01', '0xaa00'] }),
        // A node that does not name the transactions cannot show they are the block's
        mockNode(undefined, { traceHashes: [] }),
      ]) {
        await expect(
          readCurveVerifyingDay(mockDune(row), node, Logger.SILENT, INPUT),
        ).toBeRejectedWith('Node block is not the block asked for')
      }
    })
  }

  it('lists a transaction type it does not know in a block read from the node', async () => {
    const day = await readCurveVerifyingDay(
      mockDune({ missing_blocks: [OTHER_BLOCK] }),
      mockNode(['2', '5']),
      Logger.SILENT,
      INPUT,
    )

    expect(day.unknownTxTypes).toEqual(['0x5'])
  })
})

describe(getCheckBlock.name, () => {
  it('picks a block inside the day, the same for the same day', () => {
    const input = { day: DAY, firstBlock: 26_402_310, lastBlock: 26_409_492 }
    expect(getCheckBlock(input)).toEqual(26_406_429)
    expect(
      getCheckBlock({ ...input, day: UnixTime(DAY + UnixTime.DAY) }),
    ).toEqual(26_406_429 + 1009)
  })
})

describe(toCurveVerifyingDay.name, () => {
  it('takes a day with no missing block as whole', () => {
    expect(toCurveVerifyingDay(ROW).whole).toEqual(true)
    expect(
      toCurveVerifyingDay({ ...ROW, missing_blocks: [26_406_452] }).whole,
    ).toEqual(false)
  })

  it('lists the transaction types not known to be secp256k1-signed', () => {
    expect(toCurveVerifyingDay(ROW).unknownTxTypes).toEqual([])
    expect(
      toCurveVerifyingDay({
        ...ROW,
        tx_types: [...(ROW.tx_types ?? []), 'EIP-8141'],
      }).unknownTxTypes,
    ).toEqual(['EIP-8141'])
  })
})

const USER = '0x1111111111111111111111111111111111111111'
const ECRECOVER = '0x0000000000000000000000000000000000000001'

const DUNE_FIGURES = { transactions: 2_099_945, curveVerifyingTransactions: 1 }

const ROW: CurveVerifyingRow = {
  blocks: 7_183,
  gas_mismatch_blocks: 0,
  roots_mismatch_blocks: 0,
  children_mismatch_blocks: 0,
  missing_blocks: null,
  transactions: DUNE_FIGURES.transactions,
  curve_verifying_transactions: DUNE_FIGURES.curveVerifyingTransactions,
  check_block_transactions: 2,
  check_block: CHECK_BLOCK,
  check_block_hashes: ['0xAA00'],
  tx_types: ['Legacy', 'AccessList', 'DynamicFee', '3', 'EIP-7702'],
}

function mockDune(change: Partial<CurveVerifyingRow>) {
  return mockObject<CurveVerifyingDune>({
    query: async (_sql, _performance, schema) =>
      schema.parse([{ ...ROW, ...change }]),
  })
}

/**
 * Every block holds two transactions, one curve-verifying. `answer` changes
 * what the node returns for a block: another block, or other traces
 */
function mockNode(
  types = ['2', '2'],
  answer: { number?: (asked: number) => number; traceHashes?: string[] } = {},
) {
  const frame = (to: string, calls?: RpcCallFrame[]): RpcCallFrame => ({
    type: 'CALL',
    from: USER,
    to,
    input: '0x',
    calls,
  })
  const hashes = types.map((_, i) => `0xAA0${i}`)
  const traceHashes = answer.traceHashes ?? hashes
  return mockObject<CurveVerifyingNode>({
    getBlockCallFrames: mockFn(async () => [
      {
        txHash: traceHashes[0],
        result: frame(USER, [frame(ECRECOVER), frame(ECRECOVER)]),
      },
      { txHash: traceHashes[1], result: frame(USER) },
    ]),
    getBlockWithTransactions: mockFn(
      async (asked: number | 'latest'): Promise<EVMBlockWithTransactions> => ({
        timestamp: 0,
        hash: '0x',
        parentHash: '0x',
        logsBloom: '0x',
        number:
          typeof asked === 'number' ? (answer.number?.(asked) ?? asked) : 0,
        gasUsed: 0,
        transactions: types.map((type, i) => ({
          hash: hashes[i]?.toLowerCase() ?? '0x',
          from: USER,
          to: USER,
          value: undefined,
          data: undefined,
          type,
          calls: undefined,
          blobVersionedHashes: undefined,
          blockNumber: 0,
        })),
      }),
    ),
  })
}
