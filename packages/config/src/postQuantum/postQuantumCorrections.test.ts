import { getDiscoveryPaths } from '@l2beat/discovery'
import { expect } from 'earl'
import { readdirSync } from 'fs'
import { getIneffectiveCorrections } from './getPostQuantumInfo'
import {
  loadPostQuantumInputs,
  readPostQuantumPatch,
} from './loadPostQuantumInfo'

/** A `pq.json` only corrects the list derived from discovery. When discovery
 *  catches up with a correction, e.g. the scan starts to see what an include
 *  added, the correction is left behind and reads as a finding it no longer is. */
describe('post-quantum corrections', () => {
  it('each change what their project lists', () => {
    const problems: string[] = []
    for (const projectId of readdirSync(getDiscoveryPaths().discovery)) {
      const patch = readPostQuantumPatch(projectId)
      if (patch === undefined) continue
      const { entries, mutability } = loadPostQuantumInputs(projectId)
      for (const { list, address } of getIneffectiveCorrections(
        entries,
        patch,
        mutability,
      )) {
        problems.push(
          list === 'include'
            ? `${projectId}: pq.json includes ${address}, which changes nothing: it is listed with those primitives anyway, or it is a Safe that holds no permission. Remove it.`
            : `${projectId}: pq.json excludes ${address}, which is not listed anyway. Remove it.`,
        )
      }
    }
    expect(problems).toEqual([])
  }).timeout(20_000)
})
