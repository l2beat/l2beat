import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { TableLink } from '~/components/table/TableLink'
import { TrustedSetupRiskDot } from '~/pages/zk-catalog/v2/components/TrustedSetupRiskDot'
import type { PrivacyTrustedSetup } from '~/server/features/privacy/utils/getPrivacyTrustedSetup'
import { PRIVACY_COLUMN_SECTION_IDS } from '../../privacySummaryColumns'
import { DotWithLabel } from './DotWithLabel'

export function PrivacyTrustedSetupCell({
  trustedSetup,
  href,
}: {
  trustedSetup: PrivacyTrustedSetup
  /** The project page, whose trusted setup section the cell links to. A tap only follows it, like the rosette. */
  href: string
}) {
  // A project without a setup has no such section.
  const sectionHref =
    trustedSetup.risk === 'None'
      ? undefined
      : `${href}#${PRIVACY_COLUMN_SECTION_IDS.trustedSetup}`
  return (
    <Tooltip>
      <TooltipTrigger
        asChild={!!sectionHref}
        disabledOnTouch={!!sectionHref}
        aria-label={trustedSetup.name}
      >
        <TableLink href={sectionHref}>
          <DotWithLabel
            dot={
              <TrustedSetupRiskDot
                risk={trustedSetup.risk}
                size="sm"
                className="shrink-0"
              />
            }
            label={trustedSetup.label}
          />
        </TableLink>
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <div className="space-y-2">
          <div className="font-medium text-label-value-14">
            {trustedSetup.name}
          </div>
          <p>{trustedSetup.shortDescription}</p>
        </div>
      </TooltipContent>
    </Tooltip>
  )
}
