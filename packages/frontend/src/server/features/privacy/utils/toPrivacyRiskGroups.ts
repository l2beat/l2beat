import type { PrivacyRiskGroup } from '@l2beat/config'
import type { RiskGroup } from '~/components/projects/sections/RiskSummarySection'
import {
  getPrivacyAdversaryBlockId,
  PRIVACY_ADVERSARIES_SECTION_ID,
} from '~/pages/privacy/adversaries/privacyAdversaryUi'

/**
 * A privacy risk summary as risk groups, for a page that shows it among
 * generated ones.
 *
 * Like a generated item, each is plain text linking to one section: the one
 * its own text links to, else the first adversary cell it names, else the
 * adversaries for privacy risks and the description for the rest. A page
 * without a description links those to the adversaries too, so that no link
 * is dead.
 */
export function toPrivacyRiskGroups(
  groups: PrivacyRiskGroup[],
  page: { hasDescription: boolean },
): Omit<RiskGroup, 'start'>[] {
  return groups.map(({ category, risks }) => ({
    name: category,
    items: risks.map(({ text, see }) => ({
      text: toPlainText(text),
      referencedId:
        text.match(/\]\(#([\w-]+)\)/)?.[1] ??
        (see?.[0] && getPrivacyAdversaryBlockId(see[0])) ??
        (category === 'Privacy can be lost if' || !page.hasDescription
          ? PRIVACY_ADVERSARIES_SECTION_ID
          : 'detailed-description'),
      isCritical: false,
    })),
  }))
}

/** The text of inline markdown: links and emphasis dropped. */
function toPlainText(markdown: string) {
  return markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '')
}
