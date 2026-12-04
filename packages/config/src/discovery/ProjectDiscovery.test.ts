import {
  type ConfigReader,
  ConfigRegistry,
  type DiscoveryConfig,
} from '@l2beat/discovery'
import {
  assert,
  ChainSpecificAddress,
  Hash256,
  UnixTime,
} from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { contractStub, discoveredJsonStub } from '../test/stubs/discoveredJson'
import { ProjectDiscovery } from './ProjectDiscovery'

describe(ProjectDiscovery.name, () => {
  const projectName = 'ExampleProject'
  const configReader = mockObject<ConfigReader>({
    readConfig: (projectName: string) => mockConfig(projectName),
    readDiscoveryWithReferences: () => [discoveredJsonStub],
  })

  const discovery = new ProjectDiscovery(projectName, configReader)

  describe(ProjectDiscovery.prototype.getContract.name, () => {
    it('should return contract for given address', () => {
      const contract = discovery.getContract(contractStub.address.toString())

      expect(JSON.stringify(contract)).toEqual(JSON.stringify(contractStub))
    })

    it('should throw an error if contract with given address does not exist', () => {
      const nonExistingAddress = ChainSpecificAddress(
        'eth:0xF380166F8490F24AF32Bf47D1aA217FBA62B6575',
      )

      expect(() => discovery.getContract(nonExistingAddress)).toThrow(
        `Assertion Error: No contract of ${nonExistingAddress} address found (${projectName})`,
      )
    })

    it('should return contract for given name', () => {
      assert(contractStub.name !== undefined)
      const contract = discovery.getContract(contractStub.name)

      expect(JSON.stringify(contract)).toEqual(JSON.stringify(contractStub))
    })

    it('should throw an error if contract for given name does not exist', () => {
      const name = 'randomContract'

      expect(() => discovery.getContract(name)).toThrow(
        `Assertion Error: Found no contract of ${name} name (${projectName})`,
      )
    })

    it('should throw an error if there is more than one contract with given name', () => {
      const name = 'DuplicatedNameContractMock'

      expect(() => discovery.getContract(name)).toThrow(
        `Assertion Error: Found more than one contracts of ${name} name (${projectName})`,
      )
    })
  })

  describe(ProjectDiscovery.prototype.getOssificationHistory.name, () => {
    it('rejects an adoption time for a module the project does not reference', () => {
      expect(() =>
        discovery.getOssificationHistory(undefined, {
          'shared-unknown': UnixTime(1),
        }),
      ).toThrow('does not reference the module shared-unknown')
    })
  })

  describe(ProjectDiscovery.prototype.hasContract.name, () => {
    it('answers false for names inherited from Object.prototype', () => {
      expect(discovery.hasContract('constructor')).toEqual(false)
      expect(discovery.hasContract('__proto__')).toEqual(false)
    })
  })

  describe(ProjectDiscovery.prototype.getContractValue.name, () => {
    it('should return given contract value', () => {
      assert(contractStub.name !== undefined)
      const value = discovery.getContractValue(
        contractStub.name,
        'CHILD_BLOCK_INTERVAL',
      )
      expect(value).toEqual(contractStub.values?.CHILD_BLOCK_INTERVAL as number)
    })

    it('should throw an error if given contract value does not exist', () => {
      assert(contractStub.name !== undefined)
      const name = contractStub.name
      const key = 'randomValue'
      expect(() => discovery.getContractValue(name, key)).toThrow(
        `Assertion Error: Value of key ${key} does not exist in ${contractStub.name} contract (${projectName})`,
      )
    })
  })

  it('reads configurations for different chainIds', () => {
    const discovery = new ProjectDiscovery('ExampleProject', configReader)
    const contract = discovery.getContract(contractStub.address.toString())

    expect(JSON.stringify(contract)).toEqual(JSON.stringify(contractStub))
  })

  describe(ProjectDiscovery.prototype.replaceAddressesWithNames.name, () => {
    it('should replace addresses with names', () => {
      const replaced = discovery.replaceAddressesWithNames(
        'Can be updated by eth:0x0D4C1222f5e839a911e2053860e45F18921D72ac, eth:0x787A0ACaB02437c60Aafb1a29167A3609801e320',
      )
      expect(replaced).toEqual(
        'Can be updated by MockedContract, 0x787A0ACaB02437c60Aafb1a29167A3609801e320',
      )
    })
  })

  describe(ProjectDiscovery.prototype.getEoaActors.name, () => {
    it('renders a shared EOA once using the base project name and permissions', () => {
      const giver = ChainSpecificAddress.from('eth', '0x111')
      const holder = ChainSpecificAddress.from('eth', '0x222')
      const reader = mockObject<ConfigReader>({
        readConfig: (name) => mockConfig(name),
        readDiscoveryWithReferences: () => [
          {
            ...discoveredJsonStub,
            entries: [
              { type: 'Contract', address: giver, name: 'Giver' },
              { type: 'EOA', address: holder, name: 'OwnName' },
            ],
            permissions: {
              [holder]: {
                receivedPermissions: [{ permission: 'upgrade', from: giver }],
              },
            },
          },
          {
            ...discoveredJsonStub,
            name: 'shared',
            entries: [{ type: 'EOA', address: holder, name: 'ModuleName' }],
          },
        ],
      })

      const actors = new ProjectDiscovery(
        'ExampleProject',
        reader,
      ).getEoaActors()

      expect(actors.raw).toHaveLength(1)
      expect(actors.linkable).toHaveLength(1)
      expect(actors.linkable[0]?.name).toEqual('OwnName')
    })

    it('should return empty arrays when no EOAs have permissions', () => {
      const configReaderEmpty = mockObject<ConfigReader>({
        readConfig: (projectName: string) => mockConfig(projectName),
        readDiscoveryWithReferences: () => [
          {
            ...discoveredJsonStub,
            entries: discoveredJsonStub.entries.filter((e) => e.type !== 'EOA'),
          },
        ],
      })
      const discoveryEmpty = new ProjectDiscovery(
        'EmptyProject',
        configReaderEmpty,
      )

      const result = discoveryEmpty.getEoaActors()

      expect(result).toEqual({
        raw: [],
        linkable: [],
        grouped: [],
      })
    })

    it('should handle single EOA with permissions', () => {
      const configReaderSingle = mockObject<ConfigReader>({
        readConfig: (projectName: string) => mockConfig(projectName),
        readDiscoveryWithReferences: () => [
          {
            ...discoveredJsonStub,
            entries: [
              ...discoveredJsonStub.entries.filter((e) => e.type !== 'EOA'),
              {
                type: 'Contract',
                name: 'TestContract',
                address: ChainSpecificAddress(
                  'eth:0x2222222222222222222222222222222222222222',
                ),
                category: { name: 'Test', priority: 1 },
              },
              {
                type: 'EOA',
                name: 'TestEOA',
                address: ChainSpecificAddress(
                  'eth:0x1111111111111111111111111111111111111111',
                ),
                receivedPermissions: [
                  {
                    permission: 'upgrade',
                    from: ChainSpecificAddress(
                      'eth:0x2222222222222222222222222222222222222222',
                    ),
                  },
                ],
                category: { name: 'Test', priority: 1 },
              },
            ],
          },
        ],
      })
      const discoverySingle = new ProjectDiscovery(
        'SingleProject',
        configReaderSingle,
      )

      const result = discoverySingle.getEoaActors()

      expect(result.raw).toHaveLength(1)
      expect(result.linkable).toHaveLength(1)
      expect(result.grouped).toHaveLength(1)
      expect(result.linkable[0].name).toEqual('TestEOA')
      expect(result.grouped[0].name).toEqual('TestEOA')
    })

    it('should group EOAs with same description but different chains', () => {
      const configReaderMultiChain = mockObject<ConfigReader>({
        readConfig: (projectName: string) => mockConfig(projectName),
        readDiscoveryWithReferences: () => [
          {
            ...discoveredJsonStub,
            entries: [
              ...discoveredJsonStub.entries.filter((e) => e.type !== 'EOA'),
              {
                type: 'Contract',
                name: 'MultiSigContract',
                address: ChainSpecificAddress(
                  'eth:0x3333333333333333333333333333333333333333',
                ),
                category: { name: 'Test', priority: 1 },
              },
              {
                type: 'Contract',
                name: 'MultiSigContract',
                address: ChainSpecificAddress(
                  'arb1:0x3333333333333333333333333333333333333333',
                ),
                category: { name: 'Test', priority: 1 },
              },
              {
                type: 'EOA',
                name: 'MultiSigMember1',
                address: ChainSpecificAddress(
                  'eth:0x1111111111111111111111111111111111111111',
                ),
                receivedPermissions: [
                  {
                    permission: 'upgrade',
                    from: ChainSpecificAddress(
                      'eth:0x3333333333333333333333333333333333333333',
                    ),
                  },
                ],
                category: { name: 'Test', priority: 1 },
              },
              {
                type: 'EOA',
                name: 'MultiSigMember2',
                address: ChainSpecificAddress(
                  'arb1:0x2222222222222222222222222222222222222222',
                ),
                receivedPermissions: [
                  {
                    permission: 'upgrade',
                    from: ChainSpecificAddress(
                      'arb1:0x3333333333333333333333333333333333333333',
                    ),
                  },
                ],
                category: { name: 'Test', priority: 1 },
              },
              {
                type: 'EOA',
                name: 'MultiSigMember3',
                address: ChainSpecificAddress(
                  'eth:0x4444444444444444444444444444444444444444',
                ),
                receivedPermissions: [
                  {
                    permission: 'upgrade',
                    from: ChainSpecificAddress(
                      'eth:0x3333333333333333333333333333333333333333',
                    ),
                  },
                ],
                category: { name: 'Test', priority: 1 },
              },
            ],
          },
        ],
      })
      const discoveryMultiChain = new ProjectDiscovery(
        'MultiChainProject',
        configReaderMultiChain,
      )

      const result = discoveryMultiChain.getEoaActors()

      expect(result.raw).toHaveLength(3)
      expect(result.linkable).toHaveLength(3)

      // Should have 2 grouped actors: one for eth chain (2 EOAs), one for arb1 chain (1 EOA)
      expect(result.grouped).toHaveLength(2)

      const ethGroup = result.grouped.find((g) => g.chain === 'ethereum')
      const arbGroup = result.grouped.find((g) => g.chain === 'arbitrum')

      expect(ethGroup).not.toEqual(undefined)
      expect(arbGroup).not.toEqual(undefined)
      expect(ethGroup?.accounts ?? []).toHaveLength(2)
      expect(arbGroup?.accounts ?? []).toHaveLength(1)
      expect(ethGroup?.name).toEqual('MultiSigMember1 and MultiSigMember3')
      expect(ethGroup?.id).toEqual('MultiSigMember1-and-MultiSigMember3')
      expect(arbGroup?.name).toEqual('MultiSigMember2')
      expect(arbGroup?.id).toEqual('MultiSigMember2')
    })
  })

  describe('fail-closed unknownControl consumers', () => {
    const bridge = ChainSpecificAddress(
      'eth:0x1111111111111111111111111111111111111111',
    )
    const proxyAdmin = ChainSpecificAddress(
      'eth:0x2222222222222222222222222222222222222222',
    )
    const upgrader = ChainSpecificAddress(
      'eth:0x3333333333333333333333333333333333333333',
    )
    const undiscoveredAdmin = ChainSpecificAddress(
      'eth:0x4444444444444444444444444444444444444444',
    )

    it('keeps unmodelled terminals in Permissions with incoming roles, preserves self-targeted interact, and keeps upgradableBy', () => {
      const reader = mockObject<ConfigReader>({
        readConfig: () => mockConfig('FailClosedTest'),
        readDiscoveryWithReferences: () => [
          {
            name: 'FailClosedTest',
            timestamp: 0,
            configHash: Hash256.random(),
            usedTemplates: {},
            modelledAgainst: {},
            usedBlockNumbers: {},
            abis: {},
            entries: [
              {
                type: 'Contract',
                name: 'Bridge',
                address: bridge,
                values: { $admin: proxyAdmin },
              },
              {
                type: 'Contract',
                name: 'ProxyAdmin',
                address: proxyAdmin,
                values: { $admin: upgrader },
              },
              {
                type: 'EOA',
                name: 'AdminEOA',
                address: upgrader,
              },
            ],
            permissions: {
              [proxyAdmin]: {
                directlyReceivedPermissions: [
                  { permission: 'upgrade', from: bridge, role: 'admin' },
                ],
                unknownControl: {
                  reasons: ['unmodelled'],
                  receivedPermissions: [
                    {
                      permission: 'upgrade',
                      from: bridge,
                      role: 'admin',
                      via: [{ address: proxyAdmin }],
                    },
                    {
                      permission: 'interact',
                      from: proxyAdmin,
                      description: 'grant or revoke roles on this contract.',
                      role: '.admin',
                      via: [{ address: proxyAdmin }],
                    },
                  ],
                  canUpgrade: true,
                },
              },
              [upgrader]: {
                receivedPermissions: [
                  { permission: 'upgrade', from: proxyAdmin, role: 'admin' },
                ],
              },
            },
          },
        ],
      })

      const discovery = new ProjectDiscovery('FailClosedTest', reader)
      const perms = discovery.getDiscoveredPermissions()
      const contracts = discovery.getDiscoveredContracts()

      const proxyAdminActor = perms.ethereum?.actors?.find(
        (a) => a.name === 'ProxyAdmin',
      )
      expect(proxyAdminActor).not.toEqual(undefined)
      expect(proxyAdminActor?.description ?? '').toInclude(
        '* Unknown control (unmodelled)',
      )
      expect(proxyAdminActor?.description ?? '').toInclude(
        '* Can upgrade **with unknown delay**',
      )
      // Preserves self-targeted real interact permission and strips trailing self-hop
      expect(proxyAdminActor?.description ?? '').toInclude(
        'grant or revoke roles on this contract',
      )
      expect(proxyAdminActor?.description ?? '').not.toInclude(
        '[via: ProxyAdmin]',
      )
      // Preserves incoming upgrade roles on the promoted actor
      expect(proxyAdminActor?.description ?? '').toInclude('* Roles:')
      expect(proxyAdminActor?.description ?? '').toInclude('AdminEOA')

      const bridgeContract = contracts.ethereum?.find(
        (c) => c.name === 'Bridge',
      )
      expect(bridgeContract?.upgradableBy).toEqual([
        { name: 'ProxyAdmin', delay: 'unknown' },
      ])
    })

    it('names undiscovered and non-terminal unknown upgraders with unknown delay, and ignores unaccountedFields alone', () => {
      const reader = mockObject<ConfigReader>({
        readConfig: () => mockConfig('UndiscoveredTest'),
        readDiscoveryWithReferences: () => [
          {
            name: 'UndiscoveredTest',
            timestamp: 0,
            configHash: Hash256.random(),
            usedTemplates: {},
            modelledAgainst: {},
            usedBlockNumbers: {},
            abis: {},
            entries: [
              {
                type: 'Contract',
                name: 'Bridge',
                address: bridge,
                values: { $admin: undiscoveredAdmin },
              },
              {
                type: 'Contract',
                name: 'CleanProxy',
                address: proxyAdmin,
                values: { $admin: upgrader },
              },
              {
                type: 'EOA',
                name: 'AdminEOA',
                address: upgrader,
              },
            ],
            permissions: {
              [undiscoveredAdmin]: {
                receivedPermissions: [
                  { permission: 'upgrade', from: bridge, role: 'admin' },
                ],
                unknownControl: {
                  reasons: ['undiscovered'],
                  canUpgrade: true,
                },
              },
              [proxyAdmin]: {
                unknownControl: {
                  unaccountedFields: ['referenceToken'],
                },
              },
              [upgrader]: {
                receivedPermissions: [
                  { permission: 'upgrade', from: proxyAdmin, role: 'admin' },
                ],
              },
            },
          },
        ],
      })

      const discovery = new ProjectDiscovery('UndiscoveredTest', reader)
      const contracts = discovery.getDiscoveredContracts()

      const bridgeContract = contracts.ethereum?.find(
        (c) => c.name === 'Bridge',
      )
      expect(bridgeContract?.upgradableBy).toEqual([
        {
          name: `Unknown (undiscovered ${undiscoveredAdmin})`,
          delay: 'unknown',
          unreachable: true,
        },
      ])

      // unaccountedFields alone must NOT invent an Unknown upgrader or description bullet
      const cleanProxy = contracts.ethereum?.find(
        (c) => c.name === 'CleanProxy',
      )
      expect(cleanProxy?.upgradableBy).toEqual([
        { id: 'AdminEOA', name: 'AdminEOA', delay: 'no' },
      ])
      expect(cleanProxy?.description ?? '').not.toInclude('Unknown control')
    })
  })
})

function mockConfig(
  name: string,
  innerConfig: Partial<DiscoveryConfig> = {},
): ConfigRegistry {
  return new ConfigRegistry({
    name,
    initialAddresses: [],
    ...innerConfig,
  })
}
