import {
  type ContractMutabilityOutput,
  computeProjectMutability,
  type EntryParameters,
  getDiscoveryPaths,
  TemplateService,
} from '@l2beat/discovery'
import type { ChainSpecificAddress } from '@l2beat/shared-pure'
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
  const patch = readPostQuantumPatch(projectId)
  if (patch === undefined) return undefined
  const { entries, mutability } = loadPostQuantumInputs(projectId)
  return getPostQuantumInfo(entries, patch, mutability)
}

/** The list as the dashboard would show it: with the project's `pq.json`, or
 *  with no corrections for a project that has none yet. For a reviewer, as
 *  the dashboard itself lists only reviewed projects. */
export function previewPostQuantumInfo(projectId: string): ProjectPostQuantum {
  const { entries, mutability } = loadPostQuantumInputs(projectId)
  const patch = readPostQuantumPatch(projectId) ?? PostQuantumPatch.parse({})
  return getPostQuantumInfo(entries, patch, mutability)
}

export function readPostQuantumPatch(
  projectId: string,
): PostQuantumPatch | undefined {
  const path = getPostQuantumPatchPath(projectId)
  if (!existsSync(path)) return undefined
  const patch = PostQuantumPatch.safeParse(
    JSON.parse(readFileSync(path, 'utf8')),
  )
  if (!patch.success) {
    throw new Error(`${path}: at ${patch.path || '@'}: ${patch.message}`)
  }
  return patch.data
}

/** What discovery knows of the project, which its `pq.json` then corrects. */
export function loadPostQuantumInputs(projectId: string): {
  entries: EntryParameters[]
  mutability: ReadonlyMap<ChainSpecificAddress, ContractMutabilityOutput>
} {
  const discovery = new ProjectDiscovery(projectId)
  return {
    entries: discovery.getReachableEntries(),
    // Let a failure stop the build: falling back to no verdicts would list
    // every contract as `unknown`, a broken analysis shown as a finding.
    mutability: computeProjectMutability(
      projectId,
      discovery.configReader,
      getTemplateService(),
    ),
  }
}

export function getPostQuantumPatchPath(projectId: string): string {
  return join(getDiscoveryPaths().discovery, projectId, 'pq.json')
}

function getTemplateService(): TemplateService {
  templateService ??= new TemplateService(getDiscoveryPaths().discovery)
  return templateService
}
