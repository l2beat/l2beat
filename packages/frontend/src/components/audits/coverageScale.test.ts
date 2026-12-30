import { expect } from 'earl'
import {
  getCoverageTrendColor,
  getValueDomain,
  getValueTicks,
  intervalFloor,
  sparklineFraction,
} from './coverageScale'

describe(getValueDomain.name, () => {
  it('pads the visible range on both sides', () => {
    expect(getValueDomain([7400, 7900, 7600])).toEqual({
      min: 7325,
      max: 7975,
    })
  })

  it('never narrows below a few units', () => {
    expect(getValueDomain([80, 80])).toEqual({ min: 73.5, max: 86.5 })
  })

  it('never goes below zero', () => {
    expect(getValueDomain([0, 100])).toEqual({ min: 0, max: 115 })
  })

  it('has a span without values', () => {
    expect(getValueDomain([])).toEqual({ min: 0, max: 10 })
  })
})

describe(getValueTicks.name, () => {
  it('picks round steps that fit a handful of ticks', () => {
    expect(getValueTicks({ min: 7325, max: 7975 })).toEqual([7400, 7600, 7800])
    expect(getValueTicks({ min: 0, max: 115 })).toEqual([0, 50, 100])
    expect(getValueTicks({ min: 3500, max: 14800 })).toEqual([5000, 10000])
    expect(getValueTicks({ min: 0, max: 10 })).toEqual([0, 5, 10])
  })
})

describe(getCoverageTrendColor.name, () => {
  it('is green unless the series ends above its start', () => {
    expect(getCoverageTrendColor(100, 50)).toEqual('var(--positive)')
    expect(getCoverageTrendColor(100, 100)).toEqual('var(--positive)')
    expect(getCoverageTrendColor(100, 150)).toEqual('var(--negative)')
  })
})

describe(sparklineFraction.name, () => {
  it('keeps zero at the baseline even for flat histories', () => {
    expect(sparklineFraction(0, 0)).toEqual(0)
  })
  it('uses the same log scale across projects and readings', () => {
    expect(sparklineFraction(9, 99)).toEqual(0.5)
    expect(sparklineFraction(0, 99)).toEqual(0)
    expect(sparklineFraction(99, 99)).toEqual(1)
  })
})

describe(intervalFloor.name, () => {
  it('includes the lowest share and leaves space for complete coverage', () => {
    expect([0, 0.49, 0.74, 0.75, 1].map(intervalFloor)).toEqual([
      0, 25, 50, 75, 75,
    ])
  })
})
