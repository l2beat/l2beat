import { expect } from 'earl'
import { getProjects } from '../processing/getProjects'

/** A project leaves the dashboard chart on the day it migrated, so that day
 *  must be written down: an empty list with no date would drop the project
 *  from the page without a trace. */
describe('post-quantum migration', () => {
  it('is dated for every reviewed project with no affected contract left', () => {
    const problems: string[] = []
    for (const project of getProjects()) {
      const postQuantum = project.postQuantum
      if (postQuantum === undefined) continue
      const affected = postQuantum.contracts.length
      if (affected === 0 && postQuantum.migratedAt === undefined) {
        problems.push(
          `${project.id}: no affected contract is left. If it migrated, set migratedAt in pq.json. If it never had one, delete pq.json.`,
        )
      }
      if (affected > 0 && postQuantum.migratedAt !== undefined) {
        problems.push(
          `${project.id}: pq.json has migratedAt, but ${affected} affected contracts remain.`,
        )
      }
    }
    expect(problems).toEqual([])
  })
})
