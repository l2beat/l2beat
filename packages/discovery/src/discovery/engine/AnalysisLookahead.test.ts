import { ChainSpecificAddress } from '@l2beat/shared-pure'
import { expect } from 'earl'
import type { Analysis } from '../analysis/AddressAnalyzer'
import { ConfigRegistry } from '../config/ConfigRegistry'
import type { StructureConfigLayer } from '../config/StructureConfig'
import { EMPTY_ANALYZED_CONTRACT, EMPTY_ANALYZED_EOA } from '../utils/testUtils'
import { AnalysisLookahead } from './AnalysisLookahead'

// Method: a fake analyzer answers from a fixed graph of relatives and records
// every address it is asked about, with the templates. The tests follow the
// graph ahead and then ask as the engine does, and check what the analyzer
// was asked and which analysis came back.
describe(AnalysisLookahead.name, () => {
  const A = ChainSpecificAddress.random()
  const B = ChainSpecificAddress.random()
  const C = ChainSpecificAddress.random()
  const D = ChainSpecificAddress.random()

  it('analyzes the relatives of an analysis, and theirs, before they are asked for', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [C], [C]: [] })
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await graph.settled()

    expect(graph.asked).toEqual([`${A} `, `${B} `, `${C} `])
  })

  it('gives the analysis made ahead to the engine, without analyzing again', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [] })
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    const ahead = await lookahead.analysisOf(B, new Set())

    expect(ahead.address).toEqual(B)
    expect(graph.asked).toEqual([`${A} `, `${B} `])
  })

  it('analyzes again when the engine asks with other templates', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [] })
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await lookahead.analysisOf(B, new Set(['some/template']))

    expect(graph.asked).toEqual([`${A} `, `${B} `, `${B} some/template`])
  })

  it('analyzes again when the analysis made ahead failed', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [] }, new Set([B]))
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await graph.settled()
    const engines = lookahead.analysisOf(B, new Set())

    await expect(engines).toBeRejectedWith(`${B} failed`)
    expect(graph.asked).toEqual([`${A} `, `${B} `, `${B} `])
  })

  it('does not go ahead past the max depth', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [C], [C]: [D], [D]: [] })
    const lookahead = new AnalysisLookahead(
      config({ maxDepth: 2 }),
      graph.analyze,
    )

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await graph.settled()

    expect(graph.asked).toEqual([`${A} `, `${B} `, `${C} `])
  })

  it('does not go ahead to what the engine skips', async () => {
    const graph = fakeAnalyzer({ [A]: [B, C], [B]: [], [C]: [] })
    const lookahead = new AnalysisLookahead(
      config({
        overrides: { [B]: { ignoreDiscovery: true } },
        entrypoints: { [C]: { type: 'Contract', project: 'other' } },
      }),
      graph.analyze,
    )

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await graph.settled()

    expect(graph.asked).toEqual([`${A} `])
  })

  it('stops going ahead at the max address count', async () => {
    const graph = fakeAnalyzer({ [A]: [B, C, D], [B]: [], [C]: [], [D]: [] })
    const lookahead = new AnalysisLookahead(
      config({ maxAddresses: 2 }),
      graph.analyze,
    )

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await graph.settled()

    expect(graph.asked).toEqual([`${A} `, `${B} `, `${C} `])
  })

  it('does not analyze twice what the engine asks for while it goes ahead to it', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [] })
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    const engines = lookahead.analysisOf(B, new Set())
    lookahead.followAhead(
      { ...EMPTY_ANALYZED_CONTRACT, address: A, relatives: { [B]: new Set() } },
      1,
    )
    await engines
    await graph.settled()

    expect(graph.asked).toEqual([`${B} `])
  })

  it('settles once every analysis made ahead, and every one those start, is done', async () => {
    const graph = fakeAnalyzer({ [A]: [B], [B]: [C], [C]: [] })
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    lookahead.followAhead(await lookahead.analysisOf(A, new Set()), 1)
    await lookahead.settled()

    expect(graph.finished).toEqual([A, B, C])
  })

  // Method: B made ahead fails at once; the engine then analyzes B itself,
  // slowly. That replaces B's entry rather than adding one, and settled()
  // must still wait for it.
  it('settles only once the engine analyzed again what failed ahead', async () => {
    let attempts = 0
    let retryDone = false
    const analyze = async (address: ChainSpecificAddress) => {
      if (address === B && attempts++ === 0) {
        throw new Error('B failed ahead')
      }
      if (address === B) {
        await new Promise((resolve) => setTimeout(resolve, 20))
        retryDone = true
      }
      return { ...EMPTY_ANALYZED_CONTRACT, address, relatives: {} }
    }
    const lookahead = new AnalysisLookahead(config(), analyze)

    lookahead.followAhead(
      { ...EMPTY_ANALYZED_CONTRACT, address: A, relatives: { [B]: new Set() } },
      1,
    )
    await new Promise((resolve) => setImmediate(resolve))
    const engines = lookahead.analysisOf(B, new Set())
    await lookahead.settled()

    expect(retryDone).toEqual(true)
    await engines
  })

  it('does not go ahead from an EOA', async () => {
    const graph = fakeAnalyzer({})
    const lookahead = new AnalysisLookahead(config(), graph.analyze)

    lookahead.followAhead(
      { ...EMPTY_ANALYZED_EOA, address: A, relatives: { [B]: new Set() } },
      1,
    )
    await graph.settled()

    expect(graph.asked).toEqual([])
  })

  function config(layer: Partial<StructureConfigLayer> = {}) {
    return new ConfigRegistry({ name: 'test', initialAddresses: [A], ...layer })
      .structure
  }
})

function fakeAnalyzer(
  relatives: Record<string, ChainSpecificAddress[]>,
  failing = new Set<ChainSpecificAddress>(),
) {
  const asked: string[] = []
  const finished: ChainSpecificAddress[] = []
  const running: Promise<unknown>[] = []
  const analyze = (
    address: ChainSpecificAddress,
    templates: Set<string>,
  ): Promise<Analysis> => {
    asked.push(`${address} ${[...templates].join(',')}`)
    const analysis = Promise.resolve().then((): Analysis => {
      if (failing.has(address)) {
        throw new Error(`${address} failed`)
      }
      finished.push(address)
      return {
        ...EMPTY_ANALYZED_CONTRACT,
        address,
        relatives: Object.fromEntries(
          (relatives[address] ?? []).map((relative) => [relative, new Set()]),
        ),
      }
    })
    running.push(analysis.catch(() => undefined))
    return analysis
  }
  // Waits until every analysis started, including those started by others.
  async function settled() {
    for (let seen = -1; seen !== running.length; ) {
      seen = running.length
      await Promise.all(running)
      await new Promise((resolve) => setImmediate(resolve))
    }
  }
  return { asked, finished, analyze, settled }
}
