import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { IProvider } from '../../provider/IProvider'
import { detectGnosisSafe } from './GnosisSafe'

// keccak256("guard_manager.guard.address")
const EXPECTED_GUARD_SLOT =
  '0x4a204f620c8c5ccdca3fd54d003badd85ba500436a431f0cbda4f558c93c34c8'

const SAFE = ChainSpecificAddress(
  'eth:0x1111111111111111111111111111111111111111',
)
const SINGLETON = ChainSpecificAddress(
  'eth:0x2222222222222222222222222222222222222222',
)
const OWNER = ChainSpecificAddress(
  'eth:0x3333333333333333333333333333333333333333',
)
const GUARD = ChainSpecificAddress(
  'eth:0x4444444444444444444444444444444444444444',
)
const ZERO = ChainSpecificAddress.ZERO('ethereum')

describe(detectGnosisSafe.name, () => {
  it('reads $safeGuard from the Safe guard storage slot', async () => {
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      getStorageAsAddress: async (_addr, slot) => {
        if (slot === 0 || slot === 0n) return SINGLETON
        if (
          typeof slot !== 'bigint' &&
          slot.toString().toLowerCase() === EXPECTED_GUARD_SLOT
        ) {
          return GUARD
        }
        return ZERO
      },
      callMethod: async (_addr, abi) => {
        const sig = typeof abi === 'string' ? abi : abi.format()
        if (sig.includes('masterCopy')) {
          return ChainSpecificAddress.address(SINGLETON) as never
        }
        if (sig.includes('getOwners')) {
          return [ChainSpecificAddress.address(OWNER)] as never
        }
        if (sig.includes('getThreshold')) return 1 as never
        if (sig.includes('getModulesPaginated')) {
          return [[], '0x0000000000000000000000000000000000000001'] as never
        }
        return undefined as never
      },
    })

    const res = await detectGnosisSafe(provider, SAFE)
    expect(res?.type).toEqual('gnosis safe')
    expect(res?.values.$safeGuard).toEqual(GUARD.toString())
  })
})
