import {
  Bytes,
  ChainSpecificAddress,
  EthereumAddress,
  Hash256,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { utils } from 'ethers'
import type { IProvider } from '../../provider/IProvider'
import { IMPLEMENTATION_SLOT } from './Eip1967Proxy'
import {
  CANONICAL_ERC1967_FACTORY,
  detectErc1967FactoryProxy,
  parseErc1967FactoryAddress,
} from './Erc1967FactoryProxy'

const PROXY = ChainSpecificAddress(
  'base:0x3eff766C76a1be2Ce1aCF2B69c78bCae257D5188',
)
const IMPL = ChainSpecificAddress(
  'base:0x9b937e776cb00cE79036e58ff1dE777df8Ebde48',
)
const ADMIN = ChainSpecificAddress(
  'base:0xa966054731540a48b28990b63Dcf4f33d8aE57B2',
)
const FACTORY = ChainSpecificAddress.fromLong('base', CANONICAL_ERC1967_FACTORY)
const ZERO = ChainSpecificAddress.ZERO('base')

// Exact runtime bytecode deployed by canonical Solady ERC1967Factory (PUSH14)
const CANONICAL_PROXY_BYTECODE = Bytes.fromHex(
  '0x3d3d336d6396ff2a80c067f99b3d2ab4df2414605157363d3d37363d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc545af43d6000803e604c573d6000fd5b3d6000f35b3d3560203555604080361115604c5736038060403d373d3d355af43d6000803e604c573d6000fd',
)

// Exact runtime bytecode deployed by a non-vanity Solady ERC1967Factory (PUSH20)
const CUSTOM_FACTORY = EthereumAddress(
  '0x1234567890abcdef1234567890abcdef12345678',
)
const PUSH20_PROXY_BYTECODE = Bytes.fromHex(
  '0x3d3d33731234567890abcdef1234567890abcdef1234567814605757363d3d37363d7f360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc545af43d6000803e6052573d6000fd5b3d6000f35b3d356020355560408036111560525736038060403d373d3d355af43d6000803e6052573d6000fd',
)

describe(parseErc1967FactoryAddress.name, () => {
  it('extracts the canonical Solady factory address from PUSH14 runtime bytecode', () => {
    expect(parseErc1967FactoryAddress(CANONICAL_PROXY_BYTECODE)).toEqual(
      CANONICAL_ERC1967_FACTORY,
    )
  })

  it('extracts a 20-byte factory address from PUSH20 runtime bytecode', () => {
    expect(parseErc1967FactoryAddress(PUSH20_PROXY_BYTECODE)).toEqual(
      CUSTOM_FACTORY,
    )
  })

  it('rejects non-matching or tampered bytecode', () => {
    expect(parseErc1967FactoryAddress(Bytes.fromHex('0x6080604052'))).toEqual(
      undefined,
    )
    const tampered = Bytes.fromHex(
      CANONICAL_PROXY_BYTECODE.toString().replace('14605157', '14605257'),
    )
    expect(parseErc1967FactoryAddress(tampered)).toEqual(undefined)
  })
})

describe(detectErc1967FactoryProxy.name, () => {
  it('detects proxy admin, factory, implementation, and filtered deploy/upgrade logs', async () => {
    const deployedTopic = utils.id('Deployed(address,address,address)')
    const upgradedTopic = utils.id('Upgraded(address,address)')
    const paddedProxy = utils.hexZeroPad(
      ChainSpecificAddress.address(PROXY).toString().toLowerCase(),
      32,
    )
    const paddedImpl = utils.hexZeroPad(
      ChainSpecificAddress.address(IMPL).toString().toLowerCase(),
      32,
    )
    const paddedAdmin = utils.hexZeroPad(
      ChainSpecificAddress.address(ADMIN).toString().toLowerCase(),
      32,
    )
    const deployTxHash = Hash256(
      '0x9999999999999999999999999999999999999999999999999999999999999999',
    )
    const upgradeTxHash = Hash256(
      '0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    )

    let receivedLogAddress: ChainSpecificAddress | undefined
    let receivedLogTopics: (string | string[] | null)[] | undefined

    const provider = mockObject<IProvider>({
      chain: 'base',
      getBytecode: async () => CANONICAL_PROXY_BYTECODE,
      getStorageAsAddress: async (_addr, slot) =>
        slot.toString() === IMPLEMENTATION_SLOT.toString() ? IMPL : ZERO,
      callMethod: async (addr, _abi, args) => {
        if (
          addr === FACTORY &&
          args[0] === ChainSpecificAddress.address(PROXY)
        ) {
          return ChainSpecificAddress.address(ADMIN) as never
        }
        return undefined as never
      },
      getLogs: async (addr, topics) => {
        receivedLogAddress = addr
        receivedLogTopics = topics
        return [
          {
            blockNumber: 90,
            transactionHash: deployTxHash.toString(),
            topics: [deployedTopic, paddedProxy, paddedImpl, paddedAdmin],
            data: '0x',
          } as never,
          {
            blockNumber: 100,
            transactionHash: upgradeTxHash.toString(),
            topics: [upgradedTopic, paddedProxy, paddedImpl],
            data: '0x',
          } as never,
        ]
      },
      getBlock: async (blockNumber) =>
        ({
          number: blockNumber,
          timestamp: UnixTime(blockNumber === 90 ? 1699999000 : 1700000000),
        }) as never,
    })

    const res = await detectErc1967FactoryProxy(provider, PROXY)
    expect(receivedLogAddress).toEqual(FACTORY)
    expect(receivedLogTopics).toEqual([
      [deployedTopic, upgradedTopic],
      paddedProxy,
    ])
    expect(res).toEqual({
      type: 'ERC1967Factory proxy',
      values: {
        $admin: ADMIN.toString(),
        $implementation: IMPL.toString(),
        $factory: FACTORY.toString(),
        $pastUpgrades: [
          [UnixTime.toDate(1699999000).toISOString(), deployTxHash, [IMPL]],
          [UnixTime.toDate(1700000000).toISOString(), upgradeTxHash, [IMPL]],
        ],
        $upgradeCount: 2,
      },
    })
  })

  it('returns undefined when adminOf call reverts or implementation slot is zero', async () => {
    const revertedAdminProvider = mockObject<IProvider>({
      chain: 'base',
      getBytecode: async () => CANONICAL_PROXY_BYTECODE,
      getStorageAsAddress: async () => IMPL,
      callMethod: async () => undefined as never,
    })
    expect(
      await detectErc1967FactoryProxy(revertedAdminProvider, PROXY),
    ).toEqual(undefined)

    const zeroImplProvider = mockObject<IProvider>({
      chain: 'base',
      getBytecode: async () => CANONICAL_PROXY_BYTECODE,
      getStorageAsAddress: async () => ZERO,
    })
    expect(await detectErc1967FactoryProxy(zeroImplProvider, PROXY)).toEqual(
      undefined,
    )
  })
})
