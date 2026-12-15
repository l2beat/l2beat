import { ChainSpecificAddress, EthereumAddress } from '@l2beat/shared-pure'
import { expect, mockObject } from 'earl'
import { type providers, utils } from 'ethers'

import type { IProvider } from '../../provider/IProvider'
import { AccessControlHandler } from './AccessControlHandler'

describe(AccessControlHandler.name, () => {
  const abi = new utils.Interface([
    'event RoleGranted(bytes32 indexed role, address indexed account, address indexed sender)',
    'event RoleRevoked(bytes32 indexed role, address indexed account, address indexed sender)',
    'event RoleAdminChanged(bytes32 indexed role, bytes32 indexed previousAdminRole, bytes32 indexed newAdminRole)',
  ])

  function RoleGranted(role: string, account: EthereumAddress): providers.Log {
    return abi.encodeEventLog(abi.getEvent('RoleGranted'), [
      role,
      account,
      EthereumAddress.ZERO,
    ]) as providers.Log
  }

  function RoleRevoked(role: string, account: EthereumAddress): providers.Log {
    return abi.encodeEventLog(abi.getEvent('RoleRevoked'), [
      role,
      account,
      EthereumAddress.ZERO,
    ]) as providers.Log
  }

  function RoleAdminChanged(role: string, adminRole: string): providers.Log {
    return abi.encodeEventLog(abi.getEvent('RoleAdminChanged'), [
      role,
      '0x' + '0'.repeat(64),
      adminRole,
    ]) as providers.Log
  }

  it('no logs', async () => {
    const address = ChainSpecificAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs(providedAddress, topics) {
        expect(providedAddress).toEqual(address)
        expect(topics).toEqual([
          [
            abi.getEventTopic('RoleGranted'),
            abi.getEventTopic('RoleRevoked'),
            abi.getEventTopic('RoleAdminChanged'),
          ],
        ])
        return []
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      {
        type: 'accessControl',
      },
      [],
    )
    const value = await handler.execute(provider, address)
    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('many logs', async () => {
    const WIZARD_ROLE = utils.solidityKeccak256(['string'], ['WIZARD_ROLE'])
    const WARRIOR_ROLE = utils.solidityKeccak256(['string'], ['WARRIOR_ROLE'])
    const ROGUE_ROLE = utils.solidityKeccak256(['string'], ['ROGUE_ROLE'])
    const GOBLIN_ROLE = utils.solidityKeccak256(['string'], ['GOBLIN_ROLE'])
    const DEFAULT_ADMIN_ROLE = '0x' + '0'.repeat(64)

    const Alice = ChainSpecificAddress.random()
    const Bob = ChainSpecificAddress.random()
    const Charlie = ChainSpecificAddress.random()

    const AliceRaw = ChainSpecificAddress.address(Alice)
    const BobRaw = ChainSpecificAddress.address(Bob)
    const CharlieRaw = ChainSpecificAddress.address(Charlie)

    const address = ChainSpecificAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs() {
        return [
          RoleGranted(WARRIOR_ROLE, AliceRaw),
          RoleGranted(WARRIOR_ROLE, BobRaw),
          RoleRevoked(WARRIOR_ROLE, AliceRaw),
          RoleAdminChanged(WARRIOR_ROLE, WIZARD_ROLE),
          RoleAdminChanged(DEFAULT_ADMIN_ROLE, GOBLIN_ROLE),
          RoleAdminChanged(DEFAULT_ADMIN_ROLE, ROGUE_ROLE),
          RoleGranted(WIZARD_ROLE, CharlieRaw),
          RoleGranted(ROGUE_ROLE, AliceRaw),
          RoleGranted(DEFAULT_ADMIN_ROLE, BobRaw),
          RoleGranted(DEFAULT_ADMIN_ROLE, BobRaw),
          RoleRevoked(GOBLIN_ROLE, CharlieRaw),
          RoleGranted(GOBLIN_ROLE, CharlieRaw),
          RoleGranted(WARRIOR_ROLE, CharlieRaw),
          RoleGranted(WARRIOR_ROLE, AliceRaw),
          RoleAdminChanged(ROGUE_ROLE, GOBLIN_ROLE),
        ]
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      { type: 'accessControl', roleNames: { [WIZARD_ROLE]: 'WIZARD_ROLE' } },
      [
        'function WARRIOR_ROLE() view returns (bytes32)',
        'function ROGUE_ROLE() view returns (bytes32)',
      ],
    )
    const value = await handler.execute(provider, address)
    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'ROGUE_ROLE',
          members: [Bob.toString()],
        },
        WARRIOR_ROLE: {
          adminRole: 'WIZARD_ROLE',
          members: [Bob.toString(), Charlie.toString(), Alice.toString()],
        },
        WIZARD_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [Charlie.toString()],
        },
        ROGUE_ROLE: {
          adminRole: GOBLIN_ROLE,
          members: [Alice.toString()],
        },
        [GOBLIN_ROLE]: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [Charlie.toString()],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('passes relative ignore', async () => {
    const address = ChainSpecificAddress.random()
    const provider = mockObject<IProvider>({
      async getLogs() {
        return []
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      {
        type: 'accessControl',
        ignoreRelative: true,
      },
      [],
    )
    const value = await handler.execute(provider, address)
    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
      },
      ignoreRelative: true,
    })
  })

  it('does not include ABI roles which have never been granted by default', async () => {
    const address = ChainSpecificAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs() {
        return []
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      { type: 'accessControl' },
      ['function WIZARD_ROLE() view returns (bytes32)'],
    )
    const value = await handler.execute(provider, address)

    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('includes ABI roles which have never been granted when configured', async () => {
    const address = ChainSpecificAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs() {
        return []
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      { type: 'accessControl', includeEmptyRoles: true },
      ['function WIZARD_ROLE() view returns (bytes32)'],
    )
    const value = await handler.execute(provider, address)

    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
        WIZARD_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('prefers an explicit hash for a role with a custom value', async () => {
    const address = ChainSpecificAddress.random()
    const customRole = utils.solidityKeccak256(
      ['string'],
      ['namespaced.WizardRole'],
    )
    const member = EthereumAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs() {
        return [RoleGranted(customRole, member)]
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      {
        type: 'accessControl',
        includeEmptyRoles: true,
        roleNames: { [customRole]: 'WIZARD_ROLE' },
      },
      ['function WIZARD_ROLE() view returns (bytes32)'],
    )
    const value = await handler.execute(provider, address)

    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
        WIZARD_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [
            ChainSpecificAddress.fromLong('ethereum', member).toString(),
          ],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('does not re-derive an ABI role name that roleNames already maps, even without includeEmptyRoles', async () => {
    const address = ChainSpecificAddress.random()
    const customRole = utils.solidityKeccak256(['string'], ['custom wizard'])
    const derivedRole = utils.solidityKeccak256(['string'], ['WIZARD_ROLE'])
    const member = EthereumAddress.random()
    const other = EthereumAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs() {
        return [
          RoleGranted(customRole, member),
          RoleGranted(derivedRole, other),
        ]
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      { type: 'accessControl', roleNames: { [customRole]: 'WIZARD_ROLE' } },
      ['function WIZARD_ROLE() view returns (bytes32)'],
    )
    const value = await handler.execute(provider, address)

    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
        WIZARD_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [
            ChainSpecificAddress.fromLong('ethereum', member).toString(),
          ],
        },
        [derivedRole]: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [
            ChainSpecificAddress.fromLong('ethereum', other).toString(),
          ],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('keeps DEFAULT_ADMIN_ROLE members when the ABI exposes DEFAULT_ADMIN_ROLE()', async () => {
    // Regression: keccak256("DEFAULT_ADMIN_ROLE") must not shadow bytes32(0)
    const address = ChainSpecificAddress.random()
    const admin = EthereumAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      async getLogs() {
        return [RoleGranted('0x' + '0'.repeat(64), admin)]
      },
    })

    const handler = new AccessControlHandler(
      'someName',
      { type: 'accessControl', includeEmptyRoles: true },
      [
        'function DEFAULT_ADMIN_ROLE() view returns (bytes32)',
        'function WIZARD_ROLE() view returns (bytes32)',
      ],
    )
    const value = await handler.execute(provider, address)

    expect(value).toEqual({
      field: 'someName',
      value: {
        DEFAULT_ADMIN_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [
            ChainSpecificAddress.fromLong('ethereum', admin).toString(),
          ],
        },
        WIZARD_ROLE: {
          adminRole: 'DEFAULT_ADMIN_ROLE',
          members: [],
        },
      },
      ignoreRelative: undefined,
    })
  })

  it('fetches logs from a referenced target address when configured', async () => {
    const contractAddress = ChainSpecificAddress.random()
    const routerAddress = ChainSpecificAddress.random()
    const upgrader = EthereumAddress.random()
    const UPGRADER_ROLE = utils.solidityKeccak256(['string'], ['UPGRADER_ROLE'])

    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      blockNumber: 123,
      timestamp: 456,
      async getLogs(providedAddress) {
        expect(providedAddress).toEqual(routerAddress)
        return [RoleGranted(UPGRADER_ROLE, upgrader)]
      },
    })

    const handler = new AccessControlHandler(
      'upgraders',
      {
        type: 'accessControl',
        address: '{{ ACCESS_ROUTER }}',
        roleNames: { [UPGRADER_ROLE]: 'UPGRADER_ROLE' },
        pickRoleMembers: 'UPGRADER_ROLE',
      },
      [],
    )
    expect(handler.dependencies).toEqual(['ACCESS_ROUTER'])

    const value = await handler.execute(provider, contractAddress, {
      ACCESS_ROUTER: {
        field: 'ACCESS_ROUTER',
        value: ChainSpecificAddress.address(routerAddress).toString(),
      },
    })

    expect(value).toEqual({
      field: 'upgraders',
      value: [ChainSpecificAddress.fromLong('ethereum', upgrader).toString()],
      ignoreRelative: undefined,
    })

    // Also accepts lowercase chain-prefixed target addresses
    const lowercaseValue = await handler.execute(provider, contractAddress, {
      ACCESS_ROUTER: {
        field: 'ACCESS_ROUTER',
        value: routerAddress.toString().toLowerCase(),
      },
    })
    expect(lowercaseValue).toEqual(value)
  })

  it('rejects missing, malformed, and cross-chain target addresses', async () => {
    const contractAddress = ChainSpecificAddress.random()
    const provider = mockObject<IProvider>({
      chain: 'ethereum',
      blockNumber: 123,
      timestamp: 456,
      async getLogs() {
        return []
      },
    })

    const refHandler = new AccessControlHandler(
      'upgraders',
      { type: 'accessControl', address: '{{ ACCESS_ROUTER }}' },
      [],
    )

    // Missing referenced field
    await expect(
      refHandler.execute(provider, contractAddress, {}),
    ).toBeRejected()

    // Malformed address string
    await expect(
      refHandler.execute(provider, contractAddress, {
        ACCESS_ROUTER: { field: 'ACCESS_ROUTER', value: 'not-an-address' },
      }),
    ).toBeRejected()

    // Cross-chain target address
    const arbTarget = ChainSpecificAddress.fromLong(
      'arbitrum',
      EthereumAddress.random(),
    )
    await expect(
      refHandler.execute(provider, contractAddress, {
        ACCESS_ROUTER: {
          field: 'ACCESS_ROUTER',
          value: arbTarget.toString(),
        },
      }),
    ).toBeRejectedWith('does not match contract chain')
  })
})
