import type { Transaction } from '@l2beat/shared-pure'
import { MULTICALL_V3_ADDRESSES } from './const'

export function isMulticallv3(tx: Transaction): boolean {
  return MULTICALL_V3_ADDRESSES.includes(tx.to?.toLowerCase() ?? '')
}
