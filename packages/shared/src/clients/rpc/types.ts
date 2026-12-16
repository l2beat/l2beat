import { assert, type Bytes, type EthereumAddress } from '@l2beat/shared-pure'
import { v as z } from '@l2beat/validate'

export const Quantity = {
  decode: z.string().transform((s) => {
    assert(s.startsWith('0x'), 'Quantity should start with 0x')
    assert(s !== '0x', 'Zero should be represented as 0x0')
    if (s.startsWith('0x0') && s.length !== 3) {
      throw new Error('No leading zeroes allowed')
    }
    return BigInt(s)
  }),

  encode: (n: bigint) => `0x${n.toString(16)}`,
}

export const EVMTransactionSubCall = z
  .object({
    to: z
      .union([z.string(), z.null()])
      .transform((to) => to ?? undefined)
      .optional(),
    value: z
      .union([z.string().transform(BigInt), z.null()])
      .transform((value) => value ?? undefined)
      .optional(),
    input: z
      .union([z.string(), z.null()])
      .transform((input) => input ?? undefined)
      .optional(),
    data: z
      .union([z.string(), z.null()])
      .transform((data) => data ?? undefined)
      .optional(),
  })
  .transform((call) => ({
    to: call.to,
    value: call.value,
    data: call.input ?? call.data,
  }))
export type EVMTransactionSubCall = z.infer<typeof EVMTransactionSubCall>

export type EVMTransaction = z.infer<typeof EVMTransaction>
export const EVMTransaction = z
  .object({
    hash: z.string(),
    value: z
      .union([z.string().transform(BigInt), z.null()])
      .transform((value) => value ?? undefined)
      .optional(),
    from: z.string(),
    /** Address of the receiver, null when it's a contract creation transaction. */
    to: z
      .union([z.string(), z.null()])
      .transform((to) => (to === null ? undefined : to))
      .optional(),
    input: z
      .union([z.string(), z.null()])
      .transform((input) => input ?? undefined)
      .optional(),
    type: Quantity.decode.transform((n) => String(n)).optional(),
    calls: z
      .union([z.array(EVMTransactionSubCall), z.null()])
      .transform((calls) => calls ?? undefined)
      .optional(),
    blobVersionedHashes: z.array(z.string()).optional(),
    blockNumber: z.union([
      Quantity.decode.transform((n) => Number(n)),
      z.null(),
    ]),
  })
  .transform((raw) => ({
    hash: raw.hash,
    value: raw.value,
    from: raw.from,
    to: raw.to,
    data: raw.input,
    type: raw.type,
    calls: raw.calls,
    blobVersionedHashes: raw.blobVersionedHashes,
    blockNumber: raw.blockNumber,
  }))

const _EVMBlock = {
  timestamp: Quantity.decode.transform((n) => Number(n)),
  hash: z.string(),
  parentHash: z.string(),
  logsBloom: z.string(),
  number: Quantity.decode.transform((n) => Number(n)),
  gasUsed: Quantity.decode.transform((n) => Number(n)),
  parentBeaconBlockRoot: z.string().optional(),
  // Avalanche C-Chain after Helicon (ACP-194), see Block.settledHeight
  settledHeight: Quantity.decode.transform((n) => Number(n)).optional(),
  /** The fee recipient */
  miner: z.string().optional(),
  baseFeePerGas: Quantity.decode.optional(),
  /** Validator withdrawals (EIP-4895), amounts in gwei */
  withdrawals: z.array(z.object({ amount: Quantity.decode })).optional(),
}
export type EVMBlock = z.infer<typeof EVMBlock>
export const EVMBlock = z.object(_EVMBlock)

export type EVMBlockWithTransactions = z.infer<typeof EVMBlockWithTransactions>
const EVMBlockWithTransactions = z.object({
  ..._EVMBlock,
  transactions: z.array(EVMTransaction),
})

export type EVMFeeHistory = z.infer<typeof EVMFeeHistory>
export const EVMFeeHistory = z.object({
  baseFeePerGas: z.array(Quantity.decode),
  gasUsedRatio: z.array(z.number()),
  baseFeePerBlobGas: z.array(Quantity.decode),
  blobGasUsedRatio: z.array(z.number()),
  oldestBlock: Quantity.decode.transform((n) => Number(n)),
  /** Per block, the tips at the requested percentiles; absent when none were requested */
  reward: z.array(z.array(Quantity.decode)).optional(),
})

export interface CallParameters {
  to: EthereumAddress
  input: Bytes
}

export type EVMLog = z.infer<typeof EVMLog>
export const EVMLog = z.object({
  address: z.string(),
  topics: z.array(z.string()),
  blockNumber: Quantity.decode.transform((n) => Number(n)),
  blockHash: z.string(),
  transactionHash: z.string(),
  data: z.string(),
  logIndex: Quantity.decode.transform((n) => Number(n)),
  // non-standard optimisation, number in sonic
  // although this is included in reth, geth and Nethermind since late 2025
  // see: https://github.com/ethereum/execution-apis/issues/295
  blockTimestamp: z
    .union([Quantity.decode, z.number().transform(BigInt)])
    // Some logs return 0x0 as block timestamp, which is invalid
    .transform((n) => (n === 0n ? undefined : Number(n)))
    .optional(),
})
