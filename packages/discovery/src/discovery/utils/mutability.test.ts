import { ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { TemplateService } from '../analysis/TemplateService'
import { ColorContract } from '../config/ColorConfig'
import { ConfigReader } from '../config/ConfigReader'
import { ContractPermission } from '../config/PermissionConfig'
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
          $proxyShellBytecodeAddresses: [],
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
          $proxyShellBytecodeAddresses: [],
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

  it('prevents an implementation upgrade from clearing a verifier hardcoded in the proxy shell', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: PROXY,
        name: 'ShellProxy',
        proxyType: 'EIP1967 proxy',
        values: {
          $admin: EOA.toString(),
          $adminProvenance: 'slot',
          verifier: LEAF.toString(),
          $bytecodeAddresses: [],
          $proxyShellBytecodeAddresses: [LEAF.toString()],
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
    const authority = deriveContractAuthority(entries, perms)
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colorMap([]),
    })
    expect(result.get(PROXY)?.verdict).toEqual('upgradeable')
    expect(result.get(LEAF)?.verdict).toEqual('unknown')
  })

  it('marks a standalone protocol-retirement contract replaceable with no upstream callers', () => {
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: ROOT,
        name: 'StandaloneBridge',
        proxyType: 'immutable',
        values: { $bytecodeAddresses: [] },
      },
    ]
    const perms = permMap([])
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
    const result = getContractMutability(entries, {
      authority,
      authorityFresh: true,
      permissionsByAddress: perms,
      colorByAddress: colors,
    })
    expect(result.get(ROOT)).toEqual({ verdict: 'replaceable' })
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
          $proxyShellBytecodeAddresses: [],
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
              $proxyShellBytecodeAddresses: [],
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

      const writeDiscoveries = (executionDelay: number, modHash: Hash256) => {
        const mod = makeModDiscovery(executionDelay)
        mod.permissionsConfigHash = modHash
        writeFileSync(join(modDir, 'discovered.json'), JSON.stringify(mod))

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
      writeDiscoveries(0, Hash256.ZERO)
      const baseDiscoveries = loadDiscoveriesForModelling('shared-mod', cr)
      const baseClingo = generateClingoForDiscoveries(baseDiscoveries, cr, ts)
      const baseHash = generatePermissionConfigHash(
        baseClingo.clingoByProject['shared-mod']!,
      )
      writeDiscoveries(0, baseHash)

      const verdictBefore = computeProjectMutability('consumer-app', cr, ts)
      expect(verdictBefore.get(PROXY)).toEqual({
        verdict: 'upgradeable',
        actors: [EOA],
      })

      // Mutate executionDelay 0 -> 1 in shared-mod on disk (without touching consumer-app)
      writeDiscoveries(1, baseHash)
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

      // Conversely, if shared-mod's permissionsConfigHash actually moves, consumer fails safe
      const stale = cr.readDiscoveryWithReferences('consumer-app')
      stale[1]!.permissionsConfigHash = Hash256.random()
      const staleVerdicts = computeClusterMutability(stale, cr, ts)
      expect(staleVerdicts.get(PROXY)?.verdict).toEqual('unknown')
      expect(staleVerdicts.get(PROXY)?.reasons ?? []).toInclude(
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
          $proxyShellBytecodeAddresses: [],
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
          $proxyShellBytecodeAddresses: [],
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
})
