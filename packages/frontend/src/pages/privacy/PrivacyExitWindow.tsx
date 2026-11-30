import type { PrivacyExitChannel, PrivacyExitWindow } from '@l2beat/config'
import { PRIVACY_EXIT_CHANNELS } from '@l2beat/config/build/common/privacySummaryValues'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { sentimentToTextColor } from '~/utils/sentiment'
import { PrivacySentimentDot } from './PrivacySentimentDot'
import { PrivacyWalkawayTestTooltipContent } from './PrivacyWalkawayTestIcon'
import { PRIVACY_EXIT_CHANNEL_UI } from './privacySummaryColumns'

/** The channel that sets the window, a short tag in caps. */
function PrivacyExitChannelTag({ channel }: { channel: PrivacyExitChannel }) {
  return (
    <span className="uppercase tracking-wide">
      {PRIVACY_EXIT_CHANNEL_UI[channel].label}
    </span>
  )
}

/** "None · APP": the value, then the channel that sets it, if one does. */
export function PrivacyExitWindowLabel({
  exitWindow,
}: {
  exitWindow: PrivacyExitWindow
}) {
  return (
    <>
      {exitWindow.value}
      {exitWindow.channel && (
        <>
          {DOT_SEPARATOR}
          <PrivacyExitChannelTag channel={exitWindow.channel} />
        </>
      )}
    </>
  )
}

/**
 * The value with its channel, then one line per channel with its own delay
 * and the power behind it, then the walkaway test. The window's description
 * is its weakest channel's line, so it is not repeated above the list.
 */
export function PrivacyExitWindowTooltipContent({
  exitWindow,
}: {
  exitWindow: PrivacyExitWindow
}) {
  return (
    <div className="flex flex-col gap-2">
      <span
        className={cn(
          'font-medium text-base',
          sentimentToTextColor(exitWindow.sentiment ?? 'neutral'),
        )}
      >
        <PrivacyExitWindowLabel exitWindow={exitWindow} />
      </span>
      <ul className="flex flex-col gap-1.5">
        {PRIVACY_EXIT_CHANNELS.map((channel) => {
          const line = exitWindow.channels[channel]
          return (
            <li key={channel} className="flex gap-2">
              <PrivacySentimentDot
                sentiment={line.sentiment}
                className="mt-0.5 size-3"
              />
              <span className="text-paragraph-13">
                <span className="font-medium">
                  {PRIVACY_EXIT_CHANNEL_UI[channel].label}
                </span>
                : {line.value}. {line.text}
              </span>
            </li>
          )
        })}
      </ul>
      <PrivacyWalkawayTestTooltipContent
        walkawayTest={exitWindow.walkawayTest}
      />
    </div>
  )
}
