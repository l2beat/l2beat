import { expect, mockObject } from 'earl'
import type { Chain } from '../../../config/types'
import type { ChainRpcClient } from '../../../third-party/ChainRpcClient'
import type {
  ContractInfo,
  EtherscanClient,
} from '../../../third-party/EtherscanClient'
import { AddressService } from './AddressService'

const ADDRESS = '0x1111111111111111111111111111111111111111'
const IMPLEMENTATION = '0x2222222222222222222222222222222222222222'
const MINUTE_MS = 60 * 1000

const VERIFIED: ContractInfo = {
  verified: true,
  name: 'Vault',
  abi: ['function pause()'],
}
const UNVERIFIED: ContractInfo = { verified: false, name: '', abi: [] }

describe(AddressService.name, () => {
  const originalNow = Date.now
  let now = 0

  // Lifetimes are minutes long, so the tests move the clock by hand.
  beforeEach(() => {
    now = 1_000
    Date.now = () => now
  })

  afterEach(() => {
    Date.now = originalNow
  })

  describe('Etherscan calls for addresses without code', () => {
    // Etherscan calls are spaced 400 ms apart for all users, and it knows
    // nothing about wallets, so asking about them only holds up the queue.
    it('skips Etherscan for a wallet that has sent a transaction', async () => {
      const { service, etherscan } = setup({ code: '0x', nonce: 1 })

      const info = await service.lookup(`eth:${ADDRESS}`)

      expect(info.eoa).toEqual(true)
      expect(info.name).toEqual(undefined)
      expect(info.unverified).toEqual(false)
      expect(etherscan.getContractInfo).not.toHaveBeenCalled()
    })

    // Old transactions call contracts that were since destroyed. Those have no
    // code and nonce 0, like an unused wallet, but Etherscan still has their
    // name and ABI.
    it('keeps the name and ABI of a destroyed contract', async () => {
      const { service } = setup({ code: '0x', nonce: 0, contract: VERIFIED })

      const info = await service.lookup(`eth:${ADDRESS}`)

      expect(info.name).toEqual('Vault')
      expect(info.abi.map((x) => x.signature)).toEqual(['function pause()'])
    })

    // The nonce only saves time. Without it we cannot tell a wallet from a
    // destroyed contract, so the lookup has to ask Etherscan.
    it('asks Etherscan when the nonce call fails', async () => {
      const { service, rpc } = setup({ code: '0x', contract: VERIFIED })
      rpc.getNonce.rejectsWith(new Error('RPC down'))

      const info = await service.lookup(`eth:${ADDRESS}`)

      expect(info.name).toEqual('Vault')
    })

    // A failed eth_getCode must never turn a contract into a wallet, nor stay.
    // The first call fails, and the next lookup has to get the real answer.
    it('fails when the code is unknown and recovers on the next lookup', async () => {
      const { service, rpc } = setup({ code: '0x60', contract: VERIFIED })
      rpc.getCode.rejectsWithOnce(new Error('RPC down'))

      await expect(service.lookup(`eth:${ADDRESS}`)).toBeRejectedWith(
        'RPC down',
      )
      const info = await service.lookup(`eth:${ADDRESS}`)

      expect(info.eoa).toEqual(false)
      expect(info.name).toEqual('Vault')
    })

    // The RPC client turns some errors into undefined instead of throwing. The
    // lookup then goes on as for a contract, and asks again the next time.
    it('neither takes a missing code for a wallet nor keeps the answer', async () => {
      const { service, rpc } = setup({
        code: undefined,
        nonce: 1,
        contract: VERIFIED,
      })

      const info = await service.lookup(`eth:${ADDRESS}`)
      await service.lookup(`eth:${ADDRESS}`)

      expect(info.eoa).toEqual(false)
      expect(info.name).toEqual('Vault')
      expect(rpc.getCode).toHaveBeenCalledTimes(2)
    })
  })

  // Each case is looked up right away, just before its lifetime ends and just
  // after. The code is read once per lookup that was not served from cache.
  describe('lifetime of an answer', () => {
    const cases = [
      {
        name: 'keeps verified source for an hour',
        upstream: { code: '0x60', contract: VERIFIED },
        minutes: 60,
      },
      {
        name: 'keeps an unverified contract for 5 minutes, it may get verified',
        upstream: { code: '0x60', contract: UNVERIFIED },
        minutes: 5,
      },
      {
        name: 'keeps verified source without an ABI for 5 minutes, it may be unreadable',
        upstream: { code: '0x60', contract: { ...VERIFIED, abi: [] } },
        minutes: 5,
      },
      {
        name: 'keeps a proxy for 5 minutes, it may get upgraded',
        upstream: {
          code: '0x60',
          contract: { ...VERIFIED, implementation: IMPLEMENTATION } as const,
        },
        minutes: 5,
      },
      {
        name: 'keeps a wallet for 5 minutes, a contract may appear there',
        upstream: { code: '0x', nonce: 1 },
        minutes: 5,
      },
      {
        name: 'keeps a delegated wallet for 5 minutes, it may switch delegate',
        upstream: {
          code: `0xef0100${IMPLEMENTATION.slice(2)}`,
          contract: VERIFIED,
        },
        minutes: 5,
      },
    ]
    for (const { name, upstream, minutes } of cases) {
      it(name, async () => {
        const { service, rpc } = setup(upstream)

        await service.lookup(`eth:${ADDRESS}`)
        now += minutes * MINUTE_MS - 1
        await service.lookup(`eth:${ADDRESS}`)
        expect(rpc.getCode).toHaveBeenCalledTimes(1)

        now += 1
        await service.lookup(`eth:${ADDRESS}`)
        expect(rpc.getCode).toHaveBeenCalledTimes(2)
      })
    }
  })

  // A proxy without its implementation is a partial answer: its functions are
  // missing. The implementation call fails once, and nothing may be kept.
  it('does not keep a proxy whose implementation could not be read', async () => {
    const { service, etherscan } = setup({ code: '0x60' })
    const proxy = { ...VERIFIED, implementation: IMPLEMENTATION } as const
    etherscan.getContractInfo
      .resolvesToOnce(proxy)
      .rejectsWithOnce(new Error('rate limit reached on every attempt'))
      .resolvesToOnce(proxy)
      .resolvesToOnce({ ...VERIFIED, name: 'VaultV2' })

    await expect(service.lookup(`eth:${ADDRESS}`)).toBeRejectedWith(
      'rate limit reached on every attempt',
    )
    const info = await service.lookup(`eth:${ADDRESS}`)

    expect(info.name).toEqual('VaultV2')
  })

  // The same address can be a different contract on every chain.
  it('keeps chains apart', async () => {
    const { service, etherscan } = setup({ code: '0x60', contract: VERIFIED })

    await service.lookup(`eth:${ADDRESS}`)
    await service.lookup(`base:${ADDRESS}`)

    expect(etherscan.getContractInfo).toHaveBeenCalledTimes(2)
    expect(etherscan.getContractInfo).toHaveBeenLastCalledWith(8453, ADDRESS)
  })
})

function setup(upstream: {
  code: string | undefined
  nonce?: number
  contract?: ContractInfo
}) {
  const rpc = mockObject<ChainRpcClient>({
    getCode: async () => upstream.code,
    getNonce: async () => upstream.nonce ?? 0,
  })
  const etherscan = mockObject<EtherscanClient>({
    getContractInfo: async () => upstream.contract ?? UNVERIFIED,
  })
  const chain = { etherscanApi: true, explorerUrl: 'https://explorer.test' }
  const service = new AddressService(
    rpc,
    etherscan,
    { names: {}, abis: {}, allAbis: [], preImages: [] },
    {},
    [
      mockObject<Chain>({ ...chain, shortName: 'eth', chainId: 1 }),
      mockObject<Chain>({ ...chain, shortName: 'base', chainId: 8453 }),
    ],
  )
  return { service, rpc, etherscan }
}
