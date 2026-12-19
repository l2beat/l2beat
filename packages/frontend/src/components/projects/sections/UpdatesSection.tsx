import type {
  ProjectDiscoveryUpdateSection,
  ProjectDiscoveryUpdateSectionKind,
} from '@l2beat/config'
import type { OssificationChangeType } from '@l2beat/shared/frontend'
import type { ProjectId } from '@l2beat/shared-pure'
import { useQuery } from '@tanstack/react-query'
import { type MouseEvent, useState } from 'react'
import { CopyButton } from '~/components/CopyButton'
import { Skeleton } from '~/components/core/Skeleton'
import { UtcDateTime } from '~/components/core/UtcDateTime'
import { DiffBody } from '~/components/discovery/DiffBody'
import { Markdown } from '~/components/markdown/Markdown'
import {
  getPaginationItems,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '~/components/Pagination'
import { ChevronIcon } from '~/icons/Chevron'
import type { ProjectOssificationView } from '~/server/features/projects/ossification/getProjectOssification'
import { useTRPC } from '~/trpc/React'
import { cn } from '~/utils/cn'
import { PostQuantumTag } from '../PostQuantumTag'
import { OssificationDetails } from './ossification/OssificationDetails'
import { ProjectSection } from './ProjectSection'
import { SubsectionHeading } from './Subsection'
import type { ProjectSectionProps } from './types'
import {
  type ProjectDiscoveryUpdateSummary,
  UPDATES_PAGE_SIZE,
} from './updatesPaging'

export interface UpdatesSectionProps extends ProjectSectionProps {
  projectId: ProjectId
  updates: ProjectDiscoveryUpdateSummary[]
  selectedUpdateId?: string
  ossification?: ProjectOssificationView
}

const SECTION_TITLES = {
  'config-related-changes': 'New and verified contracts',
  'initial-discovery': 'Initial discovery',
  'watched-changes': null,
} satisfies Record<ProjectDiscoveryUpdateSectionKind, string | null>

const CRITICAL_CHANGE_LABELS = {
  code: 'Critical code change',
  state: 'Critical state change',
} satisfies Record<OssificationChangeType, string>

export function UpdatesSection({
  projectId,
  updates,
  selectedUpdateId,
  ossification,
  ...sectionProps
}: UpdatesSectionProps) {
  const [page, setPage] = useState(() => {
    const selectedUpdateIndex = updates.findIndex(
      (update) => update.id === selectedUpdateId,
    )
    return selectedUpdateIndex === -1
      ? 0
      : Math.floor(selectedUpdateIndex / UPDATES_PAGE_SIZE)
  })

  const pageCount = Math.ceil(updates.length / UPDATES_PAGE_SIZE)
  const entries = updates.slice(
    page * UPDATES_PAGE_SIZE,
    (page + 1) * UPDATES_PAGE_SIZE,
  )
  const sections = usePageSections(projectId, entries)
  const criticalChangeTypes = new Map(
    ossification?.criticalUpdates.map((update) => [update.id, update.type]),
  )

  if (updates.length === 0 && !ossification) {
    return null
  }

  return (
    <ProjectSection {...sectionProps}>
      {ossification && <OssificationDetails ossification={ossification} />}
      {updates.length > 0 && (
        <>
          {ossification && (
            <SubsectionHeading className="mt-8 mb-3 font-semibold text-heading-16 leading-6 md:text-heading-18">
              Discovery updates
            </SubsectionHeading>
          )}
          <div className="flex flex-col gap-3">
            {entries.map((update) => (
              <UpdateCard
                key={update.id}
                update={update}
                sections={sections.data?.[update.id]}
                sectionsFailed={sections.isError}
                isSelected={update.id === selectedUpdateId}
                criticalChangeType={criticalChangeTypes.get(update.id)}
              />
            ))}
            {pageCount > 1 && (
              <UpdatesPagination
                page={page}
                pageCount={pageCount}
                onPageChange={setPage}
              />
            )}
          </div>
        </>
      )}
    </ProjectSection>
  )
}

function usePageSections(
  projectId: ProjectId,
  entries: ProjectDiscoveryUpdateSummary[],
) {
  const trpc = useTRPC()
  return useQuery(
    trpc.projects.discoveryUpdateSections.queryOptions(
      { projectId, updateIds: entries.map((update) => update.id) },
      // The section can render with ossification alone.
      { enabled: entries.length > 0 },
    ),
  )
}

function UpdatesPagination({
  page,
  pageCount,
  onPageChange,
}: {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}) {
  const goToPage = (nextPage: number) => (event: MouseEvent) => {
    event.preventDefault()
    onPageChange(Math.min(Math.max(nextPage, 0), pageCount - 1))
  }

  return (
    <Pagination className="pt-2">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#updates"
            onClick={goToPage(page - 1)}
            aria-disabled={page === 0}
            className={cn(page === 0 && 'pointer-events-none opacity-40')}
          />
        </PaginationItem>
        {getPaginationItems(pageCount, page).map((item) =>
          item.type === 'ellipsis' ? (
            <PaginationItem key={item.key}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item.index}>
              <PaginationLink
                href="#updates"
                isActive={item.index === page}
                onClick={goToPage(item.index)}
              >
                {item.index + 1}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          <PaginationNext
            href="#updates"
            onClick={goToPage(page + 1)}
            aria-disabled={page === pageCount - 1}
            className={cn(
              page === pageCount - 1 && 'pointer-events-none opacity-40',
            )}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export function UpdateCard({
  update,
  sections,
  sectionsFailed = false,
  isSelected,
  copyLinkPath,
  criticalChangeType,
}: {
  update: ProjectDiscoveryUpdateSummary
  /** `undefined` while the diff bodies are still loading. */
  sections: ProjectDiscoveryUpdateSection[] | undefined
  sectionsFailed?: boolean
  isSelected: boolean
  copyLinkPath?: string
  criticalChangeType?: OssificationChangeType
}) {
  return (
    <details
      id={update.id}
      open={isSelected}
      ref={(node) => {
        if (node && isSelected) {
          node.scrollIntoView({ block: 'start' })
        }
      }}
      className="group w-full min-w-0 scroll-mt-section-nav-card overflow-hidden rounded-lg border border-divider bg-surface-primary"
    >
      <summary
        className={cn(
          'flex w-full cursor-pointer list-none flex-col gap-2 px-4 py-3 text-left text-sm marker:hidden',
          'hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
            <div className="flex shrink-0 items-center gap-1">
              <span className="font-medium text-primary leading-snug">
                {update.timestamp === null ? (
                  update.date
                ) : (
                  <UtcDateTime timestamp={update.timestamp} />
                )}
              </span>
              <CopyButton
                toCopy={() =>
                  `${window.location.origin}${copyLinkPath ?? window.location.pathname}?update=${update.id}`
                }
                copyText="Copy link to update"
                className="rounded-sm text-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                iconClassName="size-3.5"
              />
            </div>
            {(criticalChangeType || update.isHighSeverity) && (
              <span className="inline-flex h-5 shrink-0 items-center rounded border border-negative bg-surface-primary px-1.5 font-medium text-3xs text-negative uppercase leading-none">
                {criticalChangeType
                  ? CRITICAL_CHANGE_LABELS[criticalChangeType]
                  : 'High severity'}
              </span>
            )}
            {update.postQuantum && <PostQuantumTag />}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-baseline gap-1">
              <span className="font-medium text-primary tabular-nums">
                {update.changeCount}
              </span>
              <span className="text-2xs text-secondary normal-case">
                {update.changeCount === 1 ? 'change' : 'changes'}
              </span>
            </div>
            <ChevronIcon className="group-open:-rotate-180 size-3 shrink-0 fill-secondary transition-transform duration-200" />
          </div>
        </div>
        {update.description.trim().length > 0 && (
          <p
            className={cn(
              'line-clamp-1 min-w-0 font-normal',
              'text-secondary text-xs leading-snug',
              'group-open:hidden',
            )}
          >
            {plainText(update.description)}
          </p>
        )}
      </summary>
      <div className="flex min-w-0 flex-col gap-4 border-divider border-t px-4 py-4">
        {update.description.trim().length > 0 && (
          <div
            className="min-w-0 max-w-full rounded-lg border border-divider bg-surface-secondary px-4 py-3.5"
            role="region"
            aria-label="Update description"
          >
            <Markdown
              ignoreGlossary
              className={cn(
                'min-w-0 max-w-full break-words text-primary text-sm leading-relaxed',
                '[&_p:last-child]:mb-0 [&_p]:mb-2',
                '[&_li]:marker:text-secondary [&_ol]:mb-2 [&_ul]:mb-2',
                '[&_a]:text-link',
                // Code chips stand off the grey panel.
                '[&_code]:bg-surface-primary',
              )}
            >
              {linkBareUrls(update.description)}
            </Markdown>
          </div>
        )}
        {sectionsFailed ? (
          <p className="text-secondary text-xs">Failed to load changes.</p>
        ) : (
          sections === undefined && <SectionsSkeleton />
        )}
        {sections?.map((section, index) => {
          const title = SECTION_TITLES[section.kind]
          return (
            <div key={index} className="flex min-w-0 flex-col gap-2">
              {title && (
                <h4 className="font-bold text-xs uppercase">{title}</h4>
              )}
              <DiffBody body={section.body} />
            </div>
          )
        })}
      </div>
    </details>
  )
}

function SectionsSkeleton() {
  return (
    <div className="flex flex-col gap-2" aria-busy="true">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
    </div>
  )
}

function plainText(markdown: string): string {
  return markdown
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`#>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Descriptions paste raw diff URLs that run across several lines on phones;
 * a bare URL becomes a short link named after what it points to.
 */
function linkBareUrls(markdown: string) {
  return markdown.replace(
    /(^|[\s(])(https?:\/\/[^\s)<>\]]+?)([.,;:]?)(?=\s|$|\))/g,
    (
      match,
      before: string,
      url: string,
      trailing: string,
      offset: number,
      text: string,
    ) => {
      if (before === '(') return match
      // A reference definition ("[diff]: https://…") must keep its bare URL.
      const lineStart = text.lastIndexOf('\n', offset) + 1
      const lead = text.slice(lineStart, offset + before.length)
      if (/^ {0,3}\[[^\]]+\]:\s*$/.test(lead)) return match
      return `${before}[${urlLabel(url)}](${url})${trailing}`
    },
  )
}

function urlLabel(url: string) {
  if (/\/(compare|commit|pull|diff)\//.test(url)) return 'diff'
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
