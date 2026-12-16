import { expect } from 'earl'
import { FlowArrivals } from './FlowArrivals'

describe(FlowArrivals.name, () => {
  it('takes what is there at the start as old, and later ones as new', () => {
    const arrivals = new FlowArrivals()
    arrivals.update(['a'], 100)
    arrivals.update(['a', 'b', 'c'], 110)

    expect(arrivals.age('a', 110)).toEqual(Number.POSITIVE_INFINITY)
    expect(arrivals.age('b', 110)).toEqual(0)
    expect(arrivals.age('c', 110) < 0).toEqual(true)
  })

  it('does not start anew for one it has seen', () => {
    const arrivals = new FlowArrivals()
    arrivals.update([], 100)
    arrivals.update(['a'], 110)
    arrivals.update(['a', 'b'], 120)

    expect(arrivals.age('a', 120)).toEqual(10)
  })

  it('starts any number of them within a third of a second', () => {
    const arrivals = new FlowArrivals()
    const keys = Array.from({ length: 80 }, (_, i) => `${i}`)
    arrivals.update([], 100)
    arrivals.update(keys, 100)

    expect(keys.every((key) => arrivals.age(key, 100.33) >= 0)).toEqual(true)
  })
})
