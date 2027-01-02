import { Fragment, type ReactNode } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import { ChevronIcon } from '~/icons/Chevron'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { HYPHENATED_IDENTIFIER } from '~/utils/markdown/identifierBreaksPlugin'
import type { Source } from '../content/sources'
import type { DatedEvent } from '../content/tracker'
import { formatGuideDate } from '../formatGuideDate'

/** A guide's eyebrow, title and contents line. */
export function GuideHeader({
  id,
  eyebrow,
  title,
  sections,
  children,
}: {
  /** The title's id, which the article is labelled by. */
  id: string
  eyebrow: string
  title: string
  /** For the contents line. Leave out for a guide with contents of its own. */
  sections?: { id: string; title: string }[]
  /** Under the contents line. */
  children?: ReactNode
}) {
  return (
    <header>
      <p className="text-brand-deep text-subtitle-12 uppercase">{eyebrow}</p>
      <h2
        id={id}
        className="mt-2 text-balance font-bold text-heading-24 md:text-heading-28"
      >
        {title}
      </h2>
      {sections && (
        <nav aria-label="In this guide" className="mt-3">
          <ul className="flex flex-wrap gap-x-4 gap-y-1">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-label-value-14 text-link hover:underline"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {children}
    </header>
  )
}

/** A section of the guide: its anchor, heading and lead paragraph. */
export function ArticleSection({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-10 scroll-mt-4 md:mt-14"
    >
      <h3
        id={`${id}-title`}
        className="text-balance font-bold text-heading-20 md:text-heading-24"
      >
        {title}
      </h3>
      {lead && (
        <p className="mt-2 text-pretty text-paragraph-15 md:text-paragraph-16">
          {lead}
        </p>
      )}
      <div className="mt-5">{children}</div>
    </section>
  )
}

/** The guide's text: links, bold and code, within a line. The Markdown
 *  component wraps it in a div, so it can't go in a <p>. */
export function Prose({ children }: { children: string }) {
  return (
    <Markdown inline ignoreGlossary>
      {children}
    </Markdown>
  )
}

/** The text of the guide's markdown without its links and emphasis, for a
 *  row's toggle, which can't hold a link. */
export function plainText(markdown: string) {
  return markdown
    .replaceAll(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replaceAll(/\*\*([^*]+)\*\*/g, '$1')
}

/** Plain text with its identifiers ("EIP-8141", "RISC-V") each kept on one
 *  line, as Markdown keeps them: a line never ends at their hyphen. */
export function withUnbrokenIdentifiers(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  let end = 0
  for (const match of text.matchAll(HYPHENATED_IDENTIFIER)) {
    parts.push(
      text.slice(end, match.index),
      <span key={match.index} className="whitespace-nowrap">
        {match[0]}
      </span>,
    )
    end = match.index + match[0].length
  }
  parts.push(text.slice(end))
  return parts
}

export function SourceLinks({ sources }: { sources: Source[] }) {
  if (sources.length === 0) {
    return null
  }
  return (
    <p className="text-paragraph-13 text-secondary">
      {sources.map((source, i) => (
        <Fragment key={source.href}>
          {i > 0 && DOT_SEPARATOR}
          <CustomLink href={source.href}>
            {withUnbrokenIdentifiers(source.label)}
          </CustomLink>
        </Fragment>
      ))}
    </p>
  )
}

/**
 * Rows that open to their details, under column headers that phones leave
 * out. `columns` is the rows' grid, shared with the headers. The rows are
 * <details>, not the site's Accordion: Radix's accordion is otherwise loaded
 * only by project pages, and sharing it with this page splits it into a
 * chunk of its own that every project page would load too (e2e/nav-perf).
 */
export function ExpandableList({
  columns,
  labels,
  children,
}: {
  columns: string
  labels: string[]
  children: ReactNode
}) {
  return (
    <div>
      <div className="flex gap-3 border-divider border-b pb-2 font-medium text-label-value-13 text-primary uppercase max-md:hidden">
        <div className={cn('grid flex-1 gap-x-4', columns)}>
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        {/* Room for the rows' chevrons. */}
        <span className="w-4 shrink-0" />
      </div>
      {children}
    </div>
  )
}

export function ExpandableRow({
  columns,
  summary,
  children,
}: {
  columns: string
  /** Plain text only: the whole summary is the row's toggle. */
  summary: ReactNode
  children: ReactNode
}) {
  return (
    <details className="group border-divider border-b last:border-none">
      <summary className="flex cursor-pointer list-none items-start gap-3 py-3 text-left text-primary text-sm marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:items-center [&::-webkit-details-marker]:hidden">
        <span
          className={cn(
            'grid min-w-0 flex-1 items-start gap-x-4 gap-y-1 md:items-center',
            columns,
          )}
        >
          {summary}
        </span>
        <ChevronIcon className="group-open:-rotate-180 size-4 shrink-0 fill-secondary transition-transform duration-200" />
      </summary>
      <div className="space-y-2 pb-4 text-paragraph-15">{children}</div>
    </details>
  )
}

/** A labelled paragraph in an open row. */
export function Field({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <span className="mr-1.5 font-semibold text-label-value-13 uppercase">
        {label}
      </span>
      <Prose>{text}</Prose>
    </div>
  )
}

/** Stands in for a column header on phones, which don't show them. */
export function PhoneLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mr-1.5 font-semibold text-label-value-12 uppercase md:hidden">
      {children}
    </span>
  )
}

/**
 * A plain table: inline Markdown cells under all-caps headers. Below
 * `minWidth` it scrolls sideways instead of squeezing.
 */
export function GuideTable({
  headers,
  rows,
  minWidth,
  numericFrom,
  unbroken = [],
}: {
  headers: string[]
  rows: (string | ReactNode)[][]
  minWidth?: string
  /** Columns from this index on hold numbers and align right. */
  numericFrom?: number
  /** Columns of names or dates, which never wrap. */
  unbroken?: number[]
}) {
  const isNumeric = (i: number) => numericFrom !== undefined && i >= numericFrom
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full text-left', minWidth)}>
        <thead>
          <tr className="border-divider border-b font-medium text-label-value-13 uppercase">
            {headers.map((header, i) => (
              <th
                key={header}
                className={cn(
                  'py-2 pr-4 font-medium last:pr-0',
                  isNumeric(i) && 'text-right',
                )}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr
              key={r}
              className="border-divider border-b text-label-value-14 last:border-b-0"
            >
              {row.map((cell, i) => (
                <td
                  key={i}
                  className={cn(
                    'py-2.5 pr-4 align-top last:pr-0 [&_code]:text-[0.875em]',
                    isNumeric(i) && 'whitespace-nowrap text-right tabular-nums',
                    unbroken.includes(i) && 'whitespace-nowrap',
                  )}
                >
                  {typeof cell === 'string' ? <Prose>{cell}</Prose> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Dated events in a two-column grid, each under its date. */
export function DatedEvents({ events }: { events: DatedEvent[] }) {
  return (
    <ol className="grid items-start gap-4 sm:grid-cols-2">
      {events.map((event) => (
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
  )
}
