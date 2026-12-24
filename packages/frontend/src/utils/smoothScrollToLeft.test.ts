import { expect, mockFn } from 'earl'
import { smoothScrollToLeft } from './smoothScrollToLeft'

describe(smoothScrollToLeft.name, () => {
  const cases = [
    { name: 'goes to a position in range', left: 100, expected: 100 },
    { name: 'stops at the end', left: 278, expected: 187 },
    { name: 'stops at the start', left: -50, expected: 0 },
  ]
  for (const { name, left, expected } of cases) {
    it(name, () => {
      const scrollTo = mockFn().returns(undefined)
      smoothScrollToLeft({ scrollWidth: 587, clientWidth: 400, scrollTo }, left)
      expect(scrollTo).toHaveBeenOnlyCalledWith({
        left: expected,
        behavior: 'smooth',
      })
    })
  }
})
