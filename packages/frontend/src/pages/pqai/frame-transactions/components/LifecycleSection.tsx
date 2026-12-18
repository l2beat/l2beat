import { Markdown } from '~/components/markdown/Markdown'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import {
  ArticleSection,
  GuideTable,
  SourceLinks,
} from '../../article/components/ArticleParts'
import { GUIDE_SECTIONS } from '../content/guide'
import {
  FLAGS_TABLE,
  FRAME_ORDER,
  FRAME_ORDER_NOTE,
  FRAME_STEPS,
  LIFECYCLE,
  LIFECYCLE_INTRO,
  LIFECYCLE_SOURCES,
  MODES,
  PREFIX_NOTE,
  TODAY_STEPS,
} from '../content/lifecycle'
import { frameTint, ModeTag, Paragraphs } from './FrameParts'

export function LifecycleSection() {
  const section = GUIDE_SECTIONS.lifecycle
  return (
    <ArticleSection id={section.id} title={section.heading}>
      <div className="flex flex-col gap-5">
        <BeforeAfter />
        <Paragraphs>{LIFECYCLE_INTRO}</Paragraphs>
        <FrameOrder />
        <ol className="grid gap-4 sm:grid-cols-2">
          {LIFECYCLE.map((step, i) => (
            <li key={step.title}>
              <span className="font-semibold text-label-value-15">
                <span className="mr-1.5 text-brand-deep">{i + 1}</span>
                {step.title}
              </span>
              <Markdown
                ignoreGlossary
                className="mt-1 text-paragraph-14 [&_code]:text-[0.875em]"
              >
                {step.body}
              </Markdown>
            </li>
          ))}
        </ol>
        <Paragraphs>{PREFIX_NOTE}</Paragraphs>
        <GuideTable
          minWidth="min-w-[640px]"
          headers={['Mode', 'Called by', 'What it does', 'If it fails']}
          rows={MODES.map((m) => [
            <ModeTag key="mode" mode={m.mode} />,
            m.caller,
            m.does,
            m.onFailure,
          ])}
        />
        <GuideTable {...FLAGS_TABLE} minWidth="min-w-[480px]" />
        <SourceLinks sources={LIFECYCLE_SOURCES} />
      </div>
    </ArticleSection>
  )
}

/** Today's fixed transaction beside a frame transaction's parts. */
function BeforeAfter() {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr]">
      <Panel
        title="Today’s transaction"
        description="Protocol locks signature, gas payment, and execution into one fixed step."
      >
        {TODAY_STEPS.map((step, i) => (
          <li
            key={step}
            className="flex items-start gap-2 bg-surface-primary px-2.5 py-2 md:rounded-md"
          >
            <span className="mt-0.5 font-semibold text-label-value-12 text-secondary tabular-nums">
              {i + 1}
            </span>
            <span className="text-label-value-13">{step}</span>
          </li>
        ))}
      </Panel>
      <div className="flex items-center justify-center" aria-hidden>
        <ArrowRightIcon className="size-5 fill-primary max-md:rotate-90" />
      </div>
      <Panel
        title="Frame transaction (EIP-8141)"
        description="Decouples proving, authorizing, paying, and acting into independent frames."
        highlight
      >
        {FRAME_STEPS.map((step) => (
          <li
            key={step.tag}
            className={cn(
              'flex flex-col gap-0.5 px-2.5 py-2 md:rounded-md',
              step.inPrefix ? 'bg-brand/10' : 'bg-surface-primary',
            )}
          >
            <span className="font-semibold text-label-value-12 uppercase">
              {step.tag}
            </span>
            <span className="text-label-value-13">{step.text}</span>
          </li>
        ))}
      </Panel>
    </div>
  )
}

function Panel({
  title,
  description,
  highlight,
  children,
}: {
  title: string
  description: string
  highlight?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-surface-secondary p-3 md:p-4">
      <span
        className={cn(
          'font-semibold text-label-value-12 uppercase',
          highlight && 'text-brand-deep',
        )}
      >
        {title}
      </span>
      <p className="text-paragraph-13 text-secondary">{description}</p>
      {/* On phones the steps join into one block split by dividers, with no grey gaps. */}
      <ol className="mt-1 flex flex-col max-md:divide-y max-md:divide-divider max-md:overflow-hidden max-md:rounded-md md:gap-1.5">
        {children}
      </ol>
    </div>
  )
}

/**
 * The usual order of frames, with the validation prefix bracketed. Phones
 * stack the prefix over execution, so neither part sits off-screen.
 */
function FrameOrder() {
  const prefix = FRAME_ORDER.filter((group) => group.inPrefix)
  const execution = FRAME_ORDER.filter((group) => !group.inPrefix)
  return (
    <figure className="flex flex-col gap-2">
      <div className="grid gap-x-2 gap-y-4 sm:grid-cols-3">
        <FrameGroup
          label="Validation prefix: unpaid until approved"
          groups={prefix}
          className="sm:col-span-2"
          inPrefix
        />
        <FrameGroup label="Execution: paid for" groups={execution} />
      </div>
      <figcaption className="text-paragraph-13 text-secondary">
        {FRAME_ORDER_NOTE}
      </figcaption>
    </figure>
  )
}

/** A part of the transaction: its bracket over its frames, side by side. */
function FrameGroup({
  label,
  groups,
  inPrefix,
  className,
}: {
  label: string
  groups: typeof FRAME_ORDER
  inPrefix?: boolean
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Bracket label={label} inPrefix={inPrefix} />
      <div className="grid flex-1 auto-cols-fr grid-flow-col gap-2">
        {groups.map((group) => (
          <div
            key={group.label}
            className={cn('rounded-lg p-3', frameTint(group.inPrefix))}
          >
            <span className="block font-semibold text-label-value-13 uppercase tracking-wide">
              {group.modes.join(' / ')}
            </span>
            <span className="mt-1 block text-label-value-14">
              {group.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Bracket({ label, inPrefix }: { label: string; inPrefix?: boolean }) {
  return (
    <div>
      <span className="block font-semibold text-label-value-12 uppercase">
        {label}
      </span>
      <div
        className={cn(
          'mt-1 h-2 rounded-t border-x-2 border-t-2',
          inPrefix ? 'border-brand' : 'border-divider',
        )}
      />
    </div>
  )
}
