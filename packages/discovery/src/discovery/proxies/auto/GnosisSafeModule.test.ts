import { Bytes, ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import type { IProvider } from '../../provider/IProvider'
import { detectGnosisSafeZodiacModule } from './GnosisSafeModule'

describe(detectGnosisSafeZodiacModule.name, () => {
  const ADDRESS = ChainSpecificAddress.random()
  const IMPLEMENTATION = ChainSpecificAddress.random()
  const AVATAR = ChainSpecificAddress.random()
  const TARGET = ChainSpecificAddress.random()
  const GUARD = ChainSpecificAddress.random()

  function moduleProvider(bytecode: Bytes) {
    return mockObject<IProvider>({
      chain: 'ethereum',
      getBytecode: async () => bytecode,
      getStorageAsAddress: async (_, slot) =>
        Bytes.fromHex(slot.toString()).toNumber() === 0x66 ? AVATAR : TARGET,
      callMethod: async <T>(_: ChainSpecificAddress, method: string) =>
        (method.includes('getGuard')
          ? ChainSpecificAddress.address(GUARD)
          : undefined) as T,
    })
  }

  it('reports the implementation of a module deployed as an EIP-1167 clone', async () => {
    const clone = Bytes.fromHex(
      `0x363d3d373d3d3d363d73${ChainSpecificAddress.address(IMPLEMENTATION).slice(2)}5af43d82803e903d91602b57fd5bf3`,
    )

    const result = await detectGnosisSafeZodiacModule(
      moduleProvider(clone),
      ADDRESS,
    )

    expect(result?.type).toEqual('gnosis safe zodiac module')
    expect(result?.values.$implementation).toEqual(IMPLEMENTATION)
    expect(result?.values.ZodiacModule_avatar).toEqual(AVATAR.toString())
  })

  it('reports no implementation for a module deployed with its own code', async () => {
    const result = await detectGnosisSafeZodiacModule(
      moduleProvider(Bytes.fromHex('0x6080604052')),
      ADDRESS,
    )

    expect(result?.type).toEqual('gnosis safe zodiac module')
    expect(result?.values.$implementation).toEqual(undefined)
  })
})
