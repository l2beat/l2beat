import type { Transaction } from '@l2beat/shared-pure'
import { ENTRY_POINT_ADDRESSES } from './const'

export function isErc4337(tx: Transaction): boolean {
  return ENTRY_POINT_ADDRESSES.includes(tx.to?.toLowerCase() ?? '')
}
