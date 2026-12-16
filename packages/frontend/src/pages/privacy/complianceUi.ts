import type { PrivacyComplianceLayer } from '@l2beat/config'

/** Copy of the Compliance section, shared by the HTML and the markdown page. */
export const COMPLIANCE = {
  sectionId: 'compliance',
  title: 'Compliance',
  disclosureLabel: 'User self-disclosure',
  /** Completed by the link to the app or tool. */
  disclosureTool: 'Available in',
  noDisclosure:
    'No proof tool. Nothing we found lets a user prove anything about their own funds without exiting.',
  verifiableWithoutOperator: 'Verifiable without the operator',
  notVerifiableWithoutOperator: 'Needs trust in the operator',
  singleVerifier: 'Shown to one verifier only',
  notSingleVerifier: 'Not limited to one verifier',
} as const

/**
 * Names the layer an evaluation covers, where the reference app adds a power
 * that the protocol does not have. A different app can screen differently.
 */
export function getComplianceLayerLabel(
  layer: PrivacyComplianceLayer,
  appLabel: string | undefined,
) {
  if (layer === 'protocol') return 'Protocol'
  return appLabel ? `Reference app: ${appLabel}` : 'Reference app'
}
