export const MULTICALL_V3 = '0xca11bde05977b3631167028862be2a173976ca11'
export const MULTICALL_V3_ZKSYNCERA =
  '0xf9cda624fbc7e059355ce98a31693d299facd963'
/** Multicall3 that only callers its owner allows can use */
export const GATED_MULTICALL_V3_WORLDCHAIN =
  '0x231b876224f0e4b25c9f95942fe82a1fc1f94b28'
/** Multicall3's aggregate3, for callers with a role */
export const GATED_MULTICALL_V3_XAI =
  '0xb88ca8c71bcf4630ff2b402c4ba95f03bde5d665'

/** The Multicall3 deployments the counter recognises */
export const MULTICALL_V3_ADDRESSES: readonly string[] = [
  MULTICALL_V3,
  MULTICALL_V3_ZKSYNCERA,
  GATED_MULTICALL_V3_WORLDCHAIN,
  GATED_MULTICALL_V3_XAI,
]
