import type { PrivacyExitWindow } from '@l2beat/config'
import { CustomLink } from '~/components/link/CustomLink'
import { EXIT_WINDOW } from '~/pages/privacy/exitWindowUi'
import { PrivacySentimentDot } from '~/pages/privacy/PrivacySentimentDot'
import { PrivacyWalkawayTestTooltipContent } from '~/pages/privacy/PrivacyWalkawayTestIcon'
import { ProjectSection } from '../ProjectSection'
import type { ProjectSectionProps } from '../types'

export interface PrivacyExitWindowSectionProps extends ProjectSectionProps {
  exitWindow: PrivacyExitWindow
}

/** The window of each channel behind the exit window stat, and the walkaway test. */
export function PrivacyExitWindowSection({
  exitWindow,
  ...sectionProps
}: PrivacyExitWindowSectionProps) {
  return (
    <ProjectSection {...sectionProps}>
      <div className="flex flex-col items-start gap-y-1.5">
        <p className="text-paragraph-15 md:text-paragraph-16">
          {EXIT_WINDOW.intro}
        </p>
        <CustomLink
          href={EXIT_WINDOW.methodologyHref}
          className="text-paragraph-13"
        >
          {EXIT_WINDOW.methodologyLink}
        </CustomLink>
      </div>
      <ul className="mt-6 flex flex-col divide-y divide-divider">
        {EXIT_WINDOW.channels.map(({ id, label }) => {
          const channel = exitWindow.channels[id]
          return (
            <li
              key={id}
              className="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0 md:flex-row md:items-baseline md:gap-4"
            >
              <div className="flex shrink-0 items-center gap-3 md:w-48">
                <span className="w-20 font-medium text-paragraph-12 uppercase tracking-wide">
                  {label}
                </span>
                <span className="flex items-center gap-1.5 font-medium text-label-value-16">
                  <PrivacySentimentDot sentiment={channel.sentiment} />
                  {channel.value}
                </span>
              </div>
              <p className="text-paragraph-15 md:text-paragraph-16">
                {channel.description}
              </p>
            </li>
          )
        })}
      </ul>
      <div className="mt-4">
        <PrivacyWalkawayTestTooltipContent
          walkawayTest={exitWindow.walkawayTest}
        />
      </div>
    </ProjectSection>
  )
}
