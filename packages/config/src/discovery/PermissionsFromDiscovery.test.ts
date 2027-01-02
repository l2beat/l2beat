import {
  type ConfigReader,
  ConfigRegistry,
  type EntryParameters,
} from '@l2beat/discovery'
import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { discoveredJsonStub } from '../test/stubs/discoveredJson'
import { PermissionsFromDiscovery } from './PermissionsFromDiscovery'
import { ProjectDiscovery } from './ProjectDiscovery'

describe(PermissionsFromDiscovery.name, () => {
  it('preserves direct conditions on zero-delay upgrade and interact permissions', () => {
    const vault = ChainSpecificAddress.from('eth', '0x111')
    const admin = ChainSpecificAddress.from('eth', '0x222')
    const condition =
      'only to a next-version implementation approved in VaultsRegistry'

    const entries: EntryParameters[] = [
      { type: 'Contract', address: vault, name: 'GenesisVault' },
      { type: 'EOA', address: admin, name: 'VaultAdmin' },
    ]
    const reader = mockObject<ConfigReader>({
      readConfig: (name) => new ConfigRegistry({ name, initialAddresses: [] }),
      readDiscoveryWithReferences: () => [
        {
          ...discoveredJsonStub,
          entries,
          permissions: {
            [admin]: {
              receivedPermissions: [
                {
                  permission: 'upgrade',
                  from: vault,
                  condition,
                },
                {
                  permission: 'interact',
                  from: vault,
                  description: 'pause deposits.',
                  condition: 'when oracle is stale',
                },
              ],
            },
          },
        },
      ],
    })

    const discovery = new ProjectDiscovery('test', reader)
    const registry = new PermissionsFromDiscovery(discovery)
    const adminEntry = discovery.getEntryByAddress(admin)!
    const vaultEntry = discovery.getEntryByAddress(vault)!

    expect(registry.describeUpgradePermissions(adminEntry)).toEqual([
      [
        '* Can upgrade **with no delay**',
        `  * GenesisVault [via: - acting directly ${condition}]`,
      ].join('\n'),
    ])
    expect(registry.describeInteractPermissions(adminEntry)).toEqual([
      [
        '* Can interact with GenesisVault',
        '  * pause deposits [via: - acting directly when oracle is stale]',
      ].join('\n'),
    ])
    expect(registry.getUpgradableBy(vaultEntry)).toEqual([
      {
        name: 'VaultAdmin',
        delay: 'no',
        condition,
      },
    ])
  })

  it('omits condition in getUpgradableBy when an actor also has an unconditional upgrade path', () => {
    const vault = ChainSpecificAddress.from('eth', '0x111')
    const admin = ChainSpecificAddress.from('eth', '0x222')

    const reader = mockObject<ConfigReader>({
      readConfig: (name) => new ConfigRegistry({ name, initialAddresses: [] }),
      readDiscoveryWithReferences: () => [
        {
          ...discoveredJsonStub,
          entries: [
            { type: 'Contract', address: vault, name: 'Vault' },
            { type: 'EOA', address: admin, name: 'Admin' },
          ],
          permissions: {
            [admin]: {
              receivedPermissions: [
                {
                  permission: 'upgrade',
                  from: vault,
                  delay: 86400,
                  condition: 'only to approved implementations',
                },
                {
                  permission: 'upgrade',
                  from: vault,
                },
              ],
            },
          },
        },
      ],
    })

    const discovery = new ProjectDiscovery('test', reader)
    const registry = new PermissionsFromDiscovery(discovery)
    const vaultEntry = discovery.getEntryByAddress(vault)!

    expect(registry.getUpgradableBy(vaultEntry)).toEqual([
      {
        name: 'Admin',
        delay: 'no',
      },
    ])
  })

  it('retains StakeWise direct gated upgrade conditions in published descriptions and upgradableBy', () => {
    const discovery = new ProjectDiscovery('stakewise')
    const registry = new PermissionsFromDiscovery(discovery)
    const genesisVault = discovery.getContract('GenesisVault')
    const genesisAdmin = discovery.getContract('Genesis Vault Admin Multisig')

    const upgradeText = registry
      .describeUpgradePermissions(genesisAdmin)
      .join('\n')
    expect(upgradeText).toInclude(
      'only to a next-version implementation approved in VaultsRegistry',
    )
    expect(registry.getUpgradableBy(genesisVault)).toEqual([
      {
        name: 'Genesis Vault Admin Multisig',
        delay: 'no',
        condition:
          'only to a next-version implementation approved in VaultsRegistry',
      },
    ])
  })
})
