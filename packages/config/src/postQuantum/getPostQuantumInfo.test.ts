import type { EntryParameters } from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getPostQuantumInfo } from './getPostQuantumInfo'
import { PostQuantumPatch } from './PostQuantumPatch'

const VERIFIER = address(1)
const BRIDGE = address(2)
const SAFE = address(3)
const TOKEN = address(4)
const ADMIN = address(5)

describe(getPostQuantumInfo.name, () => {
  it('lists contracts that call a curve precompile', () => {
    const result = getPostQuantumInfo(
      [
        contract(VERIFIER, 'Verifier', ['bn254Add', 'bn254Pairing', 'modexp']),
        contract(TOKEN, 'Token', []),
      ],
      patch({}),
    )
    expect(result.contracts).toEqual([
      {
        address: VERIFIER,
        name: 'Verifier',
        primitives: ['BN254'],
        kind: 'notUpgradeable',
      },
    ])
  })

  it('does not list a contract that only calls modexp', () => {
    const result = getPostQuantumInfo(
      [contract(VERIFIER, 'StarkVerifier', ['modexp'])],
      patch({}),
    )
    expect(result.contracts).toEqual([])
  })

  it('rates a contract upgradeable when an actor can upgrade it', () => {
    const result = getPostQuantumInfo(
      [
        contract(BRIDGE, 'Bridge', ['ecrecover']),
        {
          type: 'EOA',
          address: ADMIN,
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
      ],
      patch({}),
    )
    expect(result.contracts.map((c) => c.kind)).toEqual(['upgradeable'])
  })

  it('lists a Safe only when it holds a permission', () => {
    const safe = {
      ...contract(SAFE, 'Multisig', ['ecrecover']),
      proxyType: 'gnosis safe',
    }
    expect(getPostQuantumInfo([safe], patch({})).contracts).toEqual([])
    const result = getPostQuantumInfo(
      [
        {
          ...safe,
          receivedPermissions: [{ permission: 'interact', from: BRIDGE }],
        },
      ],
      patch({}),
    )
    expect(result.contracts.map((c) => c.kind)).toEqual(['safe'])
  })

  it('drops excluded contracts and adds included ones', () => {
    const result = getPostQuantumInfo(
      [
        contract(TOKEN, 'Token', ['ecrecover']),
        contract(VERIFIER, 'SolidityVerifier', []),
      ],
      patch({
        exclude: [TOKEN],
        include: [{ address: VERIFIER, primitives: ['STARK curve'] }],
      }),
    )
    expect(result.contracts.map((c) => [c.name, c.primitives])).toEqual([
      ['SolidityVerifier', ['STARK curve']],
    ])
  })

  it('rejects a correction for a contract discovery does not have', () => {
    expect(() => getPostQuantumInfo([], patch({ exclude: [TOKEN] }))).toThrow(
      'not a contract in discovery',
    )
  })

  it('passes the dates through', () => {
    const result = getPostQuantumInfo([], patch({ since: 10, migratedAt: 20 }))
    expect(result).toEqual({
      contracts: [],
      sinceTimestamp: 10,
      migratedAt: 20,
    })
  })
})

function patch(value: unknown): PostQuantumPatch {
  return PostQuantumPatch.parse(value)
}

function contract(
  address: ChainSpecificAddress,
  name: string,
  precompiles: string[],
): EntryParameters {
  return {
    type: 'Contract',
    address,
    name,
    values: precompiles.length > 0 ? { $precompiles: precompiles } : {},
  }
}

function address(n: number): ChainSpecificAddress {
  return ChainSpecificAddress(`eth:0x${n.toString().padStart(40, '0')}`)
}
