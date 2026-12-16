import type { PrivacyComplianceLayer, PrivacyDisclosure } from '@l2beat/config'

/** Copy of the Compliance section, shared by the HTML and the markdown page. */
export const COMPLIANCE = {
  sectionId: 'compliance',
  title: 'Compliance',
  disclosureLabel: 'User self-disclosure',
  /** Completed by the link to the app or tool. */
  disclosureTool: 'Available in',
  noDisclosure:
    'No proof tool. Nothing we found lets a user prove anything about their own funds without exiting.',
} as const

/**
 * Names the layer a standing covers, where the reference app adds a power
 * that the protocol does not have. A different app can screen differently.
 */
export function getComplianceLayerLabel(
  layer: NonNullable<PrivacyComplianceLayer['id']>,
  appLabel: string | undefined,
) {
  if (layer === 'protocol') return 'Protocol'
  return appLabel ? `Reference app: ${appLabel}` : 'Reference app'
}

/** What a verifier of the disclosure can rely on, without closing periods. */
export function getDisclosureChecks(disclosure: PrivacyDisclosure) {
  return [
    disclosure.verifiableWithoutOperator
      ? 'Verifiable without the operator'
      : 'Needs trust in the operator',
    disclosure.singleVerifier
      ? 'Shown to one verifier only'
      : 'Not limited to one verifier',
  ]
}
