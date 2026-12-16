import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  ContractPermission,
  RawPermissionConfiguration,
} from '../config/PermissionConfig'
import type { EntryParameters } from '../output/types'
import { deriveContractAuthority } from './authority'

const ZERO = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000000',
)
const DEAD = ChainSpecificAddress(
  'eth:0x000000000000000000000000000000000000dEaD',
)
const EOA1 = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000101',
)
const EOA2 = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000102',
)
const UNDISCOVERED = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000999',
)
const SAFE = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000201',
)
const SAFE2 = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000202',
)
const GUARD = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000203',
)
const PROXY_ADMIN = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000301',
)
const TARGET = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000401',
)

function eoa(
  address: ChainSpecificAddress,
  receivedPermissions?: EntryParameters['receivedPermissions'],
): EntryParameters {
  return { type: 'EOA', address, receivedPermissions }
}

function safe(
  address: ChainSpecificAddress,
  members: ChainSpecificAddress[],
  threshold: number,
  safeGuard: ChainSpecificAddress | undefined,
  receivedPermissions?: EntryParameters['receivedPermissions'],
): EntryParameters {
  return {
    type: 'Contract',
    address,
    proxyType: 'gnosis safe',
    values: {
      $members: members.map((m) => m.toString()),
      $threshold: threshold,
      ...(safeGuard !== undefined ? { $safeGuard: safeGuard.toString() } : {}),
    },
    receivedPermissions,
  }
}

function proxy(
  address: ChainSpecificAddress,
  admin: ChainSpecificAddress,
  provenance: 'slot' | 'ownerFallback' | 'zero' = 'slot',
  extraValues?: EntryParameters['values'],
): EntryParameters {
  return {
    type: 'Contract',
    address,
    proxyType: 'EIP1967 proxy',
    values: {
      $admin: admin.toString(),
      $adminProvenance: provenance,
      ...extraValues,
    },
  }
}

function permsMap(
  entries: [
    ChainSpecificAddress,
    Parameters<typeof ContractPermission.parse>[0],
  ][],
): Map<string, ContractPermission> {
  return new Map(
    entries.map(([addr, cfg]) => [
      addr.toLowerCase(),
      ContractPermission.parse(cfg),
    ]),
  )
}

describe(deriveContractAuthority.name, () => {
  it('resolves an active multi-actor upgrade matching all published receivers', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1, EOA2], 2, ZERO, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      eoa(EOA1, [
        { permission: 'upgrade', from: TARGET, role: '.owner', delay: 86400 },
      ]),
      eoa(EOA2),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({
      status: 'active',
      actors: [EOA1, SAFE],
    })
  })

  it('returns unverified for a guarded Safe without nonBlockingSafeGuardFor', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1], 1, GUARD, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      { type: 'Contract', address: GUARD, proxyType: 'immutable' },
      eoa(EOA1),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('accepts a guarded Safe only when nonBlockingSafeGuardFor points back to that exact Safe', () => {
    const matchingGuard: EntryParameters = {
      type: 'Contract',
      address: GUARD,
      proxyType: 'immutable',
      values: { safe: SAFE.toString() },
    }
    const mismatchedGuard: EntryParameters = {
      type: 'Contract',
      address: GUARD,
      proxyType: 'immutable',
      values: { safe: SAFE2.toString() },
    }
    const baseEntries = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1, EOA2], 2, GUARD, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      eoa(EOA1),
      eoa(EOA2),
    ]
    const cfg = permsMap([[GUARD, { nonBlockingSafeGuardFor: 'safe' }]])

    const ok = deriveContractAuthority([...baseEntries, matchingGuard], cfg)
    expect(ok[TARGET]?.generalUpgrade).toEqual({
      status: 'active',
      actors: [SAFE],
    })

    const bad = deriveContractAuthority([...baseEntries, mismatchedGuard], cfg)
    expect(bad[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('blocks a guarded 1-of-1 Safe even when its single owner is the final receiver via that Safe', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1], 1, GUARD),
      { type: 'Contract', address: GUARD, proxyType: 'immutable' },
      eoa(EOA1, [
        {
          permission: 'upgrade',
          from: TARGET,
          role: 'admin',
          via: [{ address: SAFE }],
        },
      ]),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('terminates on cyclic mutually owning Safes without falsely marking them active', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [SAFE2], 1, ZERO, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      safe(SAFE2, [SAFE], 1, ZERO),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade.status).not.toEqual('active')
  })

  it('returns unverified (never none) when an upgrade admin is an undiscovered address', () => {
    const entries: EntryParameters[] = [proxy(TARGET, UNDISCOVERED)]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('returns unverified (never none) when a field mutator holds an undiscovered address', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: UNDISCOVERED.toString() },
      },
    ]
    const cfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                {
                  type: 'interact',
                  mutates: ['verifier'],
                  description: 'set verifier',
                },
              ],
            },
          },
        },
      ],
    ])
    const auth = deriveContractAuthority(entries, cfg)
    expect(auth[TARGET]?.fields?.verifier).toEqual({ status: 'unverified' })
  })

  it('returns unverified when a hop on the via path carries a condition', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, PROXY_ADMIN),
      { type: 'Contract', address: PROXY_ADMIN, proxyType: 'immutable' },
      eoa(EOA1, [
        {
          permission: 'upgrade',
          from: TARGET,
          role: 'admin',
          via: [{ address: PROXY_ADMIN, condition: 'only when paused' }],
        },
      ]),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('returns none when a verified proxy admin resolves exclusively to a burn address', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, PROXY_ADMIN),
      { type: 'Contract', address: PROXY_ADMIN, proxyType: 'immutable' },
      eoa(DEAD, [
        {
          permission: 'upgrade',
          from: TARGET,
          role: 'admin',
          via: [{ address: PROXY_ADMIN }],
        },
      ]),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'none' })
  })

  it('returns unverified (never none) for contracts with unverified source', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        unverified: true,
      },
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('does not treat an L1->L2 aliased EOA as live', () => {
    const l1 = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000101',
    )
    const aliased = ChainSpecificAddress(
      'base:0x1111000000000000000000000000000000001212',
    )
    const l2Proxy = ChainSpecificAddress(
      'base:0x0000000000000000000000000000000000000401',
    )
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: l2Proxy,
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: aliased.toString(),
          $adminProvenance: 'slot',
        },
      },
      { type: 'Contract', address: l1, proxyType: 'immutable' },
      eoa(aliased, [{ permission: 'upgrade', from: l2Proxy, role: 'admin' }]),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[l2Proxy]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('requires multisig live member count to reach threshold (including nested guarded Safes)', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1, DEAD], 2, ZERO, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      eoa(EOA1),
      eoa(DEAD),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })

    // An unguarded 2-of-2 outer Safe must not bypass an unverified guard on a member Safe.
    const nestedEntries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1, SAFE2], 2, ZERO, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      safe(SAFE2, [EOA2], 1, GUARD),
      { type: 'Contract', address: GUARD, proxyType: 'immutable' },
      eoa(EOA1),
      eoa(EOA2),
    ]
    const nestedAuth = deriveContractAuthority(nestedEntries, new Map())
    expect(nestedAuth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('returns unverified when the permission itself carries a condition', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, EOA1),
      eoa(EOA1, [
        {
          permission: 'upgrade',
          from: TARGET,
          role: 'admin',
          condition: 'only after governance vote',
        },
      ]),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('returns unverified when a raw non-burn contract holder has no published receiver', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, PROXY_ADMIN),
      { type: 'Contract', address: PROXY_ADMIN, proxyType: 'immutable' },
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('handles malformed $safeGuard values without throwing and fails closed to unverified', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      {
        type: 'Contract',
        address: SAFE,
        proxyType: 'gnosis safe',
        values: {
          $members: [EOA1.toString()],
          $threshold: 1,
          $safeGuard: 'not-a-valid-address',
        },
        receivedPermissions: [
          { permission: 'upgrade', from: TARGET, role: 'admin' },
        ],
      },
      eoa(EOA1),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('returns unverified when an explicit upgrade field has a discovery error', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        errors: { owner: 'RPC error' },
      },
    ]
    const cfg = permsMap([
      [TARGET, { fields: { owner: { permissions: [{ type: 'upgrade' }] } } }],
    ])
    const auth = deriveContractAuthority(entries, cfg)
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('preserves explicit non-$admin upgrade declarations named role: "admin" on immutable contracts', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [{ permission: 'upgrade', from: TARGET, role: 'admin' }]),
    ]
    const cfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: { permissions: [{ type: 'upgrade', role: 'admin' }] },
          },
        },
      ],
    ])
    const auth = deriveContractAuthority(entries, cfg)
    expect(auth[TARGET]?.generalUpgrade).toEqual({
      status: 'active',
      actors: [EOA1],
    })
  })

  it('fails closed to unverified when another field collides on the same (type, role) as a mutates permission', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: {
          verifierAdmin: DEAD.toString(),
          pauseAdmin: EOA1.toString(),
        },
      },
      eoa(DEAD),
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: 'operator' }]),
    ]
    const cfg = permsMap([
      [
        TARGET,
        {
          fields: {
            verifierAdmin: {
              permissions: [
                {
                  type: 'interact',
                  role: 'operator',
                  mutates: ['verifier'],
                },
              ],
            },
            pauseAdmin: {
              permissions: [{ type: 'interact', role: 'operator' }],
            },
          },
        },
      ],
    ])
    const auth = deriveContractAuthority(entries, cfg)
    expect(auth[TARGET]?.fields?.verifier).toEqual({ status: 'unverified' })
  })

  it('allows multiple interact permissions on the same actor field while failing closed on conditional mutates', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: '.owner' }]),
    ]
    const unconditionalCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                { type: 'interact', mutates: ['verifier'] },
                { type: 'interact', description: 'withdraw fees' },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(entries, unconditionalCfg)[TARGET]?.fields
        ?.verifier,
    ).toEqual({ status: 'active', actors: [EOA1] })

    const conditionalCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                {
                  type: 'interact',
                  mutates: ['verifier'],
                  condition: 'only when paused',
                },
                { type: 'interact', description: 'withdraw fees' },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(entries, conditionalCfg)[TARGET]?.fields
        ?.verifier,
    ).toEqual({ status: 'unverified' })
  })

  it('does not seed a guarded Safe as live via canActIndependently and keeps unverified proxy provenance unresolved', () => {
    const guardedSafeEntries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1, EOA2], 2, GUARD, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      { type: 'Contract', address: GUARD, proxyType: 'immutable' },
      eoa(EOA1),
      eoa(EOA2),
    ]
    const guardedCfg = permsMap([[SAFE, { canActIndependently: true }]])
    expect(
      deriveContractAuthority(guardedSafeEntries, guardedCfg)[TARGET]
        ?.generalUpgrade,
    ).toEqual({ status: 'unverified' })

    const zeroProvEntries: EntryParameters[] = [
      proxy(TARGET, ZERO, 'zero', { owner: DEAD.toString() }),
      eoa(DEAD),
    ]
    const zeroProvCfg = permsMap([
      [TARGET, { fields: { owner: { permissions: [{ type: 'upgrade' }] } } }],
    ])
    expect(
      deriveContractAuthority(zeroProvEntries, zeroProvCfg)[TARGET]
        ?.generalUpgrade,
    ).toEqual({ status: 'unverified' })
  })

  it('derives $self field authority from contract liveness or upgradeability', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
      },
    ]
    const liveCfg = permsMap([
      [
        TARGET,
        { canActIndependently: true, dependencies: { verifier: '$self' } },
      ],
    ])
    expect(
      deriveContractAuthority(entries, liveCfg)[TARGET]?.fields?.verifier,
    ).toEqual({
      status: 'active',
      actors: [TARGET],
    })

    const unverifiedCfg = permsMap([
      [TARGET, { dependencies: { verifier: '$self' } }],
    ])
    expect(
      deriveContractAuthority(entries, unverifiedCfg)[TARGET]?.fields?.verifier,
    ).toEqual({ status: 'unverified' })
  })

  it('does not trust an unverified EIP-1967 ownerFallback $admin as active general upgrade', () => {
    const entries: EntryParameters[] = [
      proxy(TARGET, EOA1, 'ownerFallback'),
      eoa(EOA1, [{ permission: 'upgrade', from: TARGET, role: 'admin' }]),
    ]
    const auth = deriveContractAuthority(entries, new Map())
    expect(auth[TARGET]?.generalUpgrade).toEqual({ status: 'unverified' })
  })

  it('resolves field mutation authority declared on an act permission via directlyReceivedPermissions', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: SAFE.toString() },
      },
      {
        ...safe(SAFE, [EOA1, EOA2], 1, ZERO),
        directlyReceivedPermissions: [
          { permission: 'act', from: TARGET, role: '.owner' },
        ],
      },
      eoa(EOA1),
      eoa(EOA2),
    ]
    const cfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'act', mutates: ['aggregator'] }],
            },
          },
        },
      ],
    ])
    const auth = deriveContractAuthority(entries, cfg)
    expect(auth[TARGET]?.fields?.aggregator).toEqual({
      status: 'active',
      actors: [SAFE],
    })
  })

  it('propagates act mutators through multi-hop unconditional act chains and blocks on guarded Safes', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: PROXY_ADMIN.toString() },
      },
      {
        type: 'Contract',
        address: PROXY_ADMIN,
        proxyType: 'immutable',
        directlyReceivedPermissions: [
          { permission: 'act', from: TARGET, role: '.owner' },
        ],
      },
      {
        ...safe(SAFE, [EOA1], 1, ZERO),
        directlyReceivedPermissions: [
          { permission: 'act', from: PROXY_ADMIN, role: '.owner' },
        ],
      },
      eoa(EOA1),
    ]
    const cfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'act', mutates: ['aggregator'] }],
            },
          },
        },
      ],
    ])
    const auth = deriveContractAuthority(entries, cfg)
    expect(auth[TARGET]?.fields?.aggregator).toEqual({
      status: 'active',
      actors: [SAFE],
    })

    // Adding an unverified guard to the Safe stops the act chain from becoming active.
    const guardedEntries: EntryParameters[] = entries.map((e) =>
      e.address === SAFE
        ? { ...e, values: { ...e.values, $safeGuard: GUARD.toString() } }
        : e,
    )
    const guardedAuth = deriveContractAuthority(guardedEntries, cfg)
    expect(guardedAuth[TARGET]?.fields?.aggregator).toEqual({
      status: 'unverified',
    })
  })

  it('keeps field authority unverified on unverified source or errored actor fields even with burn holders', () => {
    const cfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'interact', mutates: ['verifier'] }],
            },
          },
        },
      ],
    ])

    const unverifiedEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        unverified: true,
        values: { owner: DEAD.toString() },
      },
      eoa(DEAD),
    ]
    expect(
      deriveContractAuthority(unverifiedEntries, cfg)[TARGET]?.fields?.verifier,
    ).toEqual({ status: 'unverified' })

    const erroredEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: DEAD.toString() },
        errors: { owner: 'RPC error' },
      },
      eoa(DEAD),
    ]
    expect(
      deriveContractAuthority(erroredEntries, cfg)[TARGET]?.fields?.verifier,
    ).toEqual({ status: 'unverified' })
  })

  it('rejects conditional act propagation, conditional act mutators, mismatched permission type or role, and missing $safeGuard', () => {
    const actCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'act', mutates: ['aggregator'] }],
            },
          },
        },
      ],
    ])

    // Conditional intermediate act must not pass liveness to PROXY_ADMIN.
    const condHopEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: PROXY_ADMIN.toString() },
      },
      {
        type: 'Contract',
        address: PROXY_ADMIN,
        proxyType: 'immutable',
        directlyReceivedPermissions: [
          { permission: 'act', from: TARGET, role: '.owner' },
        ],
      },
      {
        ...eoa(EOA1),
        directlyReceivedPermissions: [
          {
            permission: 'act',
            from: PROXY_ADMIN,
            role: '.owner',
            condition: 'only in emergency',
          },
        ],
      },
    ]
    expect(
      deriveContractAuthority(condHopEntries, actCfg)[TARGET]?.fields
        ?.aggregator,
    ).toEqual({ status: 'unverified' })

    // Conditional direct act mutator must not resolve to liveOrigins.
    const condDirectEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: SAFE.toString() },
      },
      {
        ...safe(SAFE, [EOA1], 1, ZERO),
        directlyReceivedPermissions: [
          {
            permission: 'act',
            from: TARGET,
            role: '.owner',
            condition: 'only after timelock vote',
          },
        ],
      },
      eoa(EOA1),
    ]
    expect(
      deriveContractAuthority(condDirectEntries, actCfg)[TARGET]?.fields
        ?.aggregator,
    ).toEqual({ status: 'unverified' })

    // Mismatched permission type or role must never credit a mutates declaration.
    const interactCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'interact', mutates: ['verifier'] }],
            },
          },
        },
      ],
    ])
    const wrongTypeEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [{ permission: 'upgrade', from: TARGET, role: '.owner' }]),
    ]
    expect(
      deriveContractAuthority(wrongTypeEntries, interactCfg)[TARGET]?.fields
        ?.verifier,
    ).toEqual({ status: 'unverified' })

    const wrongRoleEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: '.other' }]),
    ]
    expect(
      deriveContractAuthority(wrongRoleEntries, interactCfg)[TARGET]?.fields
        ?.verifier,
    ).toEqual({ status: 'unverified' })

    // Missing $safeGuard on a Safe must fail closed to unverified (never active).
    const missingGuardEntries: EntryParameters[] = [
      proxy(TARGET, SAFE),
      safe(SAFE, [EOA1, EOA2], 2, undefined, [
        { permission: 'upgrade', from: TARGET, role: 'admin' },
      ]),
      eoa(EOA1),
      eoa(EOA2),
    ]
    expect(
      deriveContractAuthority(missingGuardEntries, new Map())[TARGET]
        ?.generalUpgrade,
    ).toEqual({ status: 'unverified' })
  })

  it('derives standalone retirement authority from retires permissions with fail-closed checks', () => {
    const retireCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'interact', retires: true }],
            },
          },
        },
      ],
    ])

    const activeEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: '.owner' }]),
    ]
    expect(
      deriveContractAuthority(activeEntries, retireCfg)[TARGET]?.retirement,
    ).toEqual({
      status: 'active',
      actors: [EOA1],
    })

    const burnedEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: ZERO.toString() },
      },
    ]
    expect(
      deriveContractAuthority(burnedEntries, retireCfg)[TARGET]?.retirement,
    ).toEqual({
      status: 'none',
    })

    const conditionalCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                {
                  type: 'interact',
                  retires: true,
                  condition: 'only in emergency',
                },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(activeEntries, conditionalCfg)[TARGET]
        ?.retirement,
    ).toEqual({ status: 'unverified' })

    const collidingCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                { type: 'interact', role: 'shared', retires: true },
              ],
            },
            other: {
              permissions: [{ type: 'interact', role: 'shared' }],
            },
          },
        },
      ],
    ])
    const collidingEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: ZERO.toString(), other: EOA1.toString() },
      },
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: 'shared' }]),
    ]
    expect(
      deriveContractAuthority(collidingEntries, collidingCfg)[TARGET]
        ?.retirement,
    ).toEqual({ status: 'unverified' })

    // An errored actor field must never establish active authority even when a
    // value and receivedPermission exist, while an independent valid field stays eligible.
    const erroredEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
        errors: { owner: 'execution reverted' },
      },
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: '.owner' }]),
    ]
    expect(
      deriveContractAuthority(erroredEntries, retireCfg)[TARGET]?.retirement,
    ).toEqual({ status: 'unverified' })

    const fallbackRetireCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [{ type: 'interact', retires: true }],
            },
            guardian: {
              permissions: [{ type: 'interact', retires: true }],
            },
          },
        },
      ],
    ])
    const erroredWithValidSibling: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString(), guardian: EOA2.toString() },
        errors: { owner: 'execution reverted' },
      },
      eoa(EOA1, [{ permission: 'interact', from: TARGET, role: '.owner' }]),
      eoa(EOA2, [{ permission: 'interact', from: TARGET, role: '.guardian' }]),
    ]
    expect(
      deriveContractAuthority(erroredWithValidSibling, fallbackRetireCfg)[
        TARGET
      ]?.retirement,
    ).toEqual({ status: 'active', actors: [EOA2] })

    // Unverified $admin proxy provenance cannot credit upgrade-based retirement authority.
    const adminRetireCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            $admin: {
              permissions: [{ type: 'upgrade', role: 'admin', retires: true }],
            },
          },
        },
      ],
    ])
    const unverifiedAdminEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA1.toString(),
          $adminProvenance: 'ownerFallback',
        },
      },
      eoa(EOA1, [{ permission: 'upgrade', from: TARGET, role: 'admin' }]),
    ]
    expect(
      deriveContractAuthority(unverifiedAdminEntries, adminRetireCfg)[TARGET]
        ?.retirement,
    ).toEqual({ status: 'unverified' })
  })

  it('treats conditionAffectsDelayOnly permissions as non-gating while failing closed on collisions and real conditions', () => {
    const delayNote = '(no delay if in emergency state)'
    const timelockAddr = ChainSpecificAddress(
      'eth:0x0000000000000000000000000000000000000302',
    )
    const timelock: EntryParameters = {
      type: 'Contract',
      address: timelockAddr,
      proxyType: 'immutable',
      values: { admin: EOA1.toString() },
    }
    const entries: EntryParameters[] = [
      proxy(TARGET, timelockAddr),
      timelock,
      eoa(EOA1, [
        {
          permission: 'upgrade',
          from: TARGET,
          role: 'admin',
          via: [{ address: timelockAddr, delay: 86400, condition: delayNote }],
        },
      ]),
    ]

    // Without conditionAffectsDelayOnly, the via-hop condition fails closed.
    const gatingCfg = permsMap([
      [
        timelockAddr,
        {
          fields: {
            admin: {
              permissions: [
                { type: 'act', delay: 86400, condition: delayNote },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(entries, gatingCfg)[TARGET]?.generalUpgrade,
    ).toEqual({ status: 'unverified' })

    // With conditionAffectsDelayOnly, the via-hop condition is non-gating.
    const delayOnlyCfg = permsMap([
      [
        timelockAddr,
        {
          fields: {
            admin: {
              permissions: [
                {
                  type: 'act',
                  delay: 86400,
                  condition: delayNote,
                  conditionAffectsDelayOnly: true,
                },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(entries, delayOnlyCfg)[TARGET]?.generalUpgrade,
    ).toEqual({ status: 'active', actors: [EOA1] })

    // If another act permission on the same contract shares the condition string
    // without conditionAffectsDelayOnly, fail closed to unverified.
    const collidingCfg = permsMap([
      [
        timelockAddr,
        {
          fields: {
            admin: {
              permissions: [
                {
                  type: 'act',
                  delay: 86400,
                  condition: delayNote,
                  conditionAffectsDelayOnly: true,
                },
              ],
            },
            emergency: {
              permissions: [{ type: 'act', delay: 0, condition: delayNote }],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(entries, collidingCfg)[TARGET]?.generalUpgrade,
    ).toEqual({ status: 'unverified' })

    // Direct interact permission with conditionAffectsDelayOnly works for mutates.
    const mutatingEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [
        {
          permission: 'interact',
          from: TARGET,
          role: '.owner',
          condition: delayNote,
        },
      ]),
    ]
    const mutatingCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                {
                  type: 'interact',
                  condition: delayNote,
                  conditionAffectsDelayOnly: true,
                  mutates: ['verifier'],
                },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(mutatingEntries, mutatingCfg)[TARGET]?.fields
        ?.verifier,
    ).toEqual({ status: 'active', actors: [EOA1] })

    // If a flagged mutator collides with an unflagged permission sharing the
    // same condition on the same field, an unrelated unconditional sibling
    // must not satisfy it (for both mutates and retires).
    const mutatorCollisionEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: TARGET,
        proxyType: 'immutable',
        values: { owner: EOA1.toString() },
      },
      eoa(EOA1, [
        {
          permission: 'interact',
          from: TARGET,
          role: '.owner',
          condition: delayNote,
        },
        {
          permission: 'interact',
          from: TARGET,
          role: '.owner',
          description: 'withdraw fees',
        },
      ]),
    ]
    const mutatorCollisionCfg = permsMap([
      [
        TARGET,
        {
          fields: {
            owner: {
              permissions: [
                {
                  type: 'interact',
                  condition: delayNote,
                  conditionAffectsDelayOnly: true,
                  mutates: ['verifier'],
                  retires: true,
                },
                {
                  type: 'interact',
                  condition: delayNote,
                  description: 'gating sibling',
                },
                {
                  type: 'interact',
                  description: 'withdraw fees',
                },
              ],
            },
          },
        },
      ],
    ])
    const collisionResult = deriveContractAuthority(
      mutatorCollisionEntries,
      mutatorCollisionCfg,
    )[TARGET]
    expect(collisionResult?.fields?.verifier).toEqual({ status: 'unverified' })
    expect(collisionResult?.retirement).toEqual({ status: 'unverified' })

    // Placeholders in condition text are expanded before matching.
    const placeholderTimelock: EntryParameters = {
      type: 'Contract',
      address: timelockAddr,
      proxyType: 'immutable',
      values: { admin: EOA1.toString(), targetName: 'Agglayer' },
    }
    const placeholderEntries: EntryParameters[] = [
      proxy(TARGET, timelockAddr),
      placeholderTimelock,
      eoa(EOA1, [
        {
          permission: 'upgrade',
          from: TARGET,
          role: 'admin',
          via: [
            {
              address: timelockAddr,
              delay: 86400,
              condition: 'no delay if Agglayer is in emergency state',
            },
          ],
        },
      ]),
    ]
    const placeholderCfg = permsMap([
      [
        timelockAddr,
        {
          fields: {
            admin: {
              permissions: [
                {
                  type: 'act',
                  delay: 86400,
                  condition: 'no delay if {{targetName}} is in emergency state',
                  conditionAffectsDelayOnly: true,
                },
              ],
            },
          },
        },
      ],
    ])
    expect(
      deriveContractAuthority(placeholderEntries, placeholderCfg)[TARGET]
        ?.generalUpgrade,
    ).toEqual({ status: 'active', actors: [EOA1] })

    // Schema check rejects conditionAffectsDelayOnly when condition is omitted.
    expect(() =>
      RawPermissionConfiguration.parse({
        type: 'act',
        conditionAffectsDelayOnly: true,
      }),
    ).toThrow('conditionAffectsDelayOnly requires condition to be set')
  })
})
