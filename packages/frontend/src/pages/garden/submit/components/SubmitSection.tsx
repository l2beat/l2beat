import { Button } from '~/components/core/Button'
import { CustomLink } from '~/components/link/CustomLink'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { externalLinks } from '~/consts/externalLinks'
import { CustomLinkIcon } from '~/icons/Outlink'
import { SproutIcon } from '../../components/SproutIcon'
import { SUBMISSION_FORUM_POST_URL } from '../../paths'

/** The page's only action: it comes after the requirements and the steps. */
export function SubmitSection() {
  return (
    <section className="mt-4 md:mt-6">
      {/* The garden callout tone: a flat tint over the solid card. */}
      <PrimaryCard className="relative overflow-hidden border border-garden-border max-md:mx-4 max-md:rounded-xl">
        <span aria-hidden className="absolute inset-0 bg-garden-tint" />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div>
            <h2 className="font-bold text-heading-18 md:text-heading-20">
              Ready to submit?
            </h2>
            <p className="mt-1.5 text-pretty text-paragraph-14 text-secondary md:text-paragraph-15">
              The instructions and the template questions are on our forum.
              Comments on assessments go on the{' '}
              <CustomLink href={externalLinks.forum}>forum</CustomLink> too.
            </p>
          </div>
          <Button
            asChild
            variant="fill"
            className="w-full shrink-0 gap-2 sm:w-max"
          >
            <a
              href={SUBMISSION_FORUM_POST_URL}
              target="_blank"
              rel="noreferrer noopener"
            >
              <SproutIcon />
              Open submission instructions
              <CustomLinkIcon className="fill-current" />
            </a>
          </Button>
        </div>
      </PrimaryCard>
    </section>
  )
}
