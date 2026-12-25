import { expect } from 'earl'
import { shapeMatches } from './shapeMatching'

describe('shapeMatches', () => {
  describe('primitives', () => {

    it('matches null', () => {
      expect(shapeMatches(null, null)).toEqual(true)
    })

    it('does not match null vs undefined', () => {
      expect(shapeMatches(null, undefined)).toEqual(false)
      expect(shapeMatches(undefined, null)).toEqual(false)
    })
  })

  describe('bigint', () => {
    it('matches equal bigints', () => {
      expect(shapeMatches(BigInt(123), BigInt(123))).toEqual(true)
    })

    it('matches bigint with string representation', () => {
      expect(shapeMatches(BigInt(123), '123')).toEqual(true)
    })

    it('does not match bigint with different string', () => {
      expect(shapeMatches(BigInt(123), '456')).toEqual(false)
    })
  })

  describe('shallow objects', () => {
    it('matches when expected is subset of actual', () => {
      const actual = { a: 1, b: 2, c: 3 }
      const expected = { a: 1 }
      expect(shapeMatches(actual, expected)).toEqual(true)
    })

    it('does not match when values differ', () => {
      const actual = { a: 1 }
      const expected = { a: 2 }
      expect(shapeMatches(actual, expected)).toEqual(false)
    })
  })

  describe('nested objects', () => {
    it('matches nested properties', () => {
      const actual = {
        type: 'ccip.Message',
        src: { ctx: { chain: 'ethereum', txHash: '0x123' } },
      }
      const expected = {
        src: { ctx: { chain: 'ethereum' } },
      }
      expect(shapeMatches(actual, expected)).toEqual(true)
    })
  })

  describe('real-world examples', () => {
    describe('InteropEvent matching', () => {
      const event = {
        type: 'ccip.CCIPSendRequested',
        plugin: 'ccip',
        eventId: 'evt-abc123',
        direction: 'outgoing' as const,
        ctx: {
          chain: 'arbitrum',
          logIndex: 5,
          timestamp: 1234567890,
          txHash: '0xabc...',
        },
        args: {
          sender: '0x123...',
          receiver: '0x456...',
        },
      }

      it('does not match wrong chain', () => {
        expect(
          shapeMatches(event, {
            ctx: { chain: 'ethereum' },
          }),
        ).toEqual(false)
      })
    })
  })

  describe('edge cases', () => {
    it('handles empty objects', () => {
      expect(shapeMatches({}, {})).toEqual(true)
      expect(shapeMatches({ a: 1 }, {})).toEqual(true)
      expect(shapeMatches({}, { a: 1 })).toEqual(false)
    })

    it('handles arrays (treats as objects)', () => {
      expect(shapeMatches([1, 2, 3], [1, 2, 3])).toEqual(true)
      expect(shapeMatches([1, 2, 3], [1])).toEqual(true) // partial match on indices
    })

    it('does not match primitive against object', () => {
      expect(shapeMatches(42, { value: 42 })).toEqual(false)
      expect(shapeMatches('string', { value: 'string' })).toEqual(false)
    })

    it('handles mixed types in nested structures', () => {
      const actual = {
        string: 'value',
        number: 42,
        boolean: true,
        null: null,
        nested: {
          bigint: BigInt(999),
          array: [1, 2, 3],
        },
      }

      expect(
        shapeMatches(actual, {
          string: 'value',
          nested: { bigint: '999' },
        }),
      ).toEqual(true)
    })
  })
})
