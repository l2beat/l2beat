import type { PrivacyAdviceStep } from '@l2beat/config'
import upperFirst from 'lodash/upperFirst'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import { ADVICE, getAdviceStepId } from '~/pages/privacy/adviceUi'
import { PRIVACY_CHIP_CLASS_NAME } from '~/pages/privacy/privacyChips'
import { cn } from '~/utils/cn'
import { ProjectSection } from '../ProjectSection'
import type { ProjectSectionProps } from '../types'
import { PrivacyWaitDraw } from './PrivacyWaitDraw'

export interface PrivacyAdviceSectionProps extends ProjectSectionProps {
  steps: PrivacyAdviceStep[]
  /** The window the anonymity set counts, which a random wait is drawn from. */
  waitWindowDays: number
}

/** Steps the privacy assessment assumes, in order. */
export function PrivacyAdviceSection({
  steps,
  waitWindowDays,
  ...sectionProps
}: PrivacyAdviceSectionProps) {
  return (
    <ProjectSection {...sectionProps}>
      <div className="flex flex-col items-start gap-y-1.5">
        <p className="text-paragraph-15 md:text-paragraph-16">{ADVICE.intro}</p>
        <CustomLink href={ADVICE.methodologyHref} className="text-paragraph-13">
          {ADVICE.methodologyLink}
        </CustomLink>
      </div>
      <ol className="mt-6 flex flex-col">
        {steps.map((step, i) => (
          <li
            key={step.name}
            id={getAdviceStepId(i)}
            className="group flex scroll-mt-section-nav-card gap-3"
          >
            {/* The number, with a rail down to the next step. */}
            <div className="flex flex-col items-center">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-tertiary font-bold text-label-12">
                {i + 1}
              </span>
              <span className="mt-1 w-0.5 grow rounded-full bg-surface-tertiary group-last:hidden" />
            </div>
            <div className="flex min-w-0 grow flex-col pb-7 group-last:pb-0">
              <span className="flex min-h-6 flex-wrap items-center gap-x-2 font-bold text-label-value-16 md:text-label-value-18">
                {step.name}
                {step.outside && (
                  <span className={cn(PRIVACY_CHIP_CLASS_NAME, 'font-normal')}>
                    {upperFirst(ADVICE.outsideLabel)}
                  </span>
                )}
              </span>
              <div className="mt-2 text-paragraph-15 md:text-paragraph-16 [&_code]:box-decoration-clone [&_code]:text-[0.875em] [&_code]:[overflow-wrap:anywhere]">
                <Markdown inline>{step.text}</Markdown>
                {step.randomWait && (
                  <PrivacyWaitDraw windowDays={waitWindowDays} />
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </ProjectSection>
  )
}
