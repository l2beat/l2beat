import type {
  ContractMutabilityOutput,
  ContractValue,
  DiscoveryOutput,
  EntryParameters,
  ResolvedPermissionPath,
} from '@l2beat/discovery'
import {
  attachPermissions,
  ConfigReader,
  get$Admins,
  get$Implementations,
  getDiscoveryPaths,
  getReachableEntries,
  toAddressArray,
} from '@l2beat/discovery'
import type { OssificationHistory } from '@l2beat/shared'
import {
  assert,
  ChainSpecificAddress,
  EthereumAddress,
  type LegacyTokenBridgedUsing,
  notUndefined,
  UnixTime,
  unique,
} from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import isString from 'lodash/isString'
import mapValues from 'lodash/mapValues'
import uniqBy from 'lodash/uniqBy'
import { EXPLORER_URLS } from '../common/explorerUrls'
import { loadOssificationHistory } from '../ossification/loadOssificationHistory'
import { mergeOssificationHistories } from '../ossification/mergeOssificationHistories'
import type {
  ProjectContract,
  ProjectContractUpgradeability,
  ProjectEscrow,
  ProjectPermission,
  ProjectPermissionedAccount,
  ProjectPermissions,
  ProjectUpgradeableActor,
  ReferenceLink,
  SharedEscrow,
} from '../types'
import { pastUpgradesSchema } from './models'
import type { PermissionRegistry } from './PermissionRegistry'
import { PermissionsFromDiscovery } from './PermissionsFromDiscovery'
import {
  formatPermissionCondition,
  formatPermissionDelay,
  isMultisigLike,
  trimTrailingDots,
} from './utils'

const paths = getDiscoveryPaths()

interface ProjectDiscoveryOptions {
  reachableEntries?: {
    maxDepth?: number
  }
}

export class ProjectDiscovery {
  private readonly discoveries: DiscoveryOutput[]
  private readonly entries: EntryParameters[]
  private readonly contracts: EntryParameters[]
  private readonly eoas: EntryParameters[]
  private readonly entryByAddress: Map<ChainSpecificAddress, EntryParameters>
  private readonly entriesByName: Map<string, EntryParameters[]>
  private readonly safeNamesByMember: Record<string, (string | undefined)[]>
  private readonly reachableEntries: EntryParameters[]
  private readonly reachableAddresses: Set<ChainSpecificAddress>
  private eoaIDMap: Record<string, string> = {}
  private permissionRegistry: PermissionRegistry

  constructor(
    public readonly projectName: string,
    public readonly configReader = new ConfigReader(paths.discovery),
    public readonly options?: ProjectDiscoveryOptions,
  ) {
    this.discoveries = configReader.readDiscoveryWithReferences(projectName)

    // always the base discovery
    const entrypoints = [...(this.discoveries.at(0)?.entries ?? [])].map(
      (e) => e.address,
    )

    // Permissions are stored in one map on the project that was modelled, so
    // join them onto the entries of the whole cluster. Must run before
    // reachability: it is these permissions that make an actor reachable from
    // the project's entrypoints.
    attachPermissions(this.discoveries)

    // Removing Reference entries because otherwise we get duplicates
    // and incomplete data.
    // TODO: refactor this whole logic around depenent projects and
    // references to entrypoints to make it cleaner
    this.discoveries.forEach((d) => removeReferences(d))

    this.entries = this.discoveries.flatMap((discovery) => discovery.entries)
    this.contracts = this.entries.filter((e) => e.type === 'Contract')
    this.eoas = this.entries.filter((e) => e.type === 'EOA')
    this.entryByAddress = indexByAddress(this.entries)
    this.entriesByName = indexByName(this.entries)
    this.safeNamesByMember = indexSafeNamesByMember(this.entries)

    // A reference points at one specific deployment inside a shared module, it
    // does not adopt everything else that module discovered: a project linking
    // the Ethereum deployment must not inherit the Arbitrum one.
    // Cross-chain permissions are still not modelled, so a cluster reaching the
    // project only through L1<>L2 aliasing counts as unlinked as well.
    // Deduped after reachability, not before, so every copy still contributes
    // its edges. An address can be an entry of two projects at once: EOAs are
    // deliberately not entrypoints, so each project that reaches a multisig
    // signer discovers it in full. Permissions are attached from one map onto
    // the whole cluster, so without this both copies carry them and the
    // address renders twice. The base project's copy wins, which is the rule
    // `resolveEntryOwnership` already applies in the discovery UI.
    this.reachableEntries = uniqBy(
      getReachableEntries(
        this.entries,
        entrypoints,
        this.options?.reachableEntries?.maxDepth,
      ),
      (entry) => entry.address,
    )
    this.reachableAddresses = new Set(
      this.reachableEntries.map((e) => e.address),
    )
    assert(
      (this.discoveries.at(0)?.entries ?? []).every((entry) =>
        this.reachableEntries.includes(entry),
      ),
      `Every entry of ${projectName} must stay reachable`,
    )

    this.permissionRegistry = new PermissionsFromDiscovery(this)
  }

  get maxTimestamp(): number {
    return Math.max(...this.discoveries.map((d) => d.timestamp))
  }

  getName(address: ChainSpecificAddress): string {
    return (
      this.getEntryByAddress(address)?.name ??
      (this.isEOA(address) ? this.getEOAName(address) : address.toString())
    )
  }

  getEOAName(address: ChainSpecificAddress): string {
    if (!(address in this.eoaIDMap)) {
      this.eoaIDMap[address] = `EOA ${Object.keys(this.eoaIDMap).length + 1}`
    }

    return this.eoaIDMap[address]
  }

  getContractDetails(
    identifier: string,
    descriptionOrOptions?: string | Partial<ProjectContract>,
  ): ProjectContract {
    const contract = this.getContract(identifier)
    if (typeof descriptionOrOptions === 'string') {
      descriptionOrOptions = { description: descriptionOrOptions }
    } else if (descriptionOrOptions?.pausable !== undefined) {
      const descriptions = [
        descriptionOrOptions.description,
        `The contract is pausable by ${descriptionOrOptions.pausable.pausableBy.join(
          ', ',
        )}.`,
      ]
      if (descriptionOrOptions.pausable.paused) {
        descriptions.push('The contract is currently paused.')
      }
      descriptionOrOptions.description = descriptions.filter(isString).join(' ')
    }

    return {
      name: contract.name ?? contract.address,
      isVerified: isEntryVerified(contract),
      address: contract.address,
      upgradeability: getUpgradeability(contract),
      chain: ChainSpecificAddress.longChain(contract.address),
      references: contract.references?.map((x) => ({
        title: x.text,
        url: x.href,
      })),
      pastUpgrades: getPastUpgrades(contract),
      ...descriptionOrOptions,
    }
  }

  getEscrowDetails({
    address,
    name,
    description,
    sinceTimestamp,
    tokens,
    excludedTokens,
    premintedTokens,
    upgradableBy,
    includeInTotal,
    source,
    bridgedUsing,
    isHistorical,
    untilTimestamp,
    sharedEscrow,
  }: {
    address: ChainSpecificAddress
    name?: string
    description?: string
    sinceTimestamp?: UnixTime
    /**
     * For chains without multicall, please avoid using the wildcard '*'
     */
    tokens: string[] | '*'
    excludedTokens?: string[]
    premintedTokens?: string[]
    upgradableBy?: ProjectUpgradeableActor[]
    includeInTotal?: boolean
    source?: ProjectEscrow['source']
    bridgedUsing?: LegacyTokenBridgedUsing
    isHistorical?: boolean
    untilTimestamp?: UnixTime
    sharedEscrow?: SharedEscrow
  }): ProjectEscrow {
    const contractRaw = this.getContract(address.toString())
    const timestamp = sinceTimestamp ?? contractRaw.sinceTimestamp
    assert(
      timestamp !== undefined,
      'No timestamp was found for an escrow. Possible solutions:\n1. Run discovery for that address to capture the sinceTimestamp.\n2. Provide your own sinceTimestamp that will override the value from discovery.',
    )

    const options: Partial<ProjectContract> = {
      name,
      description,
      upgradableBy,
    }

    const contract = this.getContractDetails(address, options)

    const chain = ChainSpecificAddress.longChain(address)
    return {
      address: ChainSpecificAddress.address(address),
      sinceTimestamp: UnixTime(timestamp),
      tokens,
      excludedTokens,
      premintedTokens,
      contract,
      chain,
      includeInTotal:
        (includeInTotal ?? chain === 'ethereum') ? true : includeInTotal,
      source,
      bridgedUsing,
      isHistorical,
      untilTimestamp,
      sharedEscrow,
    }
  }

  isEOA(address: ChainSpecificAddress): boolean {
    return this.entryByAddress.get(address)?.type === 'EOA'
  }

  getMultisigDescription(identifier: string): string[] {
    const contract = this.getContract(identifier)
    assert(
      isMultisigLike(contract),
      `Contract ${contract.name} is not a Multisig (${this.projectName})`,
    )

    const modules = toAddressArray(contract.values?.GnosisSafe_modules)
    const modulesDescriptions = modules
      .map((m) => this.getContractByAddress(m))
      .filter(notUndefined)
      .map((contract) => ({
        name: contract.name,
        description: trimTrailingDots(contract.description ?? ''),
      }))
      .map(
        ({ name, description }) =>
          name + (description.length !== 0 ? ` (${description})` : ''),
      )

    const fullModulesDescription =
      modulesDescriptions.length === 0
        ? ''
        : `It uses the following modules: ${modulesDescriptions.join(', ')}.`

    // Tree-quorum multisigs (e.g. ManyChainMultiSig) wire $threshold/$members
    // through as a lower bound only — the real access-control rule is encoded
    // in the per-group tree. The flat "M/N threshold" prefix is misleading
    // here, so skip it and let the entry's own description carry the semantics.
    if (
      contract.values?.minSigs !== undefined &&
      contract.values?.memberCount !== undefined
    ) {
      return fullModulesDescription === '' ? [] : [fullModulesDescription]
    }

    return [
      `A Multisig with ${this.getMultisigStats(identifier)} threshold. ` +
        fullModulesDescription,
    ]
  }

  getMultisigPermission(
    identifier: string,
    description: string | string[],
    userReferences?: ReferenceLink[],
  ): ProjectPermission {
    const contract = this.getContract(identifier)

    const passedDescription = Array.isArray(description)
      ? description
      : [description]

    const multisigDesc = this.getMultisigDescription(identifier)

    const combinedDescriptions = [...multisigDesc, ...passedDescription].filter(
      (s) => s !== undefined && s !== '',
    )

    const references = [
      ...(userReferences ?? []),
      ...(contract.references ?? []).map((x) => ({
        title: x.text,
        url: x.href,
      })),
    ]

    return {
      id: contract.name ?? contract.address,
      name: contract.name ?? contract.address,
      description: combinedDescriptions.join('\n'),
      accounts: this.formatPermissionedAccounts([contract.address]),
      chain: ChainSpecificAddress.longChain(contract.address),
      references,
      participants: this.getPermissionedAccounts(identifier, '$members'),
    }
  }

  getAccessControlRolePermission(
    contractIdentifier: string,
    role: string,
  ): ProjectPermissionedAccount[] {
    const { members } = this.getAccessControlField(contractIdentifier, role)
    return this.formatPermissionedAccounts(members)
  }

  getContract(identifier: string): EntryParameters {
    const address = identifier.includes(':')
      ? identifier
      : EthereumAddress.tryParse(identifier)

    if (address === undefined) {
      const contracts = this.getContractByName(identifier)

      assert(
        !(contracts.length > 1),
        `Found more than one contracts of ${identifier} name (${this.projectName})`,
      )
      assert(
        contracts.length === 1,
        `Found no contract of ${identifier} name (${this.projectName})`,
      )

      return contracts[0]
    }

    const contract = this.getContractByAddress(ChainSpecificAddress(address))
    assert(
      contract,
      `No contract of ${address} address found (${this.projectName})`,
    )

    return contract
  }

  isReachable(address: ChainSpecificAddress): boolean {
    return this.reachableAddresses.has(address)
  }

  hasContract(identifier: string): boolean {
    const address = EthereumAddress.tryParse(identifier)

    if (address === undefined) {
      const contracts = this.getContractByName(identifier)
      return contracts.length === 1
    }

    const contract = this.getContractByAddress(ChainSpecificAddress(address))
    return contract !== undefined
  }

  getEOA(identifier: string): EntryParameters {
    const address = EthereumAddress.tryParse(identifier)

    if (address === undefined) {
      const eoas = this.getEOAByName(identifier)

      assert(
        !(eoas.length > 1),
        `Found more than one eoas of ${identifier} name (${this.projectName})`,
      )
      assert(
        eoas.length === 1,
        `Found no eoa of ${identifier} name (${this.projectName})`,
      )

      return eoas[0]
    }

    const eoa = this.getEOAByAddress(address)
    assert(eoa, `No eoa of ${address} address found (${this.projectName})`)

    return eoa
  }

  getContractValueOrUndefined<T extends ContractValue>(
    contractIdentifier: string,
    key: string,
  ): T | undefined {
    const contract = this.getContract(contractIdentifier)
    return contract.values?.[key] as T | undefined
  }

  getContractValue<T extends ContractValue>(
    contractIdentifier: string,
    key: string,
  ): T {
    const result = this.getContractValueOrUndefined<T>(contractIdentifier, key)
    assert(
      isNonNullable(result),
      `Value of key ${key} does not exist in ${contractIdentifier} contract (${this.projectName})`,
    )

    return result
  }

  getContractValueBigInt(contractIdentifier: string, key: string): bigint {
    const result = this.getContractValueOrUndefined(contractIdentifier, key)
    assert(
      isNonNullable(result),
      `Value of key ${key} does not exist in ${contractIdentifier} contract (${this.projectName})`,
    )

    assert(typeof result === 'string' || typeof result === 'number')

    return BigInt(result)
  }

  getAddressFromValue(
    contractIdentifier: string,
    key: string,
  ): ChainSpecificAddress {
    const address = this.getContractValue(contractIdentifier, key)

    assert(
      isString(address) && ChainSpecificAddress.check(address),
      `Value of ${key} must be an Ethereum address`,
    )

    return ChainSpecificAddress(address)
  }

  formatPermissionedAccounts(
    accounts: (ContractValue | ChainSpecificAddress)[],
  ): ProjectPermissionedAccount[] {
    const result: ProjectPermissionedAccount[] = []

    for (const account of accounts) {
      assert(
        isString(account) && ChainSpecificAddress.check(account),
        'Values must be Ethereum addresses',
      )
      const address = ChainSpecificAddress(account)
      const entry = this.getEntryByAddress(address)
      assert(isNonNullable(entry), `Could not find ${address} in discovery`)
      const type = entry.type
      const isVerified = isEntryVerified(entry)

      const raw = ChainSpecificAddress.address(address)
      const chain = ChainSpecificAddress.longChain(address)
      const name = `${raw.slice(0, 6)}…${raw.slice(38, 42)}`
      const explorerUrl = EXPLORER_URLS[chain]
      assert(
        isNonNullable(explorerUrl),
        `Failed to find explorer url for chain [${chain}]`,
      )
      const url = `${explorerUrl}/address/${raw}`

      result.push({ address, type, isVerified, name, url })
    }

    return result
  }

  getPermissionedAccounts(
    contractIdentifier: string,
    key: string,
  ): ProjectPermissionedAccount[] {
    const value = this.getContractValue(contractIdentifier, key)
    const addresses: ContractValue[] = []
    if (Array.isArray(value)) {
      addresses.push(...value)
    } else {
      addresses.push(value)
    }

    return this.formatPermissionedAccounts(addresses)
  }

  withPermissionedAccountDisplayNames(
    accounts: ProjectPermissionedAccount[],
    displayNames: string[],
  ): ProjectPermissionedAccount[] {
    assert(
      accounts.length === displayNames.length,
      `Every permissioned account must have a display name. Found ${accounts.length} accounts and ${displayNames.length} display names.`,
    )

    return accounts.map((account, index) => ({
      ...account,
      displayName: displayNames[index],
    }))
  }

  getPermissionDetails(
    name: string,
    accounts: ProjectPermissionedAccount[],
    description: string,
    opts?: {
      references?: ReferenceLink[]
      accountDisplayNames?: string[]
    },
  ): ProjectPermission {
    const accountsWithDisplayNames = opts?.accountDisplayNames
      ? this.withPermissionedAccountDisplayNames(
          accounts,
          opts.accountDisplayNames,
        )
      : accounts

    let chain = 'ethereum'
    if (accountsWithDisplayNames.length > 0) {
      const chains = accountsWithDisplayNames.map((a) =>
        ChainSpecificAddress.longChain(a.address),
      )
      const uniqueChains = unique(chains)
      assert(
        uniqueChains.length === 1,
        `All accounts must be on the same chain. Found ${uniqueChains.join(
          ', ',
        )}`,
      )
      chain = uniqueChains[0]
    }

    return {
      id: name,
      name,
      accounts: accountsWithDisplayNames,
      description,
      chain,
      ...(opts?.references ? { references: opts.references } : {}),
    }
  }

  getContractFromValue(
    contractIdentifier: string,
    key: string,
    descriptionOrOptions?: string | Partial<ProjectContract>,
  ): ProjectContract {
    const address = this.getContractValue(contractIdentifier, key)
    assert(
      isString(address) && ChainSpecificAddress.check(address),
      `Value of ${key} must be an Ethereum address`,
    )
    const contract = this.getContract(address)
    if (typeof descriptionOrOptions === 'string') {
      descriptionOrOptions = { description: descriptionOrOptions }
    }
    return {
      address: contract.address,
      isVerified: isEntryVerified(contract),
      name: contract.name ?? contract.address,
      upgradeability: getUpgradeability(contract),
      chain: ChainSpecificAddress.longChain(contract.address),
      ...descriptionOrOptions,
    }
  }

  contractAsPermissioned(
    contract: EntryParameters,
    description: string,
  ): ProjectPermission {
    return {
      id: contract.name ?? contract.address,
      name: contract.name ?? contract.address,
      accounts: this.formatPermissionedAccounts([contract.address]),
      chain: ChainSpecificAddress.longChain(contract.address),
      references: contract.references?.map((x) => ({
        title: x.text,
        url: x.href,
      })),
      description,
    }
  }

  eoaAsPermissioned(
    eoa: EntryParameters,
    description: string,
  ): ProjectPermission {
    return {
      id: eoa.name ?? eoa.address,
      name: eoa.name ?? eoa.address,
      accounts: this.formatPermissionedAccounts([eoa.address]),
      chain: ChainSpecificAddress.longChain(eoa.address),
      references: eoa.references?.map((x) => ({
        title: x.text,
        url: x.href,
      })),
      description,
    }
  }

  getMultisigStats(contractIdentifier: string) {
    const threshold = this.getContractValue<number>(
      contractIdentifier,
      '$threshold',
    )
    const size = this.getContractValue<string[]>(
      contractIdentifier,
      '$members',
    ).length
    return `${threshold}/${size}`
  }

  getConstructorArg<T extends ContractValue>(
    contractIdentifier: string,
    index: number,
  ): T {
    return this.getContractValue<T[]>(contractIdentifier, 'constructorArgs')[
      index
    ]
  }

  get$Admins(contractIdentifier: string) {
    const contract = this.getContract(contractIdentifier)
    return get$Admins(contract.values)
  }

  get$Implementations(contractIdentifier: string) {
    const contract = this.getContract(contractIdentifier)
    return get$Implementations(contract.values)
  }

  getAccessControlField(
    contractIdentifier: string,
    roleName: string,
  ): {
    adminRole: ChainSpecificAddress[]
    members: ChainSpecificAddress[]
  } {
    const accessControl = this.getContractValue<
      Partial<Record<string, { adminRole: string; members: string[] }>>
    >(contractIdentifier, 'accessControl')
    const role = accessControl && accessControl[roleName]
    assert(role, `Role ${roleName} does not exist`)
    const adminRole = accessControl[role.adminRole]
    assert(adminRole, `Admin role ${role.adminRole} does not exist`)

    assert(
      [...adminRole.members, ...role.members].every((address) =>
        ChainSpecificAddress.check(address),
      ),
      `Role ${roleName}/${role.adminRole} has invalid addresses`,
    )

    return {
      adminRole: adminRole.members.map((m) => ChainSpecificAddress(m)),
      members: role.members.map(ChainSpecificAddress),
    }
  }

  getContractByAddress(
    address: ChainSpecificAddress,
  ): EntryParameters | undefined {
    const entry = this.entryByAddress.get(address)
    return entry?.type === 'Contract' ? entry : undefined
  }

  getEOAByAddress(
    address: string | ChainSpecificAddress,
  ): EntryParameters | undefined {
    const entry = this.entryByAddress.get(
      ChainSpecificAddress(address.toString()),
    )
    return entry?.type === 'EOA' ? entry : undefined
  }

  getEntryByAddress(
    address: ChainSpecificAddress,
  ): EntryParameters | undefined {
    return this.entryByAddress.get(address)
  }

  private getContractByName(name: string): EntryParameters[] {
    return this.getEntriesByName(name, 'Contract')
  }

  private getEOAByName(name: string): EntryParameters[] {
    return this.getEntriesByName(name, 'EOA')
  }

  private getEntriesByName(
    name: string,
    type: EntryParameters['type'],
  ): EntryParameters[] {
    const named = this.entriesByName.get(name) ?? []
    return named.filter((entry) => entry.type === type)
  }

  getEntries(): EntryParameters[] {
    return this.entries
  }

  getReachableEntries(): EntryParameters[] {
    return this.reachableEntries
  }

  getContractMutability(): Map<ChainSpecificAddress, ContractMutabilityOutput> {
    const result = new Map<ChainSpecificAddress, ContractMutabilityOutput>()
    const baseDiscovery = this.discoveries[0]
    if (baseDiscovery === undefined) {
      return result
    }

    const modelledAgainst = baseDiscovery.modelledAgainst ?? {}
    let fresh = baseDiscovery.mutability !== undefined
    if (fresh) {
      for (const refDiscovery of this.discoveries.slice(1)) {
        const expected = modelledAgainst[refDiscovery.name]
        if (
          expected === undefined ||
          expected !== refDiscovery.permissionsConfigHash
        ) {
          fresh = false
          break
        }
      }
    }

    const persistedByLower = new Map<string, ContractMutabilityOutput>()
    if (fresh && baseDiscovery.mutability) {
      for (const [addr, mut] of Object.entries(baseDiscovery.mutability)) {
        persistedByLower.set(addr.toLowerCase(), mut)
      }
    }

    for (const entry of this.reachableEntries) {
      if (entry.type !== 'Contract') continue
      if (!fresh) {
        result.set(entry.address, {
          verdict: 'unknown',
          reasons: [{ kind: 'staleAuthority' }],
        })
        continue
      }
      const persisted = persistedByLower.get(entry.address.toLowerCase())
      result.set(
        entry.address,
        persisted ?? {
          verdict: 'unknown',
          reasons: [{ kind: 'missingMutabilityAnalysis' }],
        },
      )
    }

    return result
  }

  getPrefixedContracts(): {
    [chainSpecificAddress: string]: EntryParameters
  } {
    const result: { [chainSpecificAddress: string]: EntryParameters } = {}

    this.contracts.forEach((contract) => {
      if (result[contract.address] !== undefined) {
        throw new Error(`Duplicate contract address entry: ${contract.address}`)
      }
      result[contract.address] = contract
    })
    return result
  }

  getContracts(): EntryParameters[] {
    return this.contracts
  }

  getReachableContracts(): EntryParameters[] {
    return this.reachableEntries.filter((e) => e.type === 'Contract')
  }

  getEoas(): EntryParameters[] {
    return this.eoas
  }

  getReachableEoas(): EntryParameters[] {
    return this.reachableEntries.filter((e) => e.type === 'EOA')
  }

  getContractsAndEoas(): EntryParameters[] {
    return [...this.getContracts(), ...this.getEoas()]
  }

  getTopLevelAddresses(): ChainSpecificAddress[] {
    const contracts = this.getContracts()
    const implementations = contracts.flatMap((contract) =>
      get$Implementations(contract.values),
    )

    const contractsAddresses = contracts.map((e) => e.address)
    const eoasAddresses = this.getEoas().map((e) => e.address)
    return [...contractsAddresses, ...implementations, ...eoasAddresses]
  }

  describeGnosisSafeMembership(
    contractOrEoa: EntryParameters,
  ): string | undefined {
    const safesWithThisMember =
      this.safeNamesByMember[contractOrEoa.address] ?? []
    return safesWithThisMember.length === 0
      ? undefined
      : `Member of ${safesWithThisMember.join(', ')}.`
  }

  formatViaPath(path: ResolvedPermissionPath, skipName = false): string {
    const name =
      this.getContractByAddress(path.address)?.name ?? path.address.toString()

    const result = skipName ? [] : [name]
    if (path.delay) {
      result.push(formatPermissionDelay(path.delay))
    }
    if (path.condition) {
      result.push(formatPermissionCondition(path.condition))
    }

    return result.join(' ')
  }

  describeContractOrEoa(
    contractOrEoa: EntryParameters,
    describeRoles = true,
  ): string {
    return [
      contractOrEoa.description,
      this.describeGnosisSafeMembership(contractOrEoa),
      this.permissionRegistry.describePermissions(contractOrEoa, describeRoles),
    ]
      .filter(notUndefined)
      .join('\n')
  }

  replaceAddressesWithNames(s: string): string {
    const ethereumAddressRegex = /\b(?:[a-zA-Z0-9-]+:)?0x[a-fA-F0-9]{40}\b/g
    const addressStrings = s.match(ethereumAddressRegex) ?? []
    const addresses = addressStrings.map((a) => ChainSpecificAddress(a))

    for (const address of addresses) {
      const contract = this.getContractByAddress(address)
      if (contract !== undefined && contract.name !== undefined) {
        s = s.replace(address, contract.name)
      } else {
        s = s.replace(address, ChainSpecificAddress.address(address))
      }
    }
    return s
  }

  getPermissionPriority(entry: EntryParameters): number {
    if (entry.receivedPermissions === undefined) {
      return 0
    }

    const permissions = entry.receivedPermissions.map((p) => p.from)
    const priority = permissions.reduce((acc, permission) => {
      return acc + (this.getEntryByAddress(permission)?.category?.priority ?? 0)
    }, 0)

    return priority
  }

  getEoaActors() {
    const permissionedEoas = this.permissionRegistry
      .getPermissionedEoas()
      .map((address) => this.getEOAByAddress(address))
      .filter(notUndefined)
      .filter((e) => (e.category?.priority ?? 0) >= 0)
      .sort((a, b) => {
        return this.getPermissionPriority(b) - this.getPermissionPriority(a)
      })

    if (permissionedEoas.length === 0) {
      return {
        raw: [],
        linkable: [],
        grouped: [],
      }
    }

    const eoaPermissions = permissionedEoas.map((eoa) => {
      const description = this.describeContractOrEoa(eoa, false)
      const name = eoa.name ?? this.getEOAName(eoa.address)
      return {
        id: name,
        name: name,
        accounts: this.withPermissionedAccountDisplayNames(
          this.formatPermissionedAccounts([eoa.address]),
          [name],
        ),
        chain: ChainSpecificAddress.longChain(eoa.address),
        description,
      }
    })

    const groupedByDescription = groupBy(
      eoaPermissions,
      (eoa) => eoa.description,
    )

    const createGroupId = (eoas: ProjectPermission[]) =>
      concatName(eoas.map((eoa) => eoa.name)).replaceAll(' ', '-')

    const linkableEoas: ProjectPermission[] = eoaPermissions.map((eoa) => {
      const group = groupedByDescription[eoa.description]

      if (!group) {
        return eoa
      }

      return {
        ...eoa,
        id: createGroupId(group),
      }
    })

    const groupedActors: ProjectPermission[] = []

    for (const [description, eoas] of Object.entries(groupedByDescription)) {
      const byChain = groupBy(eoas, (eoa) => eoa.chain)

      for (const [chain, chainEoas] of Object.entries(byChain)) {
        groupedActors.push({
          id: createGroupId(chainEoas),
          name: concatName(chainEoas.map((eoa) => eoa.name)),
          accounts: chainEoas.flatMap((eoa) => eoa.accounts),
          chain: chain,
          description: description,
        })
      }
    }

    return {
      raw: permissionedEoas,
      linkable: linkableEoas,
      grouped: groupedActors,
    }
  }

  getDiscoveredPermissions(
    chainsToIgnore: string[] = [],
  ): Record<string, ProjectPermissions> {
    const permissionedContracts = this.permissionRegistry
      .getPermissionedContracts()
      .map((address) => this.getContractByAddress(address))
      .filter(notUndefined)
      .filter((e) => (e.category?.priority ?? 0) >= 0)
      .sort((a, b) => {
        return this.getPermissionPriority(b) - this.getPermissionPriority(a)
      })
    const permissionedEoas = this.getEoaActors()

    const contractActors: ProjectPermission[] = []
    for (const contract of permissionedContracts) {
      const descriptions = this.describeContractOrEoa(contract, false)
      if (isMultisigLike(contract)) {
        contractActors.push(
          this.getMultisigPermission(
            contract.address.toString(),
            descriptions,
            [],
          ),
        )
      } else {
        contractActors.push(this.contractAsPermissioned(contract, descriptions))
      }
    }

    const allActors = [...contractActors, ...permissionedEoas.grouped]

    // NOTE(radomski): Checking for assumptions made about discovery driven actors
    assert(allUnique(allActors.map((actor) => actor.accounts[0].address)))
    assert(
      [...contractActors, ...permissionedEoas.linkable].every(
        (actor) => actor.accounts.length === 1,
      ),
    )
    // assert(allUnique(allActors.map((actor) => actor.accounts[0].name))) // TODO(radomski): Between chains

    allActors.forEach((permission) => {
      permission.description = this.replaceAddressesWithNames(
        permission.description,
      )
      if (permission.participants !== undefined) {
        permission.participants = this.linkupActorsIntoAccounts(
          permission.participants,
          [...contractActors, ...permissionedEoas.linkable],
        )
      }
    })

    const actorsGrouped = groupBy(
      allActors.map((p) => ({
        ...p,
        discoveryDrivenData: true,
      })),
      (p) => p.chain,
    )

    const allChains = new Set(Object.keys(actorsGrouped))

    const result = Object.fromEntries(
      Array.from(allChains).map((chain) => [
        chain,
        {
          roles: [],
          actors: actorsGrouped[chain] || [],
        },
      ]),
    )
    for (const chainToRemove of chainsToIgnore) {
      delete result[chainToRemove]
    }
    return result
  }

  linkupActorsIntoAccounts(
    accountsToLink: ProjectPermissionedAccount[],
    actors: ProjectPermission[],
  ): ProjectPermissionedAccount[] {
    const result: ProjectPermissionedAccount[] = []
    const actorLUT: Record<string, ProjectPermission> = {}
    for (const actor of actors) {
      assert(actor.accounts.length === 1, 'Actor must have exactly one account')
      actorLUT[actor.accounts[0].address] = actor
    }

    for (const account of accountsToLink) {
      const entry = structuredClone(account)

      const discoveryName = this.getEntryByAddress(account.address)?.name
      if (discoveryName !== undefined) {
        entry.name = discoveryName
      }

      const actor = actorLUT[account.address]

      if (actor !== undefined) {
        entry.name = actor.name
        entry.url = `#${actor.id}`
      }

      result.push(entry)
    }
    return result
  }

  linkupUpgradableBy(
    upgradableBy: ProjectUpgradeableActor[],
    eoaActors: ProjectPermission[],
  ): ProjectUpgradeableActor[] {
    return upgradableBy.map((upgradableBy) => {
      if (upgradableBy.unreachable === true) {
        return upgradableBy
      }
      const eoaActor = eoaActors.find((e) => e.name === upgradableBy.name)
      if (eoaActor) {
        return {
          id: eoaActor.id,
          ...upgradableBy,
        }
      }
      return upgradableBy
    })
  }

  getDiscoveredContracts(
    chainsToIgnore: string[] = [],
  ): Record<string, ProjectContract[]> {
    const eoaActors = this.getEoaActors()

    const contracts = this.reachableEntries
      .filter((entry) => entry.type === 'Contract')
      .filter((contract) => contract.category?.priority !== -1)
      .sort((a, b) => {
        return (b.category?.priority ?? 0) - (a.category?.priority ?? 0)
      })

    const all = contracts
      .filter((contract) => contract.receivedPermissions === undefined)
      .filter((contract) => !isMultisigLike(contract))
      .map((contract) => {
        const upgradableBy = this.permissionRegistry.getUpgradableBy(contract)
        const linkedUpgradableBy = this.linkupUpgradableBy(
          upgradableBy,
          eoaActors.linkable,
        )

        return this.getContractDetails(contract.address.toString(), {
          description: this.describeContractOrEoa(contract, true),
          ...(linkedUpgradableBy.length > 0
            ? { upgradableBy: linkedUpgradableBy }
            : {}),
          discoveryDrivenData: true,
        })
      })

    all.forEach((contract) => {
      if (contract.description !== undefined) {
        contract.description = this.replaceAddressesWithNames(
          contract.description,
        )
      }
    })

    const result = groupBy(all, (contract) => contract.chain)
    for (const chainToRemove of chainsToIgnore) {
      delete result[chainToRemove]
    }
    return result
  }

  /**
   * @param projectStart changes before it are not the project's own.
   * @param moduleAdoptions per shared module name, when the project started to
   *   depend on it. The module's earlier changes are not the project's own.
   */
  getOssificationHistory(
    projectStart?: UnixTime,
    moduleAdoptions: Record<string, UnixTime> = {},
  ): OssificationHistory | undefined {
    const modules = this.discoveries.slice(1).map((d) => d.name)
    for (const name of Object.keys(moduleAdoptions)) {
      assert(
        modules.includes(name),
        `${this.projectName} does not reference the module ${name}`,
      )
    }
    const startOf = (name: string) => {
      const adoption = moduleAdoptions[name]
      if (adoption === undefined) return projectStart
      if (projectStart === undefined) return adoption
      return UnixTime(Math.max(adoption, projectStart))
    }
    return mergeOssificationHistories(
      this.discoveries
        .map((discovery) =>
          loadOssificationHistory(
            discovery,
            this.reachableAddresses,
            this.configReader,
            startOf(discovery.name),
          ),
        )
        .filter(notUndefined),
    )
  }

  hasEoaWithUpgradePermissions(): boolean {
    return this.reachableEntries.some(
      (entry) => entry.eoaWithUpgradePermissions === true,
    )
  }
}

function indexByAddress(
  entries: EntryParameters[],
): Map<ChainSpecificAddress, EntryParameters> {
  const index = new Map<ChainSpecificAddress, EntryParameters>()
  for (const entry of entries) {
    const existing = index.get(entry.address)
    if (existing === undefined) {
      index.set(entry.address, entry)
      continue
    }
    assert(
      existing.type === entry.type,
      `Address ${entry.address} is both a ${existing.type} and a ${entry.type}`,
    )
  }
  return index
}

function indexByName(
  entries: EntryParameters[],
): Map<string, EntryParameters[]> {
  const index = new Map<string, EntryParameters[]>()
  for (const entry of entries) {
    if (entry.name === undefined) {
      continue
    }
    const named = index.get(entry.name)
    if (named === undefined) {
      index.set(entry.name, [entry])
    } else {
      named.push(entry)
    }
  }
  return index
}

function indexSafeNamesByMember(
  entries: EntryParameters[],
): Record<string, (string | undefined)[]> {
  const memberships = entries
    .filter(isMultisigLike)
    .flatMap((safe) =>
      toAddressArray(safe.values?.$members).map((member) => ({ member, safe })),
    )
  return mapValues(
    groupBy(memberships, (membership) => membership.member),
    (group) => group.map((membership) => membership.safe.name),
  )
}

function getUpgradeability(
  contract: EntryParameters,
): ProjectContractUpgradeability | undefined {
  if (!contract.proxyType) {
    return undefined
  }
  const upgradeability: ProjectContractUpgradeability = {
    proxyType: contract.proxyType,
    admins: get$Admins(contract.values),
    implementations: get$Implementations(contract.values),
  }
  if (contract.values?.$immutable !== undefined) {
    upgradeability.immutable = !!contract.values.$immutable
  }
  return upgradeability
}

function getPastUpgrades(
  contract: EntryParameters,
): ProjectContract['pastUpgrades'] | undefined {
  const pastUpgrades = pastUpgradesSchema.safeValidate(
    contract.values?.$pastUpgrades,
  )
  if (!pastUpgrades.success) return

  return pastUpgrades.data.map(([date, txHash, implementations]) => {
    return {
      timestamp: UnixTime.fromDate(new Date(date)),
      transactionHash: txHash,
      implementations: implementations.map((y) => ChainSpecificAddress(y)),
    }
  })
}

function isNonNullable<T>(
  value: T | undefined | null,
): value is NonNullable<T> {
  return value !== null && value !== undefined
}

function isEntryVerified(entry: EntryParameters): boolean {
  if ('unverified' in entry) {
    return entry.unverified !== true
  }

  return true
}

function removeReferences(discovery: DiscoveryOutput) {
  discovery.entries = discovery.entries.filter((e) => e.type !== 'Reference')
}

function allUnique(arr: string[]): boolean {
  return new Set(arr).size === arr.length
}

function concatName(names: string[]): string {
  if (names.length === 1) {
    return names[0]
  }

  if (names.length === 2) {
    return names.join(' and ')
  }

  return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]
}
