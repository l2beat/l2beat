import type { PrivacyExitWindow } from '@l2beat/config'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import {
  PrivacyExitWindowLabel,
  PrivacyExitWindowTooltipContent,
} from '../../PrivacyExitWindow'
import { PrivacySentimentDot } from '../../PrivacySentimentDot'
import { PrivacyWalkawayTestIcon } from '../../PrivacyWalkawayTestIcon'
import { DotWithLabel } from './DotWithLabel'

/** The exit window's dot with the walkaway icon beside it, over "None · APP". */
export function PrivacyExitWindowCell({
  exitWindow,
}: {
  exitWindow: PrivacyExitWindow
}) {
  return (
    <Tooltip>
      <TooltipTrigger aria-label={exitWindow.value}>
        <DotWithLabel
          dot={
            <div className="relative">
              <PrivacySentimentDot sentiment={exitWindow.sentiment} />
              <PrivacyWalkawayTestIcon
                passed={exitWindow.walkawayTest.passed}
                className="-right-6 -translate-y-1/2 absolute top-1/2"
              />
            </div>
          }
          label={<PrivacyExitWindowLabel exitWindow={exitWindow} />}
        />
      </TooltipTrigger>
      <TooltipContent className="max-w-[320px]">
        <PrivacyExitWindowTooltipContent exitWindow={exitWindow} />
      </TooltipContent>
    </Tooltip>
  )
}
