import {
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ENTRY_POINT_ADDRESS_0_9_0,
} from '@l2beat/shared/uops'

const ENTRY_POINTS = new Set([
  ENTRY_POINT_ADDRESS_0_6_0,
  ENTRY_POINT_ADDRESS_0_7_0,
  ENTRY_POINT_ADDRESS_0_8_0,
  ENTRY_POINT_ADDRESS_0_9_0,
])

export function isEntryPoint(address: string | undefined): boolean {
  return address !== undefined && ENTRY_POINTS.has(address.toLowerCase())
}
