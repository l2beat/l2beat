import { ChainSpecificAddress, EthereumAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { StructureEntry } from '../output/types'
import { buildAddressToNameMap } from './buildAddressToNameMap'
import { DescriptionTable } from './DescriptionTable'
import { extractModelLpFields } from './generateClingo'
import { buildPermissionsModel } from './relations'

const TIMELOCK = address('0x111')
const PROXY_ADMIN = address('0x222')

const OWN_MAP = buildAddressToNameMap([
  { type: 'Contract', address: TIMELOCK, name: 'ValidatorTimelock' },
])
const CLUSTER_MAP = buildAddressToNameMap([
  { type: 'Contract', address: TIMELOCK, name: 'ValidatorTimelock' },
  { type: 'Contract', address: PROXY_ADMIN, name: 'ProxyAdmin' },
])

// $admin points into a shared module whenever the proxy of a consumer project
// is administered by the module's ProxyAdmin. With a per project map the
// permission was dropped, which cut every chain crossing an entrypoint.
describe(buildPermissionsModel.name, () => {
  it('emits a permission whose target lives in a referenced project', () => {
    const model = buildPermissionsModel(
      { fields: {} },
      proxyAdministeredBy(PROXY_ADMIN),
      CLUSTER_MAP,
      new DescriptionTable(),
    )

    expect(model ?? '').toInclude('permission(')
    expect(model ?? '').toInclude(
      'eth_0x0000000000000000000000000000000000000222',
    )
    expect(model ?? '').toInclude('"upgrade"')
  })

  it('emits an undiscovered target instead of dropping the permission', () => {
    const checksummedTarget = ChainSpecificAddress(
      'eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c',
    )
    const model = buildPermissionsModel(
      { fields: {} },
      proxyAdministeredBy(checksummedTarget),
      OWN_MAP,
      new DescriptionTable(),
    )

    expect(model ?? '').toInclude(
      'address(eth_0x3e40d73eb977dc6a537af587d48316fee66e9c8c,"eth","eth:0x3e40D73EB977Dc6a537aF587D48316feE66E9C8c").',
    )
    expect(model ?? '').toInclude(
      'undiscovered(eth_0x3e40d73eb977dc6a537af587d48316fee66e9c8c).',
    )
    expect(model ?? '').toInclude('permission(')
    expect(model ?? '').toInclude('"upgrade"')
  })

  it('collapses large groups of undiscovered targets into one undiscoveredTargetPermission fact', () => {
    const operators = [
      address('0x301'),
      address('0x302'),
      address('0x303'),
      address('0x304'),
      address('0x305'),
      address('0x306'),
    ]
    const model = buildPermissionsModel(
      {
        fields: {
          operators: {
            permissions: [
              { type: 'interact', delay: 100, condition: 'if paused' },
            ],
          },
        },
      },
      {
        type: 'Contract',
        address: TIMELOCK,
        name: 'Exchange',
        values: { operators: operators.map((a) => a.toString()) },
      },
      OWN_MAP,
      new DescriptionTable(),
    )

    expect(model ?? '').toInclude(
      'undiscoveredTargetPermission(eth_0x0000000000000000000000000000000000000111,"interact",100,nil,".operators","if paused").',
    )
    expect(model ?? '').not.toInclude('undiscovered(')
  })

  it('emits zeroAddress instead of undiscovered for a renounced zero admin', () => {
    const zero = ChainSpecificAddress.from('eth', EthereumAddress.ZERO)
    const model = buildPermissionsModel(
      { fields: {} },
      proxyAdministeredBy(zero),
      OWN_MAP,
      new DescriptionTable(),
    )

    expect(model ?? '').toInclude(
      'zeroAddress(eth_0x0000000000000000000000000000000000000000).',
    )
    expect(model ?? '').not.toInclude('undiscovered(')
  })

  it('emits unaccountedField for address fields without a permissions entry', () => {
    const model = buildPermissionsModel(
      {
        fields: {
          owner: { permissions: [{ type: 'act', delay: 0 }] },
          reviewedNonPrivileged: { permissions: [] },
        },
      },
      {
        type: 'Contract',
        address: TIMELOCK,
        name: 'ValidatorTimelock',
        values: {
          $implementation: PROXY_ADMIN.toString(),
          $admin: PROXY_ADMIN.toString(),
          duplicateAdmin: PROXY_ADMIN.toString(),
          owner: PROXY_ADMIN.toString(),
          reviewedNonPrivileged: PROXY_ADMIN.toString(),
          emergencyAdmin: address('0x333').toString(),
          zeroSlot: ChainSpecificAddress.from(
            'eth',
            EthereumAddress.ZERO,
          ).toString(),
          selfRef: TIMELOCK.toString(),
        },
      },
      CLUSTER_MAP,
      new DescriptionTable(),
    )

    expect(model ?? '').toInclude(
      'unaccountedField(eth_0x0000000000000000000000000000000000000111,"emergencyAdmin").',
    )
    expect(model ?? '').not.toInclude('"owner"')
    expect(model ?? '').not.toInclude('"reviewedNonPrivileged"')
    expect(model ?? '').not.toInclude('"$implementation"')
    expect(model ?? '').not.toInclude('"duplicateAdmin"')
    expect(model ?? '').not.toInclude('"zeroSlot"')
    expect(model ?? '').not.toInclude('"selfRef"')
  })

  it('replaces the description with an id the table resolves', () => {
    const descriptions = new DescriptionTable()
    const model = buildPermissionsModel(
      {
        fields: {
          owner: {
            permissions: [
              {
                type: 'interact',
                delay: 0,
                description: 'set the fee recipient',
              },
            ],
          },
        },
      },
      {
        type: 'Contract',
        address: TIMELOCK,
        name: 'ValidatorTimelock',
        values: { owner: PROXY_ADMIN.toString() },
      },
      CLUSTER_MAP,
      descriptions,
    )

    const id = new DescriptionTable().intern('set the fee recipient')
    expect(model ?? '').not.toInclude('set the fee recipient')
    expect(model ?? '').toInclude(id)
    expect(descriptions.resolve(id)).toEqual('set the fee recipient')
  })

  it('emits an identical permission fact once', () => {
    const permission = { type: 'interact' as const, delay: 0, role: 'owner' }
    const model = buildPermissionsModel(
      {
        fields: {
          owners: { permissions: [permission] },
          admins: { permissions: [permission] },
        },
      },
      {
        type: 'Contract',
        address: TIMELOCK,
        name: 'ValidatorTimelock',
        values: {
          owners: [PROXY_ADMIN.toString(), PROXY_ADMIN.toString()],
          admins: [PROXY_ADMIN.toString()],
        },
      },
      CLUSTER_MAP,
      new DescriptionTable(),
    )

    expect((model ?? '').split('permission(').length - 1).toEqual(1)
  })

  it('emits nothing for a Reference stub', () => {
    const model = buildPermissionsModel(
      { fields: {} },
      { type: 'Reference', address: PROXY_ADMIN, targetProject: 'shared' },
      CLUSTER_MAP,
      new DescriptionTable(),
    )

    expect(model).toEqual(undefined)
  })
})

describe(extractModelLpFields.name, () => {
  it('ignores placeholders inside Clingo line and block comments', () => {
    const lp = [
      '% TODO: model &commentedField',
      '%* block &blockCommented *%',
      'l2Entrypoint(X) :- address(X, "arb1", "&l2Timelock|lower"). % trailing &trailing',
      'str("keep % inside string &quotedField").',
    ].join('\n')

    expect([...extractModelLpFields(lp)].sort()).toEqual([
      'l2Timelock',
      'quotedField',
    ])
  })
})

function proxyAdministeredBy(admin: ChainSpecificAddress): StructureEntry {
  return {
    type: 'Contract',
    address: TIMELOCK,
    name: 'ValidatorTimelock',
    values: { $admin: admin.toString() },
  }
}

function address(hex: string): ChainSpecificAddress {
  return ChainSpecificAddress.from('eth', EthereumAddress.from(hex))
}
