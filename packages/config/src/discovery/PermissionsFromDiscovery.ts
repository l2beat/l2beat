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

export class PermissionsFromDiscovery implements PermissionRegistry {
  private ultimatelyIssuedByFrom:
    | Map<ChainSpecificAddress, IssuedPermission[]>
    | undefined
  private issuedByFrom:
    | Map<ChainSpecificAddress, IssuedPermission[]>
    | undefined

  constructor(private readonly projectDiscovery: ProjectDiscovery) {}

  getPermissionedContracts(): ChainSpecificAddress[] {
    const contracts = this.projectDiscovery.getReachableContracts()

    return [
      ...contracts.filter(
        (contract) => contract.receivedPermissions !== undefined,
      ),
      // We show multisigs even without ultimate permissions,
      // because they can be members of msigs with permissions.
      // We can also assume that msigs are always permissioned.
      // But we show them last.
      ...contracts.filter(
        (contract) =>
          contract.receivedPermissions === undefined &&
          isMultisigLike(contract),
      ),
    ].map((e) => e.address)
  }

  getPermissionedEoas(): ChainSpecificAddress[] {
    return this.projectDiscovery
      .getReachableEoas()
      .filter((e) => e.receivedPermissions !== undefined)
      .map((e) => e.address)
  }

  describeUpgradePermissions(contractOrEoa: EntryParameters) {
    // Formatting follows: https://docs.ethbeat.org/l2b_specs/permissions.html

    const upgradePermissions = (contractOrEoa.receivedPermissions ?? []).filter(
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
          .map((d) => formatPermissionDelay(Number(d)))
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

  describeInteractPermissions(contractOrEoa: EntryParameters) {
    // Formatting follows: https://docs.ethbeat.org/l2b_specs/permissions.html

    const interactPermissions = (
      contractOrEoa.receivedPermissions ?? []
    ).filter(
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
      const ultimate = Array.from(roles[roleName].ultimate).sort().join(', ')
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

  describePermissions(
    contractOrEoa: EntryParameters,
    describeRoles = true,
  ): string {
    const upgrade = this.describeUpgradePermissions(contractOrEoa)
    const interact = this.describeInteractPermissions(contractOrEoa)
    const roles = describeRoles ? this.describeRoles(contractOrEoa) : []
    return [...upgrade, ...interact, ...roles]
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

  getIssuedPermissions(fromAddress: ChainSpecificAddress) {
    if (!this.projectDiscovery.isReachable(fromAddress)) {
      return []
    }
    if (this.issuedByFrom === undefined) {
      const index = new Map<ChainSpecificAddress, IssuedPermission[]>()
      for (const c of this.projectDiscovery.getEntries()) {
        const received = c.receivedPermissions
        if (received !== undefined) {
          for (const p of received) {
            let list = index.get(p.from)
            if (list === undefined) {
              list = []
              index.set(p.from, list)
            }
            list.push({ to: c.address, ...p })
          }
        }
        const direct = c.directlyReceivedPermissions
        if (direct !== undefined) {
          for (const p of direct) {
            let list = index.get(p.from)
            if (list === undefined) {
              list = []
              index.set(p.from, list)
            }
            list.push({ to: c.address, ...p })
          }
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

    const groupedByActor = new Map<
      string,
      {
        delay: number
        unreachable: boolean
        hasUnconditional: boolean
        conditions: Set<string>
      }
    >()

    for (const p of issuedPermissions) {
      if (p.permission !== 'upgrade') continue
      const actor = this.projectDiscovery.getName(p.to)
      const delay = totalPermissionDelay(p)
      const unreachable = !this.projectDiscovery.isReachable(p.to)
      const pathConditions = [
        ...(p.via ?? []).map((v) => v.condition),
        p.condition,
      ]
        .filter((c): c is string => c !== undefined && c !== '')
        .map((c) => formatPermissionCondition(c))
      const pathCondition =
        pathConditions.length > 0 ? pathConditions.join(' and ') : undefined

      const existing = groupedByActor.get(actor)
      if (existing === undefined) {
        groupedByActor.set(actor, {
          delay,
          unreachable,
          hasUnconditional: pathCondition === undefined,
          conditions: new Set(pathCondition ? [pathCondition] : []),
        })
      } else {
        existing.delay = Math.min(existing.delay, delay)
        existing.unreachable = existing.unreachable && unreachable
        if (pathCondition === undefined) {
          existing.hasUnconditional = true
        } else {
          existing.conditions.add(pathCondition)
        }
      }
    }

    return Array.from(groupedByActor.entries()).map(([actor, value]) => {
      const condition =
        !value.hasUnconditional && value.conditions.size > 0
          ? Array.from(value.conditions).sort().join(' or ')
          : undefined
      return {
        name: actor,
        delay: value.delay === 0 ? 'no' : formatSeconds(value.delay),
        ...(condition !== undefined ? { condition } : {}),
        ...(value.unreachable ? { unreachable: true } : {}),
      }
    })
  }

  formatMultiplePermissionsVia(permissions: ReceivedPermission[]) {
    const sumTotalDelays = sum(permissions.map((p) => totalPermissionDelay(p)))
    const sumAllVias = sum(permissions.map((p) => p.via?.length ?? 0))
    const hasConditions = permissions.some(
      (p) => p.condition !== undefined && p.condition !== '',
    )
    if (sumTotalDelays === 0 && sumAllVias === 0 && !hasConditions) {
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
