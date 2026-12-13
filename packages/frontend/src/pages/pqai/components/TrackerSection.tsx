import { Badge } from '~/components/badge/Badge'
import { ViewDetailsLink } from '~/components/ViewDetailsLink'
import { cn } from '~/utils/cn'
import {
  DECISIONS_DUE,
  TRACKER_ITEMS,
  TRACKER_UPDATED_AT,
  type TrackerItem,
  type TrackerStatus,
} from '../content/tracker'
import { formatEventDate } from '../format'
import { ArticleSectionHeading } from './ArticleSectionHeading'
import { ExpandableHeader, ExpandableRow } from './ExpandableRow'
import { InlineProse } from './InlineProse'
import { SourceLinks } from './SourceLinks'

const STATUS: Record<
  TrackerStatus,
  { label: string; type: 'green' | 'blue' | 'gray' | 'error'; border?: string }
> = {
  scheduled: { label: 'Scheduled', type: 'green' },
  considered: { label: 'Considered', type: 'blue' },
  draft: { label: 'Draft', type: 'gray' },
  // The error variant has no border, unlike the green and blue ones.
  declined: {
    label: 'Declined',
    type: 'error',
    border: 'border border-negative',
  },
  later: { label: 'After Hegotá', type: 'gray' },
}

// On phones the status note wraps in a capped column, so the proposal's name
// keeps most of the row.
const ROW_COLUMNS =
  'grid-cols-[minmax(0,1fr)_minmax(0,8.5rem)] md:grid-cols-[200px_120px_1fr]'

export function TrackerSection() {
  const hegota = TRACKER_ITEMS.filter(
    (item) =>
      item.status === 'scheduled' ||
      item.status === 'considered' ||
      item.status === 'draft',
  )
  const beyond = TRACKER_ITEMS.filter(
    (item) => item.status === 'later' || item.status === 'declined',
  )

  return (
    <section id="core-development" className="mt-12 scroll-mt-4 md:mt-16">
      <ArticleSectionHeading
        title="What core developers are building"
        description={`Protocol upgrades planned for Hegotá (the upgrade after Glamsterdam) and future forks. Updated ${formatEventDate(TRACKER_UPDATED_AT)}. Hegotá’s scope is not yet final.`}
      />
      <div className="space-y-6">
        <Timeline />
        <ProposalGroup title="Hegotá scope & active drafts" items={hegota} />
        <ProposalGroup title="After Hegotá & declined" items={beyond} />
      </div>
    </section>
  )
}

function ProposalGroup({
  title,
  items,
}: {
  title: string
  items: TrackerItem[]
}) {
  return (
    <div>
      <h3 className="mb-2 font-semibold text-label-value-13 text-primary uppercase">
        {title}
      </h3>
      <ExpandableHeader
        className="max-md:hidden"
        columns={ROW_COLUMNS}
        labels={['Proposal', 'Status', 'What it does']}
      />
      {items.map((item) => (
        <ExpandableRow
          key={item.title}
          label={item.title}
          className={ROW_COLUMNS}
          summary={
            <>
              <span>
                <span className="block font-semibold text-label-value-15">
                  {item.title}
                </span>
                <span className="mt-1 block text-paragraph-13 text-secondary">
                  {item.refs.map((ref) => ref.label).join(', ')}
                </span>
              </span>
              <span className="flex flex-col items-start gap-1 max-md:items-end">
                <Badge
                  type={STATUS[item.status].type}
                  padding="regular"
                  className={cn('uppercase', STATUS[item.status].border)}
                >
                  {STATUS[item.status].label}
                </Badge>
                {item.statusNote && (
                  <span className="text-balance text-label-value-12 text-secondary max-md:text-right">
                    <KeepIdentifiersWhole text={item.statusNote} />
                  </span>
                )}
              </span>
              <span className="flex flex-col items-start gap-2 max-md:col-span-2">
                <span className="text-paragraph-15">{item.oneLiner}</span>
                {item.explainer && (
                  <ViewDetailsLink
                    href={item.explainer.href}
                    label={item.explainer.label}
                  />
                )}
              </span>
            </>
          }
        >
          <p>
            <InlineProse text={item.summary} />
          </p>
          <p className="text-secondary">
            <span className="mr-1.5 font-semibold text-(--accent) text-subtitle-12 uppercase">
              Latest
            </span>
            <InlineProse text={item.latest} />
          </p>
          <SourceLinks sources={[...item.refs, ...item.sources]} />
        </ExpandableRow>
      ))}
    </div>
  )
}

function Timeline() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {DECISIONS_DUE.map((event) => (
        <li
          key={event.title}
          className="space-y-1 border-(--accent) border-l-2 pl-3"
        >
          <span className="block font-semibold text-(--accent) text-label-value-13 uppercase">
            {formatEventDate(event.date)}
          </span>
          <span className="block font-semibold text-label-value-15">
            {event.title}
          </span>
          <p className="text-paragraph-13 text-secondary">
            <InlineProse text={event.description} />
          </p>
          <SourceLinks sources={event.sources} />
        </li>
      ))}
    </ol>
  )
}

/** Text that wraps only between words, so a narrow column never splits an
 *  identifier such as EIP-8298 or hegota-devnet-0 at its hyphen. */
function KeepIdentifiersWhole({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, i) =>
    part.includes('-') ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
