export const ENTRY_POINT_ADDRESS_0_6_0 =
  '0x5ff137d4b0fdcd49dca30c7cf57e578a026d2789'
export const ENTRY_POINT_ADDRESS_0_7_0 =
  '0x0000000071727de22e5e9d8baf0edac6f37da032'
export const ENTRY_POINT_ADDRESS_0_8_0 =
  '0x4337084d9e255ff0702461cf8895ce9e3b5ff108'
export const ENTRY_POINT_ADDRESS_0_9_0 =
  '0x433709009b8330fda32311df1c2afa402ed8d009'
/** Deployed separately from the same source as the 0.7.0 release */
export const ENTRY_POINT_0_7_0_BASE_COPY =
  '0xb402781f9d62452a7802e1b6e813b0ed859ba543'
export const ENTRY_POINT_0_7_0_ARBITRUM_COPY =
  '0x0977a7e7c25fdd7b40686f068abe28431393b39d'
/**
 * Play Gaming's paymaster on Polygon PoS. Its handleOps passes the whole
 * batch to the 0.7.0 EntryPoint, an address its bytecode fixes
 */
export const ENTRY_POINT_0_7_0_POLYGON_FORWARDER =
  '0x84ba896235059fe27727eaa2695a9f99220d9a7e'

/** The EntryPoints the counter reads, so a new release has to be added here */
export const ENTRY_POINT_ADDRESSES: readonly string[] = [
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ENTRY_POINT_ADDRESS_0_9_0,
  ENTRY_POINT_0_7_0_BASE_COPY,
  ENTRY_POINT_0_7_0_ARBITRUM_COPY,
  ENTRY_POINT_0_7_0_POLYGON_FORWARDER,
]
