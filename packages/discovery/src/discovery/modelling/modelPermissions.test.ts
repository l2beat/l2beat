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
                  ? { [timelock]: act('owner') }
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

  it('skips eoaWithUpgradePermissions when upgrade is gated by a non-EOA (including burn-member Safe)', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-eoa-upgrade-'))
    try {
      const vault = ChainSpecificAddress.from('eth', '0x111')
      const vaultAdminEoa = ChainSpecificAddress.from('eth', '0x222')
      const daoSafe = ChainSpecificAddress.from('eth', '0x333')
      const daoModule = ChainSpecificAddress.from('eth', '0x444')
      const dead = ChainSpecificAddress.from(
        'eth',
        '0x000000000000000000000000000000000000dEaD',
      )

      const discovery = output('gated', [
        {
          type: 'Contract',
          address: vault,
          values: {
            admin: vaultAdminEoa,
            registryOwner: daoSafe,
          },
        },
        { type: 'EOA', address: vaultAdminEoa },
        {
          type: 'Contract',
          address: daoSafe,
          values: {
            $members: [dead],
            $threshold: 1,
            GnosisSafe_modules: [daoModule],
          },
        },
        { type: 'Contract', address: daoModule },
        { type: 'EOA', address: dead },
      ])

      const dir = join(root, 'gated')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'gated',
          initialAddresses: [vault],
          overrides: {
            [vault]: {
              fields: {
                admin: {
                  permissions: [
                    {
                      type: 'upgrade',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
              },
            },
            [daoSafe]: {
              fields: {
                $members: { permissions: [{ type: 'act' }] },
                GnosisSafe_modules: { permissions: [{ type: 'act' }] },
              },
            },
            [daoModule]: {
              canActIndependently: true,
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('gated', reader)
      const { clingoByProject } = generateClingoForDiscoveries(
        registry,
        reader,
        templateService,
      )
      expect(clingoByProject.gated ?? '').not.toInclude('burnAddress(')

      const model = await modelPermissions(
        'gated',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual(undefined)
      expect(
        model.permissions.some(
          (p) =>
            p.permission === 'upgrade' &&
            p.receiver === vaultAdminEoa &&
            p.from === vault,
        ),
      ).toEqual(true)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('still flags eoaWithUpgradePermissions when the gate is controlled by a live EOA', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-live-eoa-upgrade-'))
    try {
      const vault = ChainSpecificAddress.from('eth', '0x111')
      const vaultAdminEoa = ChainSpecificAddress.from('eth', '0x222')
      const gateEoa = ChainSpecificAddress.from('eth', '0x333')

      const discovery = output('gated-eoa', [
        {
          type: 'Contract',
          address: vault,
          values: {
            admin: vaultAdminEoa,
            registryOwner: gateEoa,
          },
        },
        { type: 'EOA', address: vaultAdminEoa },
        { type: 'EOA', address: gateEoa },
      ])

      const dir = join(root, 'gated-eoa')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'gated-eoa',
          initialAddresses: [vault],
          overrides: {
            [vault]: {
              fields: {
                admin: {
                  permissions: [
                    {
                      type: 'upgrade',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
              },
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('gated-eoa', reader)
      const model = await modelPermissions(
        'gated-eoa',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual([
        { eoa: vaultAdminEoa, from: vault },
      ])
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('keeps eoaWithUpgradePermissions for an unconditional grant sharing delay, description, and role with a gated grant', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-sibling-eoa-upgrade-'))
    try {
      const vault = ChainSpecificAddress.from('eth', '0x111')
      const ungatedEoa = ChainSpecificAddress.from('eth', '0x222')
      const gatedEoa = ChainSpecificAddress.from('eth', '0x333')
      const gateContract = ChainSpecificAddress.from('eth', '0x444')

      const discovery = output('gated-sibling', [
        {
          type: 'Contract',
          address: vault,
          values: {
            ungatedAdmin: ungatedEoa,
            gatedAdmin: gatedEoa,
            registryOwner: gateContract,
          },
        },
        { type: 'EOA', address: ungatedEoa },
        { type: 'EOA', address: gatedEoa },
        { type: 'Contract', address: gateContract },
      ])

      const dir = join(root, 'gated-sibling')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'gated-sibling',
          initialAddresses: [vault],
          overrides: {
            [vault]: {
              fields: {
                ungatedAdmin: {
                  permissions: [{ type: 'upgrade', role: 'admin' }],
                },
                gatedAdmin: {
                  permissions: [
                    {
                      type: 'upgrade',
                      role: 'admin',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
              },
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('gated-sibling', reader)
      const model = await modelPermissions(
        'gated-sibling',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual([
        { eoa: ungatedEoa, from: vault },
      ])
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('preserves eoaWithUpgradePermissions when the same holder has both unconditional and gated upgrades on the same contract', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-same-holder-'))
    try {
      const vault = ChainSpecificAddress.from('eth', '0x111')
      const adminEoa = ChainSpecificAddress.from('eth', '0x222')
      const gateContract = ChainSpecificAddress.from('eth', '0x444')

      const discovery = output('same-holder', [
        {
          type: 'Contract',
          address: vault,
          values: {
            admin: adminEoa,
            registryOwner: gateContract,
          },
        },
        { type: 'EOA', address: adminEoa },
        { type: 'Contract', address: gateContract },
      ])

      const dir = join(root, 'same-holder')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'same-holder',
          initialAddresses: [vault],
          overrides: {
            [vault]: {
              fields: {
                admin: {
                  permissions: [
                    { type: 'upgrade', role: 'admin' },
                    {
                      type: 'upgrade',
                      role: 'admin',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
              },
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('same-holder', reader)
      const model = await modelPermissions(
        'same-holder',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual([
        { eoa: adminEoa, from: vault },
      ])
      const upgradePerms = model.permissions.filter(
        (p) =>
          p.permission === 'upgrade' &&
          p.receiver === adminEoa &&
          p.from === vault,
      )
      expect(upgradePerms.some((p) => p.condition === undefined)).toEqual(true)
      expect(
        upgradePerms.some(
          (p) =>
            p.condition === 'only to implementations whitelisted in registry',
        ),
      ).toEqual(true)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('preserves EIP-1967 $admin EOA warning alongside a gated upgrade field for the same address', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-eip1967-admin-'))
    try {
      const proxy = ChainSpecificAddress.from('eth', '0x111')
      const adminEoa = ChainSpecificAddress.from('eth', '0x222')
      const gateContract = ChainSpecificAddress.from('eth', '0x444')

      const discovery = output('eip1967-admin', [
        {
          type: 'Contract',
          address: proxy,
          values: {
            $admin: adminEoa,
            admin: adminEoa,
            registryOwner: gateContract,
          },
        },
        { type: 'EOA', address: adminEoa },
        { type: 'Contract', address: gateContract },
      ])

      const dir = join(root, 'eip1967-admin')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'eip1967-admin',
          initialAddresses: [proxy],
          overrides: {
            [proxy]: {
              fields: {
                admin: {
                  permissions: [
                    {
                      type: 'upgrade',
                      role: 'admin',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
              },
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('eip1967-admin', reader)
      const model = await modelPermissions(
        'eip1967-admin',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual([
        { eoa: adminEoa, from: proxy },
      ])
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('does not emit critical EOA warning when EOA upgrades non-critical contract unconditionally and critical contract only via gate', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-mixed-criticality-'))
    try {
      const nonCritical = ChainSpecificAddress.from('eth', '0x111')
      const critical = ChainSpecificAddress.from('eth', '0x222')
      const eoa = ChainSpecificAddress.from('eth', '0x333')
      const gateContract = ChainSpecificAddress.from('eth', '0x444')

      const discovery = output('mixed-criticality', [
        {
          type: 'Contract',
          address: nonCritical,
          category: { name: 'Other', priority: 0 },
          values: { admin: eoa },
        },
        {
          type: 'Contract',
          address: critical,
          category: { name: 'Core', priority: 5 },
          values: { admin: eoa, registryOwner: gateContract },
        },
        { type: 'EOA', address: eoa },
        { type: 'Contract', address: gateContract },
      ])

      const dir = join(root, 'mixed-criticality')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'mixed-criticality',
          initialAddresses: [nonCritical, critical],
          overrides: {
            [nonCritical]: {
              fields: {
                admin: { permissions: [{ type: 'upgrade' }] },
              },
            },
            [critical]: {
              fields: {
                admin: {
                  permissions: [
                    {
                      type: 'upgrade',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
              },
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('mixed-criticality', reader)
      const model = await modelPermissions(
        'mixed-criticality',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual([
        { eoa, from: nonCritical },
      ])

      combinePermissionsIntoDiscovery(discovery, model, discovery.entries)
      expect(discovery.permissions?.[eoa]?.eoaWithUpgradePermissions).toEqual(
        undefined,
      )
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })

  it('ignores conditional act paths on gates and burn-address EOA holders', async () => {
    const root = mkdtempSync(join(tmpdir(), 'gated-cond-act-burn-'))
    try {
      const vault = ChainSpecificAddress.from('eth', '0x111')
      const adminEoa = ChainSpecificAddress.from('eth', '0x222')
      const gateContract = ChainSpecificAddress.from('eth', '0x333')
      const conditionalGateEoa = ChainSpecificAddress.from('eth', '0x444')
      const dead = ChainSpecificAddress.from(
        'eth',
        '0x000000000000000000000000000000000000dEaD',
      )

      const discovery = output('cond-act-burn', [
        {
          type: 'Contract',
          address: vault,
          values: {
            admin: adminEoa,
            burnAdmin: dead,
            registryOwner: gateContract,
          },
        },
        { type: 'EOA', address: adminEoa },
        {
          type: 'Contract',
          address: gateContract,
          values: { emergencyOperator: conditionalGateEoa },
        },
        { type: 'EOA', address: conditionalGateEoa },
        { type: 'EOA', address: dead },
      ])

      const dir = join(root, 'cond-act-burn')
      mkdirSync(dir)
      writeFileSync(join(dir, 'discovered.json'), JSON.stringify(discovery))
      writeFileSync(
        join(dir, 'config.jsonc'),
        JSON.stringify({
          name: 'cond-act-burn',
          initialAddresses: [vault],
          overrides: {
            [vault]: {
              fields: {
                admin: {
                  permissions: [
                    {
                      type: 'upgrade',
                      condition:
                        'only to implementations whitelisted in registry',
                      gatedBy: 'registryOwner',
                    },
                  ],
                },
                burnAdmin: {
                  permissions: [{ type: 'upgrade' }],
                },
              },
            },
            [gateContract]: {
              fields: {
                emergencyOperator: {
                  permissions: [
                    { type: 'act', condition: 'only during emergency' },
                  ],
                },
              },
            },
          },
        }),
      )

      const reader = new ConfigReader(root)
      const templateService = new TemplateService(root)
      const paths = getDiscoveryPaths()
      const registry = loadDiscoveriesForModelling('cond-act-burn', reader)
      const model = await modelPermissions(
        'cond-act-burn',
        registry,
        reader,
        templateService,
        paths,
        { debug: false },
      )
      expect(model.eoasWithUpgradePermissions).toEqual(undefined)
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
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
