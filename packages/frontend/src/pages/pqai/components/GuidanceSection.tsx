import type { ReactNode } from 'react'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import type { PageCensus } from '../census/getCensus'
import { PRIMITIVE_INFO } from '../census/labels'
import {
  ACCOUNT_GUIDANCE,
  APP_PATTERNS,
  IMMUTABLE_RISK,
  IMMUTABLE_TODAY,
} from '../content/guidance'
import { formatCount } from '../format'
import { ExpandableHeader, ExpandableRow } from './ExpandableRow'
import { InlineProse } from './InlineProse'
import { SectionHeading } from './SectionHeading'
import { SourceLinks } from './SourceLinks'

const ACCOUNT_COLUMNS = 'grid-cols-1 md:grid-cols-[180px_1fr_1fr]'
const APP_COLUMNS = 'grid-cols-[1fr_auto] md:grid-cols-[1fr_120px_1fr]'

export function GuidanceSection({ census }: { census: PageCensus }) {
  return (
    <section id="guidance" className="mt-8 md:mt-12">
      <SectionHeading
        title="What accounts and apps can do"
        description="Migration depends on whether you hold funds in an account or maintain a smart contract. Expand any row for what works today and what changes after Hegotá."
      />
      <PrimaryCard>
        <h3 className="font-semibold text-label-value-16">Accounts</h3>
        <Header
          columns={ACCOUNT_COLUMNS}
          labels={['Account', 'Today', 'After Hegotá']}
        />
        {ACCOUNT_GUIDANCE.map((account) => (
          <ExpandableRow
            key={account.account}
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
      </PrimaryCard>

      <PrimaryCard className="mt-4 md:mt-6">
        <h3 className="font-semibold text-label-value-16">Apps</h3>
        <Header
          columns={APP_COLUMNS}
          labels={['If your contract', 'In our scan', 'What to do']}
        />
        {APP_PATTERNS.map((pattern) => {
          const counts = pattern.primitive
            ? census.primitives.find((p) => p.id === pattern.primitive)
            : undefined
          return (
            <ExpandableRow
              key={pattern.title}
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
                  <ScanCount
                    value={
                      pattern.topMetric === 'committee'
                        ? census.committeeContracts.count
                        : counts?.callers
                    }
                    unit={
                      pattern.topMetric === 'committee'
                        ? `of top ${census.committeeContracts.of} trust a committee`
                        : pattern.primitive
                          ? `${PRIMITIVE_INFO[pattern.primitive].name} callers`
                          : undefined
                    }
                  />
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
              <ScanCount
                value={census.fixedCode.count}
                unit={`of top ${census.fixedCode.of} whose code can never change`}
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
      </PrimaryCard>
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

function ScanCount({ value, unit }: { value?: number; unit?: string }) {
  if (value === undefined || unit === undefined) {
    return (
      <span className="text-paragraph-13 text-secondary">
        Not separately counted
      </span>
    )
  }
  return (
    <span className="text-right md:text-left">
      <span className="block font-semibold text-label-value-16 tabular-nums">
        {formatCount(value)}
      </span>
      <span className="block text-label-value-12 text-secondary">{unit}</span>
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
