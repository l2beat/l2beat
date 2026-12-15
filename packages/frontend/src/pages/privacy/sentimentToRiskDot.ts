import type { PartySentiment } from '@l2beat/config'

type PrivacySentiment = PartySentiment | undefined
export function sentimentToRiskDot(sentiment: PrivacySentiment) {
  switch (sentiment) {
    case 'good':
      return 'green'
    case 'warning':
      return 'yellow'
    case 'bad':
      return 'red'
    case 'neutral':
    case 'UnderReview':
    case undefined:
      return 'N/A'
  }
}
