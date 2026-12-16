import type { PostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  ACCOUNT_GUIDANCE,
  APP_PATTERNS,
  IMMUTABLE_ACTION,
  IMMUTABLE_EXAMPLES,
  IMMUTABLE_RISK,
  IMMUTABLE_TITLE,
  IMMUTABLE_TODAY,
} from '../content/guidance'
import { ARTICLE_SECTIONS } from '../content/prose'
import {
  ArticleSection,
  ExpandableList,
  ExpandableRow,
  Field,
  PhoneLabel,
  plainText,
  SourceLinks,
} from './ArticleParts'

const ACCOUNT_COLUMNS = 'grid-cols-1 md:grid-cols-[160px_1fr_1fr]'
// On phones the count wraps in a narrow column, so the pattern keeps most of
// the row.
const APP_COLUMNS =
  'grid-cols-[minmax(0,1fr)_minmax(0,7.5rem)] md:grid-cols-[1fr_150px_1fr]'

export function GuidanceSection({ summary }: { summary: PostQuantumSummary }) {
  return (
    <ArticleSection
      id={ARTICLE_SECTIONS.guidance.id}
      title="What accounts and apps can do"
      lead="Migration depends on whether you hold funds in an account or maintain a smart contract. Open any row for what works today and what changes after Hegotá."
    >
      <h4 className="mb-2 font-semibold text-label-value-16">Accounts</h4>
      <ExpandableList
        columns={ACCOUNT_COLUMNS}
        labels={['Account', 'Today', 'After Hegotá']}
      >
        {ACCOUNT_GUIDANCE.map((account) => (
          <ExpandableRow
            key={account.account}
            value={account.account}
            columns={ACCOUNT_COLUMNS}
            summary={
              <>
                <span className="font-semibold text-label-value-15">
                  {plainText(account.account)}
                </span>
                <span className="text-paragraph-15">
                  <PhoneLabel>Today</PhoneLabel>
                  {plainText(account.todayShort)}
                </span>
                <span className="text-paragraph-15">
                  <PhoneLabel>After Hegotá</PhoneLabel>
                  {plainText(account.nextShort)}
                </span>
              </>
            }
          >
            <Field label="Signs with" text={account.signsWith} />
            <Field label="Today" text={account.now} />
            <Field label="After Hegotá" text={account.path} />
            <SourceLinks sources={account.sources} />
          </ExpandableRow>
        ))}
      </ExpandableList>

      <h4 className="mt-8 mb-2 font-semibold text-label-value-16">Apps</h4>
      <ExpandableList
        columns={APP_COLUMNS}
        labels={['If your contract', 'On the dashboard', 'What to do']}
      >
        {APP_PATTERNS.map((pattern) => (
          <ExpandableRow
            key={pattern.title}
            value={pattern.title}
            columns={APP_COLUMNS}
            summary={
              <>
                <Pattern title={pattern.title} examples={pattern.examples} />
                {pattern.primitive ? (
                  <ProjectCount
                    value={summary.projectsByPrimitive[pattern.primitive] ?? 0}
                    detail={`relying on ${pattern.primitive}`}
                  />
                ) : (
                  // The dashboard does not tell this pattern apart.
                  <span />
                )}
                <span className="text-paragraph-15 max-md:col-span-2">
                  {pattern.actionShort}
                </span>
              </>
            }
          >
            <Field label="Risk" text={pattern.risk} />
            <Field label="Today" text={pattern.today} />
            {pattern.later && <Field label="Later" text={pattern.later} />}
            <SourceLinks sources={pattern.sources} />
          </ExpandableRow>
        ))}
        <ExpandableRow
          value={IMMUTABLE_TITLE}
          columns={APP_COLUMNS}
          summary={
            <>
              <Pattern title={IMMUTABLE_TITLE} examples={IMMUTABLE_EXAMPLES} />
              <ProjectCount
                value={summary.projectsNeedingRedeploy}
                detail="needing user migration"
              />
              <span className="text-paragraph-15 max-md:col-span-2">
                {IMMUTABLE_ACTION}
              </span>
            </>
          }
        >
          <Field label="Risk" text={IMMUTABLE_RISK} />
          <Field label="Today" text={IMMUTABLE_TODAY} />
        </ExpandableRow>
      </ExpandableList>
    </ArticleSection>
  )
}

function Pattern({ title, examples }: { title: string; examples: string }) {
  return (
    <span>
      <span className="block font-semibold text-label-value-15">{title}</span>
      <span className="mt-1 block text-paragraph-13 text-secondary">
        {examples}
      </span>
    </span>
  )
}

/** Affected projects on the dashboard above. */
function ProjectCount({ value, detail }: { value: number; detail: string }) {
  return (
    <span className="max-md:text-right">
      <span className="block font-semibold text-label-value-16 tabular-nums">
        {value} {value === 1 ? 'project' : 'projects'}
      </span>
      <span className="block text-balance text-label-value-12 text-secondary">
        {detail}
      </span>
    </span>
  )
}
