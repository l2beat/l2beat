import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { StructureEntry } from '../output/types'
import { CANONICAL_ERC1967_FACTORY } from './auto/Erc1967FactoryProxy'
import {
  getProxyAdminUpgradeAuthority,
  isDetectedProxyType,
} from './proxyUpgradeAuthority'

const ADDR = ChainSpecificAddress(
  'eth:0x1111111111111111111111111111111111111111',
)
const ADMIN = ChainSpecificAddress(
  'eth:0x2222222222222222222222222222222222222222',
)

function entry(
  proxyType: string | undefined,
  values?: StructureEntry['values'],
): StructureEntry {
  return { type: 'Contract', address: ADDR, proxyType, values }
}

describe(getProxyAdminUpgradeAuthority.name, () => {
  it('treats immutable and EIP1167 as non-proxies, and gnosis safe as unverified', () => {
    expect(isDetectedProxyType('immutable')).toEqual(false)
    expect(isDetectedProxyType('EIP1167 proxy')).toEqual(false)
    expect(isDetectedProxyType('gnosis safe')).toEqual(true)
    expect(getProxyAdminUpgradeAuthority(entry('immutable'))).toEqual({
      kind: 'none',
    })
    expect(getProxyAdminUpgradeAuthority(entry('EIP1167 proxy'))).toEqual({
      kind: 'none',
    })
    expect(getProxyAdminUpgradeAuthority(entry('gnosis safe'))).toEqual({
      kind: 'unverified',
    })
  })

  it('requires $adminProvenance = "slot" for EIP1967 and Railgun proxies', () => {
    for (const proxyType of ['EIP1967 proxy', 'Railgun proxy']) {
      expect(
        getProxyAdminUpgradeAuthority(
          entry(proxyType, {
            $admin: ADMIN.toString(),
            $adminProvenance: 'slot',
          }),
        ),
      ).toEqual({ kind: 'verified', admins: [ADMIN] })

      expect(
        getProxyAdminUpgradeAuthority(
          entry(proxyType, {
            $admin: ADMIN.toString(),
            $adminProvenance: 'ownerFallback',
          }),
        ),
      ).toEqual({ kind: 'unverified' })

      expect(
        getProxyAdminUpgradeAuthority(
          entry(proxyType, {
            $admin: ADMIN.toString(),
            $adminProvenance: 'zero',
          }),
        ),
      ).toEqual({ kind: 'unverified' })

      expect(
        getProxyAdminUpgradeAuthority(
          entry(proxyType, { $admin: ADMIN.toString() }),
        ),
      ).toEqual({ kind: 'unverified' })
    }
  })

  it('returns none when $immutable is true', () => {
    expect(
      getProxyAdminUpgradeAuthority(
        entry('StarkWare proxy', {
          $admin: ADMIN.toString(),
          $immutable: true,
        }),
      ),
    ).toEqual({ kind: 'none' })
  })

  it('returns verified for verified admin-slot proxy types and unverified for fallback or diamond proxies', () => {
    expect(
      getProxyAdminUpgradeAuthority(
        entry('Arbitrum proxy', { $admin: ADMIN.toString() }),
      ),
    ).toEqual({ kind: 'verified', admins: [ADMIN] })

    for (const unverifiedType of [
      'Beacon proxy',
      'EIP2535 diamond proxy',
      'ZkLink proxy',
      'new Arbitrum proxy',
    ]) {
      expect(
        getProxyAdminUpgradeAuthority(
          entry(unverifiedType, { $admin: ADMIN.toString() }),
        ),
      ).toEqual({ kind: 'unverified' })
    }
  })

  it('verifies ERC1967Factory proxies only for the canonical Solady factory', () => {
    const canonicalFactory = ChainSpecificAddress.fromLong(
      'ethereum',
      CANONICAL_ERC1967_FACTORY,
    )
    expect(
      getProxyAdminUpgradeAuthority(
        entry('ERC1967Factory proxy', {
          $admin: ADMIN.toString(),
          $factory: canonicalFactory.toString(),
        }),
      ),
    ).toEqual({ kind: 'verified', admins: [ADMIN] })

    expect(
      getProxyAdminUpgradeAuthority(
        entry('ERC1967Factory proxy', {
          $admin: ADMIN.toString(),
          $factory: ADDR.toString(),
        }),
      ),
    ).toEqual({ kind: 'unverified' })

    expect(
      getProxyAdminUpgradeAuthority(
        entry('ERC1967Factory proxy', { $admin: ADMIN.toString() }),
      ),
    ).toEqual({ kind: 'unverified' })
  })
})
