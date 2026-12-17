import { ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { TemplateService } from '../analysis/TemplateService'
import { ColorContract, RetirementScope } from '../config/ColorConfig'
import { ConfigReader } from '../config/ConfigReader'
import {
  ContractPermission,
  RawPermissionConfiguration,
} from '../config/PermissionConfig'
import {
  generateClingoForDiscoveries,
  generatePermissionConfigHash,
  loadDiscoveriesForModelling,
} from '../modelling/modelPermissions'
import type { DiscoveryOutput, EntryParameters } from '../output/types'
import { deriveContractAuthority } from './authority'
import {
  computeClusterMutability,
  computeProjectMutability,
  getContractMutability,
} from './mutability'

const ZERO = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000000',
)
const DEAD = ChainSpecificAddress(
  'eth:0x000000000000000000000000000000000000dEaD',
)
const EOA = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000101',
)
const ROOT = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000201',
)
const MID = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000202',
)
const LEAF = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000203',
)
const PROXY = ChainSpecificAddress(
  'eth:0x0000000000000000000000000000000000000204',
)

function permMap(
  items: [
    ChainSpecificAddress,
    Parameters<typeof ContractPermission.parse>[0],
  ][],
) {
  return new Map(
    items.map(([addr, cfg]) => [
      addr.toLowerCase(),
      ContractPermission.parse(cfg),
    ]),
  )
}

function colorMap(
  items: [ChainSpecificAddress, Parameters<typeof ColorContract.parse>[0]][],
) {
  return new Map(
    items.map(([addr, cfg]) => [addr.toLowerCase(), ColorContract.parse(cfg)]),
  )
}

describe(getContractMutability.name, () => {
  it('marks a verified active-upgradeable proxy as upgradeable', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: PROXY,
        name: 'VaultProxy',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA.toString(),
          $adminProvenance: 'slot',
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'upgrade', from: PROXY, role: 'admin' },
        ],
      },
    ]
    const perms = permMap([])
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(result.get(PROXY)).toEqual({
      verdict: 'upgradeable',
      actors: [EOA],
    })
  })

  it('marks a stateless verifier reachable only through an active-mutated router field as replaceable', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'Router',
        proxyType: 'immutable',
        values: {
          owner: EOA.toString(),
          verifier: LEAF.toString(),
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'Verifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          {
            permission: 'interact',
            from: ROOT,
            role: '.owner',
            description: 'set verifier',
          },
        ],
      },
    ]
    const perms = permMap([
      [
        ROOT,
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
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(result.get(LEAF)).toEqual({
      verdict: 'replaceable',
      replacedVia: [
        {
          via: ROOT,
          field: 'verifier',
          operation: 'overwrite',
          actors: [EOA],
        },
      ],
    })
  })

  it('propagates immutability through proven-fixed edges from a non-upgradeable user-retirement root', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'Pool',
        proxyType: 'immutable',
        values: {
          verifier: LEAF.toString(),
          $bytecodeAddresses: [LEAF.toString()],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'Verifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
    ]
    const perms = permMap([[ROOT, { dependencies: { verifier: 'fixed' } }]])
    const colors = colorMap([
      [ROOT, { retirement: { kind: 'user', reason: 'Immutable user pool' } }],
    ])
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(result.get(ROOT)).toEqual({
      verdict: 'immutable',
      blockedBy: [ROOT],
    })
    expect(result.get(LEAF)).toEqual({
      verdict: 'immutable',
      blockedBy: [ROOT],
    })
  })

  it('stops Pass 1 immutability propagation at an intermediate contract with unverified upgrade authority', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'Pool',
        proxyType: 'immutable',
        values: { mid: MID.toString(), $bytecodeAddresses: [MID.toString()] },
      },
      {
        type: 'Contract',
        address: MID,
        name: 'UnverifiedProxy',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA.toString(),
          $adminProvenance: 'ownerFallback',
          verifier: LEAF.toString(),
          $bytecodeAddresses: [LEAF.toString()],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'Verifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'upgrade', from: MID, role: 'admin' },
        ],
      },
    ]
    const perms = permMap([
      [ROOT, { dependencies: { mid: 'fixed' } }],
      [MID, { dependencies: { verifier: 'fixed' } }],
    ])
    const colors = colorMap([
      [ROOT, { retirement: { kind: 'user', reason: 'Immutable pool' } }],
    ])
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(result.get(ROOT)?.verdict).toEqual('immutable')
    expect(result.get(MID)?.verdict).toEqual('unknown')
    expect(result.get(LEAF)?.verdict).toEqual('unknown')
  })

  it('does not propagate immutability across a mutable field whose controller is unverified', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'Pool',
        proxyType: 'immutable',
        values: {
          owner: MID.toString(),
          verifier: LEAF.toString(),
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'Contract',
        address: MID,
        name: 'UnmodeledGovernance',
        proxyType: 'immutable',
        values: { $bytecodeAddresses: [] },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'Verifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
    ]
    const perms = permMap([
      [
        ROOT,
        {
          fields: {
            owner: {
              permissions: [{ type: 'interact', mutates: ['verifier'] }],
            },
          },
        },
      ],
    ])
    const colors = colorMap([
      [ROOT, { retirement: { kind: 'user', reason: 'Immutable pool' } }],
    ])
    const authority = deriveContractAuthority(entries, perms)
    expect(authority[ROOT]?.fields?.verifier).toEqual({ status: 'unverified' })
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(result.get(ROOT)?.verdict).toEqual('immutable')
    expect(result.get(LEAF)?.verdict).toEqual('unknown')
  })

  it('blocks replaceable when a non-active contract has an unexplained bytecode literal, errored field, or missing Ethereum bytecode scan', () => {
    const baseEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'Router',
        proxyType: 'immutable',
        values: {
          owner: EOA.toString(),
          verifier: LEAF.toString(),
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'Contract',
        address: MID,
        name: 'HiddenCaller',
        proxyType: 'immutable',
        values: {
          $bytecodeAddresses: [LEAF.toString()],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'Verifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'interact', from: ROOT, role: '.owner' },
        ],
      },
    ]
    const perms = permMap([
      [
        ROOT,
        {
          fields: {
            owner: {
              permissions: [{ type: 'interact', mutates: ['verifier'] }],
            },
          },
        },
      ],
    ])
    const auth = deriveContractAuthority(baseEntries, perms)
    const withHidden = getContractMutability(baseEntries, {
      authority: auth,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(withHidden.get(LEAF)?.verdict).toEqual('unknown')
    expect(withHidden.get(LEAF)?.reasons ?? []).toInclude(
      'hardcoded bytecode reference in HiddenCaller',
    )

    // Even when a writable field also points to LEAF, a hardcoded bytecode literal
    // on the same non-active caller must still block replaceable.
    const withBothWritableAndLiteral: EntryParameters[] = baseEntries.map(
      (e) =>
        e.address === ROOT
          ? {
              ...e,
              values: {
                ...e.values,
                $bytecodeAddresses: [LEAF.toString()],
              },
            }
          : e.address === MID
            ? { ...e, values: { $bytecodeAddresses: [] } }
            : e,
    )
    const bothRes = getContractMutability(withBothWritableAndLiteral, {
      authority: auth,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(bothRes.get(LEAF)?.verdict).toEqual('unknown')
    expect(bothRes.get(LEAF)?.reasons ?? []).toInclude(
      'hardcoded bytecode reference in Router',
    )

    // Without the hidden literal, an errored field on MID still blocks replaceable
    const withError: EntryParameters[] = baseEntries.map((e) =>
      e.address === MID
        ? {
            ...e,
            values: { $bytecodeAddresses: [] },
            errors: { getter: 'revert' },
          }
        : e,
    )
    const errRes = getContractMutability(withError, {
      authority: auth,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(errRes.get(LEAF)?.verdict).toEqual('unknown')
    expect(errRes.get(LEAF)?.reasons ?? []).toInclude(
      'errored discovery field HiddenCaller.getter',
    )

    // Missing $bytecodeAddresses on an Ethereum contract fails closed as unscanned
    const withUnscanned: EntryParameters[] = baseEntries.map((e) =>
      e.address === MID ? { ...e, values: {} } : e,
    )
    const unscannedRes = getContractMutability(withUnscanned, {
      authority: auth,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(unscannedRes.get(LEAF)?.verdict).toEqual('unknown')
    expect(unscannedRes.get(LEAF)?.reasons ?? []).toInclude(
      'unscanned bytecode on HiddenCaller',
    )
  })

  it('refuses confident immutable or replaceable verdicts for unverified contracts', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'UnverifiedPool',
        proxyType: 'immutable',
        unverified: true,
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
    ]
    const perms = permMap([])
    const colors = colorMap([
      [ROOT, { retirement: { kind: 'user', reason: 'Pool' } }],
    ])
    const authority = deriveContractAuthority(entries, perms)
    const res = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(res.get(ROOT)?.verdict).toEqual('unknown')
    expect(res.get(ROOT)?.reasons ?? []).toInclude('unverified source')

    // Even with standalone: true, unverified source stays unknown
    const standaloneColors = colorMap([
      [ROOT, { retirement: { kind: 'protocol', standalone: true } }],
    ])
    const res2 = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: standaloneColors,
    })
    expect(res2.get(ROOT)?.verdict).toEqual('unknown')
  })

  it('marks a standalone protocol-retirement contract replaceable only with active retirement authority and propagates it downstream', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'StandaloneBridge',
        proxyType: 'immutable',
        values: {
          owner: EOA.toString(),
          verifier: LEAF.toString(),
          $bytecodeAddresses: [LEAF.toString()],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'ChildVerifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'interact', from: ROOT, role: '.owner' },
        ],
      },
    ]
    const perms = permMap([
      [
        ROOT,
        {
          dependencies: { verifier: 'fixed' },
          fields: {
            owner: {
              permissions: [{ type: 'interact', retires: true }],
            },
          },
        },
      ],
    ])
    const colors = colorMap([
      [
        ROOT,
        {
          retirement: {
            kind: 'protocol',
            standalone: true,
            reason: 'Owner can swap allocator to an ERC-1271 contract',
          },
        },
      ],
    ])
    const authority = deriveContractAuthority(entries, perms)
    const fresh = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    const expectedStep = {
      via: ROOT,
      operation: 'retire' as const,
      actors: [EOA],
    }
    expect(fresh.get(ROOT)).toEqual({
      verdict: 'replaceable',
      replacedVia: [expectedStep],
    })
    expect(fresh.get(LEAF)).toEqual({
      verdict: 'replaceable',
      replacedVia: [expectedStep],
    })

    const stale = getContractMutability(entries, {
      authority,
      authorityFresh: false,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(stale.get(ROOT)?.verdict).toEqual('unknown')
    expect(stale.get(ROOT)?.reasons ?? []).toInclude('authority needs remodel')
    expect(stale.get(ROOT)?.reasons ?? []).toInclude(
      'unverified retirement authority',
    )

    // Without a retires permission, standalone stays unknown
    const unmodeledPerms = permMap([
      [ROOT, { dependencies: { verifier: 'fixed' } }],
    ])
    const unmodeledAuthority = deriveContractAuthority(entries, unmodeledPerms)
    const unmodeled = getContractMutability(entries, {
      authority: unmodeledAuthority,
      authorityFresh: true,
      permissionsByAddress: unmodeledPerms,
      colorByAddress: colors,
    })
    expect(unmodeled.get(ROOT)?.verdict).toEqual('unknown')
    expect(unmodeled.get(ROOT)?.reasons ?? []).toInclude(
      'no modeled retirement authority',
    )

    // Burned owner on standalone contract fails closed to unknown
    const burnedEntries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'StandaloneBridge',
        proxyType: 'immutable',
        values: {
          owner: ZERO.toString(),
          $bytecodeAddresses: [],
        },
      },
    ]
    const burnedAuthority = deriveContractAuthority(burnedEntries, perms)
    const burned = getContractMutability(burnedEntries, {
      authority: burnedAuthority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(burned.get(ROOT)?.verdict).toEqual('unknown')
    expect(burned.get(ROOT)?.reasons ?? []).toInclude(
      'no active retirement authority',
    )
  })

  it('requires $stateless: true or explicit retirement scope for replaceable verdicts', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: PROXY,
        name: 'Caller',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA.toString(),
          $adminProvenance: 'slot',
          verifier: LEAF.toString(),
          $bytecodeAddresses: [LEAF.toString()],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'StatefulTarget',
        proxyType: 'immutable',
        values: { $bytecodeAddresses: [] },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'upgrade', from: PROXY, role: 'admin' },
        ],
      },
    ]
    const perms = permMap([])
    const authority = deriveContractAuthority(entries, perms)
    const res = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(res.get(LEAF)?.verdict).toEqual('unknown')
    expect(res.get(LEAF)?.reasons ?? []).toInclude('missing retirement scope')
  })

  it('rejects schema typos inside retirement and permissions and requires reason on user retirement', () => {
    expect(RetirementScope.safeValidate({ kind: 'user' }).success).toEqual(
      false,
    )
    expect(
      RetirementScope.safeValidate({ kind: 'protocol', standlone: true })
        .success,
    ).toEqual(false)
    expect(
      RawPermissionConfiguration.safeParse({
        type: 'interact',
        mutats: ['verifier'],
      }).success,
    ).toEqual(false)
  })

  it('fails safe to unknown when authorityFresh is false (stale modelledAgainst)', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: PROXY,
        name: 'VaultProxy',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA.toString(),
          $adminProvenance: 'slot',
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'upgrade', from: PROXY, role: 'admin' },
        ],
      },
    ]
    const perms = permMap([])
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: false,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(result.get(PROXY)?.verdict).toEqual('unknown')
    expect(result.get(PROXY)?.reasons ?? []).toInclude(
      'authority needs remodel',
    )
  })

  it('changing a non-address value in a shared module changes no permissionsConfigHash and no consumer verdict', () => {
    const dir = mkdtempSync(join(tmpdir(), 'mutability-freshness-'))
    try {
      const modDir = join(dir, 'shared-mod')
      const appDir = join(dir, 'consumer-app')
      mkdirSync(modDir, { recursive: true })
      mkdirSync(appDir, { recursive: true })

      writeFileSync(
        join(modDir, 'config.jsonc'),
        JSON.stringify({ name: 'shared-mod', initialAddresses: [PROXY] }),
      )
      writeFileSync(
        join(appDir, 'config.jsonc'),
        JSON.stringify({ name: 'consumer-app', initialAddresses: [LEAF] }),
      )

      const makeModDiscovery = (executionDelay: number): DiscoveryOutput => ({
        name: 'shared-mod',
        timestamp: 1,
        configHash: Hash256.random(),
        entries: [
          {
            type: 'Contract',
            address: PROXY,
            name: 'SharedProxy',
            proxyType: 'EIP1967 proxy',
            values: {
              $admin: EOA.toString(),
              $adminProvenance: 'slot',
              executionDelay,
              $bytecodeAddresses: [],
            },
          },
          { type: 'EOA', address: EOA },
        ],
        abis: {},
        usedTemplates: {},
        usedBlockNumbers: { ethereum: 1 },
        modelledAgainst: {},
        permissions: {
          [EOA]: {
            receivedPermissions: [
              { permission: 'upgrade', from: PROXY, role: 'admin' },
            ],
          },
        },
      })

      const writeSharedMod = (executionDelay: number, modHash: Hash256) => {
        const mod = makeModDiscovery(executionDelay)
        mod.permissionsConfigHash = modHash
        writeFileSync(join(modDir, 'discovered.json'), JSON.stringify(mod))
      }

      const writeConsumerApp = (modHash: Hash256) => {
        const app: DiscoveryOutput = {
          name: 'consumer-app',
          timestamp: 1,
          configHash: Hash256.random(),
          entries: [
            {
              type: 'Reference',
              address: PROXY,
              name: 'SharedProxy',
              targetProject: 'shared-mod',
              targetType: 'Contract',
            },
            {
              type: 'Contract',
              address: LEAF,
              name: 'AppVerifier',
              proxyType: 'immutable',
              values: { $stateless: true, $bytecodeAddresses: [] },
            },
          ],
          abis: {},
          usedTemplates: {},
          usedBlockNumbers: { ethereum: 1 },
          permissionsConfigHash: Hash256.random(),
          modelledAgainst: { 'shared-mod': modHash },
          permissions: {
            [EOA]: {
              receivedPermissions: [
                { permission: 'upgrade', from: PROXY, role: 'admin' },
              ],
            },
          },
        }
        writeFileSync(join(appDir, 'discovered.json'), JSON.stringify(app))
      }

      const cr = new ConfigReader(dir)
      const ts = new TemplateService(dir)

      // Compute baseline shared-mod permissionsConfigHash with executionDelay = 0
      writeSharedMod(0, Hash256.ZERO)
      const baseDiscoveries = loadDiscoveriesForModelling('shared-mod', cr)
      const baseClingo = generateClingoForDiscoveries(baseDiscoveries, cr, ts)
      const baseHash = generatePermissionConfigHash(
        baseClingo.clingoByProject['shared-mod']!,
      )
      writeSharedMod(0, baseHash)
      writeConsumerApp(baseHash)

      const verdictBefore = computeProjectMutability('consumer-app', cr, ts)
      expect(verdictBefore.get(PROXY)).toEqual({
        verdict: 'upgradeable',
        actors: [EOA],
      })

      // Mutate executionDelay 0 -> 1 in shared-mod on disk without touching consumer-app
      writeSharedMod(1, baseHash)
      const afterDiscoveries = loadDiscoveriesForModelling('shared-mod', cr)
      const afterClingo = generateClingoForDiscoveries(afterDiscoveries, cr, ts)
      const afterHash = generatePermissionConfigHash(
        afterClingo.clingoByProject['shared-mod']!,
      )

      // Hash formula is unchanged and consumer verdict stays upgradeable (no false staleness)
      expect(afterHash).toEqual(baseHash)
      const verdictAfter = computeProjectMutability('consumer-app', cr, ts)
      expect(verdictAfter.get(PROXY)).toEqual({
        verdict: 'upgradeable',
        actors: [EOA],
      })

      // Conversely, if shared-mod's permissionsConfigHash actually moves, or own hash is missing, consumer fails safe
      const stale = cr.readDiscoveryWithReferences('consumer-app')
      stale[1]!.permissionsConfigHash = Hash256.random()
      const staleVerdicts = computeClusterMutability(stale, cr, ts)
      expect(staleVerdicts.get(PROXY)?.verdict).toEqual('unknown')
      expect(staleVerdicts.get(PROXY)?.reasons ?? []).toInclude(
        'authority needs remodel',
      )

      const missingOwnHash = cr.readDiscoveryWithReferences('consumer-app')
      missingOwnHash[0]!.permissionsConfigHash = undefined
      const missingOwnVerdicts = computeClusterMutability(
        missingOwnHash,
        cr,
        ts,
      )
      expect(missingOwnVerdicts.get(PROXY)?.verdict).toEqual('unknown')
      expect(missingOwnVerdicts.get(PROXY)?.reasons ?? []).toInclude(
        'authority needs remodel',
      )
    } finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  it('ignores Reference stubs when the target entry is loaded, and fails safe on dangling Reference stubs', () => {
    const resolvedEntries: EntryParameters[] = [
      {
        type: 'Reference',
        address: PROXY,
        name: 'SharedProxy',
        targetProject: 'shared',
        targetType: 'Contract',
      },
      {
        type: 'Contract',
        address: PROXY,
        name: 'SharedProxy',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA.toString(),
          $adminProvenance: 'slot',
          verifier: LEAF.toString(),
          $bytecodeAddresses: [LEAF.toString()],
        },
      },
      {
        type: 'Contract',
        address: LEAF,
        name: 'Verifier',
        proxyType: 'immutable',
        values: { $stateless: true, $bytecodeAddresses: [] },
      },
      {
        type: 'EOA',
        address: EOA,
        receivedPermissions: [
          { permission: 'upgrade', from: PROXY, role: 'admin' },
        ],
      },
    ]
    const perms = permMap([])
    const auth = deriveContractAuthority(resolvedEntries, perms)
    const ok = getContractMutability(resolvedEntries, {
      authority: auth,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(ok.get(LEAF)?.verdict).toEqual('replaceable')

    const withDangling: EntryParameters[] = [
      ...resolvedEntries,
      {
        type: 'Reference',
        address: MID,
        name: 'UnloadedModule',
        targetProject: 'missing',
        targetType: 'Contract',
      },
    ]
    const blocked = getContractMutability(withDangling, {
      authority: auth,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(blocked.get(LEAF)?.verdict).toEqual('unknown')
    expect(blocked.get(LEAF)?.reasons ?? []).toInclude(
      'unmodeled reference UnloadedModule',
    )
  })

  it('marks a renounced burn-admin user-retirement proxy as immutable', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: PROXY,
        name: 'RenouncedProxy',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: DEAD.toString(),
          $adminProvenance: 'slot',
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'EOA',
        address: DEAD,
        receivedPermissions: [
          { permission: 'upgrade', from: PROXY, role: 'admin' },
        ],
      },
      { type: 'EOA', address: ZERO },
    ]
    const perms = permMap([])
    const colors = colorMap([
      [PROXY, { retirement: { kind: 'user', reason: 'Renounced proxy' } }],
    ])
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(result.get(PROXY)).toEqual({
      verdict: 'immutable',
      blockedBy: [PROXY],
    })
  })

  it('tracks $safeGuard as a $self-mutable edge that resolves only when the guard is verified non-blocking', () => {
    const SAFE = ChainSpecificAddress(
      'eth:0x3333333333333333333333333333333333333333',
    )
    const GUARD = ChainSpecificAddress(
      'eth:0x4444444444444444444444444444444444444444',
    )
    const SIGNER = ChainSpecificAddress(
      'eth:0x5555555555555555555555555555555555555555',
    )
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: SAFE,
        name: 'Safe',
        proxyType: 'gnosis safe',
        values: {
          $members: [SIGNER.toString()],
          $threshold: 1,
          $safeGuard: GUARD.toString(),
          $bytecodeAddresses: [],
        },
      },
      {
        type: 'Contract',
        address: GUARD,
        name: 'Guard',
        proxyType: 'immutable',
        values: {
          $immutable: true,
          safeAddress: SAFE.toString(),
          $bytecodeAddresses: [],
        },
      },
      { type: 'EOA', address: SIGNER },
    ]
    const colors = colorMap([
      [GUARD, { retirement: { kind: 'protocol', reason: 'Safe guard' } }],
    ])

    // Without nonBlockingSafeGuardFor, the guarded Safe is not live -> fails closed.
    const unverifiedPerms = permMap([
      [SAFE, { dependencies: { $safeGuard: '$self' } }],
    ])
    const unverifiedResult = getContractMutability(entries, {
      authority: deriveContractAuthority(entries, unverifiedPerms),
      authorityFresh: true,
      permissionsByAddress: unverifiedPerms,
      colorByAddress: colors,
    })
    expect(unverifiedResult.get(GUARD)?.verdict).toEqual('unknown')

    // With nonBlockingSafeGuardFor pointing back to the Safe, the Safe is live
    // and can cut $safeGuard itself.
    const verifiedPerms = permMap([
      [SAFE, { dependencies: { $safeGuard: '$self' } }],
      [GUARD, { nonBlockingSafeGuardFor: 'safeAddress' }],
    ])
    const verifiedResult = getContractMutability(entries, {
      authority: deriveContractAuthority(entries, verifiedPerms),
      authorityFresh: true,
      permissionsByAddress: verifiedPerms,
      colorByAddress: colors,
    })
    expect(verifiedResult.get(GUARD)?.verdict).toEqual('replaceable')
  })
})
