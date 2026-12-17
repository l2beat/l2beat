import type {
  ContractMutabilityOutput,
  EntryParameters,
} from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  getIneffectiveCorrections,
  getPostQuantumInfo,
} from './getPostQuantumInfo'
import { PostQuantumPatch } from './PostQuantumPatch'

const VERIFIER = address(1)
const BRIDGE = address(2)
const SAFE = address(3)
const TOKEN = address(4)
const ADMIN = address(5)
const PROXY = address(6)
const POOL = address(7)
const MULTISIG = address(8)

const NO_CALLER: ContractMutabilityOutput = {
  verdict: 'unknown',
  reasons: ['no modeled caller path'],
}

describe(getPostQuantumInfo.name, () => {
  it('lists contracts that call a curve precompile, not modexp alone', () => {
    const result = getPostQuantumInfo(
      [
        contract(VERIFIER, 'Verifier', ['bn254Add', 'bn254Pairing', 'modexp']),
        contract(TOKEN, 'Token', []),
        contract(BRIDGE, 'StarkVerifier', ['modexp']),
      ],
      patch({}),
      verdicts([VERIFIER, NO_CALLER]),
    )
    expect(result.contracts).toEqual([
      {
        address: VERIFIER,
        name: 'Verifier',
        primitives: ['BN254'],
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: ['no modeled caller path'],
      },
    ])
  })

  it('refuses to classify a contract without a mutability verdict', () => {
    expect(() =>
      getPostQuantumInfo(
        [contract(VERIFIER, 'Verifier', ['bn254Pairing'])],
        patch({}),
        verdicts(),
      ),
    ).toThrow('has no mutability verdict')
  })

  it('classifies upgradeable and replaceable contracts as protocolUpgrade, with who can do it', () => {
    const result = getPostQuantumInfo(
      [
        contract(BRIDGE, 'Bridge', ['ecrecover']),
        contract(VERIFIER, 'Groth16Verifier', ['bn254Pairing']),
        contract(PROXY, 'Router', []),
        { type: 'EOA', address: ADMIN, name: 'AdminEOA' },
        {
          type: 'Contract',
          address: SAFE,
          name: 'GovSafe',
          proxyType: 'gnosis safe',
          values: {},
        },
      ],
      patch({}),
      verdicts(
        [BRIDGE, { verdict: 'upgradeable', actors: [ADMIN] }],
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
      ),
    )
    expect(result.contracts).toEqual([
      {
        address: BRIDGE,
        name: 'Bridge',
        primitives: ['ECDSA'],
        kind: 'protocolUpgrade',
        mutability: 'upgradeable',
        replacedVia: [
          { parentAddress: BRIDGE, parentName: 'Bridge', actors: ['AdminEOA'] },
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

  it('classifies proven immutable contracts as userMigration, with what pins them', () => {
    const result = getPostQuantumInfo(
      [
        contract(VERIFIER, 'Verifier', ['bn254Pairing']),
        contract(POOL, 'Pool', []),
      ],
      patch({}),
      verdicts([VERIFIER, { verdict: 'immutable', blockedBy: [POOL] }]),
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

  it('lists Safes and EOAs holding a permission themselves as signerMigration, and other multisigs by their mutability', () => {
    const safe = {
      ...contract(SAFE, 'Multisig', ['ecrecover']),
      proxyType: 'gnosis safe',
    }
    expect(getPostQuantumInfo([safe], patch({}), verdicts()).contracts).toEqual(
      [],
    )
    const result = getPostQuantumInfo(
      [
        {
          ...safe,
          receivedPermissions: [{ permission: 'interact', from: BRIDGE }],
        },
        {
          ...contract(PROXY, 'NxvMultisig', ['ecrecover']),
          proxyType: 'NXV proxy',
          template: 'NXV',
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
          // The L2 alias of ADMIN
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
            { permission: 'upgrade', from: BRIDGE, via: [{ address: SAFE }] },
          ],
          directlyReceivedPermissions: [
            { permission: 'act', from: SAFE, role: 'member' },
          ],
        },
      ],
      patch({}),
      verdicts([MULTISIG, NO_CALLER]),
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
        address: PROXY,
        name: 'NxvMultisig',
        primitives: ['ECDSA'],
        kind: 'signerMigration',
        actorType: 'multisig',
      },
      {
        address: MULTISIG,
        name: 'SecurityCouncil',
        primitives: ['ECDSA'],
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: ['no modeled caller path'],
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

  it('classifies an NXV proxy as a multisig signer only when verified, matching the NXV template, permissioned, and not excluded', () => {
    const verifiedDirect = address(20)
    const permissionless = address(21)
    const unverified = address(22)
    const changedSingleton = address(23)
    const changedNoPrecompile = address(24)
    const excluded = address(25)

    const result = getPostQuantumInfo(
      [
        {
          ...contract(verifiedDirect, 'VerifiedDirectNxv', []),
          proxyType: 'NXV proxy',
          template: 'NXV',
          directlyReceivedPermissions: [{ permission: 'act', from: BRIDGE }],
        },
        {
          ...contract(permissionless, 'PermissionlessNxv', ['ecrecover']),
          proxyType: 'NXV proxy',
          template: 'NXV',
        },
        {
          ...contract(unverified, 'UnverifiedNxv', ['ecrecover']),
          proxyType: 'NXV proxy',
          template: 'NXV',
          unverified: true,
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
        {
          ...contract(changedSingleton, 'ChangedNxv', ['ecrecover']),
          proxyType: 'NXV proxy',
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
        {
          ...contract(changedNoPrecompile, 'ChangedUnscannedNxv', []),
          proxyType: 'NXV proxy',
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
        {
          ...contract(excluded, 'ExcludedNxv', ['ecrecover']),
          proxyType: 'NXV proxy',
          template: 'NXV',
          receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
        },
      ],
      patch({ exclude: [excluded] }),
      verdicts([unverified, NO_CALLER], [changedSingleton, NO_CALLER]),
    )

    expect(result.contracts).toEqual([
      {
        address: verifiedDirect,
        name: 'VerifiedDirectNxv',
        primitives: ['ECDSA'],
        kind: 'signerMigration',
        actorType: 'multisig',
      },
      {
        address: unverified,
        name: 'UnverifiedNxv',
        primitives: ['ECDSA'],
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: ['no modeled caller path'],
      },
      {
        address: changedSingleton,
        name: 'ChangedNxv',
        primitives: ['ECDSA'],
        kind: 'unknown',
        mutability: 'unknown',
        unknownReasons: ['no modeled caller path'],
      },
    ])
  })

  it('lists a Safe holding a permission on a chain the bytecode scan does not cover', () => {
    const l2Safe = ChainSpecificAddress(
      'arb1:0x0000000000000000000000000000000000000003',
    )
    const unscanned: EntryParameters = {
      type: 'Contract',
      address: l2Safe,
      name: 'L2 Multisig',
      proxyType: 'gnosis safe',
      values: {},
    }
    expect(
      getPostQuantumInfo([unscanned], patch({}), verdicts()).contracts,
    ).toEqual([])
    const permissioned: EntryParameters = {
      ...unscanned,
      receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
    }
    expect(
      getPostQuantumInfo([permissioned], patch({}), verdicts()).contracts,
    ).toEqual([
      {
        address: l2Safe,
        name: 'L2 Multisig',
        primitives: ['ECDSA'],
        kind: 'signerMigration',
        actorType: 'safe',
      },
    ])
    expect(
      getPostQuantumInfo(
        [permissioned],
        patch({ exclude: [l2Safe.toString()] }),
        verdicts(),
      ).contracts,
    ).toEqual([])
  })

  it('says when the precompile scan of some contract was incomplete', () => {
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
      verdicts(),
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
      verdicts([VERIFIER, NO_CALLER]),
    )
    expect(result.contracts.map((c) => [c.name, c.primitives])).toEqual([
      ['SolidityVerifier', ['STARK curve']],
    ])
  })

  it('rates a replaceable contract unknown unless every path has an actor, and merges upgrades of one parent', () => {
    const emptyPath = address(10)
    const missingActor = address(11)
    const dupSteps = address(12)
    const parent = address(13)
    const actor = address(14)

    const result = getPostQuantumInfo(
      [
        contract(emptyPath, 'StandaloneBridge', ['ecrecover']),
        contract(missingActor, 'ActorlessTarget', ['bn254Pairing']),
        contract(dupSteps, 'SecurityCouncil', ['ecrecover']),
        { type: 'Contract', address: parent, name: 'UpgradeHandler' },
        { type: 'Contract', address: actor, name: 'Board' },
      ],
      patch({}),
      verdicts(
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
      ),
    )
    const noPath = {
      kind: 'unknown' as const,
      mutability: 'unknown' as const,
      unknownReasons: ['no active onchain upgrade path'],
    }
    expect(result.contracts).toEqual([
      {
        address: emptyPath,
        name: 'StandaloneBridge',
        primitives: ['ECDSA'],
        ...noPath,
      },
      {
        address: missingActor,
        name: 'ActorlessTarget',
        primitives: ['BN254'],
        ...noPath,
      },
      {
        address: dupSteps,
        name: 'SecurityCouncil',
        primitives: ['ECDSA'],
        kind: 'protocolUpgrade',
        mutability: 'replaceable',
        replacedVia: [
          {
            parentAddress: parent,
            parentName: 'UpgradeHandler',
            actors: ['Board'],
          },
        ],
      },
    ])
  })

  it('classifies direct and inherited standalone retirement steps as protocolUpgrade', () => {
    const standalone = ChainSpecificAddress.random()
    const child = ChainSpecificAddress.random()
    const validator = ChainSpecificAddress.random()
    const retireStep = {
      via: standalone,
      operation: 'retire' as const,
      actors: [validator],
    }
    const result = getPostQuantumInfo(
      [
        contract(standalone, 'HyperliquidBridge', ['ecrecover']),
        contract(child, 'PinnedVerifier', ['bn254Pairing']),
        { type: 'EOA', address: validator, name: 'HotValidator' },
      ],
      patch({}),
      verdicts(
        [standalone, { verdict: 'replaceable', replacedVia: [retireStep] }],
        [child, { verdict: 'replaceable', replacedVia: [retireStep] }],
      ),
    )
    const expectedRef = {
      parentAddress: standalone,
      parentName: 'HyperliquidBridge',
      operation: 'retire' as const,
      actors: ['HotValidator'],
    }
    expect(result.contracts).toEqual([
      {
        address: standalone,
        name: 'HyperliquidBridge',
        primitives: ['ECDSA'],
        kind: 'protocolUpgrade',
        mutability: 'replaceable',
        replacedVia: [expectedRef],
      },
      {
        address: child,
        name: 'PinnedVerifier',
        primitives: ['BN254'],
        kind: 'protocolUpgrade',
        mutability: 'replaceable',
        replacedVia: [expectedRef],
      },
    ])
  })

  it('rejects a correction for an address discovery does not have', () => {
    expect(() =>
      getPostQuantumInfo([], patch({ exclude: [TOKEN] }), verdicts()),
    ).toThrow('not a contract or EOA in discovery')
  })
})

describe(getIneffectiveCorrections.name, () => {
  const safe = (address: ChainSpecificAddress, permissioned: boolean) => ({
    type: 'Contract' as const,
    address,
    name: 'Multisig',
    proxyType: 'gnosis safe',
    values: {},
    ...(permissioned && {
      receivedPermissions: [{ permission: 'upgrade' as const, from: BRIDGE }],
    }),
  })
  const entries: EntryParameters[] = [
    contract(VERIFIER, 'Verifier', ['bn254Pairing']),
    contract(POOL, 'Pool', []),
    contract(TOKEN, 'Token', []),
    safe(SAFE, true),
    safe(MULTISIG, false),
    {
      type: 'EOA',
      address: ADMIN,
      name: 'Admin',
      receivedPermissions: [{ permission: 'upgrade', from: BRIDGE }],
    },
  ]
  const mutability = verdicts([VERIFIER, NO_CALLER], [POOL, NO_CALLER])

  it('finds none where every correction changes the list', () => {
    expect(
      getIneffectiveCorrections(
        entries,
        patch({
          exclude: [VERIFIER],
          include: [
            // The scan cannot see it
            { address: POOL, primitives: ['P-256'] },
            // More than the ECDSA a permissioned Safe is listed with
            { address: SAFE, primitives: ['BLS12-381'] },
          ],
        }),
        mutability,
      ),
    ).toEqual([])
  })

  it('finds an include of what is listed anyway, and of a Safe without a permission', () => {
    expect(
      getIneffectiveCorrections(
        entries,
        patch({
          include: [
            { address: SAFE, primitives: ['ECDSA'] },
            { address: MULTISIG, primitives: ['ECDSA'] },
            { address: VERIFIER, primitives: ['BN254'] },
            { address: ADMIN, primitives: ['ECDSA'] },
            { address: POOL, primitives: ['P-256'] },
          ],
        }),
        mutability,
      ),
    ).toEqual([
      { list: 'include', address: SAFE },
      { list: 'include', address: MULTISIG },
      { list: 'include', address: VERIFIER },
      { list: 'include', address: ADMIN },
    ])
  })

  it('finds an exclude of what is not listed anyway', () => {
    expect(
      getIneffectiveCorrections(
        entries,
        patch({ exclude: [TOKEN, MULTISIG, VERIFIER] }),
        mutability,
      ),
    ).toEqual([
      { list: 'exclude', address: TOKEN },
      { list: 'exclude', address: MULTISIG },
    ])
  })
})

describe('PostQuantumPatch', () => {
  it('rejects an address listed twice, or both included and excluded', () => {
    const included = { address: VERIFIER, primitives: ['BN254'] }
    for (const [value, message] of [
      [
        { include: [included, { ...included, primitives: ['KZG'] }] },
        'is listed twice',
      ],
      [{ exclude: [TOKEN, TOKEN] }, 'is listed twice'],
      [
        { exclude: [VERIFIER], include: [included] },
        'is both included and excluded',
      ],
    ] as const) {
      const result = PostQuantumPatch.safeParse(value)
      expect(result.success ? '' : result.message).toInclude(message)
    }
    expect(
      PostQuantumPatch.safeParse({ exclude: [TOKEN], include: [included] })
        .success,
    ).toEqual(true)
  })
})

function patch(value: unknown): PostQuantumPatch {
  return PostQuantumPatch.parse(value)
}

function verdicts(
  ...entries: [ChainSpecificAddress, ContractMutabilityOutput][]
): Map<ChainSpecificAddress, ContractMutabilityOutput> {
  return new Map(entries)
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
