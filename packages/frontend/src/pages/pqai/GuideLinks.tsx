import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { getOtherPqaiGuides, PQAI_GUIDES } from './guides'

const illustrations = { frames: Frames, tree: HashTree }

export function GuideLinks() {
  return (
    <nav
      aria-label="PQAI guides"
      className="grid gap-3 px-4 py-4 md:flex md:gap-8 md:px-0 md:pt-1 md:pb-6 lg:gap-16 lg:pl-2"
    >
      {PQAI_GUIDES.map((guide) => {
        const Illustration = illustrations[guide.illustration]
        return (
          <a
            key={guide.href}
            href={guide.href}
            className="group flex items-center gap-3 text-primary"
          >
            <svg
              aria-hidden
              className="w-10 shrink-0 md:w-13"
              viewBox="0 0 52 44"
            >
              <Illustration />
            </svg>
            <span>
              <span className="flex items-center gap-1 font-bold text-label-value-16 text-link group-hover:underline">
                {guide.title}
                <ArrowRightIcon aria-hidden className="size-4 fill-link" />
              </span>
              <span className="mt-1 block text-paragraph-13">
                {guide.summary}
              </span>
            </span>
          </a>
        )
      })}
    </nav>
  )
}

export function RelatedGuides({ currentPath }: { currentPath: string }) {
  return (
    <nav aria-label="More PQAI guides">
      {getOtherPqaiGuides(currentPath).map((guide) => {
        const Illustration = illustrations[guide.illustration]
        return (
          <PrimaryCard
            key={guide.href}
            asChild
            className="max-md:border-divider max-md:border-t md:mt-4"
          >
            <a
              href={guide.href}
              className="group flex items-center gap-3 text-primary md:gap-6"
            >
              <svg
                aria-hidden
                className="w-10 shrink-0 md:w-16"
                viewBox="0 0 52 44"
              >
                <Illustration />
              </svg>
              <span className="flex-1">
                <span className="block font-semibold text-brand-deep text-label-value-12 uppercase">
                  {`Read next${DOT_SEPARATOR}${guide.tag}`}
                </span>
                <span className="mt-1 block font-bold text-label-value-18 text-link group-hover:underline">
                  {guide.title}
                </span>
                <span className="mt-1 block text-paragraph-14">
                  {guide.readNext}
                </span>
              </span>
              <ArrowRightIcon
                aria-hidden
                className="size-5 shrink-0 fill-link transition-transform group-hover:translate-x-1"
              />
            </a>
          </PrimaryCard>
        )
      })}
    </nav>
  )
}

function Frames() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="2" y="5" width="48" height="9" rx="2" />
      <rect
        x="2"
        y="18"
        width="48"
        height="9"
        rx="2"
        className="fill-brand"
        stroke="none"
      />
      <rect x="2" y="31" width="48" height="9" rx="2" />
      <path d="M7 9.5h11M7 35.5h22" />
      <path stroke="white" d="M7 22.5h19m11 0 2 2 5-5" />
    </g>
  )
}

function HashTree() {
  return (
    <g>
      <path
        d="M26 5 12 21 5 37M12 21l7 16M26 5l14 16-7 16m7-16 7 16"
        stroke="currentColor"
        strokeWidth="1.7"
        fill="none"
      />
      <path
        fill="currentColor"
        d="M8 17h8v8H8zM1 33h8v8H1zM15 33h8v8h-8zM29 33h8v8h-8z"
      />
      <path
        className="fill-brand"
        d="M22 1h8v8h-8zM36 17h8v8h-8zM43 33h8v8h-8z"
      />
    </g>
  )
}
