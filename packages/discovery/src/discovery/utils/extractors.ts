import { ChainSpecificAddress, type Hash256 } from '@l2beat/shared-pure'
import type { ContractValue } from '../output/types'

export function get$Implementations(
  values: Record<string, ContractValue | undefined> | undefined,
): ChainSpecificAddress[] {
  return toAddressArray(values?.$implementation)
}

export function get$Beacons(
  values: Record<string, ContractValue | undefined> | undefined,
): ChainSpecificAddress[] {
  return toAddressArray(values?.$beacon)
}

export function get$Factories(
  values: Record<string, ContractValue | undefined> | undefined,
): ChainSpecificAddress[] {
  return toAddressArray(values?.$factory)
}

export function get$PastUpgrades(
  values: Record<string, ContractValue | undefined> | undefined,
): [string, Hash256, ChainSpecificAddress[]][] {
  return toAddressRecord(values?.$pastUpgrades)
}

export function get$Admins(
  values: Record<string, ContractValue | undefined> | undefined,
): ChainSpecificAddress[] {
  return toAddressArray(values?.$admin)
}

export function toAddressRecord(value: ContractValue | undefined) {
  if (Array.isArray(value) && value.every((v) => Array.isArray(v))) {
    return value.map(
      (e) =>
        [
          e[0] as string,
          e[1] as unknown as Hash256,
          e[2] as unknown as ChainSpecificAddress[],
        ] as [string, Hash256, ChainSpecificAddress[]],
    )
  }
  return []
}

export function toAddressArray(
  value: ContractValue | null | undefined,
): ChainSpecificAddress[] {
  if (Array.isArray(value)) {
    return value.flatMap((v) => toAddressArray(v))
  }
  if (typeof value === 'object' && value !== null) {
    return Object.values(value).flatMap((v) => toAddressArray(v))
  }
  if (typeof value === 'string') {
    const address = ChainSpecificAddress.tryParse(value)
    return address === undefined ? [] : [address]
  }
  return []
}
