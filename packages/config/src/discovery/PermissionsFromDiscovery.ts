import type { EntryParameters, ReceivedPermission } from '@l2beat/discovery'
import { type ChainSpecificAddress, formatSeconds } from '@l2beat/shared-pure'
import groupBy from 'lodash/groupBy'
import sum from 'lodash/sum'
import type { ProjectUpgradeableActor } from '../types'
import type { PermissionRegistry } from './PermissionRegistry'
import type { ProjectDiscovery } from './ProjectDiscovery'
import {
  formatPermissionCondition,
  formatPermissionDelay,
  isMultisigLike,
  trimTrailingDots,
} from './utils'

type IssuedPermission = ReceivedPermission & { to: ChainSpecificAddress }
type UnknownIssuedPermission = IssuedPermission & {
  isActor: boolean
  isUndiscovered: boolean
}

function isSyntheticSelfUpgrade(
  contractAddress: ChainSpecificAddress,
  p: ReceivedPermission,
): boolean {
  return (
    p.permission === 'upgrade' &&
    p.from === contractAddress &&
    p.role === 'unknown' &&
    (p.via === undefined || p.via.length === 0)
  )
}

function stripTrailingSelfHop(
  contractAddress: ChainSpecificAddress,
  p: ReceivedPermission,
): ReceivedPermission {
  if (p.via === undefined || p.via.length === 0) {
    return p
  }
  const last = p.via[p.via.length - 1]
  if (last?.address !== contractAddress) {
    return p
  }
  const trimmed = p.via.slice(0, -1)
  return {
    ...p,
    via: trimmed.length === 0 ? undefined : trimmed,
  }
}

export function hasUnknownTerminalPermissions(
  contract: EntryParameters,
): boolean {
  const unknown = contract.unknownControl
  if (
    unknown?.reasons === undefined ||
    unknown.receivedPermissions === undefined
  ) {
    return false
  }
  const isUnmodelledTerminal =
    unknown.reasons.includes('unmodelled') ||
    unknown.reasons.includes('unverified')
  return (
    isUnmodelledTerminal &&
    unknown.receivedPermissions.some(
      (p) => !isSyntheticSelfUpgrade(contract.address, p),
    )
  )
}

export function isPermissionedContract(contract: EntryParameters): boolean {
  return (
    contract.receivedPermissions !== undefined ||
    hasUnknownTerminalPermissions(contract)
  )
}

export class PermissionsFromDiscovery implements PermissionRegistry {
  private ultimatelyIssuedByFrom:
    | Map<ChainSpecificAddress, IssuedPermission[]>
    | undefined
  private unknownIssuedByFrom:
    | Map<ChainSpecificAddress, UnknownIssuedPermission[]>
    | undefined
  private issuedByFrom:
    | Map<ChainSpecificAddress, IssuedPermission[]>
    | undefined

  constructor(private readonly projectDiscovery: ProjectDiscovery) {}

  getPermissionedContracts(): ChainSpecificAddress[] {
    const contracts = this.projectDiscovery.getReachableContracts()

    return [
      ...contracts.filter((contract) => isPermissionedContract(contract)),
      // We show multisigs even without ultimate permissions,
      // because they can be members of msigs with permissions.
      // We can also assume that msigs are always permissioned.
      // But we show them last.
      ...contracts.filter(
        (contract) =>
          !isPermissionedContract(contract) && isMultisigLike(contract),
      ),
    ].map((e) => e.address)
  }

  getPermissionedEoas(): ChainSpecificAddress[] {
    return this.projectDiscovery
      .getReachableEoas()
      .filter((e) => e.receivedPermissions !== undefined)
      .map((e) => e.address)
  }

  describeUpgradePermissions(
    contractOrEoa: EntryParameters,
    permissions = contractOrEoa.receivedPermissions,
    unknownDelay = false,
  ) {
    // Formatting follows: https://docs.ethbeat.org/l2b_specs/permissions.html

    const upgradePermissions = (permissions ?? []).filter(
      (p) =>
        p.permission === 'upgrade' && this.projectDiscovery.isReachable(p.from),
    )

    const groupedByTotalDelays = groupBy(
      Object.values(groupBy(upgradePermissions, (p) => p.from)).map(
        (permissions) => ({
          from: permissions[0].from,
          permissionsByDelay: groupBy(permissions, (p) =>
            totalPermissionDelay(p),
          ),
        }),
      ),
      (permission) =>
        Object.keys(permission.permissionsByDelay).sort().join('►'),
    )

    return Object.entries(groupedByTotalDelays).map(
      ([delays, permissionsByDelay]) => {
        const delaysString = delays
          .split('►')
          .map((d) => {
            const seconds = Number(d)
            if (!unknownDelay) {
              return formatPermissionDelay(seconds)
            }
            return seconds === 0
              ? 'with unknown delay'
              : `${formatPermissionDelay(seconds)} (unknown)`
          })
          .join(' or ')
        return [
          `* Can upgrade **${delaysString}**`,
          ...Object.values(permissionsByDelay).map((p) => {
            const name = this.projectDiscovery.getContract(p.from).name
            const vias = Object.values(p.permissionsByDelay).map((p) =>
              this.formatMultiplePermissionsVia(p),
            )
            return `  * ${name} ${vias.join(' - or ')}`
          }),
        ].join('\n')
      },
    )
  }

  describeInteractPermissions(
    contractOrEoa: EntryParameters,
    permissions = contractOrEoa.receivedPermissions,
  ) {
    // Formatting follows: https://docs.ethbeat.org/l2b_specs/permissions.html

    const interactPermissions = (permissions ?? []).filter(
      (p) =>
        p.permission === 'interact' &&
        this.projectDiscovery.isReachable(p.from),
    )

    const groupedByGiver = groupBy(interactPermissions, (p) => p.from)

    return Object.entries(groupedByGiver).map(([from, permissions]) => {
      const name = this.projectDiscovery.getContract(from).name
      const permissionsString = Object.entries(
        groupBy(permissions, (p) => p.description),
      )
        .map(([description, permissions]) => {
          const result = [`  * ${trimTrailingDots(description)}`]
          const sumTotalDelays = sum(
            permissions.map((p) => totalPermissionDelay(p)),
          )
          if (sumTotalDelays > 0) {
            result.push(
              `**${permissions.map((p) => formatPermissionDelay(totalPermissionDelay(p))).join(' or ')}**`,
            )
          }
          result.push(this.formatMultiplePermissionsVia(permissions))
          return result.join(' ')
        })
        .join('\n')
      return `* Can interact with ${name}\n${permissionsString}`
    })
  }

  describeRoles(contractOrEoa: EntryParameters) {
    const issued = this.getIssuedPermissions(contractOrEoa.address)
    const roles: Record<string, Record<'direct' | 'ultimate', Set<string>>> = {}

    const result = []
    for (const p of issued) {
      const receiverName = this.projectDiscovery.getName(p.to)
      if (p.role) {
        let text = receiverName
        if (p.condition) {
          text += ` ${formatPermissionCondition(p.condition)}`
        }
        const prettyfiedRole = prettifyRole(p.role)
        roles[prettyfiedRole] ??= {
          direct: new Set(),
          ultimate: new Set(),
        }

        if ((p.via ?? []).length === 0) {
          roles[prettyfiedRole].direct.add(text)
        } else {
          roles[prettyfiedRole].ultimate.add(text)
        }
      }
    }

    const roleNames = Object.keys(roles).sort()
    for (const roleName of roleNames) {
      const direct = Array.from(roles[roleName].direct).sort().join(', ')
      const ultimate = Array.from(roles[roleName].ultimate)
        .filter((u) => !roles[roleName].direct.has(u))
        .sort()
        .join(', ')
      const value = [`  * **${roleName}**: ${direct}`]
      if (ultimate.length > 0) {
        value.push(`; ultimately ${ultimate}`)
      }
      result.push(value.join(''))
    }
    if (result.length > 0) {
      result.unshift('* Roles:')
    }
    return [result.join('\n')]
  }

  describeUnknownControl(contractOrEoa: EntryParameters): string[] {
    const reasons = contractOrEoa.unknownControl?.reasons
    if (reasons === undefined || reasons.length === 0) {
      return []
    }
    const header = `* Unknown control (${reasons.join(', ')})`
    if (!hasUnknownTerminalPermissions(contractOrEoa)) {
      return [header]
    }
    const externalPerms = (
      contractOrEoa.unknownControl?.receivedPermissions ?? []
    )
      .filter((p) => !isSyntheticSelfUpgrade(contractOrEoa.address, p))
      .map((p) => stripTrailingSelfHop(contractOrEoa.address, p))
    const upgrade = this.describeUpgradePermissions(
      contractOrEoa,
      externalPerms,
      true,
    )
    const interact = this.describeInteractPermissions(
      contractOrEoa,
      externalPerms,
    )
    return [header, ...upgrade, ...interact]
  }

  describePermissions(
    contractOrEoa: EntryParameters,
    describeRoles = true,
  ): string {
    const upgrade = this.describeUpgradePermissions(contractOrEoa)
    const interact = this.describeInteractPermissions(contractOrEoa)
    const unknown = this.describeUnknownControl(contractOrEoa)
    const roles = describeRoles ? this.describeRoles(contractOrEoa) : []
    return [...upgrade, ...interact, ...unknown, ...roles]
      .filter((s) => s !== '')
      .join('\n')
  }

  getUltimatelyIssuedPermissions(fromAddress: ChainSpecificAddress) {
    if (this.ultimatelyIssuedByFrom === undefined) {
      const index = new Map<ChainSpecificAddress, IssuedPermission[]>()
      for (const c of this.projectDiscovery.getEntries()) {
        const received = c.receivedPermissions
        if (received === undefined) continue
        for (const p of received) {
          let list = index.get(p.from)
          if (list === undefined) {
            list = []
            index.set(p.from, list)
          }
          list.push({ to: c.address, ...p })
        }
      }
      this.ultimatelyIssuedByFrom = index
    }
    return this.ultimatelyIssuedByFrom.get(fromAddress) ?? []
  }

  getUnknownIssuedPermissions(fromAddress: ChainSpecificAddress) {
    if (this.unknownIssuedByFrom === undefined) {
      const index = new Map<ChainSpecificAddress, UnknownIssuedPermission[]>()
      const add = (
        to: ChainSpecificAddress,
        isActor: boolean,
        isUndiscovered: boolean,
        p: ReceivedPermission,
      ) => {
        let list = index.get(p.from)
        if (list === undefined) {
          list = []
          index.set(p.from, list)
        }
        list.push({ to, isActor, isUndiscovered, ...p })
      }
      for (const c of this.projectDiscovery.getEntries()) {
        const received = c.unknownControl?.receivedPermissions
        if (received === undefined) continue
        const isActor =
          hasUnknownTerminalPermissions(c) && (c.category?.priority ?? 0) >= 0
        for (const p of received) {
          add(
            c.address,
            isActor && !isSyntheticSelfUpgrade(c.address, p),
            false,
            p,
          )
        }
      }
      for (const {
        address,
        entry,
      } of this.projectDiscovery.getUndiscoveredPermissions()) {
        for (const p of entry.receivedPermissions ?? []) {
          add(address, false, true, p)
        }
      }
      this.unknownIssuedByFrom = index
    }
    return this.unknownIssuedByFrom.get(fromAddress) ?? []
  }

  getIssuedPermissions(fromAddress: ChainSpecificAddress) {
    if (!this.projectDiscovery.isReachable(fromAddress)) {
      return []
    }
    if (this.issuedByFrom === undefined) {
      const index = new Map<ChainSpecificAddress, IssuedPermission[]>()
      const add = (to: ChainSpecificAddress, p: ReceivedPermission) => {
        let list = index.get(p.from)
        if (list === undefined) {
          list = []
          index.set(p.from, list)
        }
        list.push({ to, ...p })
      }
      for (const c of this.projectDiscovery.getEntries()) {
        for (const p of c.receivedPermissions ?? []) {
          add(c.address, p)
        }
        for (const p of c.directlyReceivedPermissions ?? []) {
          add(c.address, p)
        }
        if (hasUnknownTerminalPermissions(c)) {
          for (const p of c.unknownControl?.receivedPermissions ?? []) {
            if (!isSyntheticSelfUpgrade(c.address, p)) {
              add(c.address, p)
            }
          }
        }
      }
      for (const {
        address,
        entry,
      } of this.projectDiscovery.getUndiscoveredPermissions()) {
        for (const p of entry.receivedPermissions ?? []) {
          add(address, p)
        }
        for (const p of entry.directlyReceivedPermissions ?? []) {
          add(address, p)
        }
      }
      this.issuedByFrom = index
    }
    return this.issuedByFrom.get(fromAddress) ?? []
  }

  getUpgradableBy(contract: EntryParameters): ProjectUpgradeableActor[] {
    const issuedPermissions = this.getUltimatelyIssuedPermissions(
      contract.address,
    )
    const unknownPermissions = this.getUnknownIssuedPermissions(
      contract.address,
    )

    const upgradersWithDelay: Record<
      string,
      { delay: number; unreachable: boolean; unknownDelay: boolean }
    > = {}

    const recordUpgrader = (
      actor: string,
      delay: number,
      unreachable: boolean,
      unknownDelay: boolean,
    ) => {
      const existing = upgradersWithDelay[actor]
      if (existing === undefined || delay < existing.delay) {
        upgradersWithDelay[actor] = { delay, unreachable, unknownDelay }
      }
    }

    for (const p of issuedPermissions) {
      if (p.permission !== 'upgrade') continue
      recordUpgrader(
        this.projectDiscovery.getName(p.to),
        totalPermissionDelay(p),
        !this.projectDiscovery.isReachable(p.to),
        false,
      )
    }

    for (const p of unknownPermissions) {
      if (p.permission !== 'upgrade') continue
      const delay = totalPermissionDelay(p)
      if (p.isActor) {
        recordUpgrader(
          this.projectDiscovery.getName(p.to),
          delay,
          !this.projectDiscovery.isReachable(p.to),
          true,
        )
        continue
      }
      const label = p.isUndiscovered
        ? `Unknown (undiscovered ${p.to})`
        : p.to === contract.address
          ? `Unknown (${this.projectDiscovery.getName(p.to)})`
          : `Unknown (via ${this.projectDiscovery.getName(p.to)})`
      recordUpgrader(label, delay, true, true)
    }

    return Object.entries(upgradersWithDelay).map(([actor, value]) => ({
      name: actor,
      delay: value.unknownDelay
        ? value.delay === 0
          ? 'unknown'
          : `${formatSeconds(value.delay)} (unknown)`
        : value.delay === 0
          ? 'no'
          : formatSeconds(value.delay),
      ...(value.unreachable ? { unreachable: true } : {}),
    }))
  }

  formatMultiplePermissionsVia(permissions: ReceivedPermission[]) {
    const sumTotalDelays = sum(permissions.map((p) => totalPermissionDelay(p)))
    const sumAllVias = sum(permissions.map((p) => p.via?.length ?? 0))
    if (sumTotalDelays === 0 && sumAllVias === 0) {
      return ''
    }
    const result = permissions
      .map((p) => this.formatPermissionVia(p))
      .join(' - or ')
    return `[via: ${result}]`
  }

  formatPermissionVia(receivedPermission: ReceivedPermission) {
    const reversedVia = [...(receivedPermission.via ?? [])].reverse()
    const result = []
    if (reversedVia.length > 0) {
      result.push(
        reversedVia
          .map((p) => this.projectDiscovery.formatViaPath(p))
          .join(' → '),
      )
    } else {
      result.push('- acting directly')
    }
    // if via is empty, there still may be a direct delay or condition:
    if (receivedPermission.delay) {
      result.push(formatPermissionDelay(receivedPermission.delay))
    }
    if (receivedPermission.condition) {
      result.push(formatPermissionCondition(receivedPermission.condition))
    }
    return result.join(' ')
  }
}

function totalPermissionDelay(p: ReceivedPermission): number {
  return (p.delay ?? 0) + sum((p.via ?? []).map((v) => v.delay ?? 0))
}

function prettifyRole(role: string): string {
  const trimmed = role.replace(/^[.$]+/, '')
  const withoutAcPrefix = trimmed.replace(/^ac/, '')
  const isAllCaps = (s: string) => s === s.toUpperCase()
  if (isAllCaps(withoutAcPrefix)) {
    return withoutAcPrefix.toLowerCase()
  }
  const withoutACSuffix = withoutAcPrefix.replace(/AC$/, '')
  const decapitalized = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
  return decapitalized(withoutACSuffix)
}
