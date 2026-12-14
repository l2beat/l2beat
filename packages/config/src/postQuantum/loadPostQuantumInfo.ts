import { getDiscoveryPaths } from '@l2beat/discovery'
import { existsSync, readFileSync } from 'fs'
import { join } from 'path'
import { ProjectDiscovery } from '../discovery/ProjectDiscovery'
import type { ProjectPostQuantum } from '../types'
import { getPostQuantumInfo } from './getPostQuantumInfo'
import { PostQuantumPatch } from './PostQuantumPatch'

export const POST_QUANTUM_FILE = 'pq.json'

/** A project without a `pq.json` has not been reviewed and stays off the
 *  dashboard, whatever the scan says about it. */
export function loadPostQuantumInfo(
  projectId: string,
): ProjectPostQuantum | undefined {
  const patch = readPostQuantumPatch(projectId)
  if (patch === undefined) return undefined
  const discovery = new ProjectDiscovery(projectId)
  let mutability:
    | ReturnType<ProjectDiscovery['getContractMutability']>
    | undefined
  try {
    mutability = discovery.getContractMutability()
  } catch (error) {
    console.warn(
      `Failed to compute contract mutability for ${projectId}:`,
      error,
    )
  }
  return getPostQuantumInfo(discovery.getReachableEntries(), patch, mutability)
}

export function readPostQuantumPatch(
  projectId: string,
): PostQuantumPatch | undefined {
  const path = getPostQuantumPath(projectId)
  if (!existsSync(path)) return undefined
  return PostQuantumPatch.parse(JSON.parse(readFileSync(path, 'utf8')))
}

export function getPostQuantumPath(projectId: string): string {
  return join(getDiscoveryPaths().discovery, projectId, POST_QUANTUM_FILE)
}
