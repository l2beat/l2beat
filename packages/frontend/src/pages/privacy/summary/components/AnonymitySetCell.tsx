import type { PrivacyAnonymitySetSummary } from '~/server/features/privacy/anonymity-set/getPrivacyAnonymitySetSummaries'
import { PrivacyAnonymitySetValue } from '../../PrivacyAnonymitySetValue'

interface Props {
  anonymitySet: PrivacyAnonymitySetSummary
}

export function AnonymitySetCell({ anonymitySet }: Props) {
  return (
    <PrivacyAnonymitySetValue anonymitySet={anonymitySet} variant="table" />
  )
}
