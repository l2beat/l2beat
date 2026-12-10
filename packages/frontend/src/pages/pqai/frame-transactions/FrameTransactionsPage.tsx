import type { ReactNode } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { MainPageHeader } from '~/components/MainPageHeader'
import { Markdown } from '~/components/markdown/Markdown'
import { MathMarkdown } from '~/components/markdown/MathMarkdown'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { ArrowRightIcon } from '~/icons/ArrowRight'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { DataTable } from '../components/DataTable'
import { ExpandableHeader, ExpandableRow } from '../components/ExpandableRow'
import { InlineProse, ProjectPreviewsProvider } from '../components/InlineProse'
import { SectionHeading } from '../components/SectionHeading'
import { SourceLinks } from '../components/SourceLinks'
import type { InternalProjectPreview } from '../content/projectLinks'
import { formatCount, formatEventDate } from '../format'
import { PAGE_SURFACE, READING_COLUMN } from '../layout'
import { BeforeAfter } from './components/BeforeAfter'
import { ExamplesAndBuilder } from './components/ExamplesAndBuilder'
import { FrameStrip } from './components/FrameStrip'
import { LimitTiles, PrefixShapes, RuleLists } from './components/Mempool'
import { ModeTag } from './components/Tables'
import { TxAnatomy } from './components/TxAnatomy'
import {
  CHECKLIST,
  CHECKLIST_SOURCES,
  CONTRACT_VERIFIERS,
  DEVNETS,
  DEVNETS_NOTE,
  FIELD_SOURCES,
  FIELDS_INTRO,
  FLAGS,
  FRAME_FIELDS,
  FRAME_FIELDS_NOTE,
  FRAME_TX_FIELDS,
  GAS_NOTE,
  GAS_RULES,
  GAS_SOURCES,
  INTRO,
  LIFECYCLE,
  LIFECYCLE_INTRO,
  LIFECYCLE_SOURCES,
  MEMPOOL_ALLOWED,
  MEMPOOL_BANNED,
  MEMPOOL_INTRO,
  MEMPOOL_LIMITS,
  MEMPOOL_PREFIXES,
  MEMPOOL_PREFIXES_NOTE,
  MEMPOOL_SOURCES,
  MODES,
  OPCODES,
  OPCODES_INTRO,
  OPCODES_NOTE,
  OPCODES_SNIPPET,
  OPCODES_SOURCES,
  OPEN_QUESTIONS,
  PQ_TRANSFER,
  PREFIX_NOTE,
  PROOF_RATIONALE,
  PROOF_SOURCES,
  PROOFS_INTRO,
  PROTOCOL_VERIFIERS,
  PROTOCOL_VERIFIERS_NOTE,
  SPEC_SOURCE,
  STATUS,
  TIMELINE,
  TOC,
  TODAY_FIELDS,
} from './content'

const QUESTION_COLUMNS = 'grid-cols-1 md:grid-cols-[1fr_200px]'

interface Props extends AppLayoutProps {
  projectPreviews: Record<string, InternalProjectPreview>
}

export function FrameTransactionsPage({ projectPreviews, ...props }: Props) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <div className={READING_COLUMN}>
          <MainPageHeader>Frame transactions</MainPageHeader>
          <ProjectPreviewsProvider previews={projectPreviews}>
            <main className={PAGE_SURFACE}>
              <Hero />
              <Section id="lifecycle" title="Transaction lifecycle">
                <BeforeAfter />
                <Prose>{LIFECYCLE_INTRO}</Prose>
                <FrameStrip />
                <ol className="grid gap-4 sm:grid-cols-2">
                  {LIFECYCLE.map((step, i) => (
                    <li key={step.title}>
                      <span className="font-semibold text-label-value-15">
                        <span className="mr-1.5 text-(--accent)">{i + 1}</span>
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
                <Prose>{PREFIX_NOTE}</Prose>
                <DataTable
                  minWidth="min-w-[640px]"
                  columns={['w-[112px]', 'w-[112px]', '', 'w-[160px]']}
                  headers={['Mode', 'Called by', 'What it does', 'If it fails']}
                  rows={MODES.map((m) => [
                    <ModeTag key="mode" mode={m.mode} />,
                    m.caller,
                    m.does,
                    m.onFailure,
                  ])}
                />
                <DataTable
                  minWidth="min-w-[480px]"
                  columns={['w-[160px]', 'w-[64px]', '']}
                  headers={['Flag', 'Bits', 'Meaning']}
                  rows={FLAGS.map((f) => [f.name, f.bits, f.meaning])}
                />
                <SourceLinks sources={LIFECYCLE_SOURCES} />
              </Section>

              <ExamplesAndBuilder />

              <Section id="proofs" title="Proof frames">
                <Prose>{PROOFS_INTRO}</Prose>
                <div>
                  <DataTable
                    minWidth="min-w-[640px]"
                    headers={[
                      'Protocol verifier',
                      'Address',
                      'Key',
                      'Proof',
                      'Gas',
                    ]}
                    numericFrom={4}
                    rows={PROTOCOL_VERIFIERS.map((v) => [
                      v.name,
                      v.address,
                      v.key,
                      v.proof,
                      formatCount(v.gas),
                    ])}
                  />
                  <p className="mt-2 text-paragraph-14 text-secondary">
                    {PROTOCOL_VERIFIERS_NOTE}
                  </p>
                </div>
                <Prose>{CONTRACT_VERIFIERS}</Prose>
                <div>
                  <h3 className="mb-3 font-semibold text-label-value-16">
                    Design rationale
                  </h3>
                  <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                    {PROOF_RATIONALE.map((item) => (
                      <li key={item.title}>
                        <h4 className="font-semibold text-label-value-15">
                          {item.title}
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
                </div>
                <SourceLinks sources={PROOF_SOURCES} />
              </Section>

              <TrackHeader
                label="For wallet and app developers"
                description="What you need to handle to relay transactions through the public mempool and verify claims safely."
              />

              <Section id="mempool" title="Public mempool rules">
                <Prose>{MEMPOOL_INTRO}</Prose>
                <div>
                  <h3 className="font-semibold text-label-value-16">
                    Relayed validation prefixes
                  </h3>
                  <PrefixShapes prefixes={MEMPOOL_PREFIXES} />
                  <p className="text-paragraph-14 text-secondary">
                    {MEMPOOL_PREFIXES_NOTE}
                  </p>
                </div>
                <LimitTiles limits={MEMPOOL_LIMITS} />
                <RuleLists allowed={MEMPOOL_ALLOWED} banned={MEMPOOL_BANNED} />
                <SourceLinks sources={MEMPOOL_SOURCES} />
              </Section>
              <Section id="checklist" title="Wallet and app checklist">
                <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
                  {CHECKLIST.map((item) => (
                    <li key={item.title}>
                      <h3 className="font-semibold text-label-value-15">
                        {item.title}
                      </h3>
                      <MathMarkdown className="text-paragraph-14 [&_code]:text-[0.875em]">
                        {item.body}
                      </MathMarkdown>
                    </li>
                  ))}
                </ul>
                <SourceLinks sources={CHECKLIST_SOURCES} />
              </Section>
              <Section id="opcodes" title="New opcodes">
                <Prose>{OPCODES_INTRO}</Prose>
                <DataTable
                  minWidth="min-w-[640px]"
                  headers={['Opcode', 'Name', 'Gas', 'What it does']}
                  rows={OPCODES.map((o) => [
                    o.code,
                    `\`${o.name}\``,
                    o.gas,
                    o.does,
                  ])}
                />
                <pre className="overflow-x-auto rounded-lg bg-surface-secondary p-3.5 font-mono text-[13px] text-primary leading-relaxed">
                  <code>{OPCODES_SNIPPET}</code>
                </pre>
                <p className="text-paragraph-14 text-secondary">
                  {OPCODES_NOTE}
                </p>
                <SourceLinks sources={OPCODES_SOURCES} />
              </Section>

              <TrackHeader
                label="Spec details and protocol status"
                description="Transaction format changes, gas accounting, active core-dev debates, and live devnets."
              />

              <Section id="fields" title="Transaction format changes">
                <Prose>{FIELDS_INTRO}</Prose>
                <TxAnatomy
                  today={TODAY_FIELDS}
                  frameTx={FRAME_TX_FIELDS}
                  frameFields={FRAME_FIELDS}
                  frameFieldsNote={FRAME_FIELDS_NOTE}
                />
                <SourceLinks sources={FIELD_SOURCES} />
              </Section>
              <Section id="gas" title="Gas">
                <div className="flex flex-col gap-6 [&>*]:min-w-0">
                  <div>
                    <h3 className="font-semibold text-label-value-16">
                      Charged on top of what frames use
                    </h3>
                    <DataTable
                      headers={['Charge', 'Gas']}
                      rows={GAS_RULES.map((r) => [r.charge, r.gas])}
                    />
                  </div>
                  <div>
                    <h3 className="mb-3 font-semibold text-label-value-16">
                      A post-quantum ETH transfer:{' '}
                      {formatCount(PQ_TRANSFER.total)} gas
                    </h3>
                    <CostBreakdown
                      total={PQ_TRANSFER.total}
                      rows={PQ_TRANSFER.terms.map((t) => ({
                        label: t.label,
                        value: t.gas,
                      }))}
                    />
                  </div>
                </div>
                <Prose>{GAS_NOTE}</Prose>
                <SourceLinks sources={GAS_SOURCES} />
              </Section>
              <Section id="open-questions" title="Open questions">
                <div>
                  <ExpandableHeader
                    className="max-md:hidden"
                    columns={QUESTION_COLUMNS}
                    labels={['Question', 'Where it stands']}
                  />
                  {OPEN_QUESTIONS.map((q) => (
                    <ExpandableRow
                      key={q.title}
                      className={QUESTION_COLUMNS}
                      summary={
                        <>
                          <span className="font-semibold text-label-value-15">
                            {q.title}
                          </span>
                          <span className="text-label-value-14">
                            {q.status}
                          </span>
                        </>
                      }
                    >
                      <p>
                        <InlineProse text={q.body} />
                      </p>
                      <SourceLinks sources={q.sources} />
                    </ExpandableRow>
                  ))}
                </div>
              </Section>
              <Section id="timeline" title="Timeline and devnets">
                <Timeline />
                <div>
                  <h3 className="font-semibold text-label-value-16">Devnets</h3>
                  <DataTable
                    minWidth="min-w-[600px]"
                    columns={['w-[150px]', 'w-[104px]', 'w-[150px]', '']}
                    headers={['Devnet', 'Launched', 'Status', 'Adds']}
                    rows={DEVNETS.map((d) => [
                      <CustomLink key="name" href={d.spec.href}>
                        {d.name}
                      </CustomLink>,
                      d.launched ? formatEventDate(d.launched) : '',
                      d.status,
                      d.adds,
                    ])}
                  />
                  <Markdown
                    ignoreGlossary
                    className="mt-2 text-paragraph-14 text-secondary"
                  >
                    {DEVNETS_NOTE}
                  </Markdown>
                </div>
                <SourceLinks sources={DEVNETS.flatMap((d) => d.sources)} />
              </Section>
            </main>
          </ProjectPreviewsProvider>
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}

function TrackHeader({
  label,
  description,
}: {
  label: string
  description: string
}) {
  return (
    <div className="mt-12 border-divider border-t pt-6 max-md:px-4 md:mt-14">
      <span className="block font-semibold text-(--accent) text-label-value-13 uppercase">
        {label}
      </span>
      <p className="mt-1 text-paragraph-15 text-secondary">{description}</p>
    </div>
  )
}

function Hero() {
  return (
    <PrimaryCard className="md:p-8">
      <a
        href="/pqai"
        className="inline-flex items-center gap-1.5 font-semibold text-label-value-13 text-link hover:underline"
      >
        <ArrowRightIcon className="size-3.5 rotate-180 fill-current" />
        Back to PQAI
      </a>
      <h2 className="mt-2 text-balance font-semibold text-heading-28 md:text-heading-36">
        How frame transactions work (EIP-8141)
      </h2>
      <Markdown
        ignoreGlossary
        className="mt-3 space-y-3 text-pretty text-paragraph-16 md:text-paragraph-18"
      >
        {INTRO}
      </Markdown>
      <p className="mt-3 text-paragraph-14 text-secondary">
        {STATUS}{' '}
        <CustomLink href={SPEC_SOURCE.href}>{SPEC_SOURCE.label}</CustomLink>
      </p>
      <nav aria-label="On this page" className="mt-5">
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {TOC.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="text-label-value-14 text-link hover:underline"
              >
                {l.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PrimaryCard>
  )
}

function Timeline() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {TIMELINE.map((event) => (
        <li
          key={event.title}
          className="space-y-0.5 border-(--accent) border-l-2 pl-3"
        >
          <span className="block font-semibold text-(--accent) text-label-value-13 uppercase">
            {formatEventDate(event.date)}
          </span>
          <span className="block font-semibold text-label-value-15">
            {event.title}
          </span>
          <p className="text-paragraph-13 text-secondary">
            {event.description}
          </p>
          <SourceLinks sources={event.sources} />
        </li>
      ))}
    </ol>
  )
}

const OVERHEAD_SWATCHES = ['bg-primary/70', 'bg-primary/40', 'bg-primary/20']

function formatShare(value: number, total: number) {
  return `${((value / total) * 100).toFixed(1)}%`
}

/** One 100% stacked composition bar plus an additive breakdown table with total. */
function CostBreakdown({
  total,
  rows,
}: {
  total: number
  rows: { label: string; value: number }[]
}) {
  const safeTotal = Math.max(total, 1)
  const largest = Math.max(...rows.map((row) => row.value), 0)
  let overheadIndex = 0
  const items = rows.map((row) => {
    const isLargest = row.value === largest && largest > 0
    const swatch = isLargest
      ? 'bg-brand'
      : (OVERHEAD_SWATCHES[overheadIndex++ % OVERHEAD_SWATCHES.length] ??
        'bg-primary/30')
    return { ...row, swatch, share: formatShare(row.value, safeTotal) }
  })

  return (
    <div>
      <div
        className="flex h-3 w-full gap-px overflow-hidden rounded-sm bg-surface-primary"
        role="img"
        aria-label={`Total ${formatCount(total)} gas: ${items.map((item) => `${item.label} ${formatCount(item.value)} (${item.share})`).join(', ')}`}
      >
        {items.map((item) => (
          <div
            key={item.label}
            className={`${item.swatch} h-full min-w-0.5`}
            style={{ width: `${(item.value / safeTotal) * 100}%` }}
            title={`${item.label}: ${formatCount(item.value)} gas (${item.share})`}
          />
        ))}
      </div>
      <table className="mt-3 w-full border-collapse text-left">
        <thead>
          <tr className="border-divider border-b font-semibold text-label-value-12 text-primary uppercase">
            <th className="py-2 pr-4">Term</th>
            <th className="py-2 pr-4 text-right">Gas</th>
            <th className="py-2 text-right">Share</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.label}
              className="border-divider border-b text-label-value-14 text-primary"
            >
              <td className="py-2 pr-4">
                <span className="inline-flex items-center gap-2 leading-snug">
                  <span
                    aria-hidden
                    className={`${item.swatch} size-2.5 shrink-0 rounded-[2px]`}
                  />
                  <span>{item.label}</span>
                </span>
              </td>
              <td className="whitespace-nowrap py-2 pr-4 text-right tabular-nums">
                {formatCount(item.value)}
              </td>
              <td className="whitespace-nowrap py-2 text-right tabular-nums">
                {item.share}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="font-semibold text-label-value-14 text-primary">
            <td className="pt-2.5 pr-4">Total</td>
            <td className="whitespace-nowrap pt-2.5 pr-4 text-right tabular-nums">
              {formatCount(total)}
            </td>
            <td className="whitespace-nowrap pt-2.5 text-right tabular-nums">
              100%
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} className="mt-8 scroll-mt-4 md:mt-12">
      <SectionHeading title={title} />
      {/* Gap, not space-y: Markdown blocks reset their own margins. */}
      <PrimaryCard className="flex flex-col gap-5">{children}</PrimaryCard>
    </section>
  )
}

function Prose({ children }: { children: string }) {
  return (
    <Markdown
      ignoreGlossary
      className="space-y-3 text-paragraph-15 md:text-paragraph-16 [&_code]:text-[0.875em]"
    >
      {children}
    </Markdown>
  )
}
