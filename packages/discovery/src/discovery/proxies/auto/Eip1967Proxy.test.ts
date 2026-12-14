import { Bytes, ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { IProvider } from '../../provider/IProvider'
import { detectEip1967Proxy } from './Eip1967Proxy'

const PROXY = ChainSpecificAddress(
  'eth:0x1111111111111111111111111111111111111111',
)
const IMPL = ChainSpecificAddress(
  'eth:0x2222222222222222222222222222222222222222',
)
const ADMIN = ChainSpecificAddress(
  'eth:0x3333333333333333333333333333333333333333',
)
const ZERO = ChainSpecificAddress.ZERO('ethereum')

const IMPL_SLOT = Bytes.fromHex(
  '0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc',
)
const ADMIN_SLOT = Bytes.fromHex(
  '0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103',
)

function makeProvider(
  slotAdmin: ChainSpecificAddress,
  owner: string | undefined,
) {
  return mockObject<IProvider>({
    chain: 'ethereum',
    getStorageAsAddress: async (_addr, slot) => {
      const hex = typeof slot === 'bigint' ? '' : slot.toString()
      if (hex === IMPL_SLOT.toString()) return IMPL
      if (hex === ADMIN_SLOT.toString()) return slotAdmin
      return ZERO
    },
    getLogs: async () => [],
    callMethod: async () => owner as never,
  })
}

describe(detectEip1967Proxy.name, () => {
  it('records $adminProvenance = "slot" when the EIP-1967 admin slot is non-zero', async () => {
    const res = await detectEip1967Proxy(makeProvider(ADMIN, undefined), PROXY)
    expect(res?.values.$admin).toEqual(ADMIN.toString())
    expect(res?.values.$adminProvenance).toEqual('slot')
  })

  it('records $adminProvenance = "ownerFallback" when the admin slot is zero and owner() is non-zero', async () => {
    const res = await detectEip1967Proxy(
      makeProvider(ZERO, ChainSpecificAddress.address(ADMIN).toString()),
      PROXY,
    )
    expect(res?.values.$admin).toEqual(ADMIN.toString())
    expect(res?.values.$adminProvenance).toEqual('ownerFallback')
  })

  it('records $adminProvenance = "zero" when both admin slot and owner() are zero', async () => {
    const res = await detectEip1967Proxy(makeProvider(ZERO, undefined), PROXY)
    expect(res?.values.$admin).toEqual(ZERO.toString())
    expect(res?.values.$adminProvenance).toEqual('zero')
  })
})
