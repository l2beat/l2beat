import type { PartySentiment } from '@l2beat/config'

/** Unknown and inapplicable powers stay last in either sort direction. */
export function getPowerRank(sentiment: PartySentiment | undefined) {
  switch (sentiment) {
    case 'good':
      return 0
    case 'warning':
      return 1
    case 'bad':
      return 2
    default:
      return undefined
  }
}
