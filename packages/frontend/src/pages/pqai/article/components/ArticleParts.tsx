import { Fragment, type ReactNode } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '~/components/core/Accordion'
import { CustomLink } from '~/components/link/CustomLink'
import { Markdown } from '~/components/markdown/Markdown'
import { cn } from '~/utils/cn'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import type { Source } from '../content/sources'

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

export function SourceLinks({ sources }: { sources: Source[] }) {
  if (sources.length === 0) {
    return null
  }
  return (
    <p className="text-paragraph-13 text-secondary">
      {sources.map((source, i) => (
        <Fragment key={source.href}>
          {i > 0 && DOT_SEPARATOR}
          <CustomLink href={source.href}>{source.label}</CustomLink>
        </Fragment>
      ))}
    </p>
  )
}

/**
 * Rows that open to their details, under column headers that phones leave
 * out. `columns` is the rows' grid, shared with the headers.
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
      <Accordion type="multiple">{children}</Accordion>
    </div>
  )
}

export function ExpandableRow({
  value,
  columns,
  summary,
  children,
}: {
  /** Unique in its list. */
  value: string
  columns: string
  /** Plain text only: the whole summary is the row's toggle. */
  summary: ReactNode
  children: ReactNode
}) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="cursor-pointer items-start gap-3 py-3 text-left font-normal text-primary text-sm md:items-center">
        <span
          className={cn(
            'grid min-w-0 flex-1 items-start gap-x-4 gap-y-1 md:items-center',
            columns,
          )}
        >
          {summary}
        </span>
      </AccordionTrigger>
      <AccordionContent className="space-y-2 text-paragraph-15">
        {children}
      </AccordionContent>
    </AccordionItem>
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
