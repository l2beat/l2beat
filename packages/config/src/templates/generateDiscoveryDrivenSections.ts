import merge from 'lodash/merge'
import type { ProjectDiscovery } from '../discovery/ProjectDiscovery'
import type { ProjectContract, ProjectPermissions } from '../types'

export function generateDiscoveryDrivenContracts(
  discoveries: ProjectDiscovery[],
): Record<string, ProjectContract[]> {
  if (discoveries.length === 0) {
    return {}
  }
  const result = discoveries[0].getDiscoveredContracts()
  for (let i = 1; i < discoveries.length; i++) {
    merge(result, discoveries[i].getDiscoveredContracts())
  }

  return result
}

export function generateDiscoveryDrivenPermissions(
  discoveries: ProjectDiscovery[],
): Record<string, ProjectPermissions> {
  if (discoveries.length === 0) {
    return {}
  }
  const result = discoveries[0].getDiscoveredPermissions()
  for (let i = 1; i < discoveries.length; i++) {
    merge(result, discoveries[i].getDiscoveredPermissions())
  }

  return result
}
