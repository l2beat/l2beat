import type {
  ContractMutabilityOutput,
  EntryParameters,
} from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { getPostQuantumInfo } from './getPostQuantumInfo'
import { PostQuantumPatch } from './PostQuantumPatch'

const VERIFIER = address(1)
const BRIDGE = address(2)
const SAFE = address(3)
const TOKEN = address(4)
const ADMIN = address(5)
const PROXY = address(6)
const POOL = address(7)
const MULTISIG = address(8)

describe(getPostQuantumInfo.name, () => {
  it('lists contracts that call a curve precompile as unknown without mutability proof', () => {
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
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: ['mutability not loaded'],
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

  it('classifies upgradeable and replaceable contracts as protocolUpgrade with provenance', () => {
    const mutability = new Map<ChainSpecificAddress, ContractMutabilityOutput>([
      [
        BRIDGE,
        {
          verdict: 'upgradeable',
          actors: [ADMIN],
        },
      ],
      [
        VERIFIER,
        {
          verdict: 'replaceable',
          replacedVia: [
            {
              via: PROXY,
              field: 'verifiers',
              operation: 'overwrite',
              actors: [SAFE],
            },
          ],
        },
      ],
    ])
    const result = getPostQuantumInfo(
      [
        contract(BRIDGE, 'Bridge', ['ecrecover']),
        contract(VERIFIER, 'Groth16Verifier', ['bn254Pairing']),
        contract(PROXY, 'Router', []),
        {
          type: 'EOA',
          address: ADMIN,
          name: 'AdminEOA',
        },
        {
          type: 'Contract',
          address: SAFE,
          name: 'GovSafe',
          proxyType: 'gnosis safe',
          values: {},
        },
      ],
      patch({}),
      mutability,
    )
    expect(result.contracts).toEqual([
      {
        address: BRIDGE,
        name: 'Bridge',
        primitives: ['ECDSA'],
        kind: 'protocolUpgrade',
        mutability: 'upgradeable',
        replacedVia: [
          {
            parentAddress: BRIDGE,
            parentName: 'Bridge',
            actors: ['AdminEOA'],
          },
        ],
      },
      {
        address: VERIFIER,
        name: 'Groth16Verifier',
        primitives: ['BN254'],
        kind: 'protocolUpgrade',
        mutability: 'replaceable',
        replacedVia: [
          {
            parentAddress: PROXY,
            parentName: 'Router',
            field: 'verifiers',
            actors: ['GovSafe'],
          },
        ],
      },
    ])
  })

  it('classifies proven immutable contracts as userMigration with blocking roots', () => {
    const mutability = new Map<ChainSpecificAddress, ContractMutabilityOutput>([
      [
        VERIFIER,
        {
          verdict: 'immutable',
          blockedBy: [POOL],
        },
      ],
    ])
    const result = getPostQuantumInfo(
      [
        contract(VERIFIER, 'Verifier', ['bn254Pairing']),
        contract(POOL, 'Pool', []),
      ],
      patch({}),
      mutability,
    )
    expect(result.contracts).toEqual([
      {
        address: VERIFIER,
        name: 'Verifier',
        primitives: ['BN254'],
        kind: 'userMigration',
        mutability: 'immutable',
        blockedBy: ['Pool'],
      },
    ])
  })

  it('lists Safes and direct non-member EOAs as signerMigration, while custom multisigs use mutability', () => {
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
        {
          type: 'Contract',
          address: MULTISIG,
          name: 'SecurityCouncil',
          values: {
            $precompiles: ['ecrecover'],
            $threshold: 3,
            $members: [ADMIN.toString()],
          },
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
        {
          type: 'EOA',
          address: ADMIN,
          name: 'DirectAdmin',
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
        {
          type: 'EOA',
          address: ChainSpecificAddress(
            'eth:0x0000000000000000000000000000000000000000',
          ),
          name: 'ZeroAddress',
          receivedPermissions: [{ permission: 'interact', from: BRIDGE }],
        },
        {
          type: 'EOA',
          address: ChainSpecificAddress(
            'base:0x1111000000000000000000000000000000001116',
          ),
          name: 'AliasedAdmin',
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
        {
          type: 'EOA',
          address: TOKEN,
          name: 'SafeMemberOnly',
          receivedPermissions: [
            {
              permission: 'upgrade',
              from: BRIDGE,
              via: [{ address: SAFE }],
            },
          ],
          directlyReceivedPermissions: [
            { permission: 'act', from: SAFE, role: 'member' },
          ],
        },
      ],
      patch({}),
    )
    expect(result.contracts).toEqual([
      {
        address: SAFE,
        name: 'Multisig',
        primitives: ['ECDSA'],
        kind: 'signerMigration',
        actorType: 'safe',
      },
      {
        address: MULTISIG,
        name: 'SecurityCouncil',
        primitives: ['ECDSA'],
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: ['mutability not loaded'],
      },
      {
        address: ADMIN,
        name: 'DirectAdmin',
        primitives: ['ECDSA'],
        kind: 'signerMigration',
        actorType: 'eoa',
      },
    ])
  })

  it('flags hasIncompletePrecompileScan when any contract hit $precompilesIncomplete', () => {
    const result = getPostQuantumInfo(
      [
        {
          type: 'Contract',
          address: BRIDGE,
          name: 'DynamicContract',
          values: { $precompilesIncomplete: true },
        },
      ],
      patch({}),
    )
    expect(result.hasIncompletePrecompileScan).toEqual(true)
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

  it('classifies replaceable contracts with empty paths or missing actors as unknown and deduplicates repeated steps', () => {
    const emptyPath = address(10)
    const missingActor = address(11)
    const dupSteps = address(12)
    const parent = address(13)
    const actor = address(14)

    const entries: EntryParameters[] = [
      contract(emptyPath, 'StandaloneBridge', ['ecrecover']),
      contract(missingActor, 'ActorlessTarget', ['bn254Pairing']),
      contract(dupSteps, 'SecurityCouncil', ['ecrecover']),
      { type: 'Contract', address: parent, name: 'UpgradeHandler' },
      { type: 'Contract', address: actor, name: 'Board' },
    ]
    const mutability = new Map<ChainSpecificAddress, ContractMutabilityOutput>([
      [emptyPath, { verdict: 'replaceable', replacedVia: [] }],
      [
        missingActor,
        {
          verdict: 'replaceable',
          replacedVia: [
            {
              via: parent,
              field: 'verifier',
              operation: 'upgrade',
              actors: [],
            },
          ],
        },
      ],
      [
        dupSteps,
        {
          verdict: 'replaceable',
          replacedVia: [
            {
              via: parent,
              field: 'securityCouncil',
              operation: 'upgrade',
              actors: [actor],
            },
            {
              via: parent,
              field: 'guardian',
              operation: 'upgrade',
              actors: [actor],
            },
          ],
        },
      ],
    ])

    const result = getPostQuantumInfo(entries, patch({}), mutability)
    const byAddr = new Map(result.contracts.map((c) => [c.address, c]))
    expect(byAddr.get(emptyPath)?.kind).toEqual('unknown')
    expect(byAddr.get(emptyPath)?.unknownReasons).toEqual([
      'no active onchain upgrade path',
    ])
    expect(byAddr.get(missingActor)?.kind).toEqual('unknown')
    expect(byAddr.get(missingActor)?.unknownReasons).toEqual([
      'no active onchain upgrade path',
    ])
    expect(byAddr.get(dupSteps)?.kind).toEqual('protocolUpgrade')
    expect(byAddr.get(dupSteps)?.replacedVia).toEqual([
      {
        parentAddress: parent,
        parentName: 'UpgradeHandler',
        actors: ['Board'],
      },
    ])
  })

  it('rejects a correction for a contract discovery does not have', () => {
    expect(() => getPostQuantumInfo([], patch({ exclude: [TOKEN] }))).toThrow(
      'not a contract or EOA in discovery',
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
