import { Markdown } from '~/components/markdown/Markdown'
import { CheckIcon } from '~/icons/Check'
import { CloseIcon } from '~/icons/Close'
import {
  ArticleSection,
  GuideTable,
  Prose,
  SourceLinks,
} from '../../article/components/ArticleParts'
import {
  CHECKLIST,
  CHECKLIST_SOURCES,
  MEMPOOL_ALLOWED,
  MEMPOOL_BANNED,
  MEMPOOL_INTRO,
  MEMPOOL_LIMITS,
  MEMPOOL_PREFIXES,
  MEMPOOL_PREFIXES_NOTE,
  MEMPOOL_SOURCES,
  OPCODES_INTRO,
  OPCODES_NOTE,
  OPCODES_SNIPPET,
  OPCODES_SOURCES,
  OPCODES_TABLE,
} from '../content/developers'
import { GUIDE_PARTS, GUIDE_SECTIONS } from '../content/guide'
import { ModeTag, Paragraphs } from './FrameParts'
import { PartHeading } from './PartHeading'

/** What wallet and app developers handle: the mempool, a checklist and the
 *  new opcodes. */
export function DeveloperSections() {
  const { mempool, checklist, opcodes } = GUIDE_SECTIONS
  return (
    <>
      <PartHeading {...GUIDE_PARTS.developers} />
      <ArticleSection id={mempool.id} title={mempool.heading}>
        <div className="flex flex-col gap-5">
          <Paragraphs>{MEMPOOL_INTRO}</Paragraphs>
          <div>
            <h4 className="font-semibold text-label-value-16">
              Relayed validation prefixes
            </h4>
            <ul>
              {MEMPOOL_PREFIXES.map((prefix) => (
                <li
                  key={prefix.name}
                  className="grid gap-x-6 gap-y-2 border-divider border-b py-3 last:border-b-0 md:grid-cols-[200px_1fr] md:items-center"
                >
                  <div>
                    <span className="block font-semibold text-label-value-15">
                      {prefix.name}
                    </span>
                    <span className="text-label-value-13">
                      Payer: {prefix.payer}
                    </span>
                  </div>
                  <ol className="flex flex-wrap gap-2">
                    {prefix.frames.map((frame) => (
                      <li
                        key={frame.label}
                        className="flex items-center gap-2 rounded-lg bg-brand/10 px-3 py-2"
                      >
                        <ModeTag
                          mode={frame.mode}
                          className="bg-surface-primary"
                        />
                        <span className="text-label-value-13">
                          {frame.label}
                        </span>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ul>
            <div className="text-paragraph-14 text-secondary">
              <Prose>{MEMPOOL_PREFIXES_NOTE}</Prose>
            </div>
          </div>
          <ul className="grid divide-y divide-divider rounded-lg bg-surface-secondary sm:grid-cols-3 sm:gap-2 sm:divide-y-0 sm:bg-transparent">
            {MEMPOOL_LIMITS.map((limit) => (
              <li
                key={limit.label}
                className="p-3 sm:rounded-lg sm:bg-surface-secondary md:p-4"
              >
                <span className="block font-semibold text-heading-24 tabular-nums">
                  {limit.value}
                </span>
                <span className="mt-1 block text-paragraph-14">
                  {limit.label}
                </span>
              </li>
            ))}
          </ul>
          <div className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            <RuleList
              title="Allowed in validation"
              items={MEMPOOL_ALLOWED}
              allowed
            />
            <RuleList title="Banned in validation" items={MEMPOOL_BANNED} />
          </div>
          <SourceLinks sources={MEMPOOL_SOURCES} />
        </div>
      </ArticleSection>
      <ArticleSection id={checklist.id} title={checklist.heading}>
        <div className="flex flex-col gap-5">
          <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            {CHECKLIST.map((item) => (
              <li key={item.title}>
                <h4 className="font-semibold text-label-value-15">
                  <Prose>{item.title}</Prose>
                </h4>
                <Markdown
                  ignoreGlossary
                  className="mt-1 text-paragraph-14 [&_code]:text-[0.875em]"
                >
                  {item.body}
                </Markdown>
              </li>
            ))}
          </ul>
          <SourceLinks sources={CHECKLIST_SOURCES} />
        </div>
      </ArticleSection>
      <ArticleSection id={opcodes.id} title={opcodes.heading}>
        <div className="flex flex-col gap-5">
          <Paragraphs>{OPCODES_INTRO}</Paragraphs>
          <GuideTable {...OPCODES_TABLE} minWidth="min-w-[640px]" />
          <pre className="overflow-x-auto rounded-lg bg-surface-secondary p-3.5 font-mono text-[13px] text-primary leading-relaxed">
            <code>{OPCODES_SNIPPET}</code>
          </pre>
          <p className="text-paragraph-14 text-secondary">{OPCODES_NOTE}</p>
          <SourceLinks sources={OPCODES_SOURCES} />
        </div>
      </ArticleSection>
    </>
  )
}

/** What validation may depend on, or what gets a transaction dropped. */
function RuleList({
  title,
  items,
  allowed,
}: {
  title: string
  items: string[]
  allowed?: boolean
}) {
  return (
    <div>
      <h4 className="font-semibold text-label-value-16">{title}</h4>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-paragraph-14">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
              {allowed ? (
                <CheckIcon className="size-4 stroke-2 stroke-positive" />
              ) : (
                <CloseIcon className="size-2.5 fill-negative" />
              )}
            </span>
            <span className="[&_code]:text-[0.875em]">
              <Prose>{item}</Prose>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
