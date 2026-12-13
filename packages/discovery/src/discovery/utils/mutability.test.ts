import {
  Bytes,
  ChainSpecificAddress,
  EthereumAddress,
  Hash256,
} from '@l2beat/shared-pure'
import { expect } from 'earl'
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import {
  extractBytecodeAddresses,
  isStatelessBytecode,
} from '../analysis/bytecode'
import { TemplateService } from '../analysis/TemplateService'
import { ColorContract, type RetirementScope } from '../config/ColorConfig'
import { ConfigReader } from '../config/ConfigReader'
import { getDiscoveryPaths } from '../config/getDiscoveryPaths'
import {
  ContractPermission,
  type FieldDependency,
  normalizeFieldDependency,
} from '../config/PermissionConfig'
import { combinePermissionsIntoDiscovery } from '../modelling/combinePermissionsIntoDiscovery'
import {
  clusterEntries,
  DiscoveryRegistry,
  fingerprintMutabilityInputs,
  modelPermissions,
} from '../modelling/modelPermissions'
import { diffContracts } from '../output/diffContracts'
import type {
  ContractAuthority,
  DiscoveryOutput,
  EntryParameters,
} from '../output/types'
import {
  getProxyAdminUpgradeAuthority,
  isDetectedProxyType,
} from '../proxies/proxyUpgradeAuthority'
import { findDuplicateJsoncKeys } from './findDuplicateJsoncKeys'
import { getContractMutability } from './mutability'

const addr = (hex: string, chain = 'eth') =>
  ChainSpecificAddress.from(chain, hex)

const RETIRE_MIGRATE: RetirementScope = {
  kind: 'migrate',
  reason: 'Holds user custody',
}
const RETIRE_SETTLE: RetirementScope = {
  kind: 'settle',
  reason: 'Existing games resolve on their own',
  bound: 'max game clock duration',
  trigger: 'game resolution',
}
const RETIRE_SETTLE_B: RetirementScope = {
  kind: 'settle',
  reason: 'Oracle proposals hold bonds',
  bound: 'challengePeriod',
  trigger: 'proposal finalization',
}

function makeContract(
  address: ChainSpecificAddress,
  name: string,
  values: EntryParameters['values'] = {},
  extra: Partial<EntryParameters> = {},
): EntryParameters {
  return {
    type: 'Contract',
    address,
    name,
    values,
    ...extra,
  }
}

function makeColor(retirement?: RetirementScope): ColorContract {
  return ColorContract.parse(retirement ? { retirement } : {})
}

function makePerm(
  dependencies?: Record<string, FieldDependency>,
  fields?: ContractPermission['fields'],
): ContractPermission {
  return ContractPermission.parse({
    ...(dependencies ? { dependencies } : {}),
    ...(fields ? { fields } : {}),
  })
}

describe('discovery mutability helpers', () => {
  it('extracts PUSH20 and zero-padded PUSH32 addresses while skipping sentinels and small numbers', () => {
    const push20Target = '1111111111111111111111111111111111111111'
    const push32Target = '2222222222222222222222222222222222222222'
    const nonZeroPadded =
      '000000000000000000000001' + '3333333333333333333333333333333333333333'
    // Numeric constant 10e18 in PUSH32 (top 4 bytes of 20-byte slice are zero)
    const numericConst =
      '00'.repeat(12) + '0000000000000000000000008ac7230489e80000'
    const zeroAddr = '0000000000000000000000000000000000000000'
    const bytecode = Bytes.fromHex(
      '0x' +
        '73' +
        push20Target +
        '7f' +
        '00'.repeat(12) +
        push32Target +
        '7f' +
        nonZeroPadded +
        '7f' +
        numericConst +
        '73' +
        zeroAddr +
        '00',
    )
    expect(extractBytecodeAddresses(bytecode)).toEqual([
      EthereumAddress(`0x${push20Target}`),
      EthereumAddress(`0x${push32Target}`),
    ])
  })

  it('classifies strict pure bytecode as stateless and rejects SLOAD, SSTORE, 0x00, and fake metadata tails', () => {
    // Pure: PUSH1 0x01, PUSH1 0x02, ADD, STATICCALL, RETURN
    expect(isStatelessBytecode(Bytes.fromHex('0x6001600201faf3'))).toEqual(true)
    // Empty and STOP-only bytecode are NOT stateless
    expect(isStatelessBytecode(Bytes.EMPTY)).toEqual(false)
    expect(isStatelessBytecode(Bytes.fromHex('0x00'))).toEqual(false)
    // SLOAD (0x54), SSTORE (0x55), CALL (0xf1), DELEGATECALL (0xf4), CREATE (0xf0), SELFDESTRUCT (0xff)
    for (const op of ['54', '55', 'f1', 'f2', 'f4', 'f0', 'f5', 'ff']) {
      expect(isStatelessBytecode(Bytes.fromHex(`0x6001${op}f3`))).toEqual(false)
    }
    // Fake CBOR-like tail hiding SSTORE (no known Solidity CBOR key -> must NOT strip!)
    expect(isStatelessBytecode(Bytes.fromHex('0x60a15f55000004'))).toEqual(
      false,
    )
    // Malformed CBOR tail with valid `ipfs` key prefix but truncated value hiding reachable SSTORE
    // Bytes: 6001 f3 | a1 64 6970667300 55 | 0008 (without strip: 64 is PUSH5 swallowing 69..00, then 55 is SSTORE!)
    expect(
      isStatelessBytecode(Bytes.fromHex('0x6001f3a1646970667300550008')),
    ).toEqual(false)
    // Valid Solidity CBOR metadata tail after RETURN with no JUMPDEST is provably unreachable
    const validMeta = 'a164697066734455555555' // contains 0x55 bytes inside valid CBOR byte string
    const metaLenHex = (validMeta.length / 2).toString(16).padStart(4, '0')
    expect(
      isStatelessBytecode(Bytes.fromHex(`0x6001f3${validMeta}${metaLenHex}`)),
    ).toEqual(true)
    // Valid CBOR tail with NO terminator before metaStart (fallthrough reachable!) must NOT be stripped
    expect(
      isStatelessBytecode(
        Bytes.fromHex(`0x6001f36001${validMeta}${metaLenHex}`),
      ),
    ).toEqual(false)
    // Valid CBOR tail containing JUMPDEST (0x5b) before SSTORE (0x55) is jump-reachable -> must NOT be stripped
    const jumpableMeta = 'a16469706673445b550000'
    const jumpableLenHex = (jumpableMeta.length / 2)
      .toString(16)
      .padStart(4, '0')
    expect(
      isStatelessBytecode(
        Bytes.fromHex(`0x6001f3${jumpableMeta}${jumpableLenHex}`),
      ),
    ).toEqual(false)
    // Opcode byte 0x55 inside PUSH1 immediate data does NOT disqualify statelessness
    expect(isStatelessBytecode(Bytes.fromHex('0x6055f3'))).toEqual(true)
  })

  it('fails closed on unverified proxies, Beacon proxies, and proxies without $admin', () => {
    expect(isDetectedProxyType('Beacon proxy')).toEqual(true)
    expect(isDetectedProxyType('EIP1967 proxy')).toEqual(true)
    expect(isDetectedProxyType('EIP1167 proxy')).toEqual(false)
    expect(isDetectedProxyType('immutable')).toEqual(false)
    expect(isDetectedProxyType('gnosis safe')).toEqual(false)

    const admin = addr('0x101')
    expect(
      getProxyAdminUpgradeAuthority(
        makeContract(
          addr('0x201'),
          'SlotProxy',
          { $admin: admin.toString(), $adminProvenance: 'slot' },
          { proxyType: 'EIP1967 proxy' },
        ),
      ),
    ).toEqual({ kind: 'verified', admins: [admin] })
    expect(
      getProxyAdminUpgradeAuthority(
        makeContract(
          addr('0x202'),
          'FallbackProxy',
          { $admin: admin.toString(), $adminProvenance: 'ownerFallback' },
          { proxyType: 'EIP1967 proxy' },
        ),
      ),
    ).toEqual({ kind: 'unverified' })
    expect(
      getProxyAdminUpgradeAuthority(
        makeContract(
          addr('0x203'),
          'ImmutableProxy',
          {
            $immutable: true,
            $admin: admin.toString(),
            $adminProvenance: 'slot',
          },
          { proxyType: 'EIP1967 proxy' },
        ),
      ),
    ).toEqual({ kind: 'none' })
    // Beacon proxy uses owner() heuristic -> fails closed to unverified
    expect(
      getProxyAdminUpgradeAuthority(
        makeContract(
          addr('0x204'),
          'BeaconProxy',
          { $admin: admin.toString() },
          { proxyType: 'Beacon proxy' },
        ),
      ),
    ).toEqual({ kind: 'unverified' })
    // Detected proxy with no $admin (e.g. Diamond / EIP897 / Axelar) -> fails closed to unverified
    expect(
      getProxyAdminUpgradeAuthority(
        makeContract(
          addr('0x205'),
          'DiamondProxy',
          { $immutable: false },
          { proxyType: 'EIP2535 diamond proxy' },
        ),
      ),
    ).toEqual({ kind: 'unverified' })
  })

  it('normalizes string dependency shorthands and detects duplicate JSONC keys', () => {
    expect(normalizeFieldDependency('fixed')).toEqual({ kind: 'fixed' })
    expect(normalizeFieldDependency('owner')).toEqual({
      kind: 'mutable',
      operation: 'overwrite',
      controlledBy: ['owner'],
    })
    expect(normalizeFieldDependency(false)).toEqual(false)

    expect(
      findDuplicateJsoncKeys('{ "a": 1, "b": { "c": 2, "c": 3 } }'),
    ).toEqual(['c'])
    expect(
      findDuplicateJsoncKeys('{ "a": { "x": 1 }, "b": { "x": 2 } }'),
    ).toEqual([])
  })
})

describe(getContractMutability.name, () => {
  const A = addr('0x101')
  const B = addr('0x102')
  const C = addr('0x103')
  const D = addr('0x104')

  it('evaluates core graph classification scenarios', () => {
    const cases: {
      name: string
      entries: EntryParameters[]
      authority?: Record<ChainSpecificAddress, ContractAuthority>
      authorityFresh?: boolean
      perms?: Map<string, ContractPermission>
      colors?: Map<string, ColorContract>
      target: ChainSpecificAddress
      expectedVerdict: 'upgradeable' | 'replaceable' | 'immutable' | 'unknown'
      check?: (res: ReturnType<typeof getContractMutability>) => void
    }[] = [
      {
        name: 'Facet permanent SP1VerifierGateway blocks shared SP1Verifier',
        entries: [
          makeContract(A, 'Rollup', { VERIFIER: B.toString() }),
          makeContract(B, 'SP1VerifierGateway', {
            activeVerifiers: [C.toString()],
          }),
          makeContract(C, 'SP1Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'dead' } },
          [B]: {
            generalUpgrade: { status: 'dead' },
            fields: {
              activeVerifiers: { status: 'dead', operation: 'removeOrFreeze' },
            },
          },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        perms: new Map([
          [A.toLowerCase(), makePerm({ VERIFIER: 'fixed' })],
          [
            B.toLowerCase(),
            makePerm({
              activeVerifiers: {
                kind: 'mutable',
                operation: 'removeOrFreeze',
                controlledBy: ['owner'],
              },
            }),
          ],
        ]),
        colors: new Map([[A.toLowerCase(), makeColor(RETIRE_MIGRATE)]]),
        target: C,
        expectedVerdict: 'immutable',
        check: (res) => {
          expect(res.get(C)?.blockedBy).toEqual([A])
        },
      },
      {
        name: 'Katana live Agglayer + live gateway makes shared SP1Verifier replaceable',
        entries: [
          makeContract(A, 'Agglayer', { VERIFIER: B.toString() }),
          makeContract(B, 'SP1VerifierGateway', {
            activeVerifiers: [C.toString()],
          }),
          makeContract(C, 'SP1Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'live', actors: [D] } },
          [B]: {
            generalUpgrade: { status: 'dead' },
            fields: {
              activeVerifiers: {
                status: 'live',
                operation: 'removeOrFreeze',
                actors: [D],
              },
            },
          },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        perms: new Map([
          [A.toLowerCase(), makePerm({ VERIFIER: 'fixed' })],
          [
            B.toLowerCase(),
            makePerm({
              activeVerifiers: {
                kind: 'mutable',
                operation: 'removeOrFreeze',
                controlledBy: ['owner'],
                selectorPinned: false,
              },
            }),
          ],
        ]),
        target: C,
        expectedVerdict: 'replaceable',
      },
      {
        name: 'Preserves all independent settlement constraints along fixed chains',
        entries: [
          makeContract(A, 'DisputeGameFactory', { gameImpls: [B.toString()] }),
          makeContract(B, 'FaultDisputeGame', { oracle: C.toString() }),
          makeContract(C, 'PreimageOracle', {}),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'live', actors: [D] } },
          [B]: { generalUpgrade: { status: 'dead' } },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        perms: new Map([[B.toLowerCase(), makePerm({ oracle: 'fixed' })]]),
        colors: new Map([
          [B.toLowerCase(), makeColor(RETIRE_SETTLE)],
          [C.toLowerCase(), makeColor(RETIRE_SETTLE_B)],
        ]),
        target: C,
        expectedVerdict: 'replaceable',
        check: (res) => {
          expect(res.get(C)?.settlements).toEqual([
            { bound: 'challengePeriod', trigger: 'proposal finalization' },
            { bound: 'max game clock duration', trigger: 'game resolution' },
          ])
        },
      },
      {
        name: 'Untyped reference vetoes Pass 2 replaceability (no false green)',
        entries: [
          makeContract(A, 'Router', { verifier: C.toString() }),
          makeContract(B, 'OtherCaller', { mysteryRef: C.toString() }),
          makeContract(C, 'Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: {
            generalUpgrade: { status: 'dead' },
            fields: {
              verifier: { status: 'live', operation: 'overwrite', actors: [D] },
            },
          },
          [B]: { generalUpgrade: { status: 'dead' } },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        perms: new Map([[A.toLowerCase(), makePerm({ verifier: 'owner' })]]),
        target: C,
        expectedVerdict: 'unknown',
        check: (res) => {
          expect(res.get(C)?.reasons ?? []).toInclude({
            kind: 'untypedReference',
            caller: 'OtherCaller',
            field: 'mysteryRef',
          })
        },
      },
      {
        name: 'Permission-bearing fields are excluded from runtime dependencies automatically',
        entries: [
          makeContract(A, 'ProxyAdmin', { owner: C.toString() }),
          makeContract(B, 'Router', { verifier: C.toString() }),
          makeContract(C, 'Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'dead' } },
          [B]: { generalUpgrade: { status: 'live', actors: [D] } },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        perms: new Map([
          [
            A.toLowerCase(),
            makePerm(undefined, {
              owner: { permissions: [{ type: 'act', delay: 0 }] },
            }),
          ],
        ]),
        target: C,
        expectedVerdict: 'replaceable',
      },
      {
        name: 'Bytecode literal on untyped field stays unknown (does not promote to proven_fixed)',
        entries: [
          makeContract(A, 'ImmutablePool', {
            verifier: B.toString(),
            $bytecodeAddresses: [B.toString()],
          }),
          makeContract(B, 'Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'dead' } },
          [B]: { generalUpgrade: { status: 'dead' } },
        },
        colors: new Map([[A.toLowerCase(), makeColor(RETIRE_MIGRATE)]]),
        target: B,
        expectedVerdict: 'unknown',
        check: (res) => {
          expect(res.get(B)?.reasons ?? []).toInclude({
            kind: 'untypedReference',
            caller: 'ImmutablePool',
            field: 'verifier',
          })
        },
      },
      {
        name: 'Pass 1 stops at unverified intermediate contract (no false red)',
        entries: [
          makeContract(A, 'Pool', { helper: B.toString() }),
          makeContract(B, 'Helper', { verifier: C.toString() }),
          makeContract(C, 'Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'dead' } },
          [B]: { generalUpgrade: { status: 'unverified' } },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        perms: new Map([
          [A.toLowerCase(), makePerm({ helper: 'fixed' })],
          [B.toLowerCase(), makePerm({ verifier: 'fixed' })],
        ]),
        colors: new Map([[A.toLowerCase(), makeColor(RETIRE_MIGRATE)]]),
        target: C,
        expectedVerdict: 'unknown',
      },
      {
        name: 'Proxy shell bytecode literal blocks implementation-upgrade shortcut',
        entries: [
          makeContract(
            A,
            'LiveProxy',
            {
              verifier: B.toString(),
              $proxyShellBytecodeAddresses: [B.toString()],
            },
            { proxyType: 'EIP1967 proxy' },
          ),
          makeContract(B, 'ShellVerifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'live', actors: [D] } },
          [B]: { generalUpgrade: { status: 'dead' } },
        },
        target: B,
        expectedVerdict: 'unknown',
        check: (res) => {
          expect(res.get(B)?.reasons ?? []).toInclude({
            kind: 'bytecodeLiteral',
            caller: 'LiveProxy',
          })
        },
      },
      {
        name: 'Non-live proxy shell bytecode literal vetoes Pass 2 replaceability',
        entries: [
          makeContract(A, 'LiveRouter', { verifier: C.toString() }),
          makeContract(
            B,
            'UnverifiedBeaconProxy',
            { $proxyShellBytecodeAddresses: [C.toString()] },
            { proxyType: 'Beacon proxy' },
          ),
          makeContract(C, 'Verifier', { $stateless: true }),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'live', actors: [D] } },
          [B]: { generalUpgrade: { status: 'unverified' } },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        target: C,
        expectedVerdict: 'unknown',
        check: (res) => {
          expect(res.get(C)?.reasons ?? []).toInclude({
            kind: 'bytecodeLiteral',
            caller: 'UnverifiedBeaconProxy',
          })
        },
      },
      {
        name: 'Stale authority cluster forces all contracts to unknown',
        entries: [makeContract(A, 'Bridge', {})],
        authority: {
          [A]: { generalUpgrade: { status: 'live', actors: [D] } },
        },
        authorityFresh: false,
        target: A,
        expectedVerdict: 'unknown',
        check: (res) => {
          expect(res.get(A)?.reasons ?? []).toInclude({
            kind: 'staleAuthority',
          })
        },
      },
      {
        name: 'Errored field on same chain blocks Pass 2 replaceability',
        entries: [
          makeContract(A, 'Router', { verifier: B.toString() }),
          makeContract(B, 'Verifier', { $stateless: true }),
          makeContract(
            C,
            'BrokenContract',
            {},
            { errors: { hiddenRef: 'RPC revert' } },
          ),
        ],
        authority: {
          [A]: { generalUpgrade: { status: 'live', actors: [D] } },
          [B]: { generalUpgrade: { status: 'dead' } },
          [C]: { generalUpgrade: { status: 'dead' } },
        },
        target: B,
        expectedVerdict: 'unknown',
        check: (res) => {
          expect(res.get(B)?.reasons ?? []).toInclude({
            kind: 'erroredField',
            caller: 'BrokenContract',
            field: 'hiddenRef',
          })
        },
      },
    ]

    for (const c of cases) {
      const res = getContractMutability(c.entries, {
        authority: c.authority,
        authorityFresh: c.authorityFresh ?? true,
        permissionsByAddress: c.perms ?? new Map(),
        colorByAddress: c.colors ?? new Map(),
      })
      expect(res.get(c.target)?.verdict).toEqual(c.expectedVerdict)
      c.check?.(res)
    }
  })
})

describe('Clingo authority & mutability integration', () => {
  const realPaths = getDiscoveryPaths()

  function createTempProject(
    project: string,
    entries: EntryParameters[],
    configObj: Record<string, unknown>,
  ): { root: string; cleanup: () => void } {
    const root = mkdtempSync(join(tmpdir(), 'l2b-mut-'))
    const projDir = join(root, project)
    mkdirSync(projDir, { recursive: true })
    mkdirSync(join(root, '_clingo'), { recursive: true })
    copyFileSync(
      join(realPaths.discovery, '_clingo', 'modelPermissions.lp'),
      join(root, '_clingo', 'modelPermissions.lp'),
    )
    const discovery: DiscoveryOutput = {
      name: project,
      timestamp: 1_700_000_000,
      entries,
      abis: {},
      configHash: Hash256.random(),
      usedTemplates: {},
      usedBlockNumbers: { ethereum: 1 },
      modelledAgainst: {},
    }
    writeFileSync(
      join(projDir, 'discovered.json'),
      JSON.stringify(discovery, null, 2),
    )
    writeFileSync(
      join(projDir, 'config.jsonc'),
      JSON.stringify(
        { name: project, initialAddresses: [], ...configObj },
        null,
        2,
      ),
    )
    return {
      root,
      cleanup: () => rmSync(root, { recursive: true, force: true }),
    }
  }

  it('models guarded Safe, module guard, cyclic Safes, hyphenated chain IDs, unresolved controller, and scoped upgrade', async () => {
    const safeA = addr('0xa001')
    const safeB = addr('0xa002')
    const guardedSafe = addr('0xa003')
    const modGuardSafe = addr('0xa004')
    const modContract = addr('0xa005')
    const eoa1 = addr('0xb001')
    const guardedProxy = addr('0xc001')
    const modGuardProxy = addr('0xc002')
    const scopedTarget = addr('0xc003')
    const brokenRouter = addr('0xc004')
    const verifier = addr('0xc005')
    // Hyphenated chain ID (e.g. arb-nova) must normalize cleanly in Clingo
    const novaProxy = addr('0xd001', 'arb-nova')
    const novaAdmin = addr('0xd002', 'arb-nova')
    const missingFieldProxy = addr('0xc006')
    const missingAdminWithBurnOwnerProxy = addr('0xc007')

    const zero = addr('0x0')
    const entries: EntryParameters[] = [
      makeContract(
        safeA,
        'SafeA',
        {
          $threshold: 1,
          $members: [safeB.toString()],
          $safeGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe' },
      ),
      makeContract(
        safeB,
        'SafeB',
        {
          $threshold: 1,
          $members: [safeA.toString()],
          $safeGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe' },
      ),
      makeContract(
        guardedSafe,
        'GuardedSafe',
        {
          $threshold: 1,
          $members: [eoa1.toString()],
          $safeGuard: 'eth:0x0000000000000000000000000000000000001234',
        },
        { proxyType: 'gnosis safe' },
      ),
      makeContract(
        modGuardSafe,
        'ModGuardSafe',
        {
          $threshold: 2,
          $members: [safeA.toString(), safeB.toString()],
          $safeGuard: zero.toString(),
          $safeModuleGuard: 'eth:0x0000000000000000000000000000000000005678',
          GnosisSafe_modules: [modContract.toString()],
        },
        { proxyType: 'gnosis safe' },
      ),
      makeContract(modContract, 'SafeModule', { owner: eoa1.toString() }),
      makeContract(
        guardedProxy,
        'GuardedProxy',
        { $admin: guardedSafe.toString(), $adminProvenance: 'slot' },
        { proxyType: 'EIP1967 proxy' },
      ),
      makeContract(
        modGuardProxy,
        'ModGuardProxy',
        { $admin: modGuardSafe.toString(), $adminProvenance: 'slot' },
        { proxyType: 'EIP1967 proxy' },
      ),
      makeContract(scopedTarget, 'ScopedAdapter', { owner: eoa1.toString() }),
      makeContract(brokenRouter, 'BrokenRouter', {
        verifier: verifier.toString(),
      }),
      makeContract(verifier, 'Verifier', { $stateless: true }),
      makeContract(
        novaProxy,
        'NovaProxy',
        { $admin: novaAdmin.toString(), $adminProvenance: 'slot' },
        { proxyType: 'EIP1967 proxy' },
      ),
      makeContract(
        missingFieldProxy,
        'MissingUpgradeFieldProxy',
        {},
        { proxyType: 'Beacon proxy' },
      ),
      makeContract(
        missingAdminWithBurnOwnerProxy,
        'MissingAdminBurnOwnerProxy',
        { $admin: zero.toString(), owner: zero.toString() },
        { proxyType: 'Beacon proxy' },
      ),
      { type: 'EOA', address: novaAdmin, name: 'NovaAdmin' },
      { type: 'EOA', address: eoa1, name: 'SignerEOA' },
    ]

    const { root, cleanup } = createTempProject('testproj', entries, {
      overrides: {
        [modContract.toString()]: {
          fields: { owner: { permissions: [{ type: 'act' }] } },
        },
        [modGuardSafe.toString()]: {
          fields: { GnosisSafe_modules: { permissions: [{ type: 'act' }] } },
        },
        [scopedTarget.toString()]: {
          fields: {
            owner: { permissions: [{ type: 'upgrade', scope: 'scoped' }] },
          },
        },
        [brokenRouter.toString()]: {
          dependencies: {
            verifier: 'missingOwnerField',
          },
        },
        [missingFieldProxy.toString()]: {
          fields: {
            owner: { permissions: [{ type: 'upgrade' }] },
          },
        },
        [missingAdminWithBurnOwnerProxy.toString()]: {
          fields: {
            $admin: { permissions: [{ type: 'upgrade' }] },
            owner: { permissions: [{ type: 'upgrade' }] },
          },
        },
      },
    })

    try {
      const configReader = new ConfigReader(root)
      const templateService = new TemplateService(realPaths.discovery)
      const registry = new DiscoveryRegistry()
      const disc = configReader.readDiscovery('testproj')
      registry.set('testproj', disc)

      const out = await modelPermissions(
        'testproj',
        registry,
        configReader,
        templateService,
        { ...realPaths, discovery: root },
        { debug: false },
      )

      // Guarded Safe -> unverified
      expect(out.authority?.[guardedProxy]?.generalUpgrade?.status).toEqual(
        'unverified',
      )
      // Safe with module guard -> unverified
      expect(out.authority?.[modGuardProxy]?.generalUpgrade?.status).toEqual(
        'unverified',
      )
      // Scoped upgrade does not grant general bytecode upgrade (status is dead)
      expect(out.authority?.[scopedTarget]?.generalUpgrade?.status).toEqual(
        'dead',
      )
      // Missing controller field -> unverified (never falsely dead)
      expect(out.authority?.[brokenRouter]?.fields?.verifier?.status).toEqual(
        'unverified',
      )
      // Missing explicit upgrade field on a proxy fails closed to unverified (never dead)
      expect(
        out.authority?.[missingFieldProxy]?.generalUpgrade?.status,
      ).toEqual('unverified')
      // Missing $admin with omitted scope fails closed even when another upgrade field is burn
      expect(
        out.authority?.[missingAdminWithBurnOwnerProxy]?.generalUpgrade?.status,
      ).toEqual('unverified')
      // Hyphenated chain ID (arb-nova) normalizes properly and resolves live
      expect(out.authority?.[novaProxy]?.generalUpgrade?.status).toEqual('live')
      // Mutability computed directly during modelPermissions
      expect(out.mutability?.[verifier]?.verdict).toEqual('unknown')

      // Fingerprinting mutability inputs catches non-Clingo edits ($stateless, fixed deps)
      const fpBefore = fingerprintMutabilityInputs(
        disc,
        configReader,
        templateService,
      )
      const modified = structuredClone(disc)
      const verEntry = modified.entries.find((e) => e.address === verifier)
      if (verEntry?.values) {
        verEntry.values.$stateless = undefined
      }
      const fpAfter = fingerprintMutabilityInputs(
        modified,
        configReader,
        templateService,
      )
      expect(fpAfter).not.toEqual(fpBefore)

      // Persisting mutability via combinePermissionsIntoDiscovery does not affect diffContracts
      const before = structuredClone(disc)
      combinePermissionsIntoDiscovery(disc, out, clusterEntries(registry))
      expect(disc.mutability?.[verifier]?.verdict).toEqual('unknown')
      const beforeEntry = before.entries[0]
      const afterEntry = disc.entries[0]
      if (beforeEntry && afterEntry) {
        expect(diffContracts(beforeEntry, afterEntry, [])).toEqual([])
      }
    } finally {
      cleanup()
    }
  }).timeout(15_000)

  it('allows a Safe guard declared safeGuardNonBlocking only for its matching Safe while keeping mismatched, missing, and arbitrary guards fail-closed', async () => {
    const eoa = addr('0xe001')
    const matchingGuard = addr('0xe002')
    const unknownGuard = addr('0xe003')
    const liveSafe = addr('0xe004')
    const blockedSafe = addr('0xe005')
    const liveProxy = addr('0xe006')
    const blockedProxy = addr('0xe007')
    const mismatchedSafe = addr('0xe008')
    const mismatchedProxy = addr('0xe009')
    const missingSafeFieldGuard = addr('0xe00a')
    const missingSafeFieldSafe = addr('0xe00b')
    const missingSafeFieldProxy = addr('0xe00c')
    const zero = addr('0x0')

    const entries: EntryParameters[] = [
      {
        name: 'EOA',
        address: eoa,
        type: 'EOA',
        proxyType: 'EOA',
      },
      makeContract(
        matchingGuard,
        'LivenessGuard',
        { safe: liveSafe.toString() },
        { template: 'gnosisSafeModules/LivenessGuard' },
      ),
      makeContract(
        missingSafeFieldGuard,
        'LivenessGuardNoSafe',
        {},
        { template: 'gnosisSafeModules/LivenessGuard' },
      ),
      makeContract(unknownGuard, 'OpaqueGuard', {}),
      makeContract(
        liveSafe,
        'LiveGuardedSafe',
        {
          $members: [eoa.toString()],
          $threshold: 1,
          $safeGuard: matchingGuard.toString(),
          $safeModuleGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe', template: 'GnosisSafe' },
      ),
      makeContract(
        mismatchedSafe,
        'MismatchedGuardedSafe',
        {
          $members: [eoa.toString()],
          $threshold: 1,
          $safeGuard: matchingGuard.toString(),
          $safeModuleGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe', template: 'GnosisSafe' },
      ),
      makeContract(
        missingSafeFieldSafe,
        'MissingSafeFieldSafe',
        {
          $members: [eoa.toString()],
          $threshold: 1,
          $safeGuard: missingSafeFieldGuard.toString(),
          $safeModuleGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe', template: 'GnosisSafe' },
      ),
      makeContract(
        blockedSafe,
        'BlockedGuardedSafe',
        {
          $members: [eoa.toString()],
          $threshold: 1,
          $safeGuard: unknownGuard.toString(),
          $safeModuleGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe', template: 'GnosisSafe' },
      ),
      makeContract(
        liveProxy,
        'LiveProxy',
        {
          $admin: liveSafe.toString(),
          $adminProvenance: 'slot',
          $proxyShellBytecodeAddresses: [],
        },
        { proxyType: 'EIP1967 proxy' },
      ),
      makeContract(
        mismatchedProxy,
        'MismatchedProxy',
        {
          $admin: mismatchedSafe.toString(),
          $adminProvenance: 'slot',
          $proxyShellBytecodeAddresses: [],
        },
        { proxyType: 'EIP1967 proxy' },
      ),
      makeContract(
        missingSafeFieldProxy,
        'MissingSafeFieldProxy',
        {
          $admin: missingSafeFieldSafe.toString(),
          $adminProvenance: 'slot',
          $proxyShellBytecodeAddresses: [],
        },
        { proxyType: 'EIP1967 proxy' },
      ),
      makeContract(
        blockedProxy,
        'BlockedProxy',
        {
          $admin: blockedSafe.toString(),
          $adminProvenance: 'slot',
          $proxyShellBytecodeAddresses: [],
        },
        { proxyType: 'EIP1967 proxy' },
      ),
    ]

    const { root, cleanup } = createTempProject('guardproj', entries, {})
    try {
      const configReader = new ConfigReader(root)
      const templateService = new TemplateService(realPaths.discovery)
      const registry = new DiscoveryRegistry()
      const disc = configReader.readDiscovery('guardproj')
      registry.set('guardproj', disc)

      const out = await modelPermissions(
        'guardproj',
        registry,
        configReader,
        templateService,
        { ...realPaths, discovery: root },
        { debug: false },
      )

      expect(out.authority?.[liveProxy]?.generalUpgrade?.status).toEqual('live')
      expect(out.authority?.[mismatchedProxy]?.generalUpgrade?.status).toEqual(
        'unverified',
      )
      expect(
        out.authority?.[missingSafeFieldProxy]?.generalUpgrade?.status,
      ).toEqual('unverified')
      expect(out.authority?.[blockedProxy]?.generalUpgrade?.status).toEqual(
        'unverified',
      )
    } finally {
      cleanup()
    }
  }).timeout(15_000)

  it('admits standalone settle contracts when unreferenced and coverage is complete, while staying fail-closed on immutable callers, bytecode literals, or errored fields', () => {
    const bridge = addr('0xf001')
    const caller = addr('0xf002')
    const settleStandalone = {
      kind: 'settle' as const,
      standalone: true,
      bound: '200s dispute period',
      trigger: 'validators sweep funds and pause bridge',
      reason: 'Validator-custodied escrow with sweep and pause.',
    }

    // 1. Standalone with clean coverage -> replaceable with settlements
    const cleanRes = getContractMutability(
      [makeContract(bridge, 'Bridge', { $bytecodeAddresses: [] })],
      {
        authority: { [bridge]: { generalUpgrade: { status: 'dead' } } },
        authorityFresh: true,
        permissionsByAddress: new Map(),
        colorByAddress: new Map([
          [bridge.toLowerCase(), makeColor(settleStandalone)],
        ]),
      },
    )
    expect(cleanRes.get(bridge)).toEqual({
      verdict: 'replaceable',
      settlements: [
        {
          bound: '200s dispute period',
          trigger: 'validators sweep funds and pause bridge',
        },
      ],
    })

    // 2. Standalone with an immutable migrate caller -> still immutable (no false green)
    const blockedRes = getContractMutability(
      [
        makeContract(bridge, 'Bridge', { $bytecodeAddresses: [] }),
        makeContract(caller, 'ImmutableCaller', {
          bridge: bridge.toString(),
          $bytecodeAddresses: [],
        }),
      ],
      {
        authority: {
          [bridge]: { generalUpgrade: { status: 'dead' } },
          [caller]: { generalUpgrade: { status: 'dead' } },
        },
        authorityFresh: true,
        permissionsByAddress: new Map([
          [caller.toLowerCase(), makePerm({ bridge: 'fixed' })],
        ]),
        colorByAddress: new Map([
          [bridge.toLowerCase(), makeColor(settleStandalone)],
          [
            caller.toLowerCase(),
            makeColor({ kind: 'migrate', reason: 'Immutable root.' }),
          ],
        ]),
      },
    )
    expect(blockedRes.get(bridge)?.verdict).toEqual('immutable')

    // 3. Standalone referenced by an unexplained bytecode literal -> still unknown (no false green)
    const literalRes = getContractMutability(
      [
        makeContract(bridge, 'Bridge', { $bytecodeAddresses: [] }),
        makeContract(caller, 'OtherContract', {
          $bytecodeAddresses: [bridge.toString()],
        }),
      ],
      {
        authority: {
          [bridge]: { generalUpgrade: { status: 'dead' } },
          [caller]: { generalUpgrade: { status: 'dead' } },
        },
        authorityFresh: true,
        permissionsByAddress: new Map(),
        colorByAddress: new Map([
          [bridge.toLowerCase(), makeColor(settleStandalone)],
        ]),
      },
    )
    expect(literalRes.get(bridge)?.verdict).toEqual('unknown')

    // 4. Standalone on a chain with an errored field -> still unknown (no false green)
    const erroredRes = getContractMutability(
      [
        makeContract(
          bridge,
          'Bridge',
          { $bytecodeAddresses: [] },
          { errors: { someGetter: 'reverted' } },
        ),
      ],
      {
        authority: { [bridge]: { generalUpgrade: { status: 'dead' } } },
        authorityFresh: true,
        permissionsByAddress: new Map(),
        colorByAddress: new Map([
          [bridge.toLowerCase(), makeColor(settleStandalone)],
        ]),
      },
    )
    expect(erroredRes.get(bridge)?.verdict).toEqual('unknown')
  })

  it('requires both actors live and EIP1967 proxy type for proxyGeneralUpgradePair (StakeWise vaults)', async () => {
    const eoaAdmin = addr('0xf101')
    const eoaDao = addr('0xf102')
    const guardedSafe = addr('0xf103')
    const opaqueGuard = addr('0xf104')
    const registry = addr('0xf105')
    const liveVault = addr('0xf106')
    const guardedVault = addr('0xf107')
    const cloneVault = addr('0xf108')
    const zero = addr('0x0')

    const entries: EntryParameters[] = [
      { name: 'AdminEOA', address: eoaAdmin, type: 'EOA', proxyType: 'EOA' },
      { name: 'DaoEOA', address: eoaDao, type: 'EOA', proxyType: 'EOA' },
      makeContract(opaqueGuard, 'OpaqueGuard', {}),
      makeContract(
        guardedSafe,
        'GuardedAdminSafe',
        {
          $members: [eoaAdmin.toString()],
          $threshold: 1,
          $safeGuard: opaqueGuard.toString(),
          $safeModuleGuard: zero.toString(),
        },
        { proxyType: 'gnosis safe', template: 'GnosisSafe' },
      ),
      makeContract(
        registry,
        'VaultsRegistry',
        { owner: eoaDao.toString() },
        { template: 'stakewise/VaultsRegistry' },
      ),
      makeContract(
        liveVault,
        'LiveVault',
        {
          $admin: zero.toString(),
          $adminProvenance: 'zero',
          $proxyShellBytecodeAddresses: [],
          admin: eoaAdmin.toString(),
        },
        { proxyType: 'EIP1967 proxy', template: 'stakewise/EthVault' },
      ),
      makeContract(
        guardedVault,
        'GuardedVault',
        {
          $admin: zero.toString(),
          $adminProvenance: 'zero',
          $proxyShellBytecodeAddresses: [],
          admin: guardedSafe.toString(),
        },
        { proxyType: 'EIP1967 proxy', template: 'stakewise/EthVault' },
      ),
      makeContract(
        cloneVault,
        'CloneVault',
        {
          admin: eoaAdmin.toString(),
        },
        { proxyType: 'EIP1167 proxy', template: 'stakewise/EthVault' },
      ),
    ]

    const { root, cleanup } = createTempProject('stakewiseproj', entries, {})
    try {
      const configReader = new ConfigReader(root)
      const templateService = new TemplateService(realPaths.discovery)
      const registryDisc = new DiscoveryRegistry()
      const disc = configReader.readDiscovery('stakewiseproj')
      registryDisc.set('stakewiseproj', disc)

      const out = await modelPermissions(
        'stakewiseproj',
        registryDisc,
        configReader,
        templateService,
        { ...realPaths, discovery: root },
        { debug: false },
      )

      // Both admin and registry owner live + EIP1967 proxy -> live with both actors
      expect(out.authority?.[liveVault]?.generalUpgrade?.status).toEqual('live')
      expect(
        out.authority?.[liveVault]?.generalUpgrade?.actors?.sort(),
      ).toEqual([eoaAdmin, eoaDao].sort())
      // Guarded admin Safe -> unverified (conjunctive requirement fails closed)
      expect(out.authority?.[guardedVault]?.generalUpgrade?.status).toEqual(
        'unverified',
      )
      // EIP-1167 clone -> eip1967Proxy does not hold -> dead (no false green)
      expect(out.authority?.[cloneVault]?.generalUpgrade?.status).toEqual(
        'dead',
      )
    } finally {
      cleanup()
    }
  }).timeout(15_000)
})
