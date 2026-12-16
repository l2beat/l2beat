import { formatNumberWithCommas } from '@l2beat/shared-pure'
import type { ReactNode } from 'react'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { cn } from '~/utils/cn'
import {
  ArticleSection,
  DatedEvents,
  ExpandableList,
  ExpandableRow,
  GuideTable,
  Prose,
  SourceLinks,
  withUnbrokenIdentifiers,
} from '../../article/components/ArticleParts'
import {
  PQ_TRANSFER_EXPLAINER,
  PQ_TRANSFER_GAS,
  PQ_TRANSFER_TABLE,
} from '../../article/content/costs'
import { formatGuideDate } from '../../article/formatGuideDate'
import { GUIDE_PARTS, GUIDE_SECTIONS } from '../content/guide'
import {
  DEVNETS,
  DEVNETS_NOTE,
  FIELD_SOURCES,
  FIELDS_INTRO,
  type FieldGroup,
  FRAME_FIELDS,
  FRAME_FIELDS_NOTE,
  FRAME_TX_FIELDS,
  GAS_NOTE,
  GAS_RULES_TABLE,
  GAS_SOURCES,
  OPEN_QUESTIONS,
  TIMELINE,
  TODAY_FIELDS,
} from '../content/protocol'
import { frameTint, Paragraphs } from './FrameParts'
import { PartHeading } from './PartHeading'

const QUESTION_COLUMNS = 'grid-cols-1 md:grid-cols-[1fr_220px]'

/** The spec itself and where it stands: format, gas, open questions and
 *  devnets. */
export function ProtocolSections() {
  const { fields, gas, openQuestions, timeline } = GUIDE_SECTIONS
  return (
    <>
      <PartHeading {...GUIDE_PARTS.protocol} />
      <ArticleSection id={fields.id} title={fields.heading}>
        <div className="flex flex-col gap-5">
          <Paragraphs>{FIELDS_INTRO}</Paragraphs>
          <TxAnatomy />
          <SourceLinks sources={FIELD_SOURCES} />
        </div>
      </ArticleSection>

      <ArticleSection id={gas.id} title={gas.heading}>
        <div className="flex flex-col gap-5">
          <div>
            <h4 className="font-semibold text-label-value-16">
              Charged on top of what frames use
            </h4>
            <GuideTable {...GAS_RULES_TABLE} />
          </div>
          <div>
            <h4 className="font-semibold text-label-value-16">
              A post-quantum ETH transfer:{' '}
              {formatNumberWithCommas(PQ_TRANSFER_GAS)} gas
            </h4>
            <p className="mt-1 text-paragraph-14 text-secondary">
              {withUnbrokenIdentifiers(PQ_TRANSFER_EXPLAINER)}
            </p>
            <GuideTable {...PQ_TRANSFER_TABLE} numericFrom={1} />
          </div>
          <Paragraphs>{GAS_NOTE}</Paragraphs>
          <SourceLinks sources={GAS_SOURCES} />
        </div>
      </ArticleSection>

      <ArticleSection id={openQuestions.id} title={openQuestions.heading}>
        <ExpandableList
          columns={QUESTION_COLUMNS}
          labels={['Question', 'Where it stands']}
        >
          {OPEN_QUESTIONS.map((question) => (
            <ExpandableRow
              key={question.title}
              columns={QUESTION_COLUMNS}
              summary={
                <>
                  <span className="font-semibold text-label-value-15">
                    {question.title}
                  </span>
                  <span className="text-label-value-14">{question.status}</span>
                </>
              }
            >
              <div>
                <Prose>{question.body}</Prose>
              </div>
              <SourceLinks sources={question.sources} />
            </ExpandableRow>
          ))}
        </ExpandableList>
      </ArticleSection>

      <ArticleSection id={timeline.id} title={timeline.heading}>
        <div className="flex flex-col gap-6">
          <DatedEvents events={TIMELINE} />
          <div>
            <h4 className="font-semibold text-label-value-16">Devnets</h4>
            <GuideTable
              minWidth="min-w-[600px]"
              headers={['Devnet', 'Launched', 'Status', 'Adds']}
              unbroken={[0, 1]}
              rows={DEVNETS.map((devnet) => [
                devnet.spec
                  ? `[${devnet.name}](${devnet.spec.href})`
                  : devnet.name,
                devnet.launched
                  ? formatGuideDate(devnet.launched)
                  : 'Not launched',
                devnet.status,
                devnet.adds,
              ])}
            />
            <div className="mt-2 text-paragraph-14 text-secondary">
              <Prose>{DEVNETS_NOTE}</Prose>
            </div>
          </div>
          <SourceLinks sources={DEVNETS.flatMap((devnet) => devnet.sources)} />
        </div>
      </ArticleSection>
    </>
  )
}

/**
 * Today's transaction beside a frame transaction, field by field. Fields
 * that move into frames share the frames' tint, so the eye can follow them
 * across.
 */
function TxAnatomy() {
  return (
    <div className="grid items-start gap-3 md:grid-cols-[1fr_auto_1fr]">
      <FieldPanel title="Today">
        {TODAY_FIELDS.map((group) => (
          <FieldRow key={group.fields.join()} group={group} />
        ))}
      </FieldPanel>
      <span className="flex justify-center md:self-center" aria-hidden>
        <ArrowRightIcon className="size-5 fill-secondary max-md:rotate-90" />
      </span>
      <FieldPanel title="Frame transaction">
        {FRAME_TX_FIELDS.map((group) => (
          <FieldRow key={group.fields.join()} group={group} />
        ))}
        <div
          className={cn('flex flex-col gap-2 rounded-md p-3', frameTint(true))}
        >
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <FieldName>frames</FieldName>
            <span className="text-paragraph-13">Up to 64, each with</span>
          </span>
          <span className="flex flex-wrap gap-1.5">
            {FRAME_FIELDS.map((field) => (
              <FieldName key={field}>{field}</FieldName>
            ))}
          </span>
          <FieldNote>{FRAME_FIELDS_NOTE}</FieldNote>
        </div>
      </FieldPanel>
    </div>
  )
}

function FieldPanel({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex h-full flex-col gap-2.5 rounded-lg bg-surface-secondary p-3 md:p-4">
      <span className="font-semibold text-label-value-13 uppercase">
        {title}
      </span>
      {children}
    </div>
  )
}

function FieldRow({ group }: { group: FieldGroup }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md',
        group.fate === 'frames' && ['-mx-2 p-2', frameTint(true)],
      )}
    >
      <span className="flex flex-wrap items-center gap-1.5">
        {group.fields.map((field) => (
          <FieldName key={field} removed={group.fate === 'removed'}>
            {field}
          </FieldName>
        ))}
        {group.fate === 'new' && (
          <span className="font-semibold text-brand-deep text-label-value-12 uppercase">
            New
          </span>
        )}
      </span>
      {group.note && <FieldNote>{group.note}</FieldNote>}
    </div>
  )
}

function FieldName({
  removed,
  children,
}: {
  removed?: boolean
  children: string
}) {
  return (
    <code
      className={cn(
        'rounded bg-surface-primary px-1.5 py-0.5 font-mono text-[13px] leading-5',
        removed && 'line-through',
      )}
    >
      {removed && <span className="sr-only">Removed: </span>}
      {children}
    </code>
  )
}

function FieldNote({ children }: { children: string }) {
  return (
    <div className="text-paragraph-13 [&_code]:text-[0.875em]">
      <Prose>{children}</Prose>
    </div>
  )
}
