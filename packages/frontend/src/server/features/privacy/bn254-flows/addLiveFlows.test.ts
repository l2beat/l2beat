import type { LivePrivacyFlows } from '@l2beat/database'
import { assert, UnixTime } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { BN254_ADVISORY } from '~/pages/privacy/bn254-flows/bn254Advisory'
import { addLiveFlows } from './addLiveFlows'
import { getBn254Totals } from './bn254Stats'
import type { Bn254Protocol, Bn254Tracker } from './getBn254Tracker'

const BASE = UnixTime.toNext(BN254_ADVISORY.timestamp, 'hour')
const hourAt = (index: number) => BASE + index * UnixTime.HOUR
const VALUE_AT_BASE = 1_000

/** What left in each hour after BASE; the last hour is still running. */
const WITHDRAWN = [10, 20, 40, 80]
const HEAD = { number: 100, timestamp: hourAt(3) + 600 }

describe(addLiveFlows.name, () => {
  it('gives the same figures whatever hour the flows and the value have synced to', () => {
    // As an hour lands, either of the two can get it first.
    for (const flowsHours of [0, 1, 2, 3]) {
      for (const valueHours of [0, 1, 2, 3]) {
        const result = addLiveFlows(
          tracker(['a'], { flowsHours, valueHours }),
          { ethereum: snapshot(), base: undefined },
          { a: ['ethereum'] },
        )

        expect(result?.protocols[0]?.flows).toEqual({
          depositsUsd: 0,
          depositsCount: 0,
          withdrawalsUsd: 150,
          withdrawalsCount: 4,
        })
        expect(result?.protocols[0]?.valueSecured).toEqual(VALUE_AT_BASE - 150)
        expect(result?.totals.flows?.withdrawalsUsd).toEqual(150)
        expect(result?.totals.valueSecured).toEqual(VALUE_AT_BASE - 150)
        expect(result?.hourlyProtocolIds).toEqual([])
      }
    }
  })

  it('keeps the hourly figures of protocols it has no live flows for', () => {
    const hourly = tracker(['a', 'uncovered', 'notIndexed', 'noValue'])
    const [, uncovered, notIndexed, noValue] = hourly.protocols
    assert(uncovered && notIndexed && noValue)
    notIndexed.flows = 'notIndexed'
    noValue.valueSecured = undefined

    const result = addLiveFlows(
      hourly,
      {
        ethereum: {
          ...snapshot(),
          projectIds: ['a', 'notIndexed', 'noValue'],
        },
        base: undefined,
      },
      { a: ['ethereum'] },
    )

    expect(result?.hourlyProtocolIds).toEqual([
      'uncovered',
      'notIndexed',
      'noValue',
    ])
    expect(result?.protocols.slice(1)).toEqual([uncovered, notIndexed, noValue])
  })

  it('brings each protocol up to the head of its own chain', () => {
    const baseHead = { number: 900, timestamp: HEAD.timestamp - 20 }
    const result = addLiveFlows(
      tracker(['a', 'b']),
      { ethereum: snapshot(), base: baseSnapshot({ head: baseHead }) },
      { a: ['ethereum'], b: ['ethereum'] },
    )

    expect(result?.hourlyProtocolIds).toEqual([])
    expect(result?.head).toEqual(HEAD)
    expect(result?.baseHead).toEqual(baseHead)
    expect(result?.countedTo).toEqual(baseHead.timestamp)
    expect(result?.protocols.map((p) => p.valueSecured)).toEqual([
      VALUE_AT_BASE - 150,
      VALUE_AT_BASE - 150,
    ])
    expect(result?.totals.flows?.withdrawalsUsd).toEqual(300)
  })

  it('keeps only the protocols on Base hourly when its snapshot leaves a gap', () => {
    const hourly = tracker(['a', 'b'])
    const result = addLiveFlows(
      hourly,
      { ethereum: snapshot(), base: baseSnapshot({ from: hourAt(3) }) },
      { a: ['ethereum'], b: ['ethereum'] },
    )

    expect(result?.baseHead).toEqual(undefined)
    expect(result?.countedTo).toEqual(HEAD.timestamp)
    expect(result?.hourlyProtocolIds).toEqual(['b'])
    expect(result?.protocols[0]?.valueSecured).toEqual(VALUE_AT_BASE - 150)
    expect(result?.protocols[1]).toEqual(hourly.protocols[1])
  })

  it('is undefined when the Ethereum snapshot starts after the hourly flows or value end', () => {
    for (const synced of [
      { flowsHours: 0, valueHours: 2 },
      { flowsHours: 2, valueHours: 0 },
    ]) {
      const result = addLiveFlows(
        tracker(['a'], synced),
        { ethereum: { ...snapshot(), from: hourAt(1) }, base: undefined },
        { a: ['ethereum'] },
      )

      expect(result).toEqual(undefined)
    }
  })

  it('moves the value only by tokens it counts', () => {
    const result = addLiveFlows(
      tracker(['a']),
      { ethereum: snapshot('not-in-value'), base: undefined },
      { a: ['ethereum'] },
    )

    expect(result?.totals.flows?.withdrawalsUsd).toEqual(150)
    expect(result?.protocols[0]?.valueSecured).toEqual(VALUE_AT_BASE - 30)
  })

  it('never shows a value below zero', () => {
    const hourly = tracker(['a'])
    assert(hourly.protocols[0])
    hourly.protocols[0].valueSecured = 100

    const result = addLiveFlows(
      hourly,
      { ethereum: snapshot(), base: undefined },
      { a: ['ethereum'] },
    )

    expect(result?.protocols[0]?.valueSecured).toEqual(0)
  })
})

/** Hourly figures that have the first `flowsHours` and `valueHours` hours. */
function tracker(
  ids: string[],
  { flowsHours, valueHours } = { flowsHours: 2, valueHours: 2 },
): Bn254Tracker {
  const protocols = ids.map(
    (id): Bn254Protocol => ({
      id,
      name: id,
      icon: '',
      href: '',
      exitWindow: { value: 'None', sentiment: 'bad', description: '' },
      valueSecured: VALUE_AT_BASE - sum(WITHDRAWN.slice(0, valueHours)),
      flows: {
        depositsUsd: 0,
        depositsCount: 0,
        withdrawalsUsd: sum(WITHDRAWN.slice(0, flowsHours)),
        withdrawalsCount: flowsHours,
      },
    }),
  )
  return {
    protocols,
    totals: getBn254Totals(protocols),
    tvsTimestamp: hourAt(valueHours),
    flowsUntil: hourAt(flowsHours),
  }
}

function snapshot(priceId = 'ethereum'): LivePrivacyFlows {
  return {
    from: BASE,
    head: HEAD,
    projectIds: ['a'],
    hours: WITHDRAWN.map((withdrawalsUsd, i) => ({
      projectId: 'a',
      priceId,
      hour: hourAt(i),
      depositsUsd: 0,
      depositsCount: 0,
      withdrawalsUsd,
      withdrawalsCount: 1,
    })),
  }
}

function baseSnapshot(overrides: Partial<LivePrivacyFlows>): LivePrivacyFlows {
  const { hours, ...rest } = snapshot()
  return {
    ...rest,
    projectIds: ['b'],
    hours: hours.map((hour) => ({ ...hour, projectId: 'b' })),
    ...overrides,
  }
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}
