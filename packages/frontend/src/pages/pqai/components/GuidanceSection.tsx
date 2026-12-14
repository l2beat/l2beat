import type { ReactNode } from 'react'
import type { PostQuantumSummary } from '~/server/features/post-quantum/getPostQuantumPageData'
import {
  ACCOUNT_GUIDANCE,
  APP_PATTERNS,
  IMMUTABLE_RISK,
  IMMUTABLE_TODAY,
} from '../content/guidance'
import { formatCountOf } from '../format'
import { ArticleSectionHeading } from './ArticleSectionHeading'
import { ExpandableHeader, ExpandableRow } from './ExpandableRow'
import { InlineProse } from './InlineProse'
import { SourceLinks } from './SourceLinks'

const ACCOUNT_COLUMNS = 'grid-cols-1 md:grid-cols-[180px_1fr_1fr]'
// On phones the count's caption wraps in a capped column, so the pattern's
// name keeps most of the row.
const APP_COLUMNS =
  'grid-cols-[minmax(0,1fr)_minmax(0,7.5rem)] md:grid-cols-[1fr_150px_1fr]'

export function GuidanceSection({ summary }: { summary: PostQuantumSummary }) {
  return (
    <section id="guidance" className="mt-12 scroll-mt-4 md:mt-16">
      <ArticleSectionHeading
        title="What accounts and apps can do"
        description="Migration depends on whether you hold funds in an account or maintain a smart contract. Expand any row for what works today and what changes after Hegotá."
      />
      <div>
        <h3 className="font-semibold text-label-value-16">Accounts</h3>
        <Header
          columns={ACCOUNT_COLUMNS}
          labels={['Account', 'Today', 'After Hegotá']}
        />
        {ACCOUNT_GUIDANCE.map((account) => (
          <ExpandableRow
            key={account.account}
            label={account.account.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')}
            className={ACCOUNT_COLUMNS}
            summary={
              <>
                <span className="font-semibold text-label-value-15">
                  <InlineProse text={account.account} />
                </span>
                <span className="text-paragraph-15">
                  <PhoneLabel>Today</PhoneLabel>
                  <InlineProse text={account.todayShort} />
                </span>
                <span className="text-paragraph-15">
                  <PhoneLabel>After Hegotá</PhoneLabel>
                  <InlineProse text={account.nextShort} />
                </span>
              </>
            }
          >
            <Field label="Signs with">
              <InlineProse text={account.signsWith} />
            </Field>
            <Field label="Today">
              <InlineProse text={account.now} />
            </Field>
            <Field label="After Hegotá">
              <InlineProse text={account.path} />
            </Field>
            <SourceLinks sources={account.sources} />
          </ExpandableRow>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="font-semibold text-label-value-16">Apps</h3>
        <Header
          columns={APP_COLUMNS}
          labels={['If your contract', 'On our dashboard', 'What to do']}
        />
        {APP_PATTERNS.map((pattern) => {
          return (
            <ExpandableRow
              key={pattern.title}
              label={pattern.title}
              className={APP_COLUMNS}
              summary={
                <>
                  <span>
                    <span className="block font-semibold text-label-value-15">
                      {pattern.title}
                    </span>
                    <span className="mt-1 block text-paragraph-13 text-secondary">
                      {pattern.examples}
                    </span>
                  </span>
                  {pattern.primitive ? (
                    <ProjectCount
                      value={
                        summary.projectsByPrimitive[pattern.primitive] ?? 0
                      }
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
              <Field label="Risk">
                <InlineProse text={pattern.risk} />
              </Field>
              <Field label="Today">
                <InlineProse text={pattern.today} />
              </Field>
              {pattern.later && (
                <Field label="Later">
                  <InlineProse text={pattern.later} />
                </Field>
              )}
              <SourceLinks sources={pattern.sources} />
            </ExpandableRow>
          )
        })}
        <ExpandableRow
          label="Can’t be upgraded"
          className={APP_COLUMNS}
          summary={
            <>
              <span>
                <span className="block font-semibold text-label-value-15">
                  Can&apos;t be upgraded
                </span>
                <span className="mt-1 block text-paragraph-13 text-secondary">
                  No proxy or other way to change its code.
                </span>
              </span>
              <ProjectCount
                value={summary.projectsNeedingRedeploy}
                detail="classified as requiring user migration"
              />
              <span className="text-paragraph-15 max-md:col-span-2">
                Find where it verifies. If that can’t change, plan a new
                deployment and how users move to it.
              </span>
            </>
          }
        >
          <Field label="Risk">
            <InlineProse text={IMMUTABLE_RISK} />
          </Field>
          <Field label="Today">
            <InlineProse text={IMMUTABLE_TODAY} />
          </Field>
        </ExpandableRow>
      </div>
    </section>
  )
}

function Header({ columns, labels }: { columns: string; labels: string[] }) {
  return (
    <ExpandableHeader
      className="mt-3 max-md:hidden"
      columns={columns}
      labels={labels}
    />
  )
}

/** Stands in for the column header, which phones don't show. */
function PhoneLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mr-1.5 font-semibold text-label-value-12 uppercase md:hidden">
      {children}
    </span>
  )
}

/** Affected projects on the dashboard above. */
function ProjectCount({ value, detail }: { value: number; detail: string }) {
  return (
    <span className="text-right md:text-left">
      <span className="block font-semibold text-label-value-16 tabular-nums">
        {formatCountOf(value, 'project')}
      </span>
      <span className="block text-balance text-label-value-12 text-secondary">
        {detail}
      </span>
    </span>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <span className="font-semibold text-label-value-13 text-primary uppercase">
        {label}
      </span>
      <p className="mt-0.5">{children}</p>
    </div>
  )
}
