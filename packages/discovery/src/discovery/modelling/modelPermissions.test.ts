import { ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { TemplateService } from '../analysis/TemplateService'
import { ConfigReader } from '../config/ConfigReader'
import { getDiscoveryPaths } from '../config/getDiscoveryPaths'
import { attachPermissions } from '../output/attachPermissions'
import type { DiscoveryOutput, EntryParameters } from '../output/types'
import { combinePermissionsIntoDiscovery } from './combinePermissionsIntoDiscovery'
import {
  addReferencedDiscoveries,
  clusterEntries,
  DiscoveryRegistry,
  findStaleReferences,
  generateClingoForDiscoveries,
  generatePermissionConfigHash,
  hashPermissionsConfigInOwnCluster,
  loadDiscoveriesForModelling,
  modelPermissions,
} from './modelPermissions'

describe('cluster permission modelling', () => {
  it('models a fresh handover through transitive disk references and joins one coherent result', async () => {
    const root = mkdtempSync(join(tmpdir(), 'cluster-permissions-'))
    try {
      const diamond = ChainSpecificAddress.from('eth', '0x111')
      const admin = ChainSpecificAddress.from('eth', '0x222')
      const timelock = ChainSpecificAddress.from('eth', '0x333')
      const council = ChainSpecificAddress.from('eth', '0x444')
      const unrelated = ChainSpecificAddress.from('base', '0x555')
      const unrelatedOwner = ChainSpecificAddress.from('base', '0x666')
      const act = (field: string) => ({
        fields: { [field]: { permissions: [{ type: 'act', delay: 60 }] } },
      })
      const outputs = [
        output('consumer', [{ type: 'Contract', address: diamond }]),
        output('shared', [
          { type: 'Contract', address: admin, values: { owner: timelock } },
          { type: 'Reference', address: timelock, targetProject: 'governance' },
          {
            type: 'Contract',
            address: unrelated,
            values: { $admin: unrelatedOwner },
          },
          { type: 'EOA', address: unrelatedOwner },
        ]),
        output('governance', [
          { type: 'Contract', address: timelock, values: { owner: council } },
          { type: 'Contract', address: council },
        ]),
      ]
      for (const discovery of outputs) {
        const dir = join(root, discovery.name)
        mkdirSync(dir)
        writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
        writeFileSync(
          join(dir, 'config.jsonc'),
          JSON.stringify({
            name: discovery.name,
            initialAddresses: [discovery.entries[0]?.address],
            overrides:
              discovery.name === 'shared'
                ? { [admin]: act('owner') }
                : discovery.name === 'governance'
                  ? {
                      [timelock]: act('owner'),
                      [council]: { canActIndependently: true },
                    }
                  : {},
          }),
        )
      }

      // The committed consumer has no reference yet. Only the fresh crawl
      // knows that upgrade authority moved to the module's ProxyAdmin.
      const fresh = output('consumer', [
        { type: 'Contract', address: diamond, values: { $admin: admin } },
        { type: 'Reference', address: admin, targetProject: 'shared' },
      ])
      const reader = new ConfigReader(root)
      const registry = new DiscoveryRegistry()
      registry.set('consumer', fresh)
      addReferencedDiscoveries(registry, 'consumer', reader)
      const paths = getDiscoveryPaths()
      const model = await modelPermissions(
        'consumer',
        registry,
        reader,
        new TemplateService(root),
        paths,
        { debug: false },
      )
      combinePermissionsIntoDiscovery(fresh, model, clusterEntries(registry))

      // The committed module hashes are random here, so they are behind the
      // clingo their configs produce. Provenance must still name the version
      // that was fed to this run: the one each module gets when remodelled.
      expect(findStaleReferences(registry, model.modelledAgainst)).toEqual([
        'governance',
        'shared',
      ])
      const templateService = new TemplateService(root)
      for (const name of ['governance', 'shared']) {
        const own = await modelPermissions(
          name,
          loadDiscoveriesForModelling(name, reader),
          reader,
          templateService,
          paths,
          { debug: false },
        )
        expect(fresh.modelledAgainst[name]).toEqual(own.permissionsConfigHash)
        registry.get(name).discoveryOutput.permissionsConfigHash =
          own.permissionsConfigHash
      }
      expect(Object.keys(fresh.modelledAgainst)).toEqual([
        'governance',
        'shared',
      ])
      expect(findStaleReferences(registry, model.modelledAgainst)).toEqual([])

      const upgrades = fresh.permissions?.[council]?.receivedPermissions ?? []
      expect(upgrades.length).toEqual(1)
      expect(upgrades[0]?.permission).toEqual('upgrade')
      expect(upgrades[0]?.from).toEqual(diamond)
      expect(upgrades[0]?.via?.map((step) => step.address)).toEqual([
        admin,
        timelock,
      ])
      expect(fresh.permissions?.[unrelatedOwner]).toEqual(undefined)
      expect(
        fresh.entries.every((entry) => entry.receivedPermissions === undefined),
      ).toEqual(true)

      const governance = registry.get('governance').discoveryOutput
      // A different, stale model on the referenced file must not contribute.
      governance.permissions = {
        [council]: {
          receivedPermissions: [{ permission: 'upgrade', from: unrelated }],
        },
      }
      attachPermissions([
        fresh,
        registry.get('shared').discoveryOutput,
        governance,
      ])
      expect(
        governance.entries.find((entry) => entry.address === council)
          ?.receivedPermissions,
      ).toEqual(upgrades)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('records a module hash that does not depend on the consumer cluster', async () => {
    const root = mkdtempSync(join(tmpdir(), 'cluster-provenance-'))
    try {
      const diamond = ChainSpecificAddress.from('eth', '0x111')
      const admin = ChainSpecificAddress.from('eth', '0x222')
      const owner = ChainSpecificAddress.from('eth', '0x333')
      // The module's owner lives in a sibling module the module itself never
      // reached, so only the consumer's cluster can resolve that permission.
      const outputs = [
        output('consumer', [
          { type: 'Contract', address: diamond, values: { $admin: admin } },
          { type: 'Reference', address: admin, targetProject: 'module' },
          { type: 'Reference', address: owner, targetProject: 'sibling' },
        ]),
        output('module', [
          { type: 'Contract', address: admin, values: { owner } },
        ]),
        output('sibling', [{ type: 'Contract', address: owner }]),
      ]
      for (const discovery of outputs) {
        const dir = join(root, discovery.name)
        mkdirSync(dir)
        writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
        writeFileSync(
          join(dir, 'config.jsonc'),
          JSON.stringify({
            name: discovery.name,
            initialAddresses: [discovery.entries[0]?.address],
            overrides:
              discovery.name === 'module'
                ? {
                    [admin]: {
                      fields: {
                        owner: { permissions: [{ type: 'act', delay: 60 }] },
                      },
                    },
                  }
                : {},
          }),
        )
      }
      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('consumer', reader)

      const inConsumerCluster = generateClingoForDiscoveries(
        registry,
        reader,
        templateService,
      )
      const ownHash = hashPermissionsConfigInOwnCluster(
        'module',
        reader,
        templateService,
      )
      expect(
        generatePermissionConfigHash(inConsumerCluster.clingoByProject.module!),
      ).not.toEqual(ownHash)

      const model = await modelPermissions(
        'consumer',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      const standalone = await modelPermissions(
        'module',
        loadDiscoveriesForModelling('module', reader),
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.modelledAgainst.module).toEqual(ownHash)
      expect(model.modelledAgainst.module).toEqual(
        standalone.permissionsConfigHash,
      )
      expect(findStaleReferences(registry, model.modelledAgainst)).toEqual([
        'module',
        'sibling',
      ])
      registry.get('module').discoveryOutput.permissionsConfigHash =
        standalone.permissionsConfigHash
      registry.get('sibling').discoveryOutput.permissionsConfigHash =
        model.modelledAgainst.sibling
      expect(findStaleReferences(registry, model.modelledAgainst)).toEqual([])
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })
})

describe('fail-closed Clingo permission modelling', () => {
  const bridge = ChainSpecificAddress.from('eth', '0x111')
  const proxyAdmin = ChainSpecificAddress.from('eth', '0x222')
  const safe = ChainSpecificAddress.from('eth', '0x333')
  const eoa1 = ChainSpecificAddress.from('eth', '0x444')
  const eoa2 = ChainSpecificAddress.from('eth', '0x555')
  const extraAddr = ChainSpecificAddress.from('eth', '0x666')

  async function runSingleProject(
    entries: EntryParameters[],
    overrides: Record<string, unknown>,
    modelLp?: string,
  ) {
    const root = mkdtempSync(join(tmpdir(), 'fail-closed-clingo-'))
    try {
      const dir = join(root, 'proj')
      mkdirSync(dir)
      const discovery = output('proj', entries)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'proj',
          initialAddresses: [entries[0]?.address],
          overrides,
        }),
      )
      if (modelLp !== undefined) {
        writeFileSync(join(dir, 'model.lp'), modelLp)
      }
      const reader = new ConfigReader(root)
      const registry = loadDiscoveriesForModelling('proj', reader)
      const result = await modelPermissions(
        'proj',
        registry,
        reader,
        new TemplateService(root),
        getDiscoveryPaths(),
        { debug: false },
      )
      combinePermissionsIntoDiscovery(
        discovery,
        result,
        clusterEntries(registry),
      )
      return { discovery, result }
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  }

  it('produces clean upgrade permissions when every hop is modelled to a 2-of-2 multisig', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const eoa1Id = eoa1.toLowerCase().replaceAll(':', '_')
    const eoa2Id = eoa2.toLowerCase().replaceAll(':', '_')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'gnosis safe',
          values: { $threshold: 2, $members: [eoa1, eoa2] },
        },
        { type: 'EOA', address: eoa1 },
        { type: 'EOA', address: eoa2 },
      ],
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
      },
      `msig(${safeId}, 2).\nmember(${safeId}, (${eoa1Id}; ${eoa2Id})).`,
    )

    const safePerms = discovery.permissions?.[safe]?.receivedPermissions ?? []
    expect(safePerms.length).toEqual(1)
    expect(safePerms[0]?.permission).toEqual('upgrade')
    expect(safePerms[0]?.from).toEqual(bridge)
    expect(safePerms[0]?.role).toEqual('admin')
    expect(safePerms[0]?.via?.map((v) => v.address)).toEqual([proxyAdmin])
    const anyUnknown = Object.values(discovery.permissions ?? {}).some(
      (p) => p.unknownControl !== undefined,
    )
    expect(anyUnknown).toEqual(false)
  })

  it('flags an unmodelled intermediate contract instead of letting it terminate safely', async () => {
    // ProxyAdmin has owner = EOA, but we deleted ProxyAdmin's permission config!
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: eoa1 },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {},
    )

    // ProxyAdmin must NOT receive a final safe permission; it must surface unknownControl.
    expect(discovery.permissions?.[proxyAdmin]?.receivedPermissions).toEqual(
      undefined,
    )
    const unknown = discovery.permissions?.[proxyAdmin]?.unknownControl
    expect(unknown?.reasons).toEqual(['unmodelled'])
    expect(unknown?.unaccountedFields).toEqual(['owner'])
    expect(unknown?.canUpgrade).toEqual(true)
    expect(unknown?.receivedPermissions?.length).toEqual(1)
    expect(unknown?.receivedPermissions?.[0]?.permission).toEqual('upgrade')
    expect(unknown?.receivedPermissions?.[0]?.from).toEqual(bridge)
    expect(
      unknown?.receivedPermissions?.[0]?.via?.map((v) => v.address),
    ).toEqual([proxyAdmin])
  })

  it('surfaces an undiscovered target (e.g. ignoreDiscovery) instead of dropping the edge', async () => {
    // proxyAdmin is NOT in entries (simulating ignoreDiscovery)
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
      ],
      {},
    )

    const entry = discovery.permissions?.[proxyAdmin]
    expect(entry?.receivedPermissions?.length).toEqual(1)
    expect(entry?.receivedPermissions?.[0]?.permission).toEqual('upgrade')
    expect(entry?.receivedPermissions?.[0]?.from).toEqual(bridge)
    expect(entry?.unknownControl).toEqual({
      reasons: ['undiscovered'],
      canUpgrade: true,
    })
  })

  it('catches an unaccounted address field on a partially modelled controller and clears it with permissions: []', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const eoa1Id = eoa1.toLowerCase().replaceAll(':', '_')
    const eoa2Id = eoa2.toLowerCase().replaceAll(':', '_')
    const entries: EntryParameters[] = [
      {
        type: 'Contract',
        address: bridge,
        proxyType: 'EIP1967 proxy',
        values: { $admin: proxyAdmin },
      },
      {
        type: 'Contract',
        address: proxyAdmin,
        proxyType: 'immutable',
        values: { owner: safe, emergencyAdmin: extraAddr },
      },
      {
        type: 'Contract',
        address: safe,
        proxyType: 'gnosis safe',
        values: { $threshold: 2, $members: [eoa1, eoa2] },
      },
      { type: 'EOA', address: eoa1 },
      { type: 'EOA', address: eoa2 },
      { type: 'EOA', address: extraAddr },
    ]
    const msigLp = `msig(${safeId}, 2).\nmember(${safeId}, (${eoa1Id}; ${eoa2Id})).`

    // Without accounting for emergencyAdmin: Safe path exists, AND unaccountedFields tracks emergencyAdmin
    // separately from structural reasons (no synthetic upgrade permission invented for a field alone).
    const partial = await runSingleProject(
      entries,
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
      },
      msigLp,
    )
    expect(
      partial.discovery.permissions?.[proxyAdmin]?.unknownControl
        ?.unaccountedFields,
    ).toEqual(['emergencyAdmin'])
    expect(
      partial.discovery.permissions?.[proxyAdmin]?.unknownControl?.reasons,
    ).toEqual(undefined)

    // Once emergencyAdmin is explicitly reviewed as non-privileged (permissions: []): clean!
    const reviewed = await runSingleProject(
      entries,
      {
        [proxyAdmin]: {
          fields: {
            owner: { permissions: [{ type: 'act' }] },
            emergencyAdmin: { permissions: [] },
          },
        },
      },
      msigLp,
    )
    expect(
      reviewed.discovery.permissions?.[proxyAdmin]?.unknownControl,
    ).toEqual(undefined)
  })

  it('flags a multisig whose threshold or members are missing or below threshold', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const eoa1Id = eoa1.toLowerCase().replaceAll(':', '_')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'gnosis safe',
          values: { $threshold: 2, $members: [eoa1] },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
      },
      `msig(${safeId}, 2).\nmember(${safeId}, ${eoa1Id}).`,
    )

    // 1 known member < threshold 2 => Safe is NOT a validMsig => incomplete_multisig & unmodelled fire!
    expect(discovery.permissions?.[safe]?.receivedPermissions).toEqual(
      undefined,
    )
    expect(discovery.permissions?.[safe]?.unknownControl?.reasons).toEqual([
      'incomplete_multisig',
      'unmodelled',
    ])
    expect(discovery.permissions?.[safe]?.unknownControl?.canUpgrade).toEqual(
      true,
    )
  })

  it('flags a threshold-1 multisig when one member is skipped by discovery', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const eoa1Id = eoa1.toLowerCase().replaceAll(':', '_')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'gnosis safe',
          values: { $threshold: 1, $members: [eoa1, extraAddr] },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
      },
      // extraAddr is not discovered, so interpolate emits it as a quoted string
      `msig(${safeId}, 1).\nmember(${safeId}, (${eoa1Id}; "${extraAddr.toLowerCase()}")).`,
    )

    // Discovered EOA gets its permission AND Safe flags the undiscovered member.
    expect(discovery.permissions?.[eoa1]?.eoaWithUpgradePermissions).toEqual(
      true,
    )
    expect(discovery.permissions?.[safe]?.unknownControl?.reasons).toEqual([
      'undiscovered_member',
    ])
    expect(discovery.permissions?.[safe]?.unknownControl?.canUpgrade).toEqual(
      true,
    )
  })

  it('does not emit a phantom entry or no_upgrade_permission for a renounced zero admin', async () => {
    const zero = ChainSpecificAddress.from(
      'eth',
      '0x0000000000000000000000000000000000000000',
    )
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: zero },
        },
      ],
      {},
    )

    expect(discovery.permissions?.[zero]).toEqual(undefined)
    expect(discovery.permissions?.[bridge]).toEqual(undefined)
  })

  it('tags an undiscovered holder with reasons even when it only receives direct act permissions', async () => {
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { operator: extraAddr },
        },
      ],
      {
        [proxyAdmin]: {
          fields: { operator: { permissions: [{ type: 'act' }] } },
        },
      },
    )

    expect(
      discovery.permissions?.[extraAddr]?.directlyReceivedPermissions?.length,
    ).toEqual(1)
    expect(discovery.permissions?.[extraAddr]?.unknownControl).toEqual({
      reasons: ['undiscovered'],
    })
  })

  it('flags a self-loop controller as unmodelled instead of dropping the upgrader', async () => {
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { selfAdmin: proxyAdmin },
        },
      ],
      {
        [proxyAdmin]: {
          fields: { selfAdmin: { permissions: [{ type: 'act' }] } },
        },
      },
    )

    expect(
      discovery.permissions?.[proxyAdmin]?.unknownControl?.reasons,
    ).toEqual(['unmodelled'])
    expect(
      discovery.permissions?.[proxyAdmin]?.unknownControl?.canUpgrade,
    ).toEqual(true)
  })

  it('terminates on a two-node act cycle and flags both nodes as unmodelled', async () => {
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { peer: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'immutable',
          values: { peer: proxyAdmin },
        },
      ],
      {
        [proxyAdmin]: { fields: { peer: { permissions: [{ type: 'act' }] } } },
        [safe]: { fields: { peer: { permissions: [{ type: 'act' }] } } },
      },
    )

    expect(
      discovery.permissions?.[proxyAdmin]?.unknownControl?.reasons,
    ).toEqual(['unmodelled'])
    expect(
      discovery.permissions?.[proxyAdmin]?.unknownControl?.canUpgrade,
    ).toEqual(true)
  })

  it('keeps restricted side-executors silent (PauseExecutor) while flagging orphaned restricted routers (ScrollOwner / sole proxy admin)', async () => {
    const pauseExecutor = ChainSpecificAddress.from('eth', '0x710')
    const upgradeExecutor = ChainSpecificAddress.from('eth', '0x711')
    // PauseExecutor alongside a real controller (eoa1) on UpgradeExecutor: stays silent
    const sideExecutor = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: upgradeExecutor },
        },
        {
          type: 'Contract',
          address: upgradeExecutor,
          proxyType: 'immutable',
          values: { executors: [eoa1, pauseExecutor] },
        },
        {
          type: 'Contract',
          address: pauseExecutor,
          proxyType: 'immutable',
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [upgradeExecutor]: {
          fields: { executors: { permissions: [{ type: 'act' }] } },
        },
        [pauseExecutor]: { canActIndependently: false },
      },
    )
    expect(
      sideExecutor.discovery.permissions?.[pauseExecutor]?.unknownControl,
    ).toEqual(undefined)
    expect(
      sideExecutor.discovery.permissions?.[eoa1]?.eoaWithUpgradePermissions,
    ).toEqual(true)

    // ScrollOwner (canActIndependently: false) as SOLE controller of ProxyAdmin:
    // blames ScrollOwner (restricted_router), NOT ProxyAdmin
    const scrollOwner = ChainSpecificAddress.from('eth', '0x712')
    const orphanedChain = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: scrollOwner },
        },
        {
          type: 'Contract',
          address: scrollOwner,
          proxyType: 'immutable',
        },
      ],
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
        [scrollOwner]: { canActIndependently: false },
      },
    )
    expect(
      orphanedChain.discovery.permissions?.[scrollOwner]?.unknownControl
        ?.reasons,
    ).toEqual(['restricted_router'])
    expect(
      orphanedChain.discovery.permissions?.[scrollOwner]?.unknownControl
        ?.canUpgrade,
    ).toEqual(true)
    expect(
      orphanedChain.discovery.permissions?.[proxyAdmin]?.unknownControl,
    ).toEqual(undefined)

    // Restricted proxy admin as SOLE direct upgrader of bridge: flagged restricted_router
    const soleDirect = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
        },
      ],
      {
        [proxyAdmin]: { canActIndependently: false },
      },
    )
    expect(
      soleDirect.discovery.permissions?.[proxyAdmin]?.unknownControl?.reasons,
    ).toEqual(['restricted_router'])
    expect(
      soleDirect.discovery.permissions?.[proxyAdmin]?.unknownControl
        ?.canUpgrade,
    ).toEqual(true)
  })

  it('marks only the unmodelled top of a control chain, not intermediates like Timelock or ProxyAdmin', async () => {
    const govTop = ChainSpecificAddress.from('eth', '0x720')
    const timelock = ChainSpecificAddress.from('eth', '0x721')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: timelock },
        },
        {
          type: 'Contract',
          address: timelock,
          proxyType: 'immutable',
          values: { proposer: govTop },
        },
        {
          type: 'Contract',
          address: govTop,
          proxyType: 'immutable',
        },
      ],
      {
        [proxyAdmin]: { fields: { owner: { permissions: [{ type: 'act' }] } } },
        [timelock]: {
          fields: {
            proposer: { permissions: [{ type: 'act', delay: 259200 }] },
          },
        },
      },
    )

    expect(discovery.permissions?.[govTop]?.unknownControl?.reasons).toEqual([
      'unmodelled',
    ])
    expect(discovery.permissions?.[govTop]?.unknownControl?.canUpgrade).toEqual(
      true,
    )
    expect(
      discovery.permissions?.[govTop]?.unknownControl?.receivedPermissions?.[0]
        ?.via,
    ).toEqual([
      { address: proxyAdmin, delay: undefined, condition: undefined },
      { address: timelock, delay: 259200, condition: undefined },
      { address: govTop, delay: undefined, condition: undefined },
    ])
    expect(discovery.permissions?.[timelock]?.unknownControl).toEqual(undefined)
    expect(discovery.permissions?.[proxyAdmin]?.unknownControl).toEqual(
      undefined,
    )
  })

  it('treats collapsed undiscovered grants as sole act or upgrade controllers without inventing zero-delay paths', async () => {
    const targets = ['0x731', '0x732', '0x733', '0x734', '0x735', '0x736'].map(
      (hex) => ChainSpecificAddress.from('eth', hex),
    )
    // Sole act controller via collapsed undiscovered group
    const soleAct = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { operators: targets },
        },
      ],
      {
        [proxyAdmin]: {
          fields: {
            operators: {
              permissions: [
                { type: 'act', delay: 100, condition: 'if allowed' },
              ],
            },
          },
        },
      },
    )
    const actUnknown =
      soleAct.discovery.permissions?.[proxyAdmin]?.unknownControl
    expect(actUnknown?.reasons).toEqual(['undiscovered'])
    expect(actUnknown?.receivedPermissions?.length).toEqual(1)
    expect(actUnknown?.receivedPermissions?.[0]?.via).toEqual([
      { address: proxyAdmin, delay: 100, condition: 'if allowed' },
    ])

    // Sole upgrade controller via collapsed undiscovered group
    const soleUpgrade = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP2535 diamond proxy',
          values: { upgraders: targets },
        },
      ],
      {
        [bridge]: {
          fields: {
            upgraders: {
              permissions: [
                { type: 'upgrade', delay: 100, condition: 'if allowed' },
              ],
            },
          },
        },
      },
    )
    const upgUnknown =
      soleUpgrade.discovery.permissions?.[bridge]?.unknownControl
    expect(upgUnknown?.reasons).toEqual(['undiscovered'])
    expect(upgUnknown?.receivedPermissions?.length).toEqual(1)
    expect(upgUnknown?.receivedPermissions?.[0]?.delay).toEqual(100)
    expect(upgUnknown?.receivedPermissions?.[0]?.condition).toEqual(
      'if allowed',
    )
  })

  it('does not invent depth_exceeded on a two-node cycle with an EOA exit, and catches truncation through an independent hop-12 actor', async () => {
    // 2-node act cycle with known EOA exit: resolves cleanly, no depth_exceeded, no duplicates
    const cycleWithExit = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { peer: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'immutable',
          values: { peer: proxyAdmin, owner: eoa1 },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: { fields: { peer: { permissions: [{ type: 'act' }] } } },
        [safe]: {
          fields: {
            peer: { permissions: [{ type: 'act' }] },
            owner: { permissions: [{ type: 'act' }] },
          },
        },
      },
    )
    expect(
      cycleWithExit.discovery.permissions?.[eoa1]?.eoaWithUpgradePermissions,
    ).toEqual(true)
    expect(
      cycleWithExit.discovery.permissions?.[eoa1]?.receivedPermissions?.length,
    ).toEqual(1)
    const anyDepthExceeded = Object.values(
      cycleWithExit.discovery.permissions ?? {},
    ).some((p) => p.unknownControl?.reasons?.includes('depth_exceeded'))
    expect(anyDepthExceeded).toEqual(false)

    // 13-hop chain where hop-12 actor has canActIndependently: true AND an upstream hop-13 EOA
    const contracts = Array.from({ length: 13 }, (_, i) =>
      ChainSpecificAddress.from('eth', `0x${(0x950 + i).toString(16)}`),
    )
    const overrides: Record<string, unknown> = {}
    for (let i = 0; i < contracts.length; i++) {
      overrides[contracts[i]!] = {
        ...(i === 12 ? { canActIndependently: true } : {}),
        fields: { owner: { permissions: [{ type: 'act' }] } },
      }
    }
    const truncatedThroughIndependent = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: contracts[0] },
        },
        ...contracts.map((addr, i) => ({
          type: 'Contract' as const,
          address: addr,
          proxyType: 'immutable',
          values: { owner: i + 1 < contracts.length ? contracts[i + 1] : eoa1 },
        })),
        { type: 'EOA', address: eoa1 },
      ],
      overrides,
    )
    // Both the hop-12 independent actor AND the depth_exceeded unknown are emitted
    expect(
      truncatedThroughIndependent.discovery.permissions?.[contracts[12]!]
        ?.receivedPermissions?.length,
    ).toEqual(1)
    expect(
      truncatedThroughIndependent.discovery.permissions?.[contracts[12]!]
        ?.unknownControl?.reasons,
    ).toEqual(['depth_exceeded'])
  })

  it('does not count an undiscovered Safe member as resolved when it is also a permission target elsewhere', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const eoa1Id = eoa1.toLowerCase().replaceAll(':', '_')
    const sharedMissing = ChainSpecificAddress.from('eth', '0x779')
    const sharedMissingId = sharedMissing.toLowerCase().replaceAll(':', '_')
    const otherContract = ChainSpecificAddress.from('eth', '0x77a')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'gnosis safe',
          values: { $threshold: 2, $members: [eoa1, sharedMissing] },
        },
        {
          type: 'Contract',
          address: otherContract,
          proxyType: 'immutable',
          values: { helper: sharedMissing },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: { fields: { owner: { permissions: [{ type: 'act' }] } } },
        [otherContract]: {
          fields: {
            helper: {
              permissions: [{ type: 'interact', description: 'ping' }],
            },
          },
        },
      },
      `msig(${safeId}, 2).\nmember(${safeId}, (${eoa1Id}; ${sharedMissingId})).`,
    )

    expect(discovery.permissions?.[safe]?.unknownControl?.reasons).toEqual([
      'incomplete_multisig',
      'unmodelled',
    ])
    expect(discovery.permissions?.[safe]?.unknownControl?.canUpgrade).toEqual(
      true,
    )
  })

  it('does not treat an EIP-1167 gnosis safe zodiac module without $admin as upgradeable', async () => {
    const zodiac = ChainSpecificAddress.from('eth', '0x780')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: zodiac,
          proxyType: 'gnosis safe zodiac module',
          values: { $immutable: false },
        },
      ],
      {},
    )
    expect(
      discovery.permissions?.[zodiac]?.unknownControl?.reasons ?? [],
    ).not.toInclude('no_upgrade_permission')
  })

  it('does not let a renounced zero-address upgrade grant hide an unresolved restricted router', async () => {
    const zeroAddr = ChainSpecificAddress.ZERO('ethereum')
    const restrictedRouter = ChainSpecificAddress.from('eth', '0x785')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: zeroAddr, altUpgrader: restrictedRouter },
        },
        {
          type: 'Contract',
          address: restrictedRouter,
          proxyType: 'immutable',
        },
      ],
      {
        [bridge]: {
          fields: { altUpgrader: { permissions: [{ type: 'upgrade' }] } },
        },
        [restrictedRouter]: { canActIndependently: false },
      },
    )
    expect(
      discovery.permissions?.[restrictedRouter]?.unknownControl?.reasons,
    ).toEqual(['restricted_router'])
    expect(
      discovery.permissions?.[restrictedRouter]?.unknownControl?.canUpgrade,
    ).toEqual(true)
  })

  it('marks only cycle nodes as unmodelled when a closed act cycle controls a downstream forwarder', async () => {
    const cycleA = ChainSpecificAddress.from('eth', '0x790')
    const cycleB = ChainSpecificAddress.from('eth', '0x791')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: cycleB },
        },
        {
          type: 'Contract',
          address: cycleA,
          proxyType: 'immutable',
          values: { peer: cycleB },
        },
        {
          type: 'Contract',
          address: cycleB,
          proxyType: 'immutable',
          values: { peer: cycleA },
        },
      ],
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act', delay: 86400 }] } },
        },
        [cycleA]: { fields: { peer: { permissions: [{ type: 'act' }] } } },
        [cycleB]: { fields: { peer: { permissions: [{ type: 'act' }] } } },
      },
    )

    expect(discovery.permissions?.[cycleA]?.unknownControl?.reasons).toEqual([
      'unmodelled',
    ])
    expect(discovery.permissions?.[cycleB]?.unknownControl?.reasons).toEqual([
      'unmodelled',
    ])
    expect(discovery.permissions?.[proxyAdmin]?.unknownControl).toEqual(
      undefined,
    )
  })

  it('keeps a contract whose only incoming act is from 0x0 as an unmodelled upgrader', async () => {
    const zeroAddr = ChainSpecificAddress.ZERO('ethereum')
    const governor = ChainSpecificAddress.from('eth', '0x792')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: governor },
        },
        {
          type: 'Contract',
          address: governor,
          proxyType: 'immutable',
          values: { optionalDelegate: zeroAddr },
        },
      ],
      {
        [governor]: {
          fields: { optionalDelegate: { permissions: [{ type: 'act' }] } },
        },
      },
    )

    expect(discovery.permissions?.[governor]?.unknownControl?.reasons).toEqual([
      'unmodelled',
    ])
    expect(
      discovery.permissions?.[governor]?.unknownControl?.canUpgrade,
    ).toEqual(true)
  })

  it('marks a closed act cycle entered only from 0x0 as unmodelled', async () => {
    const zeroAddr = ChainSpecificAddress.ZERO('ethereum')
    const cycleA = ChainSpecificAddress.from('eth', '0x793')
    const cycleB = ChainSpecificAddress.from('eth', '0x794')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: cycleA },
        },
        {
          type: 'Contract',
          address: cycleA,
          proxyType: 'immutable',
          values: { peer: cycleB, optionalDelegate: zeroAddr },
        },
        {
          type: 'Contract',
          address: cycleB,
          proxyType: 'immutable',
          values: { peer: cycleA },
        },
      ],
      {
        [cycleA]: {
          fields: {
            peer: { permissions: [{ type: 'act' }] },
            optionalDelegate: { permissions: [{ type: 'act' }] },
          },
        },
        [cycleB]: { fields: { peer: { permissions: [{ type: 'act' }] } } },
      },
    )

    expect(discovery.permissions?.[cycleA]?.unknownControl?.reasons).toEqual([
      'unmodelled',
    ])
    expect(discovery.permissions?.[cycleB]?.unknownControl?.reasons).toEqual([
      'unmodelled',
    ])
  })

  it('treats a restricted contract driven only by 0x0 as renounced', async () => {
    const zeroAddr = ChainSpecificAddress.ZERO('ethereum')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: zeroAddr },
        },
      ],
      {
        [proxyAdmin]: {
          canActIndependently: false,
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
      },
    )

    expect(discovery.permissions?.[proxyAdmin]?.unknownControl).toEqual(
      undefined,
    )
  })

  it('lets a 0x0 grant change nothing about a closed restricted act cycle', async () => {
    const withZero = await cycleReasons({
      restrictedA: true,
      restrictedB: true,
      zeroIntoA: true,
    })
    const withoutZero = await cycleReasons({
      restrictedA: true,
      restrictedB: true,
      zeroIntoA: false,
    })

    expect(withoutZero.a).toEqual(['restricted_router'])
    expect(withZero).toEqual(withoutZero)
  })

  it('keeps an unmodelled peer flagged when 0x0 enters its cycle through a restricted contract', async () => {
    const withZero = await cycleReasons({
      restrictedA: true,
      restrictedB: false,
      zeroIntoA: true,
    })
    const withoutZero = await cycleReasons({
      restrictedA: true,
      restrictedB: false,
      zeroIntoA: false,
    })

    expect(withoutZero.b).toEqual(['unmodelled'])
    expect(withZero).toEqual(withoutZero)
  })

  // Bridge is upgraded by A; A and B act on each other. Returns each cycle node's unknown reasons.
  async function cycleReasons(options: {
    restrictedA: boolean
    restrictedB: boolean
    zeroIntoA: boolean
  }) {
    const zeroAddr = ChainSpecificAddress.ZERO('ethereum')
    const cycleA = ChainSpecificAddress.from('eth', '0x795')
    const cycleB = ChainSpecificAddress.from('eth', '0x796')
    const fieldsA: Record<string, unknown> = {
      peer: { permissions: [{ type: 'act' }] },
    }
    if (options.zeroIntoA) {
      fieldsA.optionalDelegate = { permissions: [{ type: 'act' }] }
    }
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: cycleA },
        },
        {
          type: 'Contract',
          address: cycleA,
          proxyType: 'immutable',
          values: options.zeroIntoA
            ? { peer: cycleB, optionalDelegate: zeroAddr }
            : { peer: cycleB },
        },
        {
          type: 'Contract',
          address: cycleB,
          proxyType: 'immutable',
          values: { peer: cycleA },
        },
      ],
      {
        [cycleA]: {
          ...(options.restrictedA ? { canActIndependently: false } : {}),
          fields: fieldsA,
        },
        [cycleB]: {
          ...(options.restrictedB ? { canActIndependently: false } : {}),
          fields: { peer: { permissions: [{ type: 'act' }] } },
        },
      },
    )
    return {
      a: discovery.permissions?.[cycleA]?.unknownControl?.reasons,
      b: discovery.permissions?.[cycleB]?.unknownControl?.reasons,
    }
  }

  it('flags a 2-of-4 multisig when 2 undiscovered members alone can meet the threshold', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const eoa1Id = eoa1.toLowerCase().replaceAll(':', '_')
    const eoa2Id = eoa2.toLowerCase().replaceAll(':', '_')
    const missing1 = ChainSpecificAddress.from('eth', '0x777').toLowerCase()
    const missing2 = ChainSpecificAddress.from('eth', '0x888').toLowerCase()
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'gnosis safe',
          values: { $threshold: 2, $members: [eoa1, eoa2, missing1, missing2] },
        },
        { type: 'EOA', address: eoa1 },
        { type: 'EOA', address: eoa2 },
      ],
      {
        [proxyAdmin]: { fields: { owner: { permissions: [{ type: 'act' }] } } },
      },
      `msig(${safeId}, 2).\nmember(${safeId}, (${eoa1Id}; ${eoa2Id}; "${missing1}"; "${missing2}")).`,
    )

    expect(discovery.permissions?.[safe]?.unknownControl?.reasons).toEqual([
      'undiscovered_member',
    ])
    expect(discovery.permissions?.[safe]?.unknownControl?.canUpgrade).toEqual(
      true,
    )
  })

  it('preserves delay and condition on collapsed undiscovered target groups without inventing a zero-delay act edge', async () => {
    const targets = ['0x701', '0x702', '0x703', '0x704', '0x705', '0x706'].map(
      (hex) => ChainSpecificAddress.from('eth', hex),
    )
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: eoa1, operators: targets },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: {
          fields: {
            owner: { permissions: [{ type: 'act', delay: 86400 }] },
            operators: {
              permissions: [
                { type: 'act', delay: 100, condition: 'if allowed' },
              ],
            },
          },
        },
      },
    )

    const unknown = discovery.permissions?.[proxyAdmin]?.unknownControl
    expect(unknown?.reasons).toEqual(['undiscovered'])
    expect(unknown?.receivedPermissions?.length).toEqual(1)
    expect(unknown?.receivedPermissions?.[0]?.via).toEqual([
      { address: proxyAdmin, delay: 100, condition: 'if allowed' },
    ])
  })

  it('resolves a 9-hop acyclic chain cleanly and flags chains exceeding the hop limit as depth_exceeded', async () => {
    const buildChain = async (hops: number) => {
      const contracts = Array.from({ length: hops }, (_, i) =>
        ChainSpecificAddress.from('eth', `0x${(0x900 + i).toString(16)}`),
      )
      const entries: EntryParameters[] = [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: contracts[0] },
        },
        ...contracts.map((addr, i) => ({
          type: 'Contract' as const,
          address: addr,
          proxyType: 'immutable',
          values: { owner: i + 1 < contracts.length ? contracts[i + 1] : eoa1 },
        })),
        { type: 'EOA', address: eoa1 },
      ]
      const overrides: Record<string, unknown> = {}
      for (const addr of contracts) {
        overrides[addr] = {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        }
      }
      return { contracts, ...(await runSingleProject(entries, overrides)) }
    }

    const nine = await buildChain(9)
    expect(
      nine.discovery.permissions?.[eoa1]?.eoaWithUpgradePermissions,
    ).toEqual(true)

    const thirteen = await buildChain(13)
    const truncated = Object.values(thirteen.discovery.permissions ?? {}).find(
      (p) => p.unknownControl?.reasons?.includes('depth_exceeded'),
    )
    expect(truncated?.unknownControl?.canUpgrade).toEqual(true)
  })

  it('flags a threshold-1 multisig with nil members even when a delayed act module exists', async () => {
    const safeId = safe.toLowerCase().replaceAll(':', '_')
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'immutable',
          values: { owner: safe },
        },
        {
          type: 'Contract',
          address: safe,
          proxyType: 'gnosis safe',
          values: { $threshold: 1, module: eoa1 },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: { fields: { owner: { permissions: [{ type: 'act' }] } } },
        [safe]: {
          fields: { module: { permissions: [{ type: 'act', delay: 86400 }] } },
        },
      },
      `msig(${safeId}, 1).\nmember(${safeId}, nil).`,
    )

    expect(discovery.permissions?.[safe]?.unknownControl?.reasons).toEqual([
      'incomplete_multisig',
    ])
    expect(discovery.permissions?.[safe]?.unknownControl?.canUpgrade).toEqual(
      true,
    )
  })

  it('propagates unknown upgrade control of an upgradeable intermediate through its downstream permissions', async () => {
    const { discovery } = await runSingleProject(
      [
        {
          type: 'Contract',
          address: bridge,
          proxyType: 'EIP1967 proxy',
          values: { $admin: proxyAdmin },
        },
        {
          // Upgradeable executor with NO upgrade permission modelled, but a 1-day EOA act controller
          type: 'Contract',
          address: proxyAdmin,
          proxyType: 'EIP1967 proxy',
          values: { owner: eoa1 },
        },
        { type: 'EOA', address: eoa1 },
      ],
      {
        [proxyAdmin]: {
          fields: { owner: { permissions: [{ type: 'act', delay: 86400 }] } },
        },
      },
    )

    const unknown = discovery.permissions?.[proxyAdmin]?.unknownControl
    expect(unknown?.reasons).toEqual(['no_upgrade_permission'])
    expect(unknown?.canUpgrade).toEqual(true)
    // Must include BOTH direct upgrade on proxyAdmin AND propagated upgrade on bridge at 0s!
    const targets = (unknown?.receivedPermissions ?? []).map((p) => p.from)
    expect(targets).toInclude(bridge)
    expect(targets).toInclude(proxyAdmin)
  })
})

function output(name: string, entries: EntryParameters[]): DiscoveryOutput {
  return {
    name,
    entries,
    timestamp: 0,
    abis: {},
    configHash: Hash256.ZERO,
    permissionsConfigHash: Hash256.random(),
    usedTemplates: {},
    modelledAgainst: {},
    usedBlockNumbers: {},
  }
}
