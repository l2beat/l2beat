import {
  computeProjectMutability,
  getDiscoveryPaths,
  TemplateService,
} from '@l2beat/discovery'
import { existsSync, readFileSync } from 'fs'
import { join } from 'path'
import { ProjectDiscovery } from '../discovery/ProjectDiscovery'
import type { ProjectPostQuantum } from '../types'
import { getPostQuantumInfo } from './getPostQuantumInfo'
import { PostQuantumPatch } from './PostQuantumPatch'

let templateService: TemplateService | undefined

/** A project without a `pq.json` has not been reviewed and stays off the
 *  dashboard, whatever the scan says about it. */
export function loadPostQuantumInfo(
  projectId: string,
): ProjectPostQuantum | undefined {
  const path = getPostQuantumPatchPath(projectId)
  if (!existsSync(path)) return undefined
  const patch = PostQuantumPatch.safeParse(
    JSON.parse(readFileSync(path, 'utf8')),
  )
  if (!patch.success) {
    throw new Error(`${path}: at ${patch.path || '@'}: ${patch.message}`)
  }
  const discovery = new ProjectDiscovery(projectId)
  // Let a failure stop the build: falling back to no verdicts would list
  // every contract as `unknown`, a broken analysis shown as a finding.
  const mutability = computeProjectMutability(
    projectId,
    discovery.configReader,
    getTemplateService(),
  )
  return getPostQuantumInfo(
    discovery.getReachableEntries(),
    patch.data,
    mutability,
  )
}

export function getPostQuantumPatchPath(projectId: string): string {
  return join(getDiscoveryPaths().discovery, projectId, 'pq.json')
}

function getTemplateService(): TemplateService {
  templateService ??= new TemplateService(getDiscoveryPaths().discovery)
  return templateService
}
