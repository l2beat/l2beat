import type {
  ConfigReader,
  ConfigRegistry,
  DiscoveryOutput,
  EntryParameters,
  TemplateService,
} from '@l2beat/discovery'
import { ChainSpecificAddress, Hash256 } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { getProject } from './getProject'

const PROJECT = 'abstract'
const SHARED = 'shared-zk-stack'

const PROJECT_CONTRACT = ChainSpecificAddress.random()
const SHARED_CONTRACT = ChainSpecificAddress.random()
const SHARED_EOA = ChainSpecificAddress.random()
const UNLINKED_CONTRACT = ChainSpecificAddress.random()

describe(getProject.name, () => {
  it('scopes an EOA discovered by both to the project, not the shared module', () => {
    const configReader = mockConfigReader([
      discovery(PROJECT, [
        contract('ProjectContract', PROJECT_CONTRACT),
        reference(SHARED_CONTRACT, SHARED),
        eoa('Operator', SHARED_EOA),
      ]),
      discovery(SHARED, [
        contract('SharedContract', SHARED_CONTRACT),
        eoa('Operator', SHARED_EOA),
      ]),
    ])

    const response = getProject(configReader, mockTemplateService(), PROJECT)

    expect(addressesOf(response.entries[0])).toEqual([
      PROJECT_CONTRACT,
      SHARED_EOA,
    ])
    expect(addressesOf(response.entries[1])).toEqual([SHARED_CONTRACT])
  })

  it('scopes an EOA shared by two modules to the first of them', () => {
    const other = 'shared-sp1'
    const configReader = mockConfigReader([
      discovery(PROJECT, [
        contract('ProjectContract', PROJECT_CONTRACT, [SHARED_EOA]),
      ]),
      discovery(SHARED, [eoa('Operator', SHARED_EOA)]),
      discovery(other, [eoa('Operator', SHARED_EOA)]),
    ])

    const response = getProject(configReader, mockTemplateService(), PROJECT)

    expect(addressesOf(response.entries[1])).toEqual([SHARED_EOA])
    expect(response.entries.length).toEqual(2)
  })

  it('drops entries nothing in the project references', () => {
    const configReader = mockConfigReader([
      discovery(PROJECT, [
        contract('ProjectContract', PROJECT_CONTRACT, [SHARED_CONTRACT]),
        reference(SHARED_CONTRACT, SHARED),
      ]),
      discovery(SHARED, [
        contract('SharedContract', SHARED_CONTRACT),
        contract('UnlinkedContract', UNLINKED_CONTRACT),
        eoa('UnlinkedOperator', SHARED_EOA),
      ]),
    ])

    const response = getProject(configReader, mockTemplateService(), PROJECT)

    expect(addressesOf(response.entries[1])).toEqual([SHARED_CONTRACT])
  })

  it('dims entries past maxDepth instead of dropping them', () => {
    const configReader = mockConfigReader([
      discovery(PROJECT, [
        contract('ProjectContract', PROJECT_CONTRACT, [SHARED_CONTRACT]),
        reference(SHARED_CONTRACT, SHARED),
      ]),
      discovery(SHARED, [
        contract('SharedContract', SHARED_CONTRACT, [UNLINKED_CONTRACT]),
        contract('DeepContract', UNLINKED_CONTRACT),
      ]),
    ])

    const response = getProject(configReader, mockTemplateService(), PROJECT, 0)

    const shared = response.entries[1]
    expect(addressesOf(shared)).toEqual([UNLINKED_CONTRACT, SHARED_CONTRACT])
    expect(shared.discoveredContracts.map((x) => x.isReachable)).toEqual([
      false,
      true,
    ])
  })

  it('omits a module the project reaches nothing of', () => {
    const configReader = mockConfigReader([
      discovery(PROJECT, [contract('ProjectContract', PROJECT_CONTRACT)]),
      discovery(SHARED, [contract('UnlinkedContract', UNLINKED_CONTRACT)]),
    ])

    const response = getProject(configReader, mockTemplateService(), PROJECT)

    expect(response.entries.length).toEqual(1)
    expect(addressesOf(response.entries[0])).toEqual([PROJECT_CONTRACT])
  })

  it('never returns the same address twice', () => {
    const configReader = mockConfigReader([
      discovery(PROJECT, [
        contract('Shared', SHARED_CONTRACT),
        eoa('Operator', SHARED_EOA),
      ]),
      discovery(SHARED, [
        contract('Shared', SHARED_CONTRACT),
        eoa('Operator', SHARED_EOA),
      ]),
    ])

    const response = getProject(configReader, mockTemplateService(), PROJECT)

    const addresses = response.entries.flatMap(addressesOf)
    expect(addresses.length).toEqual(new Set(addresses).size)
  })

  it('includes critical flags from config overrides and templates', () => {
    const templateContract = ChainSpecificAddress.random()
    const retiredContract = ChainSpecificAddress.random()
    const plainContract = ChainSpecificAddress.random()

    const configReader = mockConfigReader(
      [
        discovery(PROJECT, [
          contract('OverrideCritical', PROJECT_CONTRACT),
          {
            ...contract('TemplateCritical', templateContract),
            template: 'my-template',
          },
          {
            ...contract('RetiredCritical', retiredContract),
            template: 'my-template',
          },
          contract('Plain', plainContract),
        ]),
      ],
      {
        [PROJECT]: {
          [PROJECT_CONTRACT.toString()]: { critical: true },
          [retiredContract.toString()]: {
            critical: { untilTimestamp: 1_700_000_000 },
          },
        },
      },
    )
    const templateService = mockObject<TemplateService>({
      loadContractTemplate: () => ({
        ignoreDiscovery: false,
        ignoreMethods: [],
        ignoreRelatives: [],
        fields: {},
        methods: {},
        manualSourcePaths: {},
        types: {},
      }),
      loadContractTemplateColor: (template?: string) =>
        template === 'my-template'
          ? { critical: true, fields: {}, manualSourcePaths: {} }
          : { fields: {}, manualSourcePaths: {} },
      getAllShapes: () => ({}),
    })

    const response = getProject(configReader, templateService, PROJECT)
    const byAddress = new Map(
      response.entries[0]?.discoveredContracts.map((c) => [
        c.address,
        c.critical,
      ]),
    )

    expect(byAddress.get(PROJECT_CONTRACT)).toEqual(true)
    expect(byAddress.get(templateContract)).toEqual(true)
    expect(byAddress.get(retiredContract)).toEqual({
      untilTimestamp: 1_700_000_000,
    })
    expect(byAddress.get(plainContract)).toEqual(undefined)
  })

  it('includes derived contract mutability verdicts with resolved addresses', () => {
    const coreAddress = ChainSpecificAddress.random()
    const verifierAddress = ChainSpecificAddress.random()
    const govAddress = ChainSpecificAddress.random()

    const configReader = mockConfigReader(
      [
        {
          ...discovery(PROJECT, [
            {
              type: 'Contract',
              name: 'Core',
              address: coreAddress,
              proxyType: 'immutable',
              values: {
                $bytecodeAddresses: [],
                gov: govAddress,
                verifier: verifierAddress,
              },
            },
            {
              type: 'Contract',
              name: 'Verifier',
              address: verifierAddress,
              proxyType: 'immutable',
              values: {
                $bytecodeAddresses: [],
              },
            },
            eoa('Gov', govAddress),
          ]),
          permissionsConfigHash: Hash256.ZERO,
          permissions: {
            [govAddress]: {
              receivedPermissions: [
                {
                  permission: 'interact',
                  from: coreAddress,
                  role: '.gov',
                },
              ],
            },
          },
        },
      ],
      {
        [PROJECT]: {
          [coreAddress.toString()]: {
            retirement: { kind: 'user', reason: 'Holds user funds.' },
          },
          [verifierAddress.toString()]: {
            retirement: { kind: 'protocol' },
          },
        },
      },
      {
        [PROJECT]: {
          [coreAddress.toString()]: {
            fields: {
              gov: {
                permissions: [
                  {
                    type: 'interact',
                    delay: 0,
                    mutates: ['verifier'],
                  },
                ],
              },
            },
          },
        },
      },
    )

    const response = getProject(configReader, mockTemplateService(), PROJECT)
    const byAddress = new Map(
      response.entries[0]?.discoveredContracts.map((c) => [
        c.address,
        c.mutability,
      ]),
    )

    expect(byAddress.get(coreAddress)).toEqual({
      verdict: 'immutable',
      blockedBy: [
        {
          type: 'address',
          name: 'Core',
          address: coreAddress,
          addressType: 'Untemplatized',
        },
      ],
    })
    expect(byAddress.get(verifierAddress)).toEqual({
      verdict: 'replaceable',
      replacedVia: [
        {
          via: {
            type: 'address',
            name: 'Core',
            address: coreAddress,
            addressType: 'Untemplatized',
          },
          field: 'verifier',
          operation: 'overwrite',
          actors: [
            {
              type: 'address',
              name: 'Gov',
              address: govAddress,
              addressType: 'EOA',
            },
          ],
        },
      ],
    })
  })

  it('marks mutability targets excluded from the response as Unknown while keeping their names', () => {
    const rootAddress = ChainSpecificAddress.random()
    const coreAddress = ChainSpecificAddress.random()
    const verifierAddress = ChainSpecificAddress.random()
    const govAddress = ChainSpecificAddress.random()

    const configReader = mockConfigReader(
      [
        {
          ...discovery(PROJECT, [
            {
              type: 'Contract',
              name: 'Root',
              address: rootAddress,
              proxyType: 'immutable',
              values: {
                $bytecodeAddresses: [],
                verifier: verifierAddress,
              },
            },
            reference(verifierAddress, SHARED),
          ]),
          permissionsConfigHash: Hash256.ZERO,
          modelledAgainst: { [SHARED]: Hash256.ZERO },
          permissions: {
            [govAddress]: {
              receivedPermissions: [
                {
                  permission: 'interact',
                  from: coreAddress,
                  role: '.gov',
                },
              ],
            },
          },
        },
        {
          ...discovery(SHARED, [
            {
              type: 'Contract',
              name: 'Core',
              address: coreAddress,
              proxyType: 'immutable',
              values: {
                $bytecodeAddresses: [],
                gov: govAddress,
                verifier: verifierAddress,
              },
            },
            {
              type: 'Contract',
              name: 'Verifier',
              address: verifierAddress,
              proxyType: 'immutable',
              values: {
                $bytecodeAddresses: [],
              },
            },
            eoa('Gov', govAddress),
          ]),
          permissionsConfigHash: Hash256.ZERO,
        },
      ],
      {
        [PROJECT]: {
          [rootAddress.toString()]: {
            retirement: { kind: 'user', reason: 'Holds user funds.' },
          },
        },
        [SHARED]: {
          [coreAddress.toString()]: {
            retirement: { kind: 'user', reason: 'Holds user funds.' },
          },
          [verifierAddress.toString()]: {
            retirement: { kind: 'protocol' },
          },
        },
      },
      {
        [PROJECT]: {
          [rootAddress.toString()]: {
            dependencies: {
              verifier: false,
            },
          },
        },
        [SHARED]: {
          [coreAddress.toString()]: {
            fields: {
              gov: {
                permissions: [
                  {
                    type: 'interact',
                    delay: 0,
                    mutates: ['verifier'],
                  },
                ],
              },
            },
          },
        },
      },
    )

    const response = getProject(configReader, mockTemplateService(), PROJECT)
    const sharedChain = response.entries.find((e) => e.project === SHARED)
    const verifier = sharedChain?.discoveredContracts.find(
      (c) => c.address === verifierAddress,
    )

    expect(verifier?.mutability).toEqual({
      verdict: 'replaceable',
      replacedVia: [
        {
          via: {
            type: 'address',
            name: 'Core',
            address: coreAddress,
            addressType: 'Unknown',
          },
          field: 'verifier',
          operation: 'overwrite',
          actors: [
            {
              type: 'address',
              name: 'Gov',
              address: govAddress,
              addressType: 'Unknown',
            },
          ],
        },
      ],
    })
  })
})

function addressesOf(chain: {
  initialContracts: { address: ChainSpecificAddress }[]
  discoveredContracts: { address: ChainSpecificAddress }[]
  eoas: { address: ChainSpecificAddress }[]
}): ChainSpecificAddress[] {
  return [
    ...chain.initialContracts,
    ...chain.discoveredContracts,
    ...chain.eoas,
  ].map((x) => x.address)
}

function mockConfigReader(
  discoveries: DiscoveryOutput[],
  colorOverrides: Record<string, Record<string, unknown>> = {},
  permissionOverrides: Record<string, Record<string, unknown>> = {},
): ConfigReader {
  const byName = new Map(discoveries.map((x) => [x.name, x]))
  return mockObject<ConfigReader>({
    readDiscoveryWithReferences: () => discoveries,
    readDiscovery: (name: string) => {
      const found = byName.get(name)
      if (found === undefined) throw new Error(`Unknown project ${name}`)
      return found
    },
    readConfig: (name: string) =>
      mockObject<ConfigRegistry>({
        name,
        structure: { name, initialAddresses: [] },
        color: { name, overrides: colorOverrides[name] },
        permission: { name, overrides: permissionOverrides[name] },
      } as unknown as ConfigRegistry),
  })
}

// No entry under test declares a template, so only the color and permission lookups are hit.
function mockTemplateService(): TemplateService {
  return mockObject<TemplateService>({
    loadContractTemplateColor: () => ({ fields: {}, manualSourcePaths: {} }),
    loadContractPermissionTemplate: () => ({ fields: {} }),
  })
}

function discovery(name: string, entries: EntryParameters[]): DiscoveryOutput {
  return {
    name,
    timestamp: 0,
    entries,
    abis: {},
    configHash: Hash256.ZERO,
    usedTemplates: {},
    modelledAgainst: {},
    usedBlockNumbers: {},
  }
}

function contract(
  name: string,
  address: ChainSpecificAddress,
  references: ChainSpecificAddress[] = [],
): EntryParameters {
  return { type: 'Contract', name, address, values: { references } }
}

function eoa(name: string, address: ChainSpecificAddress): EntryParameters {
  return { type: 'EOA', name, address }
}

function reference(
  address: ChainSpecificAddress,
  targetProject: string,
): EntryParameters {
  return { type: 'Reference', address, targetProject }
}
