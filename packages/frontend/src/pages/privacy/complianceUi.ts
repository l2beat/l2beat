import type { PrivacyComplianceLayer } from '@l2beat/config'

/** Copy of the Compliance section, shared by the HTML and the markdown page. */
export const COMPLIANCE = {
  sectionId: 'compliance',
  title: 'Compliance',
  /** Keeps a power that the ratings cover from reading as a contradiction. */
  scope:
    'This section covers powers meant for compliance. The Sovereignty ratings cover all others.',
  disclosureLabel: 'User self-disclosure',
  /** Completed by the link to the app or tool. */
  disclosureTool: 'Available in',
  noDisclosure:
    'No known proof tool that lets a user prove anything about their funds.',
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
