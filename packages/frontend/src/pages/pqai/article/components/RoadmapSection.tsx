import { Badge } from '~/components/badge/Badge'
import { cn } from '~/utils/cn'
import { ARTICLE_SECTIONS } from '../content/prose'
import {
  DECISIONS_DUE,
  TRACKER_ITEMS,
  TRACKER_UPDATED_AT,
  type TrackerItem,
  type TrackerStatus,
} from '../content/tracker'
import { formatGuideDate } from '../formatGuideDate'
import {
  ArticleSection,
  ExpandableList,
  ExpandableRow,
  Field,
  Prose,
  SourceLinks,
} from './ArticleParts'

export const TRACKER_STATUS: Record<
  TrackerStatus,
  {
    label: string
    badge: 'green' | 'blue' | 'gray' | 'error'
    /** The error badge has no border of its own, unlike the others. */
    className?: string
  }
> = {
  scheduled: { label: 'Scheduled', badge: 'green' },
  considered: { label: 'Considered', badge: 'blue' },
  draft: { label: 'Draft', badge: 'gray' },
  declined: {
    label: 'Declined',
    badge: 'error',
    className: 'border border-negative',
  },
  later: { label: 'After Hegotá', badge: 'gray' },
}

// On phones the status wraps in a narrow column, so the proposal keeps most
// of the row.
const ROW_COLUMNS =
  'grid-cols-[minmax(0,1fr)_minmax(0,8.5rem)] md:grid-cols-[180px_160px_1fr]'

const IN_HEGOTA: TrackerStatus[] = ['scheduled', 'considered', 'draft']

export function RoadmapSection() {
  return (
    <ArticleSection
      id={ARTICLE_SECTIONS.roadmap.id}
      title="What core developers are building"
      lead={`Protocol upgrades planned for Hegotá (the upgrade after Glamsterdam) and future forks, as of ${formatGuideDate(TRACKER_UPDATED_AT)}. Hegotá’s scope is not final yet.`}
    >
      <ol className="grid gap-4 sm:grid-cols-2">
        {DECISIONS_DUE.map((event) => (
          <li
            key={event.title}
            className="space-y-1 border-brand-deep border-l-2 pl-3"
          >
            <span className="block font-semibold text-brand-deep text-label-value-13 uppercase">
              {formatGuideDate(event.date)}
            </span>
            <span className="block font-semibold text-label-value-15">
              {event.title}
            </span>
            <div className="text-paragraph-13 text-secondary">
              <Prose>{event.description}</Prose>
            </div>
            <SourceLinks sources={event.sources} />
          </li>
        ))}
      </ol>
      <Proposals
        title="Hegotá scope and active drafts"
        items={TRACKER_ITEMS.filter((i) => IN_HEGOTA.includes(i.status))}
      />
      <Proposals
        title="After Hegotá and declined"
        items={TRACKER_ITEMS.filter((i) => !IN_HEGOTA.includes(i.status))}
      />
    </ArticleSection>
  )
}

function Proposals({ title, items }: { title: string; items: TrackerItem[] }) {
  return (
    <div className="mt-8">
      <h4 className="mb-2 font-semibold text-label-value-16">{title}</h4>
      <ExpandableList
        columns={ROW_COLUMNS}
        labels={['Proposal', 'Status', 'What it does']}
      >
        {items.map((item) => {
          const status = TRACKER_STATUS[item.status]
          return (
            <ExpandableRow
              key={item.title}
              value={item.title}
              columns={ROW_COLUMNS}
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
                      type={status.badge}
                      padding="regular"
                      className={cn('uppercase', status.className)}
                    >
                      {status.label}
                    </Badge>
                    {item.statusNote && (
                      <span className="text-balance text-label-value-12 text-secondary leading-snug max-md:text-right">
                        <KeepIdentifiersWhole text={item.statusNote} />
                      </span>
                    )}
                  </span>
                  <span className="text-paragraph-15 max-md:col-span-2">
                    {item.oneLiner}
                  </span>
                </>
              }
            >
              <div>
                <Prose>{item.summary}</Prose>
              </div>
              <Field label="Latest" text={item.latest} />
              <SourceLinks sources={[...item.refs, ...item.sources]} />
            </ExpandableRow>
          )
        })}
      </ExpandableList>
    </div>
  )
}

/** Wraps only between words, so a narrow column never splits an identifier
 *  such as EIP-8298 or hegota-devnet-0 at its hyphen. */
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
