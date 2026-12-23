import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import type { TrustedSetupSummary } from '~/server/features/zk-catalog/utils/getTrustedSetupsWithVerifiersAndAttesters'
import { compareTrustedSetups } from '~/utils/project/compareTrustedSetups'
import { TechStackTag } from './TechStackTag'
import {
  TrustedSetupRiskDot,
  type TrustedSetupRiskDotSize,
} from './TrustedSetupRiskDot'

interface Props {
  trustedSetups: TrustedSetupSummary[]
  dotSize?: TrustedSetupRiskDotSize
  displayType?: 'type' | 'typeAndName'
}

export function TrustedSetupCell({
  trustedSetups,
  dotSize,
  displayType = 'type',
}: Props) {
  const [weakest] = [...trustedSetups].sort(compareTrustedSetups)
  if (!weakest) return null

  const { proofSystem, risk } = weakest

  return (
    <Tooltip>
      <TooltipTrigger className="flex items-center gap-2">
        <TrustedSetupRiskDot risk={risk} size={dotSize} />
        <TechStackTag
          tag={proofSystem}
          withoutTooltip
          displayType={displayType}
        />
      </TooltipTrigger>
      <TooltipContent>
        <div className="mb-2 text-heading-16">
          Trusted setups for{' '}
          <TechStackTag
            tag={proofSystem}
            className="inline-block"
            withoutTooltip
            displayType="type"
          />
        </div>
        {trustedSetups.map((trustedSetup) => {
          return (
            <div key={trustedSetup.id} className="flex gap-2">
              <TrustedSetupRiskDot
                risk={trustedSetup.risk}
                size="sm"
                className="shrink-0"
              />
              <span>{trustedSetup.shortDescription}</span>
            </div>
          )
        })}
      </TooltipContent>
    </Tooltip>
  )
}
