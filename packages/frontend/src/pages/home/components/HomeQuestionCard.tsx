import { useState } from 'react'
import { externalLinks } from '~/consts/externalLinks'
import { useCopyToClipboard } from '~/hooks/useCopyToClipboard'
import { useTimeout } from '~/hooks/useTimeout'
import { CheckIcon } from '~/icons/Check'
import { CopyIcon } from '~/icons/Copy'
import { CustomLinkIcon } from '~/icons/Outlink'
import { cn } from '~/utils/cn'
import { HOME_BUTTON_CLASS, HOME_TEXT } from '../homeStyles'
import { HomeCard } from './HomeCard'
import { HomeCardHeader } from './HomeCardHeader'

const CONTACT_EMAIL = 'hello@ethbeat.org'

/**
 * The page's close: public questions go to the forum, anything else to our
 * email, copied on click. Side by side from sm, a divider between them: halves
 * first, as a third is too narrow for the email's title, then 2 : 1 from lg.
 */
export function HomeQuestionCard({ className }: { className?: string }) {
  return (
    // In ink, closing the page as the pink mandate opens it.
    <HomeCard
      className={cn(
        'home-inverted grid grid-cols-1 gap-6 text-primary sm:grid-cols-2 sm:gap-0 lg:grid-cols-3',
        className,
      )}
    >
      <QuestionPart
        title="Have a question?"
        description="Ask about our data, provide feedback on our frameworks, or request research into a new project."
        className="sm:pr-6 md:pr-8 lg:col-span-2"
      >
        <a
          href={externalLinks.forum}
          target="_blank"
          rel="noreferrer noopener"
          className={HOME_BUTTON_CLASS}
        >
          Start a discussion on the forum
          <CustomLinkIcon className="size-3 fill-current" />
        </a>
      </QuestionPart>
      <QuestionPart
        title="Want to reach us directly?"
        description="Comment on an assessment, propose a collaboration, or just say hello."
        className="border-divider max-sm:border-t max-sm:pt-6 sm:border-l sm:pl-6 md:pl-8"
      >
        <CopyEmailButton />
      </QuestionPart>
    </HomeCard>
  )
}

/** The address, copied on click, with a check for a moment after. */
function CopyEmailButton() {
  const copy = useCopyToClipboard()
  const [copied, setCopied] = useState(false)
  useTimeout(() => setCopied(false), copied ? 1400 : null)

  return (
    <button
      type="button"
      onClick={() => void copy(CONTACT_EMAIL).then(setCopied)}
      aria-label={`Copy ${CONTACT_EMAIL}`}
      className={HOME_BUTTON_CLASS}
    >
      {CONTACT_EMAIL}
      {copied ? (
        <CheckIcon className="size-3.5" strokeWidth={2} />
      ) : (
        <CopyIcon className="size-3 fill-current" />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  )
}

function QuestionPart({
  title,
  description,
  className,
  children,
}: {
  title: string
  description: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-start justify-between gap-4',
        className,
      )}
    >
      <div className="flex flex-col gap-1.5">
        <HomeCardHeader title={title} />
        <p className={HOME_TEXT.body}>{description}</p>
      </div>
      <div className="flex shrink-0">{children}</div>
    </div>
  )
}
