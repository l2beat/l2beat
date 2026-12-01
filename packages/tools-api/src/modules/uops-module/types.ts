import type { AdjustCount } from '@l2beat/config'
import { v } from '@l2beat/validate'

export interface UopsChain {
  id: string
  name: string
  blockchainApi: {
    type: 'rpc' | 'starknet'
    url: string
    callsPerMinute?: number
  }
  etherscanChainId?: number
  explorerUrl?: string
  adjustCount?: AdjustCount
}

export type UopsChainInfo = Pick<UopsChain, 'id' | 'name' | 'explorerUrl'>

export interface CountedOperation {
  id: string
  level: number
  methodSelector: string
  methodSignature?: string
  methodName?: string
  contractAddress?: string
  contractName?: string
  count: number
  children: CountedOperation[]
}

export interface CountedTransaction {
  from: string
  type: string
  hash: string
  operationsCount: number
  details?: CountedOperation
  includesBatch?: boolean
  includesUnknown?: boolean
  /** A system transaction that ETHBEAT's activity counts leave out */
  excluded?: boolean
}

export interface CountedBlock {
  number: number
  timestamp: number
  hash: string
  transactions: CountedTransaction[]
}

export interface SmartAccountUsage {
  signature: string
  count: number
}

const BlockNumber = v
  .number()
  .check((n) => Number.isInteger(n) && n >= 0, 'Expected a block number')

export type LatestRequest = v.infer<typeof LatestRequest>
export const LatestRequest = v.object({ chainId: v.string() })

export type BlockRequest = v.infer<typeof BlockRequest>
export const BlockRequest = v.object({
  chainId: v.string(),
  blockNumber: BlockNumber,
})

export type TransactionRequest = v.infer<typeof TransactionRequest>
export const TransactionRequest = v.object({
  chainId: v.string(),
  hash: v.string().check((hash) => /^0x[0-9a-fA-F]+$/.test(hash)),
})
