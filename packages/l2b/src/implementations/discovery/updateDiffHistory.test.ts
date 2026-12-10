import { Logger } from '@l2beat/backend-tools'
import { DiffHistoryParser, type DiscoveryOutput } from '@l2beat/discovery'
import { UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import {
  findUnmergedEntry,
  type PreviousDiscovery,
  settlePreviousDiscoveryOnFailure,
} from './updateDiffHistory'

const PATH = 'packages/config/src/projects/example/diffHistory.md'

const MAIN = [
  'Generated with discovered.json: 0xaaaa',
  '',
  '# Diff at Mon, 04 May 2026 10:00:00 GMT:',
  '',
  '- current timestamp: 1777888888',
  '',
  '## Description',
  '',
  'Merged.',
  '',
].join('\n')

const UNMERGED = [
  'Generated with discovered.json: 0xbbbb',
  '',
  '# Diff at Tue, 05 May 2026 15:19:12 GMT:',
  '',
  '- id: 1a2b3c4d',
  '- current timestamp: 1777994288',
  '',
  '## Description',
  '',
  'Unmerged.',
  '',
  '## Watched changes',
  '',
].join('\n')

describe(findUnmergedEntry.name, () => {
  it('carries the id and description of the entry above main', () => {
    const disk = `${UNMERGED}\n${MAIN}`
    const entry = findUnmergedEntry(PATH, disk, MAIN, Logger.SILENT)
    expect(entry.id).toEqual('1a2b3c4d')
    expect(entry.description?.trim()).toEqual('Unmerged.')
  })

  it('carries nothing when the file equals main', () => {
    const entry = findUnmergedEntry(PATH, MAIN, MAIN, Logger.SILENT)
    expect(entry).toEqual({ description: undefined, id: undefined })
  })

  it('treats the whole file as unmerged when main has no history', () => {
    const entry = findUnmergedEntry(PATH, UNMERGED, '', Logger.SILENT)
    expect(entry.id).toEqual('1a2b3c4d')
  })

  it('carries the old hash of an unmerged entry without an id line', () => {
    const legacy = UNMERGED.replace('- id: 1a2b3c4d\n', '')
    const disk = `${legacy}\n${MAIN}`
    const entry = findUnmergedEntry(PATH, disk, MAIN, Logger.SILENT)
    const expected = new DiffHistoryParser().parse(legacy)[0]!.id
    expect(entry.id).toEqual(expected)
  })

  it('throws when the file no longer contains the newest entry of main', () => {
    const behind = MAIN.replace('Mon, 04 May', 'Sun, 03 May')
    expect(() =>
      findUnmergedEntry(PATH, `${UNMERGED}\n${behind}`, MAIN, Logger.SILENT),
    ).toThrow()
  })
})

describe(settlePreviousDiscoveryOnFailure.name, () => {
  // Method: the previous discovery finishes only after the work failed,
  // and records that it did; the work's failure must reach the caller
  // after it, whatever the previous discovery itself ended with.
  function previousDiscovery(outcome: 'resolves' | 'rejects') {
    const events: string[] = []
    const structure = new Promise<DiscoveryOutput>((resolve, reject) =>
      setTimeout(() => {
        events.push('previous discovery settled')
        if (outcome === 'rejects') {
          reject(new Error('previous discovery failed'))
        } else {
          resolve({} as DiscoveryOutput)
        }
      }, 10),
    )
    structure.catch(() => undefined)
    const previous: PreviousDiscovery = {
      timestamp: UnixTime(0),
      structure,
      mainBranch: {
        discoveryFolder: '',
        discoveryFromMainBranch: undefined,
        mainBranchHash: '',
      },
    }
    return { events, previous }
  }

  for (const outcome of ['resolves', 'rejects'] as const) {
    it(`rethrows a failure only once the previous discovery ${outcome}`, async () => {
      const { events, previous } = previousDiscovery(outcome)

      await expect(
        settlePreviousDiscoveryOnFailure(previous, async () => {
          throw new Error('discovery failed')
        }).finally(() => events.push('failure rethrown')),
      ).toBeRejectedWith('discovery failed')

      expect(events).toEqual(['previous discovery settled', 'failure rethrown'])
    })
  }

  it('returns what the work returns, without waiting for the previous discovery', async () => {
    const { events, previous } = previousDiscovery('resolves')

    expect(
      await settlePreviousDiscoveryOnFailure(previous, async () => 1),
    ).toEqual(1)
    expect(events).toEqual([])
  })
})
